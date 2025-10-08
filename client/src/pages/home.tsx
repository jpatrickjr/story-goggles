import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import logoUrl from '../assets/logo.png';
import ArticleAnalyzer from "@/components/article-analyzer";
import SocialAnalyzer from "@/components/social-analyzer";
import { TrendingAnalyzer } from "@/components/trending-analyzer";
import URLExpander from "@/components/url-expander";
import BooleanBuddy from "@/components/boolean-buddy";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [activeTab, setActiveTab] = useState<'article' | 'social' | 'trending' | 'url-expander' | 'boolean-buddy'>('article');

  // Fetch usage counters
  const { data: counters } = useQuery<{ article: number; social: number; trending: number }>({
    queryKey: ['/api/counters'],
  });

  return (
    <div className="min-h-screen bg-white font-calibri">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50" data-testid="header">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center space-x-1.5 sm:space-x-3">
              <img 
                src={logoUrl} 
                alt="StoryGoggles Logo" 
                className="w-8 h-8 sm:w-12 sm:h-12 rounded-xl shadow-sm border border-gray-100" 
                data-testid="logo-icon" 
              />
              <h1 className="text-base sm:text-2xl font-bold text-purple-primary" data-testid="app-title">StoryGoggles</h1>
            </div>
            <nav className="flex space-x-2 sm:space-x-6">
              <Link 
                href="/analytics" 
                className="text-xs sm:text-base text-gray-600 hover:text-purple-primary transition-colors px-1 py-1" 
                data-testid="link-analytics"
              >
                Analytics
              </Link>
              <Link 
                href="/help" 
                className="text-xs sm:text-base text-gray-600 hover:text-purple-primary transition-colors px-1 py-1" 
                data-testid="link-help-center"
              >
                Help Center
              </Link>
              <Link 
                href="/suggestions" 
                className="text-xs sm:text-base text-gray-600 hover:text-purple-primary transition-colors px-1 py-1" 
                data-testid="link-suggestions"
              >
                Suggestions
              </Link>
              <Link 
                href="/about" 
                className="text-xs sm:text-base text-gray-600 hover:text-purple-primary transition-colors px-1 py-1" 
                data-testid="link-about"
              >
                About
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-8">
        {/* Tool Tabs */}
        <div className="mb-6 sm:mb-8" data-testid="tool-tabs">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              <Button
                variant="ghost"
                className={`flex-1 sm:flex-none py-3 sm:py-4 px-2 sm:px-4 border-b-2 font-medium text-xs sm:text-sm ${
                  activeTab === 'article'
                    ? 'border-purple-primary text-purple-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                onClick={() => setActiveTab('article')}
                data-testid="tab-article"
              >
                <span className="hidden sm:inline">📰 Article Analyzer</span>
                <span className="sm:hidden">📰 Article</span>
              </Button>
              <Button
                variant="ghost"
                className={`flex-1 sm:flex-none py-3 sm:py-4 px-2 sm:px-4 border-b-2 font-medium text-xs sm:text-sm ml-4 sm:ml-8 ${
                  activeTab === 'social'
                    ? 'border-purple-primary text-purple-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                onClick={() => setActiveTab('social')}
                data-testid="tab-social"
              >
                <span className="hidden sm:inline">📸 Social Post Snapshot</span>
                <span className="sm:hidden">📸 Social</span>
              </Button>
              <Button
                variant="ghost"
                className={`flex-1 sm:flex-none py-3 sm:py-4 px-2 sm:px-4 border-b-2 font-medium text-xs sm:text-sm ml-4 sm:ml-8 ${
                  activeTab === 'trending'
                    ? 'border-purple-primary text-purple-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                onClick={() => setActiveTab('trending')}
                data-testid="tab-trending"
              >
                <span className="hidden sm:inline">📊 Trending Analyzer</span>
                <span className="sm:hidden">📊 Trending</span>
              </Button>
              <Button
                variant="ghost"
                className={`flex-1 sm:flex-none py-3 sm:py-4 px-2 sm:px-4 border-b-2 font-medium text-xs sm:text-sm ml-4 sm:ml-8 ${
                  activeTab === 'url-expander'
                    ? 'border-purple-primary text-purple-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                onClick={() => setActiveTab('url-expander')}
                data-testid="tab-url-expander"
              >
                <span className="hidden sm:inline">🔗 URL Expander</span>
                <span className="sm:hidden">🔗 URL</span>
              </Button>
              <Button
                variant="ghost"
                className={`flex-1 sm:flex-none py-3 sm:py-4 px-2 sm:px-4 border-b-2 font-medium text-xs sm:text-sm ml-4 sm:ml-8 ${
                  activeTab === 'boolean-buddy'
                    ? 'border-purple-primary text-purple-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                onClick={() => setActiveTab('boolean-buddy')}
                data-testid="tab-boolean-buddy"
              >
                <span className="hidden sm:inline">🔍 Boolean Buddy</span>
                <span className="sm:hidden">🔍 Boolean</span>
              </Button>
            </nav>
          </div>
        </div>

        {/* Usage Stats */}
        <div className="mb-4 sm:mb-6 text-center" data-testid="usage-stats">
          <p className="text-xs sm:text-sm text-gray-600 px-2">
            {activeTab === 'article' || activeTab === 'social' || activeTab === 'trending' ? (
              <>
                <span className="font-semibold text-purple-primary" data-testid="counter-display">
                  {activeTab === 'article' ? (counters?.article || 0) : 
                   activeTab === 'social' ? (counters?.social || 0) : 
                   (counters?.trending || 0)}
                </span>
                {' '}professionals used this {
                  activeTab === 'article' ? 'Article Analyzer' : 
                  activeTab === 'social' ? 'Social Post Snapshot' : 
                  'Trending Article Analyzer'
                }
              </>
            ) : activeTab === 'url-expander' ? (
              'Expand short links and discover original URLs with metadata for transparency and research'
            ) : (
              'Create powerful boolean search queries for Google, Twitter, LinkedIn, and other platforms'
            )}
          </p>
        </div>

        {/* Tool Content */}
        {activeTab === 'article' ? <ArticleAnalyzer /> : 
         activeTab === 'social' ? <SocialAnalyzer /> : 
         activeTab === 'trending' ? <TrendingAnalyzer /> :
         activeTab === 'url-expander' ? <URLExpander /> :
         <BooleanBuddy />}
      </main>

      {/* Footer */}
      <footer className="bg-mist-gray border-t border-gray-100 mt-6 sm:mt-16" data-testid="footer">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <img 
                src={logoUrl} 
                alt="StoryGoggles Logo" 
                className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg shadow-sm border border-gray-100" 
              />
              <span className="text-purple-primary font-medium text-sm sm:text-base">StoryGoggles</span>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 text-center sm:text-left px-2">
              Free social listening analysis tool for communication professionals
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
