import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Book, Clock, Users, Star, Download, Share2, Bookmark } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
interface FrameworkData {
  id: string;
  name: string;
  slug: string;
  category: string;
  whenToUse: string;
  structure: string;
  exampleUse: string;
  tags: string[] | null;
  createdAt: Date | null;
  // Extended properties we'll expect in the full framework
  description?: string;
  difficulty?: string;
  timeToImplement?: string;
  keyComponents?: string[];
  steps?: string[];
  outcomes?: string[];
  tips?: string[];
}

export default function FrameworkDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { toast } = useToast();

  const { data: framework, isLoading, error } = useQuery<FrameworkData>({
    queryKey: ['/api/help/frameworks', slug],
    queryFn: async () => {
      const response = await fetch(`/api/help/frameworks/${slug}`);
      if (!response.ok) throw new Error('Framework not found');
      return response.json();
    },
    enabled: !!slug
  });

  const handleExport = async () => {
    if (!framework) return;
    
    // Create markdown content
    const markdown = `# ${framework.name}

**Category:** ${framework.category}
**Difficulty:** ${framework.difficulty}
**Time to Implement:** ${framework.timeToImplement}

## Description
${framework.description}

## When to Use
${framework.whenToUse}

## Key Components
${framework.keyComponents.map(component => `- ${component}`).join('\n')}

## Structure
${framework.structure}

## Implementation Steps
${framework.steps.map((step, index) => `${index + 1}. ${step}`).join('\n')}

## Expected Outcomes
${framework.outcomes.map(outcome => `- ${outcome}`).join('\n')}

## Tips for Success
${framework.tips.map(tip => `- ${tip}`).join('\n')}

---
*Exported from StoryGoggles Help Center*`;

    // Create and download file
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${framework.slug}-framework.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Framework exported",
      description: "The framework has been downloaded as a markdown file."
    });
  };

  const handleShare = async () => {
    if (!framework) return;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: framework.name,
          text: framework.description,
          url: window.location.href
        });
      } catch (error) {
        // User cancelled or sharing failed
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link copied",
          description: "Framework link copied to clipboard."
        });
      } catch (error) {
        toast({
          title: "Failed to copy",
          description: "Could not copy link to clipboard.",
          variant: "destructive"
        });
      }
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Framework not found</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">The requested framework could not be found.</p>
          <Button asChild>
            <Link href="/help/frameworks">Back to Framework Library</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Skeleton className="h-8 w-64 mb-8" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
            <div className="space-y-4">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!framework) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Button
            data-testid="button-back-to-frameworks"
            variant="ghost"
            size="sm"
            asChild
          >
            <Link href="/help/frameworks">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Framework Library
            </Link>
          </Button>

          <div className="flex items-center space-x-2">
            <Button
              data-testid="button-share-framework"
              variant="outline"
              size="sm"
              onClick={handleShare}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button
              data-testid="button-export-framework"
              variant="outline"
              size="sm"
              onClick={handleExport}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <Book className="w-8 h-8 text-blue-600" />
                <Badge variant="secondary">{framework.category}</Badge>
                <Star className="w-5 h-5 text-yellow-500" />
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {framework.name}
              </h1>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                {framework.description || framework.whenToUse}
              </p>

              <div className="flex flex-wrap gap-2">
                {(framework.tags || []).map(tag => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* When to Use */}
            <Card>
              <CardHeader>
                <CardTitle>When to Use This Framework</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300">
                  {framework.whenToUse}
                </p>
              </CardContent>
            </Card>

            {/* Key Components */}
            {(framework.keyComponents && framework.keyComponents.length > 0) && (
              <Card>
                <CardHeader>
                  <CardTitle>Key Components</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {framework.keyComponents.map((component, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 dark:text-gray-300">{component}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Structure */}
            <Card>
              <CardHeader>
                <CardTitle>Framework Structure</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                    {framework.structure}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Implementation Steps */}
            {(framework.steps && framework.steps.length > 0) && (
              <Card>
                <CardHeader>
                  <CardTitle>Implementation Steps</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-4">
                    {framework.steps.map((step, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-blue-500 text-white text-sm font-bold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">{step}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            )}

            {/* Expected Outcomes */}
            {(framework.outcomes && framework.outcomes.length > 0) && (
              <Card>
                <CardHeader>
                  <CardTitle>Expected Outcomes</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {framework.outcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 dark:text-gray-300">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Tips for Success */}
            {(framework.tips && framework.tips.length > 0) && (
              <Card>
                <CardHeader>
                  <CardTitle>Tips for Success</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {framework.tips.map((tip, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 dark:text-gray-300">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Framework Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Framework Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <div>
                    <div className="font-medium">Time to Implement</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {framework.timeToImplement || 'Quick read'}
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-gray-500" />
                  <div>
                    <div className="font-medium">Difficulty Level</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {framework.difficulty || 'All levels'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  data-testid="button-export-full"
                  onClick={handleExport}
                  className="w-full"
                  variant="outline"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export as Markdown
                </Button>
                
                <Button
                  data-testid="button-share-full"
                  onClick={handleShare}
                  className="w-full"
                  variant="outline"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Framework
                </Button>

                <Button
                  data-testid="button-bookmark"
                  className="w-full"
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Bookmark feature",
                      description: "Bookmarking will be available in a future update."
                    });
                  }}
                >
                  <Bookmark className="w-4 h-4 mr-2" />
                  Bookmark
                </Button>
              </CardContent>
            </Card>

            {/* Related Frameworks */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Explore More</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button
                    data-testid="button-browse-category"
                    asChild
                    variant="outline"
                    className="w-full"
                  >
                    <Link href={`/help/frameworks?category=${encodeURIComponent(framework.category)}`}>
                      Browse {framework.category}
                    </Link>
                  </Button>
                  
                  <Button
                    data-testid="button-all-frameworks"
                    asChild
                    variant="outline"
                    className="w-full"
                  >
                    <Link href="/help/frameworks">
                      All Frameworks
                    </Link>
                  </Button>

                  <Button
                    data-testid="button-help-center"
                    asChild
                    variant="outline"
                    className="w-full"
                  >
                    <Link href="/help">
                      Help Center Home
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}