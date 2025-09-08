import { InsertFramework, InsertGlossaryTerm, InsertPlaybook, InsertQuiz } from "@shared/schema";

export const frameworksData: InsertFramework[] = [
  {
    slug: "kpi-snapshot",
    name: "KPI Snapshot",
    category: "Executive",
    whenToUse: "When executives need a quick overview of key performance indicators and social listening metrics for board meetings or quarterly reviews.",
    structure: `# KPI Snapshot Report
## Executive Summary
Quick overview of performance against objectives

## Key Performance Indicators
### Volume & Reach Metrics
- Total mentions (vs previous period)
- Reach and impressions
- Share of voice vs competitors

### Sentiment & Engagement
- Overall sentiment score
- Engagement rate trends
- Crisis indicators

### Strategic Insights
- Top 3 findings
- Recommended actions
- Risk assessments

## Appendix
Supporting data and methodology`,
    exampleUse: "A social media manager presents monthly KPIs to the CMO, showing 15% increase in positive sentiment and identifying emerging customer concerns about product delivery times.",
    tags: ["executive", "reporting", "metrics", "kpi"]
  },
  {
    slug: "sir-exec",
    name: "Strategy → Insights → Recommendations",
    category: "Executive", 
    whenToUse: "For executive presentations that need clear strategic context, data-driven insights, and actionable recommendations with business impact.",
    structure: `# Executive Brief: [Topic]
## Strategic Context
Current business objectives and market position

## Key Insights
### Primary Finding #1
Data and evidence supporting this insight

### Primary Finding #2
Data and evidence supporting this insight

### Primary Finding #3
Data and evidence supporting this insight

## Recommendations
### Immediate Actions (0-30 days)
- Specific, measurable actions
- Resource requirements
- Success metrics

### Strategic Initiatives (30-90 days)
- Longer-term strategic moves
- Investment needs
- Expected outcomes

## Risk Assessment
Potential challenges and mitigation strategies`,
    exampleUse: "CMO uses this framework to present social listening insights about customer experience issues, leading to a $500K investment in customer service improvements.",
    tags: ["executive", "strategy", "recommendations", "business-impact"]
  },
  {
    slug: "swot-listening",
    name: "SWOT Listening",
    category: "Analytical",
    whenToUse: "When analyzing competitive landscape, internal capabilities, market opportunities, and external threats through social listening data.",
    structure: `# SWOT Analysis: Social Listening Insights
## Strengths
### What customers praise about us
- Top positive sentiment drivers
- Competitive advantages mentioned
- Brand differentiators

### Internal capabilities reflected online
- Product/service strengths
- Team and culture mentions
- Innovation recognition

## Weaknesses
### Customer pain points and complaints
- Recurring negative themes
- Service gaps identified
- Product limitations mentioned

### Areas for improvement
- Competitive disadvantages
- Process issues surfaced
- Missing features requested

## Opportunities
### Market trends and demands
- Emerging customer needs
- Underserved segments
- Trending topics alignment

### Partnership and collaboration potential
- Influencer opportunities
- Brand partnership mentions
- Industry collaboration possibilities

## Threats
### Competitive pressures
- Competitor advantages highlighted
- Market share risks
- Price pressure indicators

### External risks
- Regulatory concerns mentioned
- Industry disruption signals
- Economic impact indicators`,
    exampleUse: "A strategy team identifies through social listening that customers view their mobile app as innovative (Strength) but complain about slow customer service (Weakness), revealing opportunity to leverage app success while addressing service gaps.",
    tags: ["competitive-analysis", "strategic-planning", "swot", "market-research"]
  },
  {
    slug: "5w",
    name: "5W (Who/What/Where/When/Why)",
    category: "Analytical",
    whenToUse: "For comprehensive analysis of social media campaigns, crisis situations, or trending topics that need systematic investigation.",
    structure: `# 5W Analysis: [Topic/Campaign/Crisis]
## Who
### Primary Actors
- Key individuals driving conversation
- Influencers and thought leaders
- Customer segments participating

### Stakeholder Mapping
- Supporters vs detractors
- Neutral participants
- Decision makers involved

## What
### Content Analysis
- Main messages and themes
- Types of content shared
- Claims and statements made

### Actions and Events
- Specific incidents or announcements
- Customer behaviors observed
- Brand responses and reactions

## Where
### Platform Distribution
- Primary platforms for conversation
- Geographic spread
- Channel-specific insights

### Context and Environment
- Industry events or conferences
- Market conditions
- Competitive landscape

## When
### Timeline Analysis
- Peak activity periods
- Sequence of events
- Seasonal or cyclical patterns

### Timing Insights
- Response time analysis
- Trend lifecycle stages
- Optimal engagement windows

## Why
### Motivations and Drivers
- Root causes of sentiment
- Customer needs expressed
- Underlying concerns or excitement

### Impact and Implications
- Business impact assessment
- Strategic significance
- Long-term considerations`,
    exampleUse: "During a product launch crisis, a team uses 5W analysis to discover WHO (tech reviewers) were upset about WHAT (battery issues) on WHERE (Twitter and YouTube) WHEN (within 48 hours of launch) because WHY (early units had manufacturing defects).",
    tags: ["investigation", "crisis-analysis", "systematic", "comprehensive"]
  },
  {
    slug: "mece",
    name: "MECE Breakdown",
    category: "Analytical",
    whenToUse: "When analyzing complex social listening data that needs to be organized into mutually exclusive and collectively exhaustive categories.",
    structure: `# MECE Analysis: [Topic]
## Category Framework
Define the primary categorization approach (by platform, audience, sentiment, topic, etc.)

## Mutually Exclusive Categories
### Category A: [Name]
- Definition and scope
- Key findings
- Volume and metrics
- Representative examples

### Category B: [Name]
- Definition and scope
- Key findings
- Volume and metrics
- Representative examples

### Category C: [Name]
- Definition and scope
- Key findings
- Volume and metrics
- Representative examples

## Cross-Category Analysis
### Overlaps and Connections
- Common themes across categories
- Interaction effects
- Interdependencies

### Gaps and Missing Elements
- Uncategorized mentions
- Data collection limitations
- Areas needing deeper investigation

## Synthesis and Insights
### Collective Findings
- Overall patterns and trends
- Weighted importance of categories
- Strategic implications

### Prioritization Matrix
- Impact vs effort analysis
- Resource allocation recommendations
- Next steps by category`,
    exampleUse: "A brand analyzes customer complaints using MECE: Product Issues (45%), Service Problems (30%), and Billing Concerns (25%), ensuring no overlap and complete coverage of all negative sentiment drivers.",
    tags: ["framework", "categorization", "systematic", "consulting"]
  },
  {
    slug: "peso",
    name: "PESO Model",
    category: "Marketing",
    whenToUse: "When analyzing or planning content strategy across Paid, Earned, Shared, and Owned media channels using social listening insights.",
    structure: `# PESO Analysis: [Campaign/Brand]
## Paid Media Insights
### Performance Analysis
- Paid content engagement rates
- Ad mention sentiment
- ROI indicators from social listening

### Opportunities
- Paid placement recommendations
- Influencer partnership potential
- Sponsored content performance

## Earned Media Insights
### Organic Coverage
- Media outlet mentions
- Journalist engagement
- PR campaign effectiveness

### Third-Party Validation
- Customer reviews and testimonials
- Industry expert opinions
- Award recognition and mentions

## Shared Media Insights
### Social Platform Performance
- Platform-specific engagement
- User-generated content analysis
- Community growth and health

### Viral Content Analysis
- Share-worthy content characteristics
- Social amplification patterns
- Hashtag performance

## Owned Media Insights
### Content Performance
- Website and blog mention analysis
- Email campaign social response
- Newsletter and content engagement

### Brand Channel Effectiveness
- Official account performance
- Content strategy alignment
- Channel optimization opportunities

## Cross-Channel Synthesis
### Integration Opportunities
- Content repurposing potential
- Cross-channel campaign coordination
- Resource allocation optimization

### Strategic Recommendations
- Channel mix optimization
- Budget reallocation suggestions
- Content strategy refinements`,
    exampleUse: "A marketing team uses PESO analysis to discover their Owned content performs well on LinkedIn (professional audience) while Shared content thrives on TikTok (younger demographics), leading to platform-specific content strategies.",
    tags: ["marketing", "content-strategy", "channel-analysis", "peso"]
  },
  {
    slug: "aida",
    name: "AIDA Funnel",
    category: "Marketing",
    whenToUse: "When analyzing customer journey stages through social listening data to optimize marketing funnel performance and content strategy.",
    structure: `# AIDA Funnel Analysis: [Brand/Campaign]
## Attention Stage
### Awareness Metrics
- Brand mention volume and reach
- Share of voice in category
- New audience acquisition indicators

### Content Analysis
- Attention-grabbing content performance
- Discovery channel analysis
- First-touch attribution insights

### Opportunities
- Awareness gap identification
- Untapped audience segments
- Attention-driving content recommendations

## Interest Stage
### Engagement Indicators
- Follow-up questions and comments
- Content sharing and saves
- Research behavior patterns

### Topic Performance
- Interest-driving topics and themes
- Educational content effectiveness
- Comparison shopping mentions

### Optimization Areas
- Interest nurturing content gaps
- Engagement improvement opportunities
- Educational resource needs

## Desire Stage
### Intent Signals
- Purchase consideration indicators
- Positive sentiment toward features/benefits
- Comparison and evaluation discussions

### Influence Factors
- Decision-driving factors mentioned
- Peer recommendations and reviews
- Emotional connection indicators

### Conversion Barriers
- Hesitation points identified
- Competitive considerations
- Price and value concerns

## Action Stage
### Conversion Indicators
- Purchase announcements and reviews
- Referral and recommendation behavior
- Repeat purchase signals

### Post-Purchase Analysis
- Customer satisfaction expressions
- Support interaction outcomes
- Loyalty and advocacy development

## Funnel Optimization
### Stage Transition Analysis
- Drop-off point identification
- Conversion rate insights
- Content effectiveness by stage

### Strategic Recommendations
- Stage-specific content strategies
- Funnel improvement opportunities
- Resource allocation optimization`,
    exampleUse: "An e-commerce brand discovers through AIDA analysis that customers show high Attention and Interest but low Desire, leading them to create more benefit-focused content and customer testimonials to bridge the gap.",
    tags: ["marketing-funnel", "customer-journey", "conversion", "aida"]
  },
  {
    slug: "crisis-timeline",
    name: "Crisis Monitoring Timeline",
    category: "Crisis",
    whenToUse: "During active crisis situations or when analyzing past crises to understand development patterns and response effectiveness.",
    structure: `# Crisis Timeline Analysis: [Crisis Name]
## Pre-Crisis Baseline
### Normal State Metrics
- Baseline mention volume
- Typical sentiment distribution
- Standard engagement patterns

### Early Warning Indicators
- Initial concern signals
- Rumor or speculation mentions
- Stakeholder mood shifts

## Crisis Emergence (First 2 Hours)
### Initial Detection
- First mentions and sources
- Amplification patterns
- Initial sentiment breakdown

### Rapid Assessment
- Scale and scope indicators
- Key influencer involvement
- Geographic spread

## Crisis Escalation (Hours 2-24)
### Volume Surge Analysis
- Mention volume trajectory
- Peak activity periods
- Platform-specific growth

### Narrative Development
- Emerging storylines
- Fact vs speculation ratio
- Misinformation identification

### Stakeholder Response
- Media outlet coverage
- Influencer positions
- Customer sentiment evolution

## Crisis Peak (Days 1-3)
### Maximum Impact Assessment
- Peak volume and reach
- Worst sentiment periods
- Highest-risk narratives

### Response Effectiveness
- Official statement performance
- Response sentiment analysis
- Narrative control attempts

## Crisis Recovery (Days 3-30)
### Decline Patterns
- Volume reduction trajectory
- Sentiment improvement indicators
- Attention shift signals

### Recovery Initiatives
- Rebuilding effort effectiveness
- Positive story emergence
- Stakeholder re-engagement

## Post-Crisis Analysis (30+ Days)
### Long-term Impact
- Baseline shift assessment
- Reputation score changes
- Relationship damage evaluation

### Lessons Learned
- Response effectiveness review
- Process improvement needs
- Preparedness enhancement opportunities`,
    exampleUse: "A tech company tracks a data breach crisis from initial security researcher tweets through media coverage peak to long-term trust rebuilding efforts, identifying optimal response timing and messaging strategies.",
    tags: ["crisis-management", "timeline", "monitoring", "reputation"]
  },
  {
    slug: "event-tracker",
    name: "Event Tracker",
    category: "Marketing",
    whenToUse: "When monitoring social listening around specific events like product launches, conferences, campaigns, or industry happenings.",
    structure: `# Event Monitoring Report: [Event Name]
## Pre-Event Intelligence
### Anticipation Analysis
- Pre-event mention volume
- Expectation sentiment
- Competitor activity

### Baseline Establishment
- Normal mention patterns
- Audience engagement levels
- Key topic benchmarks

## Live Event Monitoring
### Real-Time Metrics
- Mention volume by hour
- Engagement rate tracking
- Hashtag performance

### Content Performance
- Top-performing posts
- Most-shared content
- Viral moment identification

### Sentiment Tracking
- Real-time sentiment shifts
- Reaction to specific moments
- Positive vs negative drivers

## Key Moment Analysis
### Peak Activity Periods
- Highest engagement times
- Triggering events or announcements
- Speaker or presentation impact

### Trending Topics
- Emerging conversation themes
- Unexpected trend development
- Competitive comparison points

## Audience Analysis
### Participant Demographics
- Attendee vs virtual audience
- Geographic distribution
- Professional background insights

### Influencer Engagement
- Key influencer participation
- Thought leader reactions
- Media representative activity

## Post-Event Assessment
### Sustained Conversation
- Post-event mention persistence
- Long-term engagement indicators
- Follow-up content performance

### Impact Measurement
- Event ROI indicators
- Brand awareness lift
- Lead generation signals

## Competitive Intelligence
### Competitor Performance
- Relative share of voice
- Competitive announcement impact
- Audience sentiment comparison

### Market Insights
- Industry trend emergence
- Customer need identification
- Partnership opportunity signals

## Strategic Recommendations
### Immediate Actions
- Follow-up content opportunities
- Relationship building priorities
- Issue response needs

### Future Event Planning
- Success factor replication
- Improvement area identification
- Resource allocation optimization`,
    exampleUse: "A software company monitors their product launch event, discovering that the AI demo generated 3x more social engagement than pricing announcements, informing future event content prioritization.",
    tags: ["event-monitoring", "launch-tracking", "real-time", "marketing"]
  },
  {
    slug: "narrative-arc", 
    name: "Narrative Arc",
    category: "Narrative",
    whenToUse: "When analyzing how stories develop and evolve across social media, tracking narrative changes over time for strategic storytelling.",
    structure: `# Narrative Arc Analysis: [Story/Topic]
## Story Setup
### Initial Context
- Background and setting
- Key players introduction
- Initial stakes and expectations

### Baseline Narrative
- Original story framing
- Initial audience reception
- Starting sentiment and themes

## Rising Action
### Narrative Development
- Story complication emergence
- Conflict or tension introduction
- Stakeholder position evolution

### Momentum Building
- Engagement escalation patterns
- Supporting detail emergence
- Audience investment growth

### Plot Twists
- Unexpected development identification
- Narrative direction changes
- New information impact

## Climax
### Peak Moment Identification
- Maximum engagement point
- Highest emotional intensity
- Critical decision or revelation

### Narrative Convergence
- Multiple storyline intersection
- Stakeholder alignment or conflict
- Resolution pressure points

## Falling Action
### Immediate Aftermath
- Initial reaction processing
- Narrative consequence discussion
- Stakeholder response analysis

### Resolution Development
- Conclusion emergence
- Conflict resolution attempts
- Outcome acceptance patterns

## Denouement
### Final Resolution
- Story conclusion acceptance
- Long-term narrative settlement
- New baseline establishment

### Lasting Impact
- Changed perceptions
- Relationship alterations
- Future story implications

## Narrative Themes
### Core Messages
- Central theme identification
- Moral or lesson emergence
- Universal element recognition

### Character Development
- Stakeholder evolution tracking
- Hero/villain role assignments
- Reputation transformation

## Strategic Insights
### Storytelling Effectiveness
- Narrative engagement drivers
- Emotional connection points
- Persuasion mechanism analysis

### Future Narrative Opportunities
- Story continuation potential
- Related narrative development
- Preemptive story positioning`,
    exampleUse: "A brand tracks how a customer service failure story evolves from initial complaint through viral spread to eventual resolution, learning how to better manage narrative development in future situations.",
    tags: ["storytelling", "narrative-analysis", "story-development", "brand-narrative"]
  },
  {
    slug: "minto",
    name: "Minto Pyramid",
    category: "Executive",
    whenToUse: "When presenting complex social listening insights to executives using structured, logic-driven communication that leads with conclusions.",
    structure: `# Executive Brief: [Topic]
## Main Conclusion
Clear, single recommendation or key finding

## Supporting Arguments
### Primary Reason #1
- Key data point
- Supporting evidence
- Implication for business

### Primary Reason #2
- Key data point
- Supporting evidence  
- Implication for business

### Primary Reason #3
- Key data point
- Supporting evidence
- Implication for business

## Detailed Evidence
### Supporting Data for Reason #1
- Specific metrics and trends
- Comparative analysis
- Statistical significance

### Supporting Data for Reason #2
- Specific metrics and trends
- Comparative analysis
- Statistical significance

### Supporting Data for Reason #3
- Specific metrics and trends
- Comparative analysis
- Statistical significance

## Implementation
### Immediate Actions Required
- Specific steps with timelines
- Resource requirements
- Success metrics

### Risk Mitigation
- Potential challenges
- Contingency plans
- Monitoring requirements

## Appendix
### Methodology
- Data collection approach
- Analysis techniques used
- Limitations and assumptions

### Raw Data
- Supporting charts and graphs
- Detailed metrics
- Additional context`,
    exampleUse: "A director presents to the CEO: 'We should increase customer service investment' supported by three reasons: 23% of mentions are service complaints, competitor advantage in this area, and potential $2M revenue impact.",
    tags: ["executive-communication", "structured-thinking", "presentation", "minto"]
  }
];

export const glossaryData: InsertGlossaryTerm[] = [
  {
    term: "Sentiment Score",
    definition: "A numerical measure indicating the emotional tone of social media mentions, typically ranging from negative (-1) to positive (+1) or on percentage scales.",
    example: "A sentiment score of 0.7 indicates that 70% of mentions about the brand carry positive emotional tone.",
    category: "Metrics",
    related: ["Sentiment Analysis", "Emotion Detection", "Brand Health"],
    aka: ["Sentiment Rating", "Emotion Score"]
  },
  {
    term: "Share of Voice",
    definition: "The percentage of total conversation within a category or topic that mentions a specific brand, compared to competitors.",
    example: "If there are 10,000 mentions about smartphones and Apple gets 2,300, their share of voice is 23%.",
    category: "Metrics",
    related: ["Market Share", "Brand Awareness", "Competitive Analysis"],
    aka: ["SOV", "Voice Share"]
  },
  {
    term: "Reach",
    definition: "The total number of unique users who could potentially see a piece of content, based on follower counts and sharing patterns.",
    example: "A tweet from an influencer with 50K followers that gets retweeted by 10 accounts with 5K followers each has a potential reach of 100K.",
    category: "Metrics",
    related: ["Impressions", "Engagement", "Amplification"],
    aka: ["Potential Reach", "Audience Size"]
  },
  {
    term: "Impressions",
    definition: "The total number of times content is displayed, regardless of whether it's clicked or engaged with.",
    example: "A Facebook post shown 1,000 times in news feeds generates 1,000 impressions, even if only 50 people actually read it.",
    category: "Metrics", 
    related: ["Reach", "Views", "Exposure"],
    aka: ["Views", "Displays"]
  },
  {
    term: "Engagement Rate",
    definition: "The percentage of people who interact with content through likes, comments, shares, or clicks, relative to total reach or impressions.",
    example: "If a post reaches 1,000 people and gets 50 interactions, the engagement rate is 5%.",
    category: "Metrics",
    related: ["Interaction Rate", "Social Engagement", "Content Performance"],
    aka: ["Interaction Rate", "Social Engagement Rate"]
  },
  {
    term: "Virality",
    definition: "The measure of how quickly and widely content spreads across social networks, often calculated as shares per impression.",
    example: "A video with a virality coefficient of 1.5 means each person who sees it shares it to 1.5 additional people on average.",
    category: "Metrics",
    related: ["Viral Coefficient", "Amplification", "Organic Reach"],
    aka: ["Viral Coefficient", "Spread Rate"]
  },
  {
    term: "Entity",
    definition: "A specific person, place, organization, product, or concept identified and tracked in social listening data.",
    example: "In the sentence 'I love my iPhone from Apple,' both 'iPhone' and 'Apple' are entities being tracked.",
    category: "Analysis",
    related: ["Named Entity Recognition", "Topic Modeling", "Content Analysis"],
    aka: ["Named Entity", "Subject"]
  },
  {
    term: "Topic Clustering",
    definition: "The process of grouping related social media mentions into thematic categories based on content similarity.",
    example: "Customer service complaints might cluster into 'wait times,' 'staff attitude,' and 'resolution effectiveness' topics.",
    category: "Analysis",
    related: ["Content Categorization", "Theme Analysis", "Text Mining"],
    aka: ["Content Clustering", "Theme Grouping"]
  },
  {
    term: "Boolean Operator",
    definition: "Logical connectors (AND, OR, NOT) used to create precise search queries in social listening tools.",
    example: "The query 'iPhone AND (battery OR charging) NOT android' finds mentions of iPhone battery or charging issues while excluding Android discussions.",
    category: "Search",
    related: ["Query Building", "Search Logic", "Keyword Strategy"],
    aka: ["Logical Operator", "Search Operator"]
  },
  {
    term: "Precision",
    definition: "The percentage of retrieved mentions that are actually relevant to your search query or brand.",
    example: "If a search returns 100 mentions and 85 are actually about your brand, the precision is 85%.",
    category: "Metrics",
    related: ["Recall", "Accuracy", "Data Quality"],
    aka: ["Relevance Rate", "Accuracy"]
  },
  {
    term: "Recall",
    definition: "The percentage of all relevant mentions that your search successfully captures from the total available.",
    example: "If there are 200 actual mentions of your brand online and your tool captures 150, your recall is 75%.",
    category: "Metrics",
    related: ["Precision", "Coverage", "Data Completeness"],
    aka: ["Coverage Rate", "Capture Rate"]
  },
  {
    term: "Baseline",
    definition: "The normal level of mentions, sentiment, or engagement for a brand during typical periods, used for comparison.",
    example: "If a brand normally receives 500 mentions per day with 60% positive sentiment, this becomes the baseline for detecting changes.",
    category: "Analysis",
    related: ["Benchmark", "Normal State", "Comparative Analysis"],
    aka: ["Benchmark", "Normal Level"]
  },
  {
    term: "Spike Detection",
    definition: "The identification of unusual increases in mention volume, engagement, or sentiment that exceed normal baseline levels.",
    example: "A brand's daily mentions jump from 500 to 2,000 due to a viral TikTok video, triggering spike detection alerts.",
    category: "Monitoring",
    related: ["Anomaly Detection", "Alert System", "Real-time Monitoring"],
    aka: ["Anomaly Detection", "Volume Alert"]
  },
  {
    term: "Influencer",
    definition: "A social media user with significant followers and engagement who can impact opinions and behaviors within their network.",
    example: "A beauty influencer with 100K followers reviewing a skincare product can drive significant brand awareness and sales.",
    category: "Stakeholders",
    related: ["KOL", "Brand Ambassador", "Thought Leader"],
    aka: ["Content Creator", "Social Media Personality"]
  },
  {
    term: "KOL",
    definition: "Key Opinion Leader - an individual whose expertise and opinions significantly influence others' decisions within a specific industry or topic.",
    example: "A cardiologist whose medical advice on Twitter influences thousands of healthcare professionals and patients.",
    category: "Stakeholders",
    related: ["Influencer", "Thought Leader", "Expert"],
    aka: ["Key Opinion Leader", "Industry Expert"]
  },
  {
    term: "Hashtag Performance",
    definition: "Metrics measuring the effectiveness of hashtags in terms of reach, engagement, and conversation participation.",
    example: "The hashtag #SustainableFashion generated 10K uses, 2M impressions, and 15% engagement rate during the campaign.",
    category: "Metrics",
    related: ["Hashtag Analysis", "Social Campaigns", "Content Tagging"],
    aka: ["Hashtag Analytics", "Tag Performance"]
  },
  {
    term: "User-Generated Content",
    definition: "Content created by customers or users featuring or discussing a brand, often more trusted than brand-created content.",
    example: "Customers posting photos of themselves wearing a brand's clothing on Instagram, tagged with the brand's hashtag.",
    category: "Content",
    related: ["UGC", "Customer Content", "Authentic Content"],
    aka: ["UGC", "Customer Content", "Organic Content"]
  },
  {
    term: "Crisis Threshold",
    definition: "Predetermined levels of negative mentions, sentiment drops, or volume spikes that trigger crisis management protocols.",
    example: "A threshold set at 150% normal volume plus 40% negative sentiment activates the company's crisis response team.",
    category: "Crisis Management",
    related: ["Alert System", "Crisis Management", "Risk Monitoring"],
    aka: ["Alert Threshold", "Crisis Trigger"]
  },
  {
    term: "Competitor Benchmarking",
    definition: "Comparing your brand's social listening metrics against competitors to understand relative market position.",
    example: "Brand A has 30% share of voice vs Brand B's 45%, indicating competitive positioning opportunities.",
    category: "Competitive Analysis",
    related: ["Competitive Intelligence", "Market Analysis", "Share of Voice"],
    aka: ["Competitive Analysis", "Market Comparison"]
  },
  {
    term: "Attribution",
    definition: "The process of connecting social media mentions or engagement to specific marketing campaigns, content, or business outcomes.",
    example: "Tracking that 30% of website traffic from social media came from users who engaged with the brand's Twitter content.",
    category: "Analytics",
    related: ["Campaign Tracking", "ROI Measurement", "Conversion Attribution"],
    aka: ["Campaign Attribution", "Source Tracking"]
  },
  {
    term: "Geographic Heat Map",
    definition: "Visual representation showing the geographic distribution and intensity of social media mentions or sentiment.",
    example: "A heat map reveals that negative sentiment about a product is concentrated in the Northeast region, indicating a regional issue.",
    category: "Visualization",
    related: ["Geographic Analysis", "Location Intelligence", "Regional Insights"],
    aka: ["Location Map", "Geographic Distribution"]
  },
  {
    term: "Conversation Thread",
    definition: "A connected series of social media posts and replies that form a coherent discussion about a topic or brand.",
    example: "A customer complaint on Twitter that generates 20 replies from other customers sharing similar experiences.",
    category: "Content",
    related: ["Discussion Analysis", "Thread Tracking", "Conversation Flow"],
    aka: ["Discussion Thread", "Conversation Chain"]
  },
  {
    term: "Amplification Rate",
    definition: "The rate at which content is shared, retweeted, or reposted compared to its original reach or impressions.",
    example: "A post with 1,000 views that gets shared 100 times has a 10% amplification rate.",
    category: "Metrics",
    related: ["Share Rate", "Virality", "Content Spread"],
    aka: ["Share Rate", "Repost Rate"]
  },
  {
    term: "Brand Health Score",
    definition: "A composite metric combining sentiment, share of voice, engagement, and other factors to measure overall brand perception.",
    example: "A brand health score of 75/100 indicates strong positive sentiment but room for improvement in awareness.",
    category: "Metrics",
    related: ["Brand Monitoring", "Reputation Score", "Perception Index"],
    aka: ["Brand Index", "Reputation Score"]
  },
  {
    term: "Real-time Monitoring",
    definition: "Continuous tracking of social media mentions and conversations as they happen, enabling immediate response.",
    example: "Setting up alerts to notify the team within 5 minutes when negative mentions exceed the crisis threshold.",
    category: "Monitoring",
    related: ["Live Monitoring", "Alert System", "Immediate Response"],
    aka: ["Live Monitoring", "Instant Tracking"]
  },
  {
    term: "Organic Reach",
    definition: "The number of people who see content naturally without paid promotion, through shares, hashtags, or algorithmic distribution.",
    example: "A brand's post reaches 5,000 people organically through followers sharing it, without any advertising spend.",
    category: "Metrics",
    related: ["Natural Reach", "Unpaid Reach", "Viral Spread"],
    aka: ["Natural Reach", "Unpaid Reach"]
  },
  {
    term: "Content Lifecycle",
    definition: "The pattern of engagement a piece of content receives over time, from initial posting through peak engagement to decline.",
    example: "A viral TikTok video peaks at 24 hours, maintains engagement for 3 days, then gradually declines over two weeks.",
    category: "Analysis",
    related: ["Content Performance", "Engagement Patterns", "Temporal Analysis"],
    aka: ["Content Journey", "Engagement Timeline"]
  },
  {
    term: "Demographic Insights",
    definition: "Information about the age, gender, location, interests, and other characteristics of people mentioning or engaging with a brand.",
    example: "Analysis shows 60% of positive mentions come from females aged 25-34 in urban areas interested in sustainability.",
    category: "Audience Analysis",
    related: ["Audience Demographics", "User Profiling", "Segment Analysis"],
    aka: ["Audience Profile", "User Demographics"]
  },
  {
    term: "Trending Topics",
    definition: "Subjects or hashtags experiencing rapid growth in mentions and engagement within a specific timeframe.",
    example: "#SustainableBeauty becomes a trending topic when mentions increase 500% over 24 hours during Earth Day.",
    category: "Trends",
    related: ["Hot Topics", "Viral Trends", "Emerging Themes"],
    aka: ["Hot Topics", "Viral Trends"]
  },
  {
    term: "Mention Volume",
    definition: "The total number of times a brand, product, or topic is referenced across social media platforms within a given period.",
    example: "The brand received 2,500 mentions this week, up 25% from last week's 2,000 mentions.",
    category: "Metrics",
    related: ["Brand Mentions", "Conversation Volume", "Discussion Frequency"],
    aka: ["Brand Mentions", "Conversation Volume"]
  },
  {
    term: "Social Listening ROI",
    definition: "The return on investment from social listening activities, measured by business outcomes achieved versus program costs.",
    example: "A social listening program costing $50K annually prevented a $500K crisis through early detection, delivering 10:1 ROI.",
    category: "Business Impact",
    related: ["Program Value", "Cost Benefit", "Business Impact"],
    aka: ["Program ROI", "Listening Value"]
  },
  {
    term: "Conversation Mapping",
    definition: "Visual representation of how discussions flow between different stakeholders, platforms, and topics over time.",
    example: "Mapping shows customer complaints start on Twitter, move to Facebook groups, then reach mainstream media coverage.",
    category: "Analysis",
    related: ["Discussion Flow", "Conversation Analysis", "Stakeholder Mapping"],
    aka: ["Discussion Mapping", "Conversation Flow"]
  },
  {
    term: "Platform Distribution",
    definition: "The breakdown of mentions, engagement, or sentiment across different social media platforms.",
    example: "Instagram accounts for 40% of brand mentions, Twitter 35%, Facebook 20%, and TikTok 5%.",
    category: "Analysis",
    related: ["Channel Analysis", "Platform Performance", "Cross-Platform Insights"],
    aka: ["Channel Distribution", "Platform Breakdown"]
  },
  {
    term: "Response Time Analysis",
    definition: "Measurement of how quickly brands respond to mentions, comments, or customer service inquiries on social media.",
    example: "Average response time to customer complaints is 2.5 hours, with 80% of responses occurring within 4 hours.",
    category: "Customer Service",
    related: ["Response Speed", "Customer Service Metrics", "Support Performance"],
    aka: ["Response Speed", "Reply Time"]
  },
  {
    term: "Competitive Intelligence",
    definition: "Insights gathered about competitors' social media performance, strategies, and customer perception through social listening.",
    example: "Competitor analysis reveals their customers frequently praise customer service, identifying a potential advantage area.",
    category: "Competitive Analysis",
    related: ["Competitor Analysis", "Market Intelligence", "Strategic Insights"],
    aka: ["Competitor Insights", "Market Intelligence"]
  },
  {
    term: "Campaign Tracking",
    definition: "Monitoring social media conversations and engagement related to specific marketing campaigns or initiatives.",
    example: "Tracking #NewYearNewYou campaign shows 15K uses, 2M impressions, and 68% positive sentiment.",
    category: "Campaign Analysis",
    related: ["Campaign Analytics", "Marketing Measurement", "Initiative Tracking"],
    aka: ["Campaign Analytics", "Campaign Monitoring"]
  },
  {
    term: "Emotion Detection",
    definition: "Advanced analysis that identifies specific emotions (joy, anger, fear, surprise) beyond basic positive/negative sentiment.",
    example: "Customer reactions to a product delay show 40% frustration, 30% disappointment, 20% understanding, and 10% anger.",
    category: "Analysis",
    related: ["Sentiment Analysis", "Emotional Intelligence", "Mood Analysis"],
    aka: ["Emotion Analysis", "Emotional Sentiment"]
  },
  {
    term: "Network Analysis",
    definition: "Examination of relationships and connections between social media users, influencers, and content to understand information flow.",
    example: "Network analysis reveals that three key influencers drive 60% of conversation about the brand in the tech community.",
    category: "Analysis",
    related: ["Social Network Analysis", "Influence Mapping", "Connection Analysis"],
    aka: ["Social Network Analysis", "Relationship Mapping"]
  },
  {
    term: "Topic Evolution",
    definition: "How conversations about a subject change and develop over time, including shifts in sentiment, participants, and focus areas.",
    example: "Discussion about a product launch evolved from excitement (week 1) to concerns about availability (week 2) to solutions (week 3).",
    category: "Analysis",
    related: ["Conversation Evolution", "Topic Development", "Narrative Progression"],
    aka: ["Conversation Evolution", "Discussion Development"]
  },
  {
    term: "Brand Mention Context",
    definition: "The surrounding content and circumstances in which a brand is mentioned, providing deeper meaning beyond just the mention itself.",
    example: "The brand is mentioned positively in discussions about innovation but negatively in customer service contexts.",
    category: "Context Analysis",
    related: ["Contextual Analysis", "Mention Analysis", "Content Context"],
    aka: ["Mention Context", "Conversational Context"]
  },
  {
    term: "Stakeholder Sentiment",
    definition: "Sentiment analysis broken down by different stakeholder groups like customers, employees, investors, or media.",
    example: "Customer sentiment is 70% positive while media sentiment is only 45% positive, indicating different perception patterns.",
    category: "Analysis",
    related: ["Audience Sentiment", "Segment Analysis", "Group Perception"],
    aka: ["Audience Sentiment", "Group Sentiment"]
  },
  {
    term: "Content Resonance",
    definition: "How well content connects with and engages the intended audience, measured through engagement rates and sentiment.",
    example: "Educational content about sustainability has 3x higher resonance than promotional content among eco-conscious customers.",
    category: "Content Analysis",
    related: ["Content Performance", "Engagement Quality", "Message Effectiveness"],
    aka: ["Content Impact", "Message Resonance"]
  }
];

export const playbooksData: InsertPlaybook[] = [
  {
    slug: "crisis-monitoring",
    title: "Crisis Monitoring Playbook",
    objective: "Establish comprehensive monitoring and response protocols for managing brand crises through social listening.",
    category: "Crisis Management",
    tags: ["crisis", "monitoring", "response", "reputation"],
    stepsMd: `## Pre-Crisis Preparation
- [ ] Establish baseline metrics (normal volume, sentiment, top keywords)
- [ ] Define crisis thresholds (volume spike %, sentiment drop %, negative keyword frequency)
- [ ] Set up automated alerts for threshold breaches
- [ ] Create escalation contact list with roles and response times
- [ ] Prepare holding statements for common crisis scenarios

## Crisis Detection (0-30 minutes)
- [ ] Verify alert authenticity and scope
- [ ] Assess initial volume and sentiment impact
- [ ] Identify origin source and primary platforms
- [ ] Determine crisis category and severity level
- [ ] Activate crisis response team

## Initial Response (30 minutes - 2 hours)
- [ ] Gather facts and verify information accuracy
- [ ] Monitor competitor and industry response
- [ ] Identify key influencers and stakeholder positions
- [ ] Draft initial response strategy and key messages
- [ ] Begin stakeholder notification process

## Active Management (2-24 hours)
- [ ] Implement response strategy across platforms
- [ ] Monitor sentiment and volume changes
- [ ] Track narrative development and misinformation
- [ ] Adjust messaging based on audience feedback
- [ ] Coordinate with PR, legal, and executive teams

## Recovery Phase (24 hours - 30 days)
- [ ] Continue monitoring for sentiment recovery
- [ ] Implement reputation rebuilding initiatives
- [ ] Track long-term impact on brand metrics
- [ ] Document lessons learned and process improvements
- [ ] Update crisis preparation materials`,
    templateMd: `# Crisis Response Report: [Crisis Name]

## Executive Summary
Brief overview of crisis impact and resolution

## Crisis Timeline
### Detection
- **Time:** [Timestamp]
- **Source:** [Platform/User]
- **Initial Volume:** [Number]
- **Baseline Comparison:** [% increase]

### Peak Impact
- **Time:** [Timestamp]
- **Max Volume:** [Number]
- **Sentiment Low:** [Score/Percentage]
- **Reach Estimate:** [Number]

### Resolution
- **Time:** [Timestamp]
- **Recovery Indicators:** [Metrics]

## Response Analysis
### What Worked
- Effective messaging and timing
- Successful stakeholder engagement
- Platform-specific strategies

### Areas for Improvement
- Response time gaps
- Messaging inconsistencies
- Stakeholder communication issues

## Impact Assessment
### Quantitative Impact
- Total mentions: [Number]
- Sentiment shift: [Baseline] → [Crisis] → [Recovery]
- Reach impact: [Number]
- Share of voice change: [Percentage]

### Qualitative Impact
- Brand perception changes
- Stakeholder relationship effects
- Long-term reputation implications

## Lessons Learned
### Process Improvements
- Detection and alert enhancements
- Response time optimizations
- Communication protocol updates

### Preparedness Enhancements
- Additional scenario planning
- Team training needs
- Tool and resource requirements

## Recommendations
### Immediate Actions
- [ ] [Action item with owner and timeline]
- [ ] [Action item with owner and timeline]

### Strategic Changes
- [ ] [Strategy change with rationale]
- [ ] [Strategy change with rationale]`,
    frameworkId: null
  },
  {
    slug: "competitor-benchmarking",
    title: "Competitor Benchmarking Analysis",
    objective: "Systematically analyze competitor social media performance and customer perception to identify opportunities and threats.",
    category: "Competitive Intelligence",
    tags: ["competitive-analysis", "benchmarking", "market-research"],
    stepsMd: `## Setup and Preparation
- [ ] Identify primary and secondary competitors
- [ ] Define key performance metrics to track
- [ ] Set up monitoring for competitor brand mentions
- [ ] Establish baseline period for comparison
- [ ] Create competitor keyword and hashtag lists

## Data Collection
- [ ] Gather 30-90 days of competitor mention data
- [ ] Collect engagement metrics by platform
- [ ] Analyze competitor content performance
- [ ] Document competitor campaign activities
- [ ] Track competitor customer feedback themes

## Performance Analysis
- [ ] Calculate share of voice for each competitor
- [ ] Compare sentiment scores across brands
- [ ] Analyze engagement rates and reach
- [ ] Identify top-performing competitor content
- [ ] Map competitor audience demographics

## Content Strategy Analysis
- [ ] Categorize competitor content types
- [ ] Identify competitor posting frequency patterns
- [ ] Analyze competitor hashtag strategies
- [ ] Review competitor influencer partnerships
- [ ] Document competitor response strategies

## Customer Perception Analysis
- [ ] Compare customer satisfaction indicators
- [ ] Identify competitor strengths mentioned by customers
- [ ] Document competitor weaknesses and complaints
- [ ] Analyze purchase decision factors mentioned
- [ ] Map customer journey touchpoints

## Opportunity Identification
- [ ] Identify gaps in competitor strategies
- [ ] Find underserved customer needs
- [ ] Spot emerging trends competitors are missing
- [ ] Discover partnership opportunities
- [ ] Locate content themes with low competition`,
    templateMd: `# Competitive Benchmarking Report

## Executive Summary
Overview of competitive landscape and key findings

## Competitor Overview
### Primary Competitors
- **[Competitor A]:** [Brief description and market position]
- **[Competitor B]:** [Brief description and market position]
- **[Competitor C]:** [Brief description and market position]

### Secondary Competitors
- List of secondary competitors and their relevance

## Performance Metrics Comparison

### Share of Voice
| Brand | Mentions | Share of Voice | Change vs Previous Period |
|-------|----------|---------------|-------------------------|
| Our Brand | [Number] | [%] | [+/-]% |
| Competitor A | [Number] | [%] | [+/-]% |
| Competitor B | [Number] | [%] | [+/-]% |

### Sentiment Analysis
| Brand | Positive | Neutral | Negative | Net Sentiment |
|-------|----------|---------|----------|---------------|
| Our Brand | [%] | [%] | [%] | [Score] |
| Competitor A | [%] | [%] | [%] | [Score] |
| Competitor B | [%] | [%] | [%] | [Score] |

### Engagement Performance
| Brand | Avg Engagement Rate | Top Content Type | Best Platform |
|-------|-------------------|------------------|---------------|
| Our Brand | [%] | [Type] | [Platform] |
| Competitor A | [%] | [Type] | [Platform] |
| Competitor B | [%] | [Type] | [Platform] |

## Strategic Insights

### Competitor Strengths
- [Competitor]: [Strength and evidence]
- [Competitor]: [Strength and evidence]

### Competitor Weaknesses  
- [Competitor]: [Weakness and evidence]
- [Competitor]: [Weakness and evidence]

### Market Opportunities
- [Opportunity]: [Description and rationale]
- [Opportunity]: [Description and rationale]

### Threats to Monitor
- [Threat]: [Description and potential impact]
- [Threat]: [Description and potential impact]

## Customer Perception Insights
### Purchase Decision Factors
- [Factor]: Mentioned by [%] of customers
- [Factor]: Mentioned by [%] of customers

### Brand Differentiation Opportunities
- [Opportunity]: [Description and competitive advantage]
- [Opportunity]: [Description and competitive advantage]

## Recommendations
### Content Strategy
- [Recommendation]: [Rationale and expected impact]
- [Recommendation]: [Rationale and expected impact]

### Engagement Strategy
- [Recommendation]: [Rationale and expected impact]
- [Recommendation]: [Rationale and expected impact]

### Competitive Response
- [Action]: [Timeline and success metrics]
- [Action]: [Timeline and success metrics]

## Next Steps
- [ ] [Action item with owner and deadline]
- [ ] [Action item with owner and deadline]
- [ ] [Action item with owner and deadline]`,
    frameworkId: null
  },
  {
    slug: "campaign-wrap-up",
    title: "Campaign Wrap-Up Analysis",
    objective: "Comprehensive analysis of marketing campaign performance using social listening data to measure impact and extract learnings.",
    category: "Campaign Analysis",
    tags: ["campaign-analysis", "marketing", "performance", "roi"],
    stepsMd: `## Pre-Analysis Setup
- [ ] Define campaign start and end dates
- [ ] Identify campaign hashtags, keywords, and content
- [ ] Establish baseline metrics pre-campaign
- [ ] Set up tracking for campaign-specific mentions
- [ ] Document campaign objectives and KPIs

## Data Collection
- [ ] Gather campaign mention volume and reach data
- [ ] Collect engagement metrics across platforms
- [ ] Track hashtag performance and usage
- [ ] Monitor user-generated content created
- [ ] Document influencer participation and impact

## Performance Analysis
- [ ] Calculate campaign reach and impressions
- [ ] Measure engagement rates and sentiment
- [ ] Analyze content performance by type and platform
- [ ] Track conversion indicators and attribution
- [ ] Compare performance against objectives

## Content Performance Review
- [ ] Identify top-performing campaign content
- [ ] Analyze underperforming content and reasons
- [ ] Review user-generated content quality and volume
- [ ] Assess hashtag adoption and spread
- [ ] Document viral moments and their drivers

## Audience Analysis
- [ ] Analyze audience demographics and psychographics
- [ ] Identify new audience segments reached
- [ ] Review audience sentiment and feedback
- [ ] Track audience growth and retention
- [ ] Document audience behavior patterns

## ROI and Business Impact
- [ ] Calculate social media ROI and attribution
- [ ] Track website traffic and conversion impact
- [ ] Measure brand awareness lift
- [ ] Assess customer acquisition costs
- [ ] Document long-term brand impact

## Learnings and Optimization
- [ ] Identify successful strategies to replicate
- [ ] Document failure points and lessons learned
- [ ] Recommend optimizations for future campaigns
- [ ] Update best practices documentation
- [ ] Plan follow-up activities and nurturing`,
    templateMd: `# Campaign Performance Report: [Campaign Name]

## Campaign Overview
- **Campaign Period:** [Start Date] - [End Date]
- **Campaign Objective:** [Primary goal]
- **Target Audience:** [Description]
- **Budget Allocated:** [Amount if applicable]
- **Platforms Used:** [List of platforms]

## Performance Summary

### Volume Metrics
- **Total Mentions:** [Number] ([+/-]% vs baseline)
- **Unique Users:** [Number]
- **Total Reach:** [Number]
- **Total Impressions:** [Number]

### Engagement Metrics
- **Total Engagements:** [Number]
- **Engagement Rate:** [%]
- **Shares/Retweets:** [Number]
- **Comments:** [Number]
- **Likes/Reactions:** [Number]

### Hashtag Performance
| Hashtag | Uses | Reach | Engagement Rate |
|---------|------|-------|----------------|
| [#CampaignTag] | [Number] | [Number] | [%] |
| [#SecondaryTag] | [Number] | [Number] | [%] |

## Content Performance Analysis

### Top Performing Content
1. **[Content Description]**
   - Engagement: [Number]
   - Reach: [Number]
   - Success Factors: [Analysis]

2. **[Content Description]**
   - Engagement: [Number]
   - Reach: [Number]
   - Success Factors: [Analysis]

### Content Type Performance
| Content Type | Posts | Avg Engagement | Best Platform |
|--------------|-------|---------------|---------------|
| Video | [Number] | [Number] | [Platform] |
| Image | [Number] | [Number] | [Platform] |
| Text | [Number] | [Number] | [Platform] |

## Audience Insights

### Demographics
- **Age Groups:** [Breakdown]
- **Gender:** [Breakdown]
- **Location:** [Top regions/countries]
- **Interests:** [Top interest categories]

### Audience Sentiment
- **Positive:** [%]
- **Neutral:** [%]
- **Negative:** [%]
- **Key Sentiment Drivers:** [List]

## Platform Performance

### [Platform Name]
- **Reach:** [Number]
- **Engagement Rate:** [%]
- **Top Content:** [Description]
- **Key Insights:** [Observations]

### [Platform Name]
- **Reach:** [Number]
- **Engagement Rate:** [%]
- **Top Content:** [Description]
- **Key Insights:** [Observations]

## ROI and Business Impact

### Attribution Metrics
- **Website Traffic:** [Number] visits ([+/-]% vs baseline)
- **Conversions:** [Number] ([+/-]% vs baseline)
- **Cost per Engagement:** $[Amount]
- **Cost per Conversion:** $[Amount]

### Brand Impact
- **Brand Awareness Lift:** [%]
- **Share of Voice Change:** [+/-]%
- **Sentiment Improvement:** [+/-] points
- **New Followers Gained:** [Number]

## Key Learnings

### What Worked
- [Success Factor]: [Description and evidence]
- [Success Factor]: [Description and evidence]
- [Success Factor]: [Description and evidence]

### What Didn't Work
- [Challenge]: [Description and impact]
- [Challenge]: [Description and impact]
- [Challenge]: [Description and impact]

### Unexpected Insights
- [Insight]: [Description and implications]
- [Insight]: [Description and implications]

## Recommendations

### For Future Campaigns
- [Recommendation]: [Rationale and expected benefit]
- [Recommendation]: [Rationale and expected benefit]
- [Recommendation]: [Rationale and expected benefit]

### Content Strategy Optimizations
- [Optimization]: [Description and implementation approach]
- [Optimization]: [Description and implementation approach]

### Audience Targeting Improvements
- [Improvement]: [Description and expected impact]
- [Improvement]: [Description and expected impact]

## Follow-Up Actions
- [ ] [Action]: [Owner] - [Deadline]
- [ ] [Action]: [Owner] - [Deadline]
- [ ] [Action]: [Owner] - [Deadline]`,
    frameworkId: null
  },
  {
    slug: "influencer-impact",
    title: "Influencer Impact Assessment",
    objective: "Measure and analyze the impact of influencer partnerships and collaborations using social listening data.",
    category: "Influencer Marketing",
    tags: ["influencer-marketing", "partnership", "impact-analysis", "roi"],
    stepsMd: `## Pre-Campaign Setup
- [ ] Define influencer partnership objectives
- [ ] Identify influencers and their audience profiles
- [ ] Set up tracking for influencer mentions and content
- [ ] Establish baseline metrics before partnership
- [ ] Document expected deliverables and KPIs

## Influencer Profiling
- [ ] Analyze influencer audience demographics
- [ ] Review influencer content engagement patterns
- [ ] Assess influencer brand alignment and authenticity
- [ ] Check influencer previous partnership performance
- [ ] Verify influencer reach and influence metrics

## Campaign Monitoring
- [ ] Track influencer content publication and timing
- [ ] Monitor engagement on influencer posts
- [ ] Track brand mention attribution to influencer
- [ ] Monitor audience response and sentiment
- [ ] Document content performance across platforms

## Impact Measurement
- [ ] Calculate reach and impression impact
- [ ] Measure engagement lift during campaign
- [ ] Track website traffic and conversion attribution
- [ ] Analyze sentiment impact on brand perception
- [ ] Monitor share of voice changes

## Audience Analysis
- [ ] Analyze new audience acquisition
- [ ] Review audience quality and relevance
- [ ] Track audience engagement with brand post-campaign
- [ ] Monitor audience retention and follow-through
- [ ] Document audience behavior changes

## Content Performance Review
- [ ] Identify top-performing influencer content
- [ ] Analyze content formats and messaging effectiveness
- [ ] Review user-generated content sparked by campaign
- [ ] Document viral moments and amplification patterns
- [ ] Assess content authenticity and audience reception

## ROI Calculation
- [ ] Calculate cost per engagement and conversion
- [ ] Measure brand awareness lift and attribution
- [ ] Track long-term brand impact and sentiment
- [ ] Assess customer acquisition costs via influencer
- [ ] Document return on influencer investment`,
    templateMd: `# Influencer Impact Report: [Campaign/Partnership Name]

## Partnership Overview
- **Campaign Period:** [Start Date] - [End Date]
- **Campaign Objective:** [Primary goal]
- **Number of Influencers:** [Number]
- **Total Budget:** [Amount]
- **Platforms:** [List]

## Influencer Portfolio

### Primary Influencers
| Influencer | Platform | Followers | Engagement Rate | Content Delivered |
|------------|----------|-----------|----------------|-------------------|
| [@Influencer1] | [Platform] | [Number] | [%] | [Number] posts |
| [@Influencer2] | [Platform] | [Number] | [%] | [Number] posts |

### Micro-Influencers
| Influencer | Platform | Followers | Engagement Rate | Content Delivered |
|------------|----------|-----------|----------------|-------------------|
| [@Micro1] | [Platform] | [Number] | [%] | [Number] posts |
| [@Micro2] | [Platform] | [Number] | [%] | [Number] posts |

## Performance Metrics

### Reach and Awareness
- **Total Reach:** [Number] unique users
- **Total Impressions:** [Number]
- **Brand Mention Lift:** [+/-]% vs baseline
- **Share of Voice Impact:** [+/-]%

### Engagement Performance
- **Total Engagements:** [Number]
- **Average Engagement Rate:** [%]
- **Content Saves/Shares:** [Number]
- **Comments Sentiment:** [% positive]

### Conversion Impact
- **Click-Through Rate:** [%]
- **Website Traffic:** [Number] visits
- **Conversions Attributed:** [Number]
- **Cost per Conversion:** $[Amount]

## Content Analysis

### Top Performing Content

#### [Influencer Name] - [Platform]
- **Post Type:** [Video/Image/Story]
- **Engagement:** [Number] ([%] rate)
- **Reach:** [Number]
- **Key Success Factors:** [Analysis]
- **Audience Response:** [Sentiment and themes]

#### [Influencer Name] - [Platform]
- **Post Type:** [Video/Image/Story]
- **Engagement:** [Number] ([%] rate)
- **Reach:** [Number]
- **Key Success Factors:** [Analysis]
- **Audience Response:** [Sentiment and themes]

### Content Format Performance
| Format | Posts | Avg Engagement | Best Performer |
|--------|-------|---------------|----------------|
| Video | [Number] | [Number] | [@Influencer] |
| Image | [Number] | [Number] | [@Influencer] |
| Stories | [Number] | [Number] | [@Influencer] |
| Reels/TikTok | [Number] | [Number] | [@Influencer] |

## Audience Insights

### New Audience Acquisition
- **New Brand Followers:** [Number]
- **Audience Quality Score:** [Rating/Description]
- **Audience Overlap:** [% existing vs new]
- **Geographic Reach:** [Top regions]

### Audience Demographics
- **Age Groups:** [Breakdown]
- **Gender:** [Breakdown]
- **Interests:** [Top categories]
- **Engagement Patterns:** [Behavioral insights]

### Audience Sentiment
- **Overall Sentiment:** [% positive/neutral/negative]
- **Brand Perception Shift:** [Before/after analysis]
- **Purchase Intent Indicators:** [Evidence and examples]
- **Brand Association Themes:** [Key associations]

## Influencer Performance Ranking

### Top Performers (by Engagement)
1. **[@Influencer]:** [Engagement rate]% - [Key strength]
2. **[@Influencer]:** [Engagement rate]% - [Key strength]
3. **[@Influencer]:** [Engagement rate]% - [Key strength]

### Best ROI Performers
1. **[@Influencer]:** $[Cost per conversion] - [Conversion volume]
2. **[@Influencer]:** $[Cost per conversion] - [Conversion volume]
3. **[@Influencer]:** $[Cost per conversion] - [Conversion volume]

## Long-term Impact Assessment

### Brand Health Metrics
- **Brand Awareness:** [+/-]% change
- **Brand Sentiment:** [+/-] point change
- **Purchase Consideration:** [+/-]% change
- **Brand Trust:** [Qualitative assessment]

### Sustained Engagement
- **Post-Campaign Mention Volume:** [Number] ([+/-]% vs baseline)
- **Audience Retention:** [%] still following/engaging
- **Organic Brand Advocacy:** [Evidence of unpaid mentions]

## ROI Analysis

### Financial Performance
- **Total Investment:** $[Amount]
- **Revenue Attributed:** $[Amount]
- **ROI:** [%] return
- **Cost per Acquisition:** $[Amount]

### Value Beyond Revenue
- **Brand Awareness Value:** $[Estimated value]
- **Content Asset Value:** $[Estimated value]
- **Audience Database Value:** $[Estimated value]
- **Long-term Relationship Value:** $[Estimated value]

## Lessons Learned

### What Worked
- [Success factor]: [Description and evidence]
- [Success factor]: [Description and evidence]
- [Success factor]: [Description and evidence]

### Areas for Improvement
- [Challenge]: [Description and solution]
- [Challenge]: [Description and solution]
- [Challenge]: [Description and solution]

### Unexpected Insights
- [Insight]: [Description and implications]
- [Insight]: [Description and implications]

## Recommendations

### Future Influencer Selection
- [Criterion]: [Rationale and implementation]
- [Criterion]: [Rationale and implementation]

### Content Strategy Optimization
- [Recommendation]: [Expected impact]
- [Recommendation]: [Expected impact]

### Partnership Structure Improvements
- [Improvement]: [Implementation approach]
- [Improvement]: [Implementation approach]

## Next Steps
- [ ] [Action]: [Owner] - [Timeline]
- [ ] [Action]: [Owner] - [Timeline]
- [ ] [Action]: [Owner] - [Timeline]`,
    frameworkId: null
  },
  {
    slug: "event-roi-tracker",
    title: "Event ROI Tracking Analysis",
    objective: "Measure the social media impact and return on investment for events, conferences, product launches, and brand activations.",
    category: "Event Marketing",
    tags: ["event-marketing", "roi", "launch-tracking", "engagement"],
    stepsMd: `## Pre-Event Setup
- [ ] Define event objectives and success metrics
- [ ] Set up event hashtag and keyword monitoring
- [ ] Establish baseline metrics pre-event
- [ ] Create event timeline and milestone tracking
- [ ] Identify key speakers, attendees, and influencers

## Event Preparation Monitoring
- [ ] Track pre-event buzz and anticipation
- [ ] Monitor registration and attendance sentiment
- [ ] Analyze competitor event activities
- [ ] Document pre-event content performance
- [ ] Set up real-time monitoring dashboard

## Live Event Tracking
- [ ] Monitor real-time mention volume and sentiment
- [ ] Track hashtag usage and performance
- [ ] Identify viral moments and peak engagement
- [ ] Monitor speaker and session performance
- [ ] Document user-generated content creation

## Content Performance Analysis
- [ ] Analyze live-tweeting and social posting
- [ ] Review photo and video sharing patterns
- [ ] Track livestream engagement and reach
- [ ] Monitor speaker quote sharing and impact
- [ ] Document attendee testimonials and feedback

## Audience and Network Analysis
- [ ] Analyze attendee social media activity
- [ ] Track new follower acquisition
- [ ] Monitor industry influencer participation
- [ ] Review media coverage and journalist engagement
- [ ] Document networking and connection activity

## Post-Event Impact Assessment
- [ ] Track sustained conversation and engagement
- [ ] Monitor long-term brand sentiment impact
- [ ] Analyze lead generation and contact quality
- [ ] Review content asset creation and value
- [ ] Measure brand awareness and perception lift

## ROI Calculation and Business Impact
- [ ] Calculate event investment vs social media value
- [ ] Track conversion attribution from event activity
- [ ] Measure customer acquisition and pipeline impact
- [ ] Assess brand value and awareness lift
- [ ] Document strategic partnership opportunities`,
    templateMd: `# Event ROI Report: [Event Name]

## Event Overview
- **Event:** [Name and description]
- **Date/Duration:** [Dates]
- **Type:** [Conference/Launch/Activation/etc.]
- **Audience:** [Target audience description]
- **Investment:** $[Amount]
- **Objective:** [Primary business objective]

## Event Metrics Summary

### Volume and Reach
- **Total Mentions:** [Number] ([+/-]% vs baseline)
- **Unique Users:** [Number]
- **Total Reach:** [Number]
- **Hashtag Uses:** [Number] (#EventHashtag)
- **Peak Hour:** [Time] with [Number] mentions

### Engagement Performance
- **Total Engagements:** [Number]
- **Engagement Rate:** [%]
- **Shares/Retweets:** [Number]
- **User-Generated Content:** [Number] pieces
- **Livestream Views:** [Number]

### Sentiment Analysis
- **Overall Sentiment:** [% breakdown]
- **Peak Positive Moment:** [Description and time]
- **Key Sentiment Drivers:** [Themes]
- **Net Promoter Indicators:** [Score/examples]

## Timeline Analysis

### Pre-Event (30 days before)
- **Mention Volume:** [Number/day average]
- **Sentiment:** [% positive]
- **Key Themes:** [Anticipation topics]
- **Influencer Buzz:** [Level description]

### Event Day Performance
| Time Slot | Mentions | Top Content | Engagement |
|-----------|----------|-------------|------------|
| [9-10 AM] | [Number] | [Description] | [Number] |
| [10-11 AM] | [Number] | [Description] | [Number] |
| [Peak Hour] | [Number] | [Description] | [Number] |

### Post-Event (7 days after)
- **Sustained Mentions:** [Number/day average]
- **Sentiment:** [% positive]
- **Follow-up Content:** [Number] pieces
- **Continued Engagement:** [Description]

## Content Performance Analysis

### Top Performing Content

#### Most Engaging Post
- **Platform:** [Platform]
- **Type:** [Format]
- **Engagement:** [Number]
- **Reach:** [Number]
- **Content:** [Description/quote]

#### Most Shared Content
- **Platform:** [Platform]
- **Shares:** [Number]
- **Total Reach:** [Number]
- **Content:** [Description/quote]

### Content Type Performance
| Content Type | Volume | Avg Engagement | Best Performer |
|--------------|--------|---------------|----------------|
| Photos | [Number] | [Number] | [Description] |
| Videos | [Number] | [Number] | [Description] |
| Live Updates | [Number] | [Number] | [Description] |
| Quotes/Insights | [Number] | [Number] | [Description] |

## Audience Analysis

### Attendee Engagement
- **Attendees Active on Social:** [Number] ([%] of total)
- **Posts per Active Attendee:** [Average]
- **Attendee Reach Multiplier:** [X] times event capacity
- **Top Contributing Attendees:** [List with activity]

### New Audience Acquisition
- **New Brand Followers:** [Number]
- **Audience Quality:** [Description]
- **Geographic Reach:** [Expansion areas]
- **Industry Segments Reached:** [New sectors]

### Influencer and Media Impact
- **Industry Influencers Participating:** [Number]
- **Media Representatives Active:** [Number]
- **Journalist Articles Triggered:** [Number]
- **Thought Leader Endorsements:** [Number]

## Speaker and Session Performance

### Top Performing Speakers
| Speaker | Mentions | Engagement | Quote Shares | Sentiment |
|---------|----------|------------|--------------|-----------|
| [Name] | [Number] | [Number] | [Number] | [%] positive |
| [Name] | [Number] | [Number] | [Number] | [%] positive |

### Session Impact
| Session | Social Activity | Key Takeaways Shared | Audience Response |
|---------|----------------|---------------------|-------------------|
| [Title] | [Number] mentions | [Number] quote shares | [Description] |
| [Title] | [Number] mentions | [Number] quote shares | [Description] |

## Business Impact Assessment

### Lead Generation
- **Social Media Leads:** [Number]
- **Contact Information Captured:** [Number]
- **Meeting Requests Generated:** [Number]
- **Demo Requests:** [Number]

### Brand Awareness Impact
- **Brand Awareness Lift:** [%] increase
- **Share of Voice Change:** [+/-]%
- **Sentiment Improvement:** [+/-] points
- **Industry Position Enhancement:** [Description]

### Pipeline and Revenue Impact
- **Qualified Leads:** [Number]
- **Pipeline Value Generated:** $[Amount]
- **Closed Revenue Attributed:** $[Amount]
- **Customer Acquisition Cost:** $[Amount]

## ROI Calculation

### Investment Breakdown
- **Event Production:** $[Amount]
- **Marketing and Promotion:** $[Amount]
- **Social Media Management:** $[Amount]
- **Total Investment:** $[Amount]

### Value Generated
- **Brand Awareness Value:** $[Estimated amount]
- **Lead Generation Value:** $[Amount based on lead value]
- **Content Asset Value:** $[Estimated production cost]
- **Network/Relationship Value:** $[Estimated value]
- **Direct Revenue:** $[Amount]
- **Total Value:** $[Amount]

### ROI Metrics
- **Social Media ROI:** [%]
- **Cost per Lead:** $[Amount]
- **Cost per Qualified Lead:** $[Amount]
- **Return on Investment:** [X]:1 ratio

## Competitive Analysis

### Competitor Event Performance
| Competitor | Event Type | Social Volume | Engagement | Key Insights |
|------------|------------|---------------|------------|--------------|
| [Name] | [Type] | [Number] | [Number] | [Observation] |
| [Name] | [Type] | [Number] | [Number] | [Observation] |

### Market Position Impact
- **Relative Performance:** [Comparison to competitors]
- **Industry Leadership Indicators:** [Evidence]
- **Thought Leadership Establishment:** [Examples]

## Key Insights and Learnings

### What Drove Success
- [Success Factor]: [Description and evidence]
- [Success Factor]: [Description and evidence]
- [Success Factor]: [Description and evidence]

### Improvement Opportunities
- [Area]: [Specific improvement needed]
- [Area]: [Specific improvement needed]
- [Area]: [Specific improvement needed]

### Unexpected Outcomes
- [Surprise]: [Description and implications]
- [Surprise]: [Description and implications]

## Future Recommendations

### Event Strategy
- [Recommendation]: [Implementation approach]
- [Recommendation]: [Implementation approach]

### Content and Engagement
- [Optimization]: [Expected benefit]
- [Optimization]: [Expected benefit]

### Technology and Tools
- [Enhancement]: [Implementation plan]
- [Enhancement]: [Implementation plan]

## Action Items
- [ ] [Follow-up Action]: [Owner] - [Deadline]
- [ ] [Follow-up Action]: [Owner] - [Deadline]
- [ ] [Follow-up Action]: [Owner] - [Deadline]

## Appendix
### Content Assets Created
- [Asset Type]: [Number] pieces - [Value/Use]
- [Asset Type]: [Number] pieces - [Value/Use]

### Media Coverage Generated
- [Publication]: [Headline] - [Reach]
- [Publication]: [Headline] - [Reach]`,
    frameworkId: null
  }
];

export const quizzesData: InsertQuiz[] = [
  {
    slug: "foundations",
    title: "Social Listening Foundations",
    description: "Test your understanding of basic social listening concepts, metrics, and best practices.",
    difficulty: "beginner",
    estimatedMinutes: 8,
    badge: "Social Listening Analyst",
    questions: [
      {
        question: "What is the primary difference between social listening and social monitoring?",
        choices: [
          "Social listening is free, monitoring costs money",
          "Social listening analyzes sentiment, monitoring only counts mentions",
          "Social listening provides insights and strategy, monitoring tracks mentions and engagement",
          "Social listening works on all platforms, monitoring is platform-specific"
        ],
        answerIndex: 2,
        explanation: "Social listening goes beyond just tracking mentions to provide strategic insights, trends analysis, and actionable intelligence for business decisions, while monitoring focuses on tracking and measuring social media activity."
      },
      {
        question: "Which metric represents the percentage of total category conversation that mentions your brand?",
        choices: [
          "Engagement Rate",
          "Share of Voice",
          "Sentiment Score",
          "Reach Multiplier"
        ],
        answerIndex: 1,
        explanation: "Share of Voice measures your brand's portion of the total conversation within your category or industry, helping you understand your relative position versus competitors."
      },
      {
        question: "A sentiment score of 0.7 typically indicates:",
        choices: [
          "70% of mentions are negative",
          "70% of mentions are positive",
          "7 out of 10 people are talking about the brand",
          "The brand is trending at 70% above normal"
        ],
        answerIndex: 1,
        explanation: "Sentiment scores often range from -1 (completely negative) to +1 (completely positive), with 0.7 indicating predominantly positive sentiment at 70% positive tone."
      },
      {
        question: "When building Boolean search queries, what does the OR operator do?",
        choices: [
          "Excludes terms from results",
          "Requires both terms to be present",
          "Finds mentions containing either term",
          "Searches for exact phrase matches"
        ],
        answerIndex: 2,
        explanation: "The OR operator broadens your search by including mentions that contain any of the specified terms, helping capture variations and related concepts."
      },
      {
        question: "What is 'precision' in social listening context?",
        choices: [
          "How fast the tool delivers results",
          "The percentage of retrieved mentions that are actually relevant",
          "The number of mentions captured per hour",
          "How detailed the sentiment analysis is"
        ],
        answerIndex: 1,
        explanation: "Precision measures the quality of your results - what percentage of the mentions your search captured are actually relevant to your brand or topic."
      },
      {
        question: "Which stakeholder group should you analyze separately when tracking sentiment?",
        choices: [
          "Only current customers",
          "Customers, prospects, employees, media, and competitors",
          "Only negative commenters",
          "Only influencers and celebrities"
        ],
        answerIndex: 1,
        explanation: "Different stakeholder groups often have different sentiment patterns and motivations, so analyzing them separately provides more actionable insights than aggregated sentiment."
      },
      {
        question: "What indicates a potential crisis requiring immediate attention?",
        choices: [
          "A 20% increase in positive mentions",
          "Normal mention volume with neutral sentiment",
          "A 150% spike in mentions with 40% negative sentiment",
          "Competitor brands being mentioned more frequently"
        ],
        answerIndex: 2,
        explanation: "Significant volume spikes combined with negative sentiment are classic crisis indicators that require immediate investigation and potential response."
      },
      {
        question: "What is the main purpose of establishing a baseline in social listening?",
        choices: [
          "To set minimum monitoring requirements",
          "To compare against normal patterns and detect changes",
          "To determine software licensing needs",
          "To calculate annual social media budgets"
        ],
        answerIndex: 1,
        explanation: "Baselines establish your 'normal' state for volume, sentiment, and engagement, making it possible to identify significant changes, trends, and anomalies."
      },
      {
        question: "Which metric best measures how widely content spreads organically?",
        choices: [
          "Follower count",
          "Amplification rate",
          "Impression volume",
          "Click-through rate"
        ],
        answerIndex: 1,
        explanation: "Amplification rate measures how often content gets shared, retweeted, or reposted relative to its reach, indicating organic spread and virality potential."
      },
      {
        question: "What should be your first step when you detect unusual activity in social listening data?",
        choices: [
          "Immediately post a public response",
          "Verify the data accuracy and investigate the source",
          "Contact the CEO and board of directors",
          "Pause all marketing campaigns"
        ],
        answerIndex: 1,
        explanation: "Always verify and investigate first to understand the scope, source, and legitimacy of unusual activity before taking any response actions."
      }
    ]
  },
  {
    slug: "crisis-scenarios",
    title: "Crisis Management Scenarios",
    description: "Practice decision-making for various crisis situations using social listening insights.",
    difficulty: "intermediate",
    estimatedMinutes: 12,
    badge: "Crisis Response Specialist",
    questions: [
      {
        question: "You detect a 300% spike in negative mentions within 2 hours. Your first action should be:",
        choices: [
          "Post an immediate public apology",
          "Identify the source, scope, and key narratives driving the spike",
          "Call an emergency board meeting",
          "Temporarily disable all social media accounts"
        ],
        answerIndex: 1,
        explanation: "Diagnosing the situation first is crucial - understand what's driving the crisis, who's involved, and what narratives are emerging before responding."
      },
      {
        question: "During a product recall crisis, you notice misinformation spreading about health risks. Your priority is:",
        choices: [
          "Ignore it - correcting misinformation draws more attention",
          "Sue the sources spreading false information",
          "Provide accurate information through official channels and correct misinformation",
          "Wait for the media to correct it naturally"
        ],
        answerIndex: 2,
        explanation: "Health and safety misinformation requires immediate, accurate correction through official channels to protect public safety and brand credibility."
      },
      {
        question: "A competitor is experiencing a major crisis. Your best approach is:",
        choices: [
          "Publicly criticize them to gain competitive advantage",
          "Monitor the situation without commenting publicly",
          "Offer public support to show industry unity",
          "Launch aggressive marketing to capture their customers"
        ],
        answerIndex: 1,
        explanation: "Monitor to understand potential industry impact and customer concerns, but avoid public commentary that could backfire or seem opportunistic."
      },
      {
        question: "Your crisis response statement receives mixed reactions: 60% positive, 40% critical. You should:",
        choices: [
          "Issue another statement addressing the criticism",
          "Continue monitoring and evaluate based on 24-48 hour trends",
          "Ignore all feedback and move forward",
          "Immediately retract the statement"
        ],
        answerIndex: 1,
        explanation: "Mixed initial reactions are normal. Monitor trends over 24-48 hours to see if sentiment improves and criticism diminishes before making major adjustments."
      },
      {
        question: "An employee's personal social media post is causing negative attention for your company. Your approach:",
        choices: [
          "Publicly distance the company from the employee",
          "Fire the employee immediately and announce it",
          "Handle internally while monitoring external impact",
          "Defend the employee's right to personal opinions"
        ],
        answerIndex: 2,
        explanation: "Handle employee issues internally through proper HR channels while monitoring external impact and preparing measured responses if needed."
      },
      {
        question: "During a crisis, influencers are starting to discuss your brand negatively. You should:",
        choices: [
          "Contact them privately to provide your perspective",
          "Publicly challenge their statements",
          "Ignore influencer commentary completely",
          "Pay them to change their opinions"
        ],
        answerIndex: 0,
        explanation: "Private outreach to provide context and accurate information can help influencers make informed decisions about their commentary."
      },
      {
        question: "Your crisis sentiment is improving, but mention volume remains high. This indicates:",
        choices: [
          "The crisis is completely over",
          "You're moving into recovery phase but need continued monitoring",
          "The crisis is getting worse",
          "Your monitoring tools are malfunctioning"
        ],
        answerIndex: 1,
        explanation: "Improving sentiment with sustained volume often indicates movement into recovery phase, where people are discussing the resolution rather than the problem."
      },
      {
        question: "A journalist contacts you during a crisis asking for exclusive details. You should:",
        choices: [
          "Provide exclusive information to build media relationships",
          "Direct them to official statements and authorized spokespersons",
          "Ignore all media contact during crises",
          "Offer them advertising partnerships in exchange for positive coverage"
        ],
        answerIndex: 1,
        explanation: "Maintain consistent messaging by directing media to official channels and authorized spokespersons to avoid inconsistencies or unauthorized statements."
      }
    ]
  },
  {
    slug: "aida-funnel",
    title: "AIDA Funnel Analysis",
    description: "Test your ability to analyze customer journey stages through social listening data using the AIDA framework.",
    difficulty: "intermediate", 
    estimatedMinutes: 10,
    badge: "Customer Journey Analyst",
    questions: [
      {
        question: "In the AIDA model, which social media behavior best indicates the 'Attention' stage?",
        choices: [
          "Commenting with purchase questions",
          "Following the brand's social accounts after seeing an ad",
          "Sharing product reviews with friends",
          "Downloading product catalogs"
        ],
        answerIndex: 1,
        explanation: "Following a brand's account after ad exposure indicates initial attention and awareness, which is the first stage of the AIDA funnel."
      },
      {
        question: "A customer posts: 'Been researching laptops for weeks. Comparing Dell vs HP vs Lenovo specs.' This indicates which AIDA stage?",
        choices: [
          "Attention",
          "Interest", 
          "Desire",
          "Action"
        ],
        answerIndex: 1,
        explanation: "Active research and comparison behavior shows the customer has moved beyond initial awareness to the Interest stage, where they're evaluating options."
      },
      {
        question: "Which social listening insight best indicates movement from Interest to Desire?",
        choices: [
          "Asking about product availability and pricing",
          "Liking product announcement posts",
          "Reading detailed product reviews and specifications",
          "Following the brand on multiple platforms"
        ],
        answerIndex: 0,
        explanation: "Questions about availability and pricing indicate purchase intent and desire, showing the customer is seriously considering buying."
      },
      {
        question: "A brand discovers that customers show high Attention and Interest but low Desire conversion. The best strategy is:",
        choices: [
          "Increase advertising spend for more awareness",
          "Create more educational content about product features",
          "Focus on benefit-driven content and social proof",
          "Reduce product prices across the board"
        ],
        answerIndex: 2,
        explanation: "To bridge the Interest-to-Desire gap, focus on emotional benefits and social proof like testimonials rather than just features or awareness."
      },
      {
        question: "Social listening reveals customers saying: 'I want this product but worried about the price.' This indicates:",
        choices: [
          "Lack of awareness about the product",
          "Insufficient interest in product features",
          "Desire with a barrier to action",
          "Successful completion of the funnel"
        ],
        answerIndex: 2,
        explanation: "This shows Desire (they want it) but identifies a specific barrier preventing Action (price concern), which needs to be addressed."
      },
      {
        question: "Which content type is most effective for the Attention stage according to AIDA analysis?",
        choices: [
          "Detailed product specifications",
          "Customer testimonials and reviews",
          "Eye-catching visuals and trending topics",
          "Pricing and discount information"
        ],
        answerIndex: 2,
        explanation: "Attention stage requires content that captures initial interest through visual appeal and relevant trending topics before diving into details."
      },
      {
        question: "A customer posts a photo with your product saying 'Best purchase I've made this year!' This represents:",
        choices: [
          "Attention stage behavior",
          "Interest stage engagement",
          "Post-Action advocacy",
          "Desire stage consideration"
        ],
        answerIndex: 2,
        explanation: "This is post-purchase advocacy behavior that can influence others in earlier AIDA stages, creating a positive feedback loop."
      },
      {
        question: "To optimize the Action stage, social listening should focus on identifying:",
        choices: [
          "Brand awareness gaps",
          "Feature education needs",
          "Purchase barriers and conversion obstacles",
          "Competitor comparison points"
        ],
        answerIndex: 2,
        explanation: "The Action stage requires identifying and removing final barriers to purchase, such as checkout issues, price concerns, or trust factors."
      }
    ]
  }
];