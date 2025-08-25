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
    
    console.log(`[Publisher Classifier] Processing domain: "${domain}" → "${cleanDomain}", source: "${source}"`);
    
    // Direct lookup in database
    if (this.publisherDatabase[cleanDomain]) {
      console.log(`[Publisher Classifier] Found in database:`, this.publisherDatabase[cleanDomain]);
      return this.publisherDatabase[cleanDomain];
    }
    
    // Pattern matching for common cases
    const result = this.classifyByPatterns(cleanDomain, source);
    console.log(`[Publisher Classifier] Pattern matching result:`, result);
    return result;
  }
  
  private static classifyByPatterns(domain: string, source?: string): PublisherInfo | null {
    // Enhanced TV station location extraction
    const tvLocation = this.extractTVStationLocation(domain, source);
    if (tvLocation) {
      return tvLocation;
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

  private static extractTVStationLocation(domain: string, source?: string): PublisherInfo | null {
    console.log(`[TV Station Classifier] Checking domain: "${domain}" for TV station patterns`);
    // Known TV station domains with specific locations
    const tvStationLocations: Record<string, PublisherInfo> = {
      'kron4.com': { scope: 'city', location: 'San Francisco, CA' },
      'abc7news.com': { scope: 'regional', location: 'San Francisco Bay Area, CA' },
      'abc7chicago.com': { scope: 'city', location: 'Chicago, IL' },
      'abc7ny.com': { scope: 'city', location: 'New York, NY' },
      'abc7.com': { scope: 'regional', location: 'Los Angeles, CA' },
      'fox5atlanta.com': { scope: 'city', location: 'Atlanta, GA' },
      'fox5ny.com': { scope: 'city', location: 'New York, NY' },
      'fox5dc.com': { scope: 'city', location: 'Washington, DC' },
      'fox26houston.com': { scope: 'city', location: 'Houston, TX' },
      'fox32chicago.com': { scope: 'city', location: 'Chicago, IL' },
      'fox10phoenix.com': { scope: 'city', location: 'Phoenix, AZ' },
      'fox13memphis.com': { scope: 'city', location: 'Memphis, TN' },
      'fox13tampa.com': { scope: 'city', location: 'Tampa, FL' },
      'cbs2.com': { scope: 'city', location: 'New York, NY' },
      'cbschicago.com': { scope: 'city', location: 'Chicago, IL' },
      'cbslocal.com': { scope: 'city', location: 'Local CBS Station' },
      'nbcchicago.com': { scope: 'city', location: 'Chicago, IL' },
      'nbcnewyork.com': { scope: 'city', location: 'New York, NY' },
      'nbclosangeles.com': { scope: 'city', location: 'Los Angeles, CA' },
      'nbcmiami.com': { scope: 'city', location: 'Miami, FL' },
      'nbcbayarea.com': { scope: 'regional', location: 'San Francisco Bay Area, CA' },
      'local10.com': { scope: 'city', location: 'Miami, FL' },
      'wesh.com': { scope: 'city', location: 'Orlando, FL' },
      'wpbf.com': { scope: 'city', location: 'West Palm Beach, FL' },
      'wjxt.com': { scope: 'city', location: 'Jacksonville, FL' },
      'news4jax.com': { scope: 'city', location: 'Jacksonville, FL' },
      'wsbtv.com': { scope: 'city', location: 'Atlanta, GA' },
      'wgntv.com': { scope: 'city', location: 'Chicago, IL' },
      'pix11.com': { scope: 'city', location: 'New York, NY' },
      'ktvu.com': { scope: 'regional', location: 'San Francisco Bay Area, CA' },
      'kpix.com': { scope: 'regional', location: 'San Francisco Bay Area, CA' },
      'abc13.com': { scope: 'city', location: 'Houston, TX' },
      'khou.com': { scope: 'city', location: 'Houston, TX' },
      'click2houston.com': { scope: 'city', location: 'Houston, TX' },
      'ksat.com': { scope: 'city', location: 'San Antonio, TX' },
      'kens5.com': { scope: 'city', location: 'San Antonio, TX' },
      'wfaa.com': { scope: 'city', location: 'Dallas, TX' },
      'nbcdfw.com': { scope: 'regional', location: 'Dallas-Fort Worth, TX' },
      'fox4news.com': { scope: 'regional', location: 'Dallas-Fort Worth, TX' },
      'king5.com': { scope: 'city', location: 'Seattle, WA' },
      'kiro7.com': { scope: 'city', location: 'Seattle, WA' },
      'komonews.com': { scope: 'city', location: 'Seattle, WA' },
      'kgw.com': { scope: 'city', location: 'Portland, OR' },
      'katu.com': { scope: 'city', location: 'Portland, OR' },
      'kmgh.com': { scope: 'city', location: 'Denver, CO' },
      '9news.com': { scope: 'city', location: 'Denver, CO' },
      'kdvr.com': { scope: 'city', location: 'Denver, CO' },
      'ksdk.com': { scope: 'city', location: 'St. Louis, MO' },
      'fox2now.com': { scope: 'city', location: 'St. Louis, MO' },
      'kmov.com': { scope: 'city', location: 'St. Louis, MO' },
      'kcra.com': { scope: 'city', location: 'Sacramento, CA' },
      'abc10.com': { scope: 'city', location: 'Sacramento, CA' },
      'fox40.com': { scope: 'city', location: 'Sacramento, CA' },
      'kxtv.com': { scope: 'city', location: 'Sacramento, CA' },
    };

    // Direct lookup for known TV stations
    if (tvStationLocations[domain]) {
      console.log(`[TV Station Classifier] Found direct match:`, tvStationLocations[domain]);
      return tvStationLocations[domain];
    }

    // Pattern matching for TV station call signs and cities
    const cityPatterns = [
      { pattern: /atlanta/i, location: 'Atlanta, GA' },
      { pattern: /chicago/i, location: 'Chicago, IL' },
      { pattern: /houston/i, location: 'Houston, TX' },
      { pattern: /dallas/i, location: 'Dallas, TX' },
      { pattern: /miami/i, location: 'Miami, FL' },
      { pattern: /tampa/i, location: 'Tampa, FL' },
      { pattern: /orlando/i, location: 'Orlando, FL' },
      { pattern: /jacksonville/i, location: 'Jacksonville, FL' },
      { pattern: /phoenix/i, location: 'Phoenix, AZ' },
      { pattern: /seattle/i, location: 'Seattle, WA' },
      { pattern: /portland/i, location: 'Portland, OR' },
      { pattern: /denver/i, location: 'Denver, CO' },
      { pattern: /detroit/i, location: 'Detroit, MI' },
      { pattern: /cleveland/i, location: 'Cleveland, OH' },
      { pattern: /columbus/i, location: 'Columbus, OH' },
      { pattern: /cincinnati/i, location: 'Cincinnati, OH' },
      { pattern: /milwaukee/i, location: 'Milwaukee, WI' },
      { pattern: /minneapolis/i, location: 'Minneapolis, MN' },
      { pattern: /stlouis/i, location: 'St. Louis, MO' },
      { pattern: /sacramento/i, location: 'Sacramento, CA' },
      { pattern: /sandiego/i, location: 'San Diego, CA' },
      { pattern: /losangeles/i, location: 'Los Angeles, CA' },
      { pattern: /lasvegas/i, location: 'Las Vegas, NV' },
      { pattern: /nashville/i, location: 'Nashville, TN' },
      { pattern: /memphis/i, location: 'Memphis, TN' },
      { pattern: /charlotte/i, location: 'Charlotte, NC' },
      { pattern: /raleigh/i, location: 'Raleigh, NC' },
      { pattern: /richmond/i, location: 'Richmond, VA' },
      { pattern: /baltimore/i, location: 'Baltimore, MD' },
      { pattern: /boston/i, location: 'Boston, MA' },
      { pattern: /philadelphia/i, location: 'Philadelphia, PA' },
      { pattern: /pittsburgh/i, location: 'Pittsburgh, PA' },
    ];

    // Check for city names in domain
    for (const { pattern, location } of cityPatterns) {
      if (pattern.test(domain)) {
        console.log(`[TV Station Classifier] Found city pattern match: ${pattern} → ${location}`);
        return { scope: 'city', location };
      }
    }

    // General TV station pattern check
    const tvPattern = /^(k[a-z]{3}\d*|w[a-z]{3}\d*|fox\d+|abc\d+|nbc\d+|cbs\d+)/;
    if (domain.match(tvPattern)) {
      console.log(`[TV Station Classifier] Matched general TV pattern for: ${domain}`);
      // Try to extract location from call letters or domain parts
      const locationHint = this.extractLocationFromCallSign(domain);
      const result = { scope: 'city' as PublisherScope, location: locationHint || 'Local TV Station' };
      console.log(`[TV Station Classifier] General TV result:`, result);
      return result;
    }

    return null;
  }

  private static extractLocationFromCallSign(domain: string): string | null {
    // Map call sign prefixes to general regions (simplified)
    const callSignRegions: Record<string, string> = {
      'k': 'Western US',
      'w': 'Eastern US',
    };

    // Extract first letter for rough geographic indication
    const firstLetter = domain.charAt(0).toLowerCase();
    if (callSignRegions[firstLetter]) {
      return `${callSignRegions[firstLetter]} TV Station`;
    }

    return null;
  }
}