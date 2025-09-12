import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Loader2, ExternalLink, Link as LinkIcon, Globe, Calendar, User, AlertCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface URLExpansionResult {
  shortUrl: string;
  expandedUrl: string;
  title?: string;
  publisher?: string;
  description?: string;
  favicon?: string;
  error?: string;
}

export default function URLExpander() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<URLExpansionResult | null>(null);

  const expandMutation = useMutation({
    mutationFn: async (shortUrl: string) => {
      const response = await apiRequest('POST', '/api/expand-url', { url: shortUrl });
      return await response.json() as URLExpansionResult;
    },
    onSuccess: (data) => {
      setResult(data);
    },
    onError: (error) => {
      console.error('URL expansion error:', error);
      setResult({
        shortUrl: url,
        expandedUrl: '',
        error: 'Failed to expand URL. Please check the URL and try again.'
      });
    }
  });

  const handleExpand = () => {
    if (!url.trim()) return;
    
    // Basic URL validation
    try {
      new URL(url.startsWith('http') ? url : `https://${url}`);
    } catch {
      setResult({
        shortUrl: url,
        expandedUrl: '',
        error: 'Please enter a valid URL (e.g., bit.ly/example or https://bit.ly/example)'
      });
      return;
    }

    expandMutation.mutate(url);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleExpand();
    }
  };

  const formatUrl = (url: string) => {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname + urlObj.pathname;
    } catch {
      return url;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          🔗 URL Expander
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          Expand short links and discover the original URL, title, and publisher information
        </p>
      </div>

      {/* Input Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <LinkIcon className="w-5 h-5" />
            <span>Enter Short URL</span>
          </CardTitle>
          <CardDescription>
            Paste any short link (bit.ly, tinyurl.com, t.co, etc.) to expand and get metadata
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Input
              data-testid="input-short-url"
              type="text"
              placeholder="https://bit.ly/example or bit.ly/example"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button
              data-testid="button-expand-url"
              onClick={handleExpand}
              disabled={expandMutation.isPending || !url.trim()}
              className="px-6"
            >
              {expandMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Expanding...
                </>
              ) : (
                'Expand URL'
              )}
            </Button>
          </div>

          <div className="text-xs text-gray-500">
            <span className="font-medium">Tip:</span> Works with bit.ly, tinyurl.com, t.co, goo.gl, and most URL shorteners
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      {result && (
        <Card data-testid="url-expansion-result">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="w-5 h-5" />
              <span>Expansion Result</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.error ? (
              <Alert>
                <AlertCircle className="w-4 h-4" />
                <AlertDescription data-testid="error-message">
                  {result.error}
                </AlertDescription>
              </Alert>
            ) : (
              <>
                {/* URL Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-600">Original Short URL</div>
                    <div className="p-3 bg-red-50 rounded-lg border">
                      <code className="text-sm break-all" data-testid="short-url-display">
                        {result.shortUrl}
                      </code>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-600">Expanded URL</div>
                    <div className="p-3 bg-green-50 rounded-lg border">
                      <code className="text-sm break-all" data-testid="expanded-url-display">
                        {result.expandedUrl}
                      </code>
                    </div>
                  </div>
                </div>

                {/* Metadata */}
                {(result.title || result.publisher || result.description) && (
                  <div className="space-y-3 pt-2 border-t">
                    <h4 className="font-medium text-gray-900">Page Information</h4>
                    
                    {result.title && (
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-gray-600 flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>Title</span>
                        </div>
                        <div className="text-lg font-semibold text-gray-900" data-testid="page-title">
                          {result.title}
                        </div>
                      </div>
                    )}

                    {result.publisher && (
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-gray-600 flex items-center space-x-1">
                          <User className="w-3 h-3" />
                          <span>Publisher</span>
                        </div>
                        <Badge variant="secondary" data-testid="page-publisher">
                          {result.publisher}
                        </Badge>
                      </div>
                    )}

                    {result.description && (
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-gray-600">Description</div>
                        <p className="text-sm text-gray-700 leading-relaxed" data-testid="page-description">
                          {result.description}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Action Button */}
                <div className="pt-2 border-t">
                  <Button
                    data-testid="button-visit-url"
                    variant="outline"
                    asChild
                    className="w-full sm:w-auto"
                  >
                    <a 
                      href={result.expandedUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Visit {formatUrl(result.expandedUrl)}</span>
                    </a>
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Information */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="space-y-3">
            <h4 className="font-medium text-blue-900">How URL Expansion Works</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Follows redirects to find the final destination URL</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Extracts page metadata including title, publisher, and description</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Helps verify links before clicking for safety and transparency</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Useful for research, social media monitoring, and link verification</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}