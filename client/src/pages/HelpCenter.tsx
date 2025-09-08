import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Book, FileText, Brain, HelpCircle, Search, Star, Trophy, Clock, ArrowLeft, Home } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface SearchResult {
  frameworks: Array<{ id: string; name: string; slug: string; category: string; description: string; }>;
  glossary: Array<{ id: string; term: string; definition: string; category: string; }>;
  playbooks: Array<{ id: string; title: string; slug: string; description: string; }>;
}

export default function HelpCenter() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch(`/api/help/search?q=${encodeURIComponent(query)}`);
      const results = await response.json();
      setSearchResults(results);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  const features = [
    {
      title: "Framework Library",
      description: "Strategic frameworks like SWOT, PESO, AIDA, and more to structure your social listening approach",
      icon: Book,
      path: "/help/frameworks",
      color: "bg-blue-500",
      stats: "11 frameworks"
    },
    {
      title: "Glossary",
      description: "Comprehensive definitions of social listening terms and concepts",
      icon: FileText,
      path: "/help/glossary",
      color: "bg-green-500",
      stats: "42+ terms"
    },
    {
      title: "Playbooks",
      description: "Step-by-step guides and templates for common social listening scenarios",
      icon: HelpCircle,
      path: "/help/playbooks",
      color: "bg-purple-500",
      stats: "5 playbooks"
    },
    {
      title: "Interactive Quizzes",
      description: "Test your knowledge and earn badges while learning social listening best practices",
      icon: Brain,
      path: "/help/quizzes",
      color: "bg-orange-500",
      stats: "3 quizzes"
    }
  ];

  const quickLinks = [
    { title: "Getting Started with Social Listening", path: "/help/frameworks/getting-started" },
    { title: "Crisis Management Framework", path: "/help/frameworks/crisis-management" },
    { title: "What is Share of Voice?", path: "/help/glossary/Share%20of%20Voice" },
    { title: "Sentiment Analysis Guide", path: "/help/playbooks/sentiment-analysis-guide" },
    { title: "Social Listening Fundamentals Quiz", path: "/help/quizzes/social-listening-fundamentals" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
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
            <Home className="w-4 h-4" />
            <span>Help Center</span>
          </div>
        </div>
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Social Listening Pro Help Center
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Master social listening with comprehensive frameworks, definitions, guides, and interactive learning experiences.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Input
              data-testid="input-help-search"
              type="text"
              placeholder="Search frameworks, terms, or guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 text-lg"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Button
              data-testid="button-search"
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
              size="sm"
              disabled={isSearching}
            >
              {isSearching ? "..." : "Search"}
            </Button>
          </form>

          {/* Search Results */}
          {searchResults && (
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <Tabs defaultValue="frameworks" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="frameworks">
                    Frameworks ({searchResults.frameworks.length})
                  </TabsTrigger>
                  <TabsTrigger value="glossary">
                    Glossary ({searchResults.glossary.length})
                  </TabsTrigger>
                  <TabsTrigger value="playbooks">
                    Playbooks ({searchResults.playbooks.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="frameworks" className="space-y-3">
                  {searchResults.frameworks.map((framework) => (
                    <div key={framework.id} className="border rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <Link
                        data-testid={`link-framework-${framework.slug}`}
                        href={`/help/frameworks/${framework.slug}`}
                        className="block"
                      >
                        <h3 className="font-semibold text-blue-600 dark:text-blue-400">{framework.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{framework.description}</p>
                        <Badge variant="secondary" className="mt-2">{framework.category}</Badge>
                      </Link>
                    </div>
                  ))}
                  {searchResults.frameworks.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No frameworks found</p>
                  )}
                </TabsContent>

                <TabsContent value="glossary" className="space-y-3">
                  {searchResults.glossary.map((term) => (
                    <div key={term.id} className="border rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <Link
                        data-testid={`link-glossary-${term.term}`}
                        href={`/help/glossary/${encodeURIComponent(term.term)}`}
                        className="block"
                      >
                        <h3 className="font-semibold text-green-600 dark:text-green-400">{term.term}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{term.definition.substring(0, 150)}...</p>
                        <Badge variant="secondary" className="mt-2">{term.category}</Badge>
                      </Link>
                    </div>
                  ))}
                  {searchResults.glossary.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No glossary terms found</p>
                  )}
                </TabsContent>

                <TabsContent value="playbooks" className="space-y-3">
                  {searchResults.playbooks.map((playbook) => (
                    <div key={playbook.id} className="border rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <Link
                        data-testid={`link-playbook-${playbook.slug}`}
                        href={`/help/playbooks/${playbook.slug}`}
                        className="block"
                      >
                        <h3 className="font-semibold text-purple-600 dark:text-purple-400">{playbook.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{playbook.description}</p>
                      </Link>
                    </div>
                  ))}
                  {searchResults.playbooks.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No playbooks found</p>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <Card key={feature.title} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 dark:hover:border-blue-800">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className={`${feature.color} p-3 rounded-xl text-white group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline">{feature.stats}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">{feature.description}</CardDescription>
                  <Button
                    data-testid={`button-${feature.path.replace('/help/', '').replace('/', '-')}`}
                    asChild
                    className="w-full"
                  >
                    <Link href={feature.path}>
                      Explore {feature.title}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Links */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span>Popular Resources</span>
            </CardTitle>
            <CardDescription>
              Jump right into our most popular frameworks, terms, and guides
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  data-testid={`link-quick-${index}`}
                  href={link.path}
                  className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-sm font-medium">{link.title}</span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div className="p-6">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">61+</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Total Resources</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">3</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Interactive Quizzes</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">5</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Actionable Playbooks</div>
          </div>
        </div>
      </div>
    </div>
  );
}