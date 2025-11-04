# StoryGoggles Design Guidelines

## Design Approach
**System:** Modern SaaS hybrid drawing from Linear's precision, Notion's clarity, and Material Design's data visualization patterns. Chosen for professional analytics tools requiring information density with exceptional readability.

**Core Principles:**
1. Information clarity above visual flair
2. Hierarchical data presentation for quick scanning
3. Professional trustworthiness through restraint and precision
4. Desktop-optimized for analyst workflows

---

## Typography System

**Font Families:**
- Primary: Inter (headings, UI, navigation) - via Google Fonts
- Monospace: JetBrains Mono (data values, metrics, timestamps)

**Hierarchy:**
- Hero Headline: 56px/tight, font-semibold
- Page Titles: 36px/tight, font-semibold
- Section Headers: 24px/snug, font-semibold
- Card Titles: 18px/snug, font-medium
- Body Text: 15px/relaxed, font-normal
- Data Labels: 13px/normal, font-medium, uppercase tracking-wide
- Metric Values: 28px/tight, JetBrains Mono, font-bold
- Small Data: 13px/tight, JetBrains Mono, font-normal

---

## Layout System

**Spacing Primitives:** Tailwind units of 3, 4, 6, 8, 12 (e.g., p-4, gap-6, mb-8, py-12)

**Grid Structure:**
- Container: max-w-7xl with px-6
- Dashboard grids: grid-cols-12 for flexible layouts
- Card grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Data tables: Full-width within containers

**Section Padding:**
- Desktop: py-16 to py-24
- Mobile: py-12

---

## Component Library

### Navigation (Fixed Top)
- Height: h-16, backdrop-blur-lg with subtle border-b
- Logo + primary nav links (left) + action buttons (right)
- Search bar integrated in center for quick keyword lookup
- User avatar with dropdown (account, settings, logout)

### Hero Section
- Full-width with background image (abstract data visualization or analyst workspace)
- Overlay: gradient from dark purple (60% opacity) to transparent
- Content: max-w-4xl, centered
- Headline + supporting text + two CTAs (Start Free Trial, Watch Demo)
- Buttons: backdrop-blur-md with semi-transparent backgrounds
- Include trust badge: "Trusted by 500+ communication teams"

### Dashboard Layout
**Main Structure:** Sidebar (fixed left, w-64) + Content area (flex-1)

**Sidebar Components:**
- Project switcher at top
- Navigation groups: Overview, Monitoring, Insights, Reports, Settings
- Active state: subtle purple background with left border accent
- Collapsible sections with chevron icons

**Content Area Components:**

1. **Stats Overview Cards** (4-column grid)
   - Icon (Heroicons) + label + large metric value + trend indicator
   - Subtle borders, hover state with slight shadow lift
   - Trend arrows with percentage change

2. **Sentiment Analysis Panel**
   - Header with date range selector
   - Donut/pie chart visualization (Chart.js via CDN)
   - Legend with color-coded sentiment categories
   - Breakdown table below with sentiment scores

3. **Keyword Tracker Table**
   - Sticky header row
   - Sortable columns: Keyword, Volume, Sentiment, Trend, Sources
   - Inline sparkline charts for trends
   - Row hover highlight
   - Pagination at bottom

4. **Article/Content Feed**
   - Card-based layout with thumbnail (left) + content (right)
   - Source badge, timestamp, sentiment pill
   - Headline (clickable), excerpt preview
   - Action menu (three-dot icon): Save, Share, Flag

5. **AI Insights Widget**
   - Gradient border accent (purple)
   - Title with AI sparkle icon
   - Bulleted key insights with confidence scores
   - "Generate More Insights" button

6. **Filters Panel** (collapsible right sidebar or top bar)
   - Multi-select dropdowns: Date range, Sources, Sentiment, Keywords
   - Tags with X to remove active filters
   - "Clear All" + "Apply Filters" buttons

### Forms & Inputs
- Input fields: h-10, rounded borders, focus ring in purple
- Dropdowns: Custom styled with chevron icons
- Checkboxes/Radio: Purple accent when selected
- Search inputs: Magnifying glass icon (left), clear button (right when active)

### Buttons
**Primary:** Purple background, white text, rounded, px-6 py-2.5
**Secondary:** Purple outline, purple text
**Ghost:** Transparent, hover background subtle purple tint
**Icon Buttons:** Square/circular, 40x40px for standard actions

### Data Visualization
- Use Chart.js for line charts, bar graphs, donut charts
- Purple color scheme variations for data series
- Tooltips on hover with precise values
- Gridlines subtle and minimal
- Axis labels clear and readable

### Modals & Overlays
- Backdrop: dark with 50% opacity
- Modal: max-w-2xl, rounded-lg, shadow-2xl
- Header with title + close icon
- Content area with proper padding (p-6)
- Footer with action buttons (right-aligned)

### Tables
- Zebra striping (alternating row backgrounds)
- Sticky headers for long lists
- Inline actions (edit, delete icons) appear on row hover
- Sort indicators in column headers
- Loading skeleton states

---

## Images

**Hero Background:**
- Abstract visualization: flowing data streams, network connections, or blurred analyst workspace
- Dimensions: 1920x800px minimum
- Treatment: Slightly desaturated, overlaid with gradient

**Article Thumbnails:**
- Aspect ratio: 16:9
- Size: 120x68px in feed cards
- Fallback: Gradient placeholder with source icon

**Empty States:**
- Illustration style: Simple line art in purple tones
- Use for: No data found, empty monitoring lists, first-time setup

---

## Animations
**Minimal approach:**
- Page transitions: None
- Card hover: Subtle shadow lift (150ms ease)
- Button clicks: Quick scale down (100ms)
- Skeleton loading: Gentle shimmer effect
- Modal enter/exit: Fade + slight scale (200ms)

---

## Accessibility
- All form inputs include visible labels
- Focus states clearly defined with purple ring
- Sufficient color contrast (WCAG AA minimum)
- Icon buttons include aria-labels
- Keyboard navigation fully supported
- Screen reader announcements for dynamic content updates