import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Search, Filter, Book, ArrowLeft, Hash } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: string;
  example: string | null;
  related: string[] | null;
  aka: string[] | null;
  createdAt: Date | null;
}

export default function Glossary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: terms, isLoading, error } = useQuery<GlossaryTerm[]>({
    queryKey: ['/api/help/glossary', { search: searchQuery, category: selectedCategory }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory && selectedCategory !== 'all') params.append('category', selectedCategory);
      
      const response = await fetch(`/api/help/glossary?${params}`);
      if (!response.ok) throw new Error('Failed to fetch glossary terms');
      return response.json();
    }
  });

  // Extract unique categories for filters
  const categories = terms ? Array.from(new Set(terms.map(t => t.category))) : [];

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Failed to load glossary</h2>
          <p className="text-gray-600 dark:text-gray-300">Please try again later</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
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
            <span className="text-gray-300">|</span>
            <Button
              data-testid="button-back-to-help"
              variant="ghost"
              size="sm"
              asChild
            >
              <Link href="/help">
                Help Center
              </Link>
            </Button>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
            <Hash className="w-4 h-4" />
            <span>Glossary</span>
          </div>
        </div>

        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Hash className="w-10 h-10 text-green-600" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Social Listening Glossary
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive definitions of social listening terms, metrics, and concepts
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Input
                  data-testid="input-glossary-search"
                  type="text"
                  placeholder="Search terms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              </div>
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger data-testid="select-category">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {(searchQuery || (selectedCategory !== 'all')) && (
            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {terms?.length || 0} terms found
                </span>
              </div>
              <Button
                data-testid="button-clear-filters"
                variant="outline"
                size="sm"
                onClick={clearFilters}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid md:grid-cols-2 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-48">
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Terms Grid */}
        {terms && (
          <div className="grid md:grid-cols-2 gap-6">
            {terms.map((term) => (
              <Card
                key={term.id}
                className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-green-200 dark:hover:border-green-800 h-full flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                        {term.term}
                      </CardTitle>
                      <Badge variant="secondary" className="mt-2">
                        {term.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div>
                    <CardDescription className="text-sm mb-4 line-clamp-3">
                      {term.definition}
                    </CardDescription>
                    
                    {term.aka && term.aka.length > 0 && (
                      <div className="mb-3">
                        <span className="text-xs text-gray-500 font-medium">Also known as: </span>
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          {term.aka.join(', ')}
                        </span>
                      </div>
                    )}

                    {term.related && term.related.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {term.related.slice(0, 3).map(relatedTerm => (
                          <Badge key={relatedTerm} variant="outline" className="text-xs">
                            {relatedTerm}
                          </Badge>
                        ))}
                        {term.related.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{term.related.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  <Button
                    data-testid={`button-view-term-${term.term.toLowerCase().replace(/\s+/g, '-')}`}
                    asChild
                    className="w-full mt-auto"
                  >
                    <Link href={`/help/glossary/${encodeURIComponent(term.term)}`}>
                      View Definition
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {terms && terms.length === 0 && (
          <div className="text-center py-12">
            <Hash className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">
              No terms found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Try adjusting your search terms or filters
            </p>
            <Button
              data-testid="button-clear-search"
              variant="outline"
              onClick={clearFilters}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}