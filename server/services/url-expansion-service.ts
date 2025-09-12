// Secure URL expansion service with SSRF protection
import { JSDOM } from 'jsdom';
import { URL } from 'url';

export interface URLExpansionResult {
  shortUrl: string;
  expandedUrl: string;
  title?: string;
  publisher?: string;
  description?: string;
  favicon?: string;
  error?: string;
}

class URLExpansionService {
  private readonly MAX_REDIRECTS = 5;
  private readonly MAX_RESPONSE_SIZE = 5 * 1024 * 1024; // 5MB
  private readonly TIMEOUT_MS = 15000; // 15 seconds
  private readonly USER_AGENT = 'Mozilla/5.0 (compatible; StoryGoggles/1.0; +https://storygoggles.com)';

  /**
   * Validates URL protocol - only http/https allowed
   */
  private isValidProtocol(url: string): boolean {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  /**
   * Checks if IP address is in private/reserved ranges
   */
  private isPrivateOrReservedIP(ip: string): boolean {
    // Remove IPv6 brackets if present
    const cleanIP = ip.replace(/^\[|\]$/g, '');
    
    // Check for IPv4 private ranges
    const ipv4Patterns = [
      /^127\./, // Loopback
      /^10\./, // Private class A
      /^172\.(1[6-9]|2[0-9]|3[0-1])\./, // Private class B
      /^192\.168\./, // Private class C
      /^169\.254\./, // Link-local (including cloud metadata)
      /^0\./, // Current network
      /^224\./, // Multicast
      /^240\./, // Reserved for future use
    ];

    // Check IPv4 patterns
    if (ipv4Patterns.some(pattern => pattern.test(cleanIP))) {
      return true;
    }

    // Check for IPv6 private/reserved ranges
    const ipv6Patterns = [
      /^::1$/, // IPv6 loopback
      /^::/, // IPv6 unspecified
      /^fe80:/, // IPv6 link-local
      /^fc00:/, // IPv6 unique local
      /^fd00:/, // IPv6 unique local
      /^ff00:/, // IPv6 multicast
    ];

    if (ipv6Patterns.some(pattern => pattern.test(cleanIP))) {
      return true;
    }

    return false;
  }

  /**
   * Validates URL for SSRF protection
   */
  private async validateURL(url: string): Promise<{ isValid: boolean; error?: string }> {
    try {
      // Parse and validate URL
      const parsed = new URL(url);
      
      // Check protocol
      if (!this.isValidProtocol(url)) {
        return { isValid: false, error: 'Only HTTP and HTTPS protocols are allowed' };
      }

      // Check hostname
      const hostname = parsed.hostname.toLowerCase();
      
      // Block localhost variations
      const localhostPatterns = [
        'localhost',
        '127.0.0.1',
        '0.0.0.0',
        '::1',
        '0:0:0:0:0:0:0:1',
      ];
      
      if (localhostPatterns.includes(hostname)) {
        return { isValid: false, error: 'Access to localhost is not allowed' };
      }

      // Resolve hostname to IP and check for private ranges
      try {
        const dns = await import('dns/promises');
        const addresses = await dns.lookup(hostname, { family: 0, all: true });
        
        for (const addr of addresses) {
          if (this.isPrivateOrReservedIP(addr.address)) {
            return { isValid: false, error: 'Access to private IP ranges is not allowed' };
          }
        }
      } catch (dnsError) {
        // If DNS resolution fails, block the request for security
        return { isValid: false, error: 'Unable to resolve hostname' };
      }

      // Additional hostname checks
      if (hostname.includes('metadata') || hostname === '169.254.169.254') {
        return { isValid: false, error: 'Access to metadata services is not allowed' };
      }

      // Check for port restrictions (optional - can be adjusted based on needs)
      if (parsed.port && !['80', '443', '8080', '8443'].includes(parsed.port)) {
        return { isValid: false, error: 'Access to non-standard ports is restricted' };
      }

      return { isValid: true };
    } catch (error) {
      return { isValid: false, error: 'Invalid URL format' };
    }
  }

  /**
   * Securely follow redirects with validation at each step
   */
  private async expandUrlWithRedirects(url: string): Promise<string> {
    let currentUrl = url;
    let redirectCount = 0;

    while (redirectCount < this.MAX_REDIRECTS) {
      // Validate current URL
      const validation = await this.validateURL(currentUrl);
      if (!validation.isValid) {
        throw new Error(`URL validation failed: ${validation.error}`);
      }

      try {
        // Make HEAD request to check for redirects
        const response = await fetch(currentUrl, {
          method: 'HEAD',
          redirect: 'manual', // Handle redirects manually for validation
          signal: AbortSignal.timeout(this.TIMEOUT_MS),
          headers: {
            'User-Agent': this.USER_AGENT
          }
        });

        // Check for redirect status codes
        if (response.status >= 300 && response.status < 400) {
          const location = response.headers.get('location');
          if (!location) {
            throw new Error('Redirect response missing location header');
          }

          // Resolve relative URLs
          let nextUrl: string;
          try {
            if (location.startsWith('http')) {
              nextUrl = location;
            } else {
              nextUrl = new URL(location, currentUrl).toString();
            }
          } catch {
            throw new Error('Invalid redirect location');
          }

          currentUrl = nextUrl;
          redirectCount++;
          continue;
        }

        // No more redirects, return final URL
        return currentUrl;
      } catch (error) {
        if (error instanceof Error && error.name === 'TimeoutError') {
          throw new Error('Request timeout during URL expansion');
        }
        throw error;
      }
    }

    throw new Error(`Maximum redirect limit (${this.MAX_REDIRECTS}) exceeded`);
  }

  /**
   * Extract metadata with response size limiting
   */
  private async extractMetadata(url: string): Promise<{ title?: string; publisher?: string; description?: string; favicon?: string }> {
    try {
      // Final validation before metadata extraction
      const validation = await this.validateURL(url);
      if (!validation.isValid) {
        throw new Error(`URL validation failed: ${validation.error}`);
      }

      const response = await fetch(url, {
        signal: AbortSignal.timeout(this.TIMEOUT_MS),
        headers: {
          'User-Agent': this.USER_AGENT,
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
          'Accept-Encoding': 'gzip, deflate',
        }
      });

      if (!response.ok) {
        return {};
      }

      // Check content type
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('text/html')) {
        return {};
      }

      // Check content length and limit response size
      const contentLength = response.headers.get('content-length');
      if (contentLength && parseInt(contentLength) > this.MAX_RESPONSE_SIZE) {
        throw new Error('Response size exceeds maximum allowed size');
      }

      // Stream response with size limiting
      let receivedBytes = 0;
      const reader = response.body?.getReader();
      if (!reader) {
        return {};
      }

      const chunks: Uint8Array[] = [];
      
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          receivedBytes += value.length;
          if (receivedBytes > this.MAX_RESPONSE_SIZE) {
            throw new Error('Response size exceeds maximum allowed size');
          }
          
          chunks.push(value);
        }
      } finally {
        reader.releaseLock();
      }

      // Combine chunks and decode
      const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
      const combined = new Uint8Array(totalLength);
      let offset = 0;
      for (const chunk of chunks) {
        combined.set(chunk, offset);
        offset += chunk.length;
      }

      const html = new TextDecoder('utf-8').decode(combined);
      const dom = new JSDOM(html);
      const document = dom.window.document;

      // Extract metadata safely
      const getMetaContent = (selector: string): string => {
        try {
          const element = document.querySelector(selector) as HTMLMetaElement;
          return element?.content?.trim() || '';
        } catch {
          return '';
        }
      };

      const getTextContent = (selector: string): string => {
        try {
          const element = document.querySelector(selector);
          return element?.textContent?.trim() || '';
        } catch {
          return '';
        }
      };

      // Extract title
      let title = '';
      title = getMetaContent('meta[property="og:title"]') || 
              getMetaContent('meta[name="twitter:title"]') || 
              getTextContent('title') || '';

      // Extract description
      let description = '';
      description = getMetaContent('meta[property="og:description"]') ||
                   getMetaContent('meta[name="twitter:description"]') ||
                   getMetaContent('meta[name="description"]') || '';

      // Extract publisher/site name
      let publisher = '';
      publisher = getMetaContent('meta[property="og:site_name"]') ||
                 getMetaContent('meta[name="twitter:site"]') ||
                 getMetaContent('meta[name="application-name"]') || '';
      
      if (!publisher) {
        try {
          const urlObj = new URL(url);
          publisher = urlObj.hostname.replace(/^www\./, '');
        } catch {
          // Ignore error
        }
      }

      // Extract favicon
      let favicon = '';
      try {
        const iconLink = document.querySelector('link[rel="icon"]') as HTMLLinkElement;
        const appleTouchIcon = document.querySelector('link[rel="apple-touch-icon"]') as HTMLLinkElement;
        const shortcutIcon = document.querySelector('link[rel="shortcut icon"]') as HTMLLinkElement;
        
        favicon = iconLink?.href || appleTouchIcon?.href || shortcutIcon?.href || '';
        if (favicon && !favicon.startsWith('http')) {
          const urlObj = new URL(url);
          if (favicon.startsWith('/')) {
            favicon = `${urlObj.protocol}//${urlObj.host}${favicon}`;
          } else {
            favicon = `${urlObj.protocol}//${urlObj.host}/${favicon}`;
          }
        }
      } catch {
        favicon = '';
      }

      return {
        title: title || undefined,
        publisher: publisher || undefined,
        description: description || undefined,
        favicon: favicon || undefined
      };
    } catch (error) {
      console.error('Error extracting metadata:', error);
      return {};
    }
  }

  /**
   * Main URL expansion method with comprehensive security
   */
  async expandUrl(shortUrl: string): Promise<URLExpansionResult> {
    try {
      // Normalize and validate input URL
      let normalizedUrl = shortUrl.trim();
      
      // Add protocol if missing (default to https for security)
      if (!normalizedUrl.startsWith('http://') && !normalizedUrl.startsWith('https://')) {
        normalizedUrl = `https://${normalizedUrl}`;
      }

      // Initial validation
      const initialValidation = await this.validateURL(normalizedUrl);
      
      if (!initialValidation.isValid) {
        return {
          shortUrl,
          expandedUrl: '',
          error: `Security validation failed: ${initialValidation.error}`
        };
      }

      // Follow redirects securely
      const expandedUrl = await this.expandUrlWithRedirects(normalizedUrl);

      // Extract metadata from final URL
      const metadata = await this.extractMetadata(expandedUrl);

      return {
        shortUrl,
        expandedUrl,
        ...metadata
      };
    } catch (error) {
      console.error('URL expansion error:', error);
      return {
        shortUrl,
        expandedUrl: '',
        error: error instanceof Error ? error.message : 'Failed to expand URL'
      };
    }
  }
}

export const urlExpansionService = new URLExpansionService();