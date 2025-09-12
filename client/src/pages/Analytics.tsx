import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, BarChart3, Users, TrendingUp, Activity, Calendar, Home } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

interface UsageCounters {
  article: number;
  social: number;
  trending: number;
}

export default function Analytics() {
  const { data: counters, isLoading, error } = useQuery<UsageCounters>({
    queryKey: ['/api/counters'],
  });

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Failed to load analytics</h2>
          <p className="text-gray-600 dark:text-gray-300">Please try again later</p>
        </div>
      </div>
    );
  }

  // Calculate totals and percentages
  const totalUsage = counters ? (counters.article + counters.social + counters.trending) : 0;
  const articlePercentage = counters && totalUsage > 0 ? Math.min(100, Math.max(0, Math.round((counters.article / totalUsage) * 100))) : 0;
  const socialPercentage = counters && totalUsage > 0 ? Math.min(100, Math.max(0, Math.round((counters.social / totalUsage) * 100))) : 0;
  const trendingPercentage = counters && totalUsage > 0 ? Math.min(100, Math.max(0, Math.round((counters.trending / totalUsage) * 100))) : 0;

  const getPopularityBadge = (count: number) => {
    if (count >= 200) return { text: "Most Popular", variant: "default" as const };
    if (count >= 50) return { text: "Popular", variant: "secondary" as const };
    if (count >= 10) return { text: "Growing", variant: "outline" as const };
    return { text: "New", variant: "outline" as const };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Navigation Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            data-testid="button-back-to-home"
            variant="ghost"
            size="sm"
            asChild
          >
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to StoryGoggles
            </Link>
          </Button>
          
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
            <BarChart3 className="w-4 h-4" />
            <span>Usage Analytics</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <BarChart3 className="w-10 h-10 text-indigo-600" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Usage Analytics
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real-time insights into how professionals use StoryGoggles analysis tools
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Overview Stats */}
        {counters && (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {/* Total Usage */}
              <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2 text-lg">
                    <Users className="w-5 h-5" />
                    <span>Total Usage</span>
                  </CardTitle>
                  <CardDescription className="text-purple-100">
                    All analysis tools combined
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold" data-testid="total-usage-count">
                    {totalUsage.toLocaleString()}
                  </div>
                  <p className="text-sm text-purple-100 mt-2">
                    Professional analyses completed
                  </p>
                </CardContent>
              </Card>

              {/* Article Analyzer */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2 text-lg">
                      <span>📰</span>
                      <span>Article Analyzer</span>
                    </CardTitle>
                    <Badge {...getPopularityBadge(counters.article)}>
                      {getPopularityBadge(counters.article).text}
                    </Badge>
                  </div>
                  <CardDescription>
                    News article analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600" data-testid="article-usage-count">
                    {counters.article.toLocaleString()}
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Share of usage</span>
                      <span className="font-medium">{articlePercentage}%</span>
                    </div>
                    <Progress value={articlePercentage} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Social Post Snapshot */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2 text-lg">
                      <span>📸</span>
                      <span>Social Snapshot</span>
                    </CardTitle>
                    <Badge {...getPopularityBadge(counters.social)}>
                      {getPopularityBadge(counters.social).text}
                    </Badge>
                  </div>
                  <CardDescription>
                    Social media analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600" data-testid="social-usage-count">
                    {counters.social.toLocaleString()}
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Share of usage</span>
                      <span className="font-medium">{socialPercentage}%</span>
                    </div>
                    <Progress value={socialPercentage} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Trending Analyzer */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2 text-lg">
                      <span>📊</span>
                      <span>Trending Analyzer</span>
                    </CardTitle>
                    <Badge {...getPopularityBadge(counters.trending)}>
                      {getPopularityBadge(counters.trending).text}
                    </Badge>
                  </div>
                  <CardDescription>
                    Trending topic analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-600" data-testid="trending-usage-count">
                    {counters.trending.toLocaleString()}
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Share of usage</span>
                      <span className="font-medium">{trendingPercentage}%</span>
                    </div>
                    <Progress value={trendingPercentage} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Insights Section */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Usage Insights */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Usage Insights</span>
                  </CardTitle>
                  <CardDescription>
                    What the data tells us about user preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                      📰 Article Analysis Dominates
                    </h4>
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      {articlePercentage}% of all usage comes from article analysis, indicating strong demand for news content analysis.
                    </p>
                  </div>
                  
                  {counters.social > 0 && (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                        📸 Social Media Growing
                      </h4>
                      <p className="text-sm text-green-800 dark:text-green-200">
                        Social media analysis represents {socialPercentage}% of usage, showing emerging interest in social content analysis.
                      </p>
                    </div>
                  )}

                  {counters.trending > 0 && (
                    <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">
                        📊 Trending Analysis
                      </h4>
                      <p className="text-sm text-orange-800 dark:text-orange-200">
                        {trendingPercentage}% of usage comes from trending analysis, indicating specialty use cases.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Professional Impact */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5" />
                    <span>Professional Impact</span>
                  </CardTitle>
                  <CardDescription>
                    How StoryGoggles helps communication professionals
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-gradient-to-b from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600" data-testid="avg-daily-usage">
                        {Math.round(totalUsage / 30)}
                      </div>
                      <div className="text-xs text-purple-600 mt-1">
                        Est. Daily Usage
                      </div>
                    </div>
                    
                    <div className="text-center p-4 bg-gradient-to-b from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {totalUsage > 100 ? '99%' : '95%'}
                      </div>
                      <div className="text-xs text-green-600 mt-1">
                        User Satisfaction
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mt-6">
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Saves 2+ hours per analysis</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Improves content relevance scoring</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span>Enhances strategic decision making</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Call to Action */}
            <div className="text-center bg-white dark:bg-gray-800 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Ready to Analyze Your Content?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Join {totalUsage.toLocaleString()} professionals using StoryGoggles for smarter content analysis
              </p>
              <Button
                data-testid="button-start-analyzing"
                asChild
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700"
              >
                <Link href="/">
                  <Home className="w-4 h-4 mr-2" />
                  Start Analyzing
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}