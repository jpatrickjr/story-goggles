# Overview

StoryGoggles is a public-facing social listening analysis tool designed for communication, marketing, and product analysts. The application provides multiple analysis and utility tools: an Article Analyzer that processes news articles for keyword relevance, a Social Post Snapshot Tool that analyzes social media content, a Trending Article Analyzer for sentiment analysis, a URL Expander for link transparency, and a Boolean Buddy for building platform-specific search queries. The tool operates without login requirements and tracks usage through page-specific counters.

The application is built as a full-stack TypeScript project with a React frontend and Express.js backend, utilizing modern web technologies including Drizzle ORM for database operations, shadcn/ui components for the interface, and OpenAI for AI-powered content analysis.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using **React with TypeScript** and follows a component-based architecture:
- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: Leverages TanStack React Query for server state management and caching
- **UI Framework**: Built on shadcn/ui components with Radix UI primitives for accessibility
- **Styling**: Uses Tailwind CSS with custom CSS variables for theming
- **Build Tool**: Vite handles development and production builds

The frontend structure separates concerns into:
- **Components**: Reusable UI components including analysis forms, results display, and keyword management
- **Pages**: Route-level components for different application views
- **Hooks**: Custom React hooks for toast notifications and mobile detection
- **Library utilities**: Helper functions for API requests and styling

## Backend Architecture
The backend implements a **RESTful API** using Express.js with TypeScript:
- **Server Framework**: Express.js with middleware for JSON parsing, CORS, and request logging
- **Database Layer**: Drizzle ORM with PostgreSQL for data persistence
- **Service Layer**: Modular services for analysis, scraping, and AI processing
- **Storage Abstraction**: Interface-based storage layer supporting both in-memory and database implementations

Key services include:
- **Analysis Service**: Orchestrates article and social media analysis workflows
- **Scraper Service**: Handles web scraping for article content extraction
- **About Scraper Service**: Scrapes publication About Us/company pages to extract headquarters location using AI
- **OpenAI Service**: Manages AI-powered text analysis and keyword relevance detection
- **Publisher Classifier**: Maintains database of known publishers with geographic scope and location

## Data Storage Solutions
The application uses **PostgreSQL** as the primary database with Drizzle ORM for type-safe database operations:
- **Schema Definition**: Centralized schema definitions in TypeScript with Zod validation
- **Tables**: 
  - `analysis_results`: Stores processed analysis data with metadata
  - `usage_counters`: Tracks tool usage statistics
- **Migrations**: Database schema changes managed through Drizzle Kit
- **Fallback Storage**: In-memory storage implementation for development and testing

## Authentication and Authorization
The application operates as a **public tool without authentication requirements**:
- No user accounts or login system
- Usage tracking based on tool interactions rather than user sessions
- Open access to all analysis features

## Analysis Workflow
The system provides multiple tools with distinct workflows:

**Article Analysis**:
1. URL validation and content scraping
2. **Publication Headquarters Extraction** (URL-based only):
   - Scrapes publication's About Us/company info pages
   - AI extracts headquarters location from page content
   - Falls back to PublisherClassifier database for known publishers
   - For manual input: uses PublisherClassifier only (no About page scraping)
3. Keyword matching against article text, headings, and metadata
4. AI-powered relevance analysis for each keyword match
5. Generation of summary and breakout box recommendations
6. **Special Keyword Breakout** (optional): User-defined terms tracked separately with:
   - Mention counting and snippet extraction
   - Multi-word phrase detection via regex with flexible whitespace matching
   - All terms displayed in results (even if 0 mentions)
   - Visual distinction: purple panels for found terms, gray for unfound terms
   - Clear "(not found in article)" messaging for 0-mention terms
7. Usage counter incrementation and result storage

**Social Media Analysis**:
1. Content extraction from URLs or uploaded images
2. Text summarization under 25 words
3. Keyword matching with context detection
4. Platform identification and source linking
5. Result formatting and storage

**Boolean Search Builder (Boolean Buddy)**:
1. User selects target platform (Google, Twitter/X, LinkedIn, Generic)
2. User creates keyword groups with operator selection (AND, OR, NOT)
3. System generates platform-specific boolean syntax:
   - Google/Twitter: Implicit AND (spaces), OR (uppercase), NOT (minus prefix)
   - LinkedIn: Explicit AND, OR (uppercase), NOT (word prefix with AND joiner)
4. Copy-to-clipboard functionality for easy query usage
5. Platform-specific tips and syntax guidance displayed

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL hosting service for production data storage
- **Drizzle ORM**: Type-safe database toolkit for schema management and queries

## AI and Analysis Services
- **OpenAI API**: Provides GPT-4o for content analysis, summarization, and keyword relevance detection
- **JSDOM**: Server-side DOM manipulation for web scraping and content extraction

## UI and Styling
- **shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Unstyled, accessible UI components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for UI elements

## Development and Build Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Type system for JavaScript
- **ESBuild**: JavaScript bundler for production builds
- **TanStack React Query**: Data fetching and caching library

## Web Scraping and Processing
- **node-html-parser**: HTML parsing for content extraction
- **date-fns**: Date manipulation and formatting utilities
- **Zod**: Schema validation library for runtime type checking

The application integrates with external services primarily through the OpenAI API for AI-powered analysis and Neon for database hosting, while maintaining flexibility for future integrations with social media platforms and content management systems.