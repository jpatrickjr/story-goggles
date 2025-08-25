// Publisher classification service to determine geographic scope and location

export type PublisherScope = 'city' | 'state' | 'regional' | 'national' | 'international';

export interface PublisherInfo {
  scope: PublisherScope;
  location: string;
}

export class PublisherClassifier {
  // Comprehensive mapping of known publishers to their scope and location
  private static publisherDatabase: Record<string, PublisherInfo> = {
    // International
    'bbc.com': { scope: 'international', location: 'United Kingdom' },
    'bbc.co.uk': { scope: 'international', location: 'United Kingdom' },
    'cnn.com': { scope: 'international', location: 'United States' },
    'reuters.com': { scope: 'international', location: 'United Kingdom' },
    'bloomberg.com': { scope: 'international', location: 'United States' },
    'ap.org': { scope: 'international', location: 'United States' },
    'apnews.com': { scope: 'international', location: 'United States' },
    'theguardian.com': { scope: 'international', location: 'United Kingdom' },
    'wsj.com': { scope: 'international', location: 'United States' },
    'ft.com': { scope: 'international', location: 'United Kingdom' },
    'economist.com': { scope: 'international', location: 'United Kingdom' },
    'aljazeera.com': { scope: 'international', location: 'Qatar' },
    
    // US National
    'nytimes.com': { scope: 'national', location: 'United States' },
    'washingtonpost.com': { scope: 'national', location: 'United States' },
    'usatoday.com': { scope: 'national', location: 'United States' },
    'npr.org': { scope: 'national', location: 'United States' },
    'pbs.org': { scope: 'national', location: 'United States' },
    'abc.com': { scope: 'national', location: 'United States' },
    'nbcnews.com': { scope: 'national', location: 'United States' },
    'cbsnews.com': { scope: 'national', location: 'United States' },
    'foxnews.com': { scope: 'national', location: 'United States' },
    'politico.com': { scope: 'national', location: 'United States' },
    'thehill.com': { scope: 'national', location: 'United States' },
    'axios.com': { scope: 'national', location: 'United States' },
    'msnbc.com': { scope: 'national', location: 'United States' },
    
    // US Regional
    'latimes.com': { scope: 'regional', location: 'California' },
    'sfgate.com': { scope: 'regional', location: 'California' },
    'sfchronicle.com': { scope: 'city', location: 'San Francisco, CA' },
    'seattletimes.com': { scope: 'regional', location: 'Washington State' },
    'oregonlive.com': { scope: 'state', location: 'Oregon' },
    'denverpost.com': { scope: 'regional', location: 'Colorado' },
    'dallasnews.com': { scope: 'regional', location: 'Texas' },
    'houstonchronicle.com': { scope: 'city', location: 'Houston, TX' },
    'chron.com': { scope: 'city', location: 'Houston, TX' },
    'miamiherald.com': { scope: 'regional', location: 'Florida' },
    'sun-sentinel.com': { scope: 'regional', location: 'South Florida' },
    'orlandosentinel.com': { scope: 'city', location: 'Orlando, FL' },
    'tampabay.com': { scope: 'regional', location: 'Tampa Bay, FL' },
    'ajc.com': { scope: 'state', location: 'Georgia' },
    'charlotteobserver.com': { scope: 'city', location: 'Charlotte, NC' },
    'newsobserver.com': { scope: 'state', location: 'North Carolina' },
    'chicagotribune.com': { scope: 'regional', location: 'Illinois' },
    'detroitnews.com': { scope: 'regional', location: 'Michigan' },
    'freep.com': { scope: 'regional', location: 'Michigan' },
    'cleveland.com': { scope: 'regional', location: 'Ohio' },
    'dispatch.com': { scope: 'city', location: 'Columbus, OH' },
    'post-gazette.com': { scope: 'regional', location: 'Pennsylvania' },
    'philly.com': { scope: 'regional', location: 'Pennsylvania' },
    'inquirer.com': { scope: 'city', location: 'Philadelphia, PA' },
    'bostonglobe.com': { scope: 'regional', location: 'Massachusetts' },
    'boston.com': { scope: 'regional', location: 'Massachusetts' },
    'nj.com': { scope: 'state', location: 'New Jersey' },
    'newsday.com': { scope: 'regional', location: 'Long Island, NY' },
    'nypost.com': { scope: 'city', location: 'New York, NY' },
    'ny1.com': { scope: 'city', location: 'New York, NY' },
    'amny.com': { scope: 'city', location: 'New York, NY' },
    
    // Business/Tech (mostly national/international)
    'techcrunch.com': { scope: 'international', location: 'United States' },
    'wired.com': { scope: 'international', location: 'United States' },
    'theverge.com': { scope: 'international', location: 'United States' },
    'engadget.com': { scope: 'international', location: 'United States' },
    'arstechnica.com': { scope: 'international', location: 'United States' },
    'forbes.com': { scope: 'international', location: 'United States' },
    'fortune.com': { scope: 'international', location: 'United States' },
    'businessinsider.com': { scope: 'international', location: 'United States' },
    'cnbc.com': { scope: 'international', location: 'United States' },
    'marketwatch.com': { scope: 'international', location: 'United States' },
    
    // Other Countries
    'cbc.ca': { scope: 'national', location: 'Canada' },
    'globeandmail.com': { scope: 'national', location: 'Canada' },
    'thestar.com': { scope: 'city', location: 'Toronto, Canada' },
    'lemonde.fr': { scope: 'national', location: 'France' },
    'spiegel.de': { scope: 'national', location: 'Germany' },
    'zeit.de': { scope: 'national', location: 'Germany' },
    'elpais.com': { scope: 'national', location: 'Spain' },
    'corriere.it': { scope: 'national', location: 'Italy' },
    'asahi.com': { scope: 'national', location: 'Japan' },
    'scmp.com': { scope: 'regional', location: 'Hong Kong' },
    'smh.com.au': { scope: 'national', location: 'Australia' },
    'theage.com.au': { scope: 'city', location: 'Melbourne, Australia' },
  };

  static classifyPublisher(domain: string, source?: string): PublisherInfo | null {
    // Remove www. prefix and get base domain
    const cleanDomain = domain.replace(/^www\./, '').toLowerCase();
    
    // Direct lookup in database
    if (this.publisherDatabase[cleanDomain]) {
      return this.publisherDatabase[cleanDomain];
    }
    
    // Pattern matching for common cases
    return this.classifyByPatterns(cleanDomain, source);
  }
  
  private static classifyByPatterns(domain: string, source?: string): PublisherInfo | null {
    // Local TV stations (e.g., kron4.com, abc7news.com, fox5atlanta.com)
    if (domain.match(/^(k[a-z]{3}\d*|w[a-z]{3}\d*|fox\d+|abc\d+|nbc\d+|cbs\d+)/)) {
      return { scope: 'city', location: 'Local TV Station' };
    }
    
    // State government domains
    if (domain.includes('.gov') && domain.includes('.state.')) {
      return { scope: 'state', location: 'State Government' };
    }
    
    // City government domains
    if (domain.includes('.gov') && !domain.includes('state') && !domain.includes('federal')) {
      return { scope: 'city', location: 'Local Government' };
    }
    
    // Regional newspapers with city names
    const cityPatterns = [
      'herald', 'tribune', 'gazette', 'sentinel', 'observer', 'times', 'news',
      'register', 'journal', 'chronicle', 'post', 'dispatch', 'beacon'
    ];
    
    if (cityPatterns.some(pattern => domain.includes(pattern))) {
      return { scope: 'city', location: 'Local News' };
    }
    
    // Country code TLD patterns
    const countryTlds = {
      '.uk': 'United Kingdom',
      '.ca': 'Canada', 
      '.au': 'Australia',
      '.de': 'Germany',
      '.fr': 'France',
      '.it': 'Italy',
      '.es': 'Spain',
      '.nl': 'Netherlands',
      '.jp': 'Japan',
      '.kr': 'South Korea',
      '.cn': 'China',
      '.in': 'India',
      '.br': 'Brazil',
      '.mx': 'Mexico'
    };
    
    for (const [tld, country] of Object.entries(countryTlds)) {
      if (domain.endsWith(tld)) {
        return { scope: 'national', location: country };
      }
    }
    
    // Default for .com domains without other indicators
    if (domain.endsWith('.com') || domain.endsWith('.org') || domain.endsWith('.net')) {
      return { scope: 'national', location: 'United States' };
    }
    
    return null;
  }
}