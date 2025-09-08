import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link2, Target, Type, AlertTriangle, HelpCircle, Zap, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import KeywordManager from "./keyword-manager";
import AnalysisResults from "./analysis-results";
import type { AnalyzeArticleRequest, AnalysisResult } from "@shared/schema";

export default function ArticleAnalyzer() {
  const [inputType, setInputType] = useState<'url' | 'manual'>('url');
  const [url, setUrl] = useState("");
  const [manualContent, setManualContent] = useState({
    headline: "",
    source: "",
    date: "",
    content: ""
  });
  const [keywords, setKeywords] = useState<string[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [specialEnabled, setSpecialEnabled] = useState(false);
  const [specialTerms, setSpecialTerms] = useState<string[]>([]);
  const [showTroubleshooting, setShowTroubleshooting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const analyzeMutation = useMutation({
    mutationFn: async (data: AnalyzeArticleRequest) => {
      const response = await apiRequest('POST', '/api/analyze/article', data);
      return await response.json();
    },
    onSuccess: (data: AnalysisResult) => {
      setResult(data);
      queryClient.invalidateQueries({ queryKey: ['/api/counters'] });
      toast({
        title: "Analysis complete",
        description: "Article has been successfully analyzed.",
      });
    },
    onError: (error: Error) => {
      // Smart fallback flow - suggest manual input when URL fails
      if (inputType === 'url' && (error.message?.includes('scrape') || error.message?.includes('access') || error.message?.includes('404'))) {
        toast({
          title: "URL Analysis Failed",
          description: "Try the Manual Article Input tab to paste the content directly.",
          variant: "destructive",
          action: (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setInputType('manual')}
            >
              Try Manual Input
            </Button>
          ),
        });
        setShowTroubleshooting(true);
      } else {
        toast({
          title: "Analysis failed",
          description: error.message || "Failed to analyze article. Please check your input and try again.",
          variant: "destructive",
        });
      }
    },
  });

  const handleAnalyze = () => {
    if (keywords.length === 0) {
      toast({
        title: "Keywords required",
        description: "Please add at least one keyword to track.",
        variant: "destructive",
      });
      return;
    }

    if (inputType === 'url') {
      if (!url.trim()) {
        toast({
          title: "URL required",
          description: "Please enter an article URL to analyze.",
          variant: "destructive",
        });
        return;
      }

      try {
        new URL(url);
      } catch {
        toast({
          title: "Invalid URL",
          description: "Please enter a valid article URL.",
          variant: "destructive",
        });
        return;
      }

      analyzeMutation.mutate({ 
        url, 
        keywords,
        specialEnabled,
        specialTerms: specialEnabled ? specialTerms : undefined
      });
    } else {
      // Manual input validation
      if (!manualContent.headline.trim() || !manualContent.source.trim() || !manualContent.content.trim()) {
        toast({
          title: "Manual input required",
          description: "Please fill in headline, source, and content fields.",
          variant: "destructive",
        });
        return;
      }

      if (manualContent.content.length < 50) {
        toast({
          title: "Content too short",
          description: "Please enter at least 50 characters of article content.",
          variant: "destructive",
        });
        return;
      }

      analyzeMutation.mutate({ 
        manualContent,
        keywords,
        specialEnabled,
        specialTerms: specialEnabled ? specialTerms : undefined
      });
    }
  };

  const handleQuickAnalyze = () => {
    if (keywords.length === 0) {
      toast({
        title: "Please add keywords",
        description: "Add some keywords to track before analyzing your article.",
        variant: "destructive",
      });
      return;
    }
    
    // Use the same logic as the main analyze function
    handleAnalyze();
  };

  const handleExport = () => {
    if (!result) return;

    const exportData = {
      type: 'Article Analysis Report',
      url: result.sourceUrl,
      generatedAt: new Date().toISOString(),
      source: result.metadata.source,
      headline: result.metadata.headline,
      date: result.metadata.date,
      summary: result.summary,
      keywordMatches: result.keywordMatches,
      breakoutBoxes: result.breakoutBoxes,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `article-analysis-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Report exported",
      description: "Analysis report has been downloaded.",
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
      {/* Input Section */}
      <div className="space-y-4 sm:space-y-6">
        {/* 1. Article Input Options */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm" data-testid="article-input">
          <h3 className="text-base sm:text-lg font-semibold text-charcoal mb-3 sm:mb-4 flex items-center gap-2">
            <Link2 className="text-purple-primary w-4 h-4 sm:w-5 sm:h-5" />
            Article Input
          </h3>
          
          {/* Tab switcher for URL vs Manual */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-4" data-testid="input-type-toggle">
            <Button
              variant={inputType === 'url' ? 'default' : 'ghost'}
              className={`flex-1 py-2 px-4 rounded-md font-medium text-sm ${
                inputType === 'url' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setInputType('url')}
              data-testid="button-url-input"
            >
              <Link2 className="w-4 h-4 mr-1" />
              Article URL
            </Button>
            <Button
              variant={inputType === 'manual' ? 'default' : 'ghost'}
              className={`flex-1 py-2 px-4 rounded-md font-medium text-sm ${
                inputType === 'manual' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setInputType('manual')}
              data-testid="button-manual-input"
            >
              <Type className="w-4 h-4 mr-1" />
              Manual Input
            </Button>
          </div>

          {/* URL Input */}
          {inputType === 'url' && (
            <div className="space-y-4" data-testid="url-input-section">
              <div className="space-y-3">
                <Input
                  type="url"
                  placeholder="Paste article URL here..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0 text-gray-900 placeholder-gray-500 text-lg"
                  data-testid="input-article-url"
                />
                {url.trim() && (
                  <div className="flex gap-2">
                    <Button
                      onClick={handleQuickAnalyze}
                      disabled={analyzeMutation.isPending}
                      className="bg-purple-100 hover:bg-purple-200 text-purple-700 font-medium py-2 px-4 rounded-lg transition-colors border border-purple-200"
                      data-testid="button-quick-analyze-url"
                    >
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Quick Analyze
                      </div>
                    </Button>
                    <Button
                      onClick={() => setUrl("")}
                      variant="outline"
                      className="border-gray-300 text-gray-600 hover:bg-gray-50 py-2 px-4 rounded-lg transition-colors"
                      data-testid="button-clear-url"
                    >
                      <div className="flex items-center gap-2">
                        <X className="w-4 h-4" />
                        Clear
                      </div>
                    </Button>
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-500">Supports news articles from most major publications</p>
            </div>
          )}

          {/* Manual Input */}
          {inputType === 'manual' && (
            <div className="space-y-4" data-testid="manual-input-section">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  placeholder="Article headline..."
                  value={manualContent.headline}
                  onChange={(e) => setManualContent({...manualContent, headline: e.target.value})}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0"
                  data-testid="input-manual-headline"
                />
                <Input
                  placeholder="Source (e.g., CNN, BBC, etc.)..."
                  value={manualContent.source}
                  onChange={(e) => setManualContent({...manualContent, source: e.target.value})}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0"
                  data-testid="input-manual-source"
                />
              </div>
              <Input
                type="date"
                placeholder="Publication date (optional)"
                value={manualContent.date}
                onChange={(e) => setManualContent({...manualContent, date: e.target.value})}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0"
                data-testid="input-manual-date"
              />
              <Textarea
                placeholder="Paste the full article content here..."
                value={manualContent.content}
                onChange={(e) => setManualContent({...manualContent, content: e.target.value})}
                className="min-h-32 px-4 py-3 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0 resize-none"
                data-testid="textarea-manual-content"
              />
              {manualContent.headline.trim() && manualContent.source.trim() && manualContent.content.trim() && (
                <div className="flex gap-2">
                  <Button
                    onClick={handleQuickAnalyze}
                    disabled={analyzeMutation.isPending}
                    className="bg-purple-100 hover:bg-purple-200 text-purple-700 font-medium py-2 px-4 rounded-lg transition-colors border border-purple-200"
                    data-testid="button-quick-analyze-manual"
                  >
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      Quick Analyze
                    </div>
                  </Button>
                  <Button
                    onClick={() => setManualContent({ headline: "", source: "", date: "", content: "" })}
                    variant="outline"
                    className="border-gray-300 text-gray-600 hover:bg-gray-50 py-2 px-4 rounded-lg transition-colors"
                    data-testid="button-clear-manual"
                  >
                    <div className="flex items-center gap-2">
                      <X className="w-4 h-4" />
                      Clear
                    </div>
                  </Button>
                </div>
              )}
              <p className="text-xs text-gray-500">Perfect for articles behind paywalls or when URL scraping fails</p>
            </div>
          )}
        </div>

        {/* 2. Keywords to Track */}
        <KeywordManager
          keywords={keywords}
          onKeywordsChange={setKeywords}
          placeholder="Enter keywords (e.g., Board of Governors, climate change)"
        />

        {/* 3. Special Keyword Breakout */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm" data-testid="special-breakout">
          <div className="flex items-center gap-3 mb-4">
            <Checkbox
              id="special-enabled"
              checked={specialEnabled}
              onCheckedChange={(checked) => setSpecialEnabled(checked as boolean)}
              className="data-[state=checked]:bg-purple-primary data-[state=checked]:border-purple-primary"
              data-testid="checkbox-special-enabled"
            />
            <label 
              htmlFor="special-enabled" 
              className="text-lg font-semibold text-charcoal flex items-center gap-2 cursor-pointer"
            >
              <Target className="text-purple-primary" />
              Special Keyword Breakout
            </label>
          </div>
          
          {specialEnabled && (
            <div className="space-y-3" data-testid="special-terms-manager">
              <KeywordManager
                keywords={specialTerms}
                onKeywordsChange={setSpecialTerms}
                placeholder="Enter special terms (e.g., Board of Governors, Federal Reserve)"
              />
              <p className="text-sm text-gray-600">
                Creates a separate analysis panel focused on these specific terms with highlighted mentions and relevant snippets.
              </p>
            </div>
          )}
        </div>

        {/* 4. Analyze Article Button */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm">
          <Button
            onClick={handleAnalyze}
            disabled={analyzeMutation.isPending}
            className="w-full bg-purple-primary hover:bg-purple-600 text-white font-medium py-4 sm:py-4 px-6 rounded-xl transition-colors shadow-purple min-h-[56px] text-base sm:text-lg"
            data-testid="button-analyze-article"
          >
            <div className="flex items-center justify-center gap-2">
              🔍 {analyzeMutation.isPending ? "Analyzing..." : "Analyze Article"}
            </div>
          </Button>
        </div>

        {/* URL Troubleshooting Assistant */}
        {showTroubleshooting && inputType === 'url' && (
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 shadow-sm" data-testid="troubleshooting-assistant">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-orange-500 mt-1 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-orange-800 mb-3 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5" />
                  URL Troubleshooting Assistant
                </h4>
                <div className="space-y-3 text-sm text-orange-700">
                  <div>
                    <strong>Common URL Issues:</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1 ml-4">
                      <li>Article is behind a paywall or requires login</li>
                      <li>URL is broken, expired, or moved</li>
                      <li>Website blocks automated access</li>
                      <li>Content requires JavaScript to load</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Quick Solutions:</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1 ml-4">
                      <li>Try searching for the same story on a different news site</li>
                      <li>Check if the URL is complete and properly formatted</li>
                      <li>Use the <strong>Manual Input</strong> tab to paste the article text directly</li>
                      <li>Look for archived versions on archive.org or cached versions</li>
                    </ul>
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <Button
                    onClick={() => setInputType('manual')}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm"
                    data-testid="button-switch-to-manual"
                  >
                    Switch to Manual Input
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowTroubleshooting(false)}
                    className="border-orange-300 text-orange-700 hover:bg-orange-100 px-4 py-2 rounded-lg text-sm"
                    data-testid="button-dismiss-troubleshooting"
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Section */}
      <div>
        <AnalysisResults
          result={result}
          loading={analyzeMutation.isPending}
          onExport={handleExport}
        />
      </div>

    </div>
  );
}
