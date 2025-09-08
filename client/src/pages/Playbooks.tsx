import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, FileText, Download, Clock, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface Playbook {
  id: string;
  slug: string;
  title: string;
  description: string;
  objective: string;
  content: string;
  tags: string[] | null;
  createdAt: Date | null;
}

export default function Playbooks() {
  const { data: playbooks, isLoading, error } = useQuery<Playbook[]>({
    queryKey: ['/api/help/playbooks'],
    queryFn: async () => {
      const response = await fetch('/api/help/playbooks');
      if (!response.ok) throw new Error('Failed to fetch playbooks');
      return response.json();
    }
  });

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Failed to load playbooks</h2>
          <p className="text-gray-600 dark:text-gray-300">Please try again later</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 dark:from-gray-900 dark:to-gray-800">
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
            <FileText className="w-4 h-4" />
            <span>Playbooks</span>
          </div>
        </div>

        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <FileText className="w-10 h-10 text-purple-600" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Social Listening Playbooks
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Step-by-step guides and templates for common social listening scenarios
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-64">
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4 mb-4" />
                  <Skeleton className="h-8 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Playbooks Grid */}
        {playbooks && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playbooks.map((playbook) => (
              <Card
                key={playbook.id}
                className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-200 dark:hover:border-purple-800 h-full flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-2">
                        {playbook.title}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <Badge variant="secondary">Template</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div>
                    <CardDescription className="text-sm mb-4 line-clamp-3">
                      {playbook.description}
                    </CardDescription>
                    
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>15-30 min read</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="w-3 h-3" />
                        <span>Template included</span>
                      </div>
                    </div>

                    {playbook.tags && playbook.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {playbook.tags.slice(0, 3).map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {playbook.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{playbook.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  <Button
                    data-testid={`button-view-playbook-${playbook.slug}`}
                    asChild
                    className="w-full mt-auto"
                  >
                    <Link href={`/help/playbooks/${playbook.slug}`}>
                      View Playbook
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {playbooks && playbooks.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">
              No playbooks available
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Playbooks are coming soon. Check back later for step-by-step guides and templates.
            </p>
          </div>
        )}

        {/* Features */}
        <div className="mt-16 bg-white dark:bg-gray-800 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            What You'll Find in Our Playbooks
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Step-by-Step Guides</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Detailed instructions for common social listening scenarios
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Download className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Ready-to-Use Templates</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Downloadable templates and checklists for your campaigns
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Best Practices</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Expert tips and proven strategies from industry professionals
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}