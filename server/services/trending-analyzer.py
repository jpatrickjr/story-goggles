import re
from typing import List, Optional, Dict, Tuple
from datetime import datetime, date, timedelta
from dataclasses import dataclass
from urllib.parse import urlparse, parse_qs
from collections import defaultdict, Counter
import string

import nltk
from nltk.sentiment import SentimentIntensityAnalyzer
from slugify import slugify


@dataclass
class TrendingItem:
    title: str
    key: str
    mentions: int
    latest_date: Optional[date]
    avg_sentiment: Optional[float]
    heat_score: float
    sources: List[str]
    explain_why: str
    original_lines: List[str]


@dataclass
class AnalyzeResponse:
    items: List[TrendingItem]
    summary: Dict[str, any]


class TrendingAnalyzer:
    def __init__(self):
        try:
            self.sentiment_analyzer = SentimentIntensityAnalyzer()
        except LookupError:
            # VADER not available, will skip sentiment analysis
            self.sentiment_analyzer = None
        
        # Common stop words for tag cloud
        self.stop_words = {
            'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 
            'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
            'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
            'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these',
            'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him',
            'her', 'us', 'them', 'my', 'your', 'his', 'her', 'its', 'our', 'their'
        }
    
    def normalize_url(self, url: str) -> Tuple[str, str]:
        """Extract clean title from URL and return domain"""
        try:
            parsed = urlparse(url)
            domain = parsed.netloc.lower()
            
            # Remove tracking parameters
            clean_path = parsed.path
            
            # Extract title from URL path
            path_parts = [part for part in clean_path.split('/') if part]
            if path_parts:
                # Use the last meaningful part as title
                title_candidate = path_parts[-1]
                # Remove file extensions
                title_candidate = re.sub(r'\.(html|php|aspx|jsp)$', '', title_candidate)
                # Replace dashes/underscores with spaces
                title_candidate = re.sub(r'[-_]+', ' ', title_candidate)
                # Clean up
                title_candidate = title_candidate.strip()
                if title_candidate:
                    return title_candidate, domain
            
            # Fallback to domain
            return domain, domain
            
        except Exception:
            return url, ""
    
    def extract_title_from_line(self, line: str, line_type: str) -> Tuple[str, str, List[date]]:
        """Extract title, source, and dates from a line"""
        sources = []
        dates = []
        
        # Check if line looks like URL
        if line_type == 'url' or (line_type == 'mixed' and self._looks_like_url(line)):
            title, domain = self.normalize_url(line)
            if domain:
                sources.append(domain)
        else:
            # Handle headline/snippet format
            title = line
            
            # Look for common separators that might indicate source
            if ' – ' in line:
                parts = line.split(' – ')
                title = parts[0].strip()
                if len(parts) > 1:
                    source_candidate = parts[-1].strip()
                    if self._looks_like_source(source_candidate):
                        sources.append(source_candidate)
            elif ' | ' in line:
                parts = line.split(' | ')
                title = parts[0].strip()
                if len(parts) > 1:
                    source_candidate = parts[-1].strip()
                    if self._looks_like_source(source_candidate):
                        sources.append(source_candidate)
        
        # Extract dates from the line
        dates = self._extract_dates_from_text(line)
        
        return title, sources[0] if sources else "", dates
    
    def _looks_like_url(self, text: str) -> bool:
        """Check if text looks like a URL"""
        return bool(re.match(r'https?://', text.strip()))
    
    def _looks_like_source(self, text: str) -> bool:
        """Check if text looks like a news source"""
        # Simple heuristic: short text, contains common news words or domains
        if len(text.split()) > 5:
            return False
        
        news_indicators = ['news', 'times', 'post', 'herald', 'journal', 'tribune', 
                          'gazette', 'chronicle', 'today', 'daily', 'weekly', 'com', 'org']
        text_lower = text.lower()
        return any(indicator in text_lower for indicator in news_indicators)
    
    def _extract_dates_from_text(self, text: str) -> List[date]:
        """Extract dates from text using regex patterns"""
        dates = []
        
        # Date patterns
        patterns = [
            r'\b\d{4}-\d{1,2}-\d{1,2}\b',
            r'\b\d{1,2}[-/]\d{1,2}[-/]\d{4}\b',
            r'\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2},? \d{4}\b',
            r'\b\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{4}\b',
        ]
        
        for pattern in patterns:
            matches = re.finditer(pattern, text, re.IGNORECASE)
            for match in matches:
                try:
                    from dateutil import parser as date_parser
                    parsed_date = date_parser.parse(match.group(), fuzzy=True).date()
                    dates.append(parsed_date)
                except (ValueError, TypeError):
                    continue
        
        return dates
    
    def create_title_key(self, title: str) -> str:
        """Create normalized key for deduplication"""
        # Remove punctuation and extra whitespace
        cleaned = re.sub(r'[^\w\s]', ' ', title.lower())
        cleaned = re.sub(r'\s+', ' ', cleaned).strip()
        return slugify(cleaned, separator='_')
    
    def calculate_sentiment(self, text: str) -> Optional[float]:
        """Calculate sentiment score using VADER"""
        if not self.sentiment_analyzer:
            return None
        
        try:
            scores = self.sentiment_analyzer.polarity_scores(text)
            return scores['compound']
        except Exception:
            return None
    
    def calculate_recency_weight(self, latest_date: Optional[date]) -> float:
        """Calculate recency weight based on date"""
        if not latest_date:
            return 0.5  # Default for unknown dates
        
        today = date.today()
        days_diff = (today - latest_date).days
        
        if days_diff <= 14:
            return 1.0
        elif days_diff <= 30:
            return 0.7
        else:
            return 0.4
    
    def calculate_heat_score(self, frequency: int, max_frequency: int, 
                           recency_weight: float, sentiment_score: Optional[float]) -> float:
        """Calculate heat score (0-100)"""
        # Frequency component (60%)
        freq_component = 60 * (frequency / max_frequency if max_frequency > 0 else 0)
        
        # Recency component (25%)
        recency_component = 25 * recency_weight
        
        # Sentiment component (15%)
        if sentiment_score is not None:
            # Map -1..1 to 0..1
            sentiment_weight = (sentiment_score + 1) / 2
        else:
            sentiment_weight = 0.5  # Neutral
        
        sentiment_component = 15 * sentiment_weight
        
        return round(freq_component + recency_component + sentiment_component, 1)
    
    def generate_explain_why(self, item_data: Dict, avg_sentiment: Optional[float]) -> str:
        """Generate explain-why text"""
        mentions = item_data['mentions']
        latest_date = item_data['latest_date']
        
        explain = f"Mentioned {mentions}× across your list"
        
        if latest_date:
            explain += f"; newest date: {latest_date.strftime('%Y-%m-%d')}"
        
        if avg_sentiment is not None:
            sentiment_desc = "positive" if avg_sentiment > 0.1 else "negative" if avg_sentiment < -0.1 else "neutral"
            explain += f"; avg sentiment: {sentiment_desc} ({avg_sentiment:+.2f})"
        
        return explain + "."
    
    def create_tag_cloud_data(self, items: List[TrendingItem]) -> List[Tuple[str, int]]:
        """Create tag cloud data from titles"""
        words = []
        
        for item in items:
            # Extract words from title
            title_words = re.findall(r'\b[a-zA-Z]+\b', item.title.lower())
            title_words = [word for word in title_words 
                          if len(word) > 2 and word not in self.stop_words]
            words.extend(title_words)
        
        # Count words and return top ones
        word_counts = Counter(words)
        return word_counts.most_common(20)
    
    def analyze(self, lines: List[str], line_type: str = 'mixed') -> AnalyzeResponse:
        """Main analysis function"""
        if not lines:
            return AnalyzeResponse(items=[], summary={})
        
        # Step 1: Parse and normalize lines
        items_data = defaultdict(lambda: {
            'titles': [],
            'sources': set(),
            'dates': [],
            'sentiments': [],
            'original_lines': []
        })
        
        for line in lines:
            if not line.strip():
                continue
                
            title, source, dates = self.extract_title_from_line(line, line_type)
            if not title:
                continue
            
            key = self.create_title_key(title)
            
            items_data[key]['titles'].append(title)
            items_data[key]['original_lines'].append(line)
            
            if source:
                items_data[key]['sources'].add(source)
            
            if dates:
                items_data[key]['dates'].extend(dates)
            
            # Calculate sentiment for this line
            sentiment = self.calculate_sentiment(line)
            if sentiment is not None:
                items_data[key]['sentiments'].append(sentiment)
        
        # Step 2: Process items and calculate scores
        trending_items = []
        max_frequency = max(len(data['titles']) for data in items_data.values()) if items_data else 1
        
        for key, data in items_data.items():
            # Use most common title variant
            title_counter = Counter(data['titles'])
            most_common_title = title_counter.most_common(1)[0][0]
            
            mentions = len(data['titles'])
            latest_date = max(data['dates']) if data['dates'] else None
            
            # Average sentiment
            avg_sentiment = None
            if data['sentiments']:
                avg_sentiment = sum(data['sentiments']) / len(data['sentiments'])
            
            # Calculate scores
            recency_weight = self.calculate_recency_weight(latest_date)
            heat_score = self.calculate_heat_score(mentions, max_frequency, recency_weight, avg_sentiment)
            
            # Generate explanation
            explain_why = self.generate_explain_why({
                'mentions': mentions,
                'latest_date': latest_date
            }, avg_sentiment)
            
            trending_item = TrendingItem(
                title=most_common_title,
                key=key,
                mentions=mentions,
                latest_date=latest_date,
                avg_sentiment=avg_sentiment,
                heat_score=heat_score,
                sources=list(data['sources']),
                explain_why=explain_why,
                original_lines=data['original_lines']
            )
            
            trending_items.append(trending_item)
        
        # Step 3: Sort by heat score, then by mentions
        trending_items.sort(key=lambda x: (x.heat_score, x.mentions), reverse=True)
        
        # Step 4: Generate summary
        date_range = ""
        all_dates = []
        for data in items_data.values():
            all_dates.extend(data['dates'])
        
        if all_dates:
            min_date = min(all_dates)
            max_date = max(all_dates)
            date_range = f"{min_date.strftime('%Y-%m-%d')}..{max_date.strftime('%Y-%m-%d')}"
        
        tag_cloud = self.create_tag_cloud_data(trending_items)
        
        summary = {
            "total_inputs": len(lines),
            "unique_titles": len(trending_items),
            "time_window": date_range or "No dates found",
            "top_tags": tag_cloud[:10]
        }
        
        return AnalyzeResponse(items=trending_items, summary=summary)