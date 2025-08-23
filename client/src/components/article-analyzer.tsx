import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link2, Upload, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import KeywordManager from "./keyword-manager";
import AnalysisResults from "./analysis-results";
import type { AnalyzeArticleRequest, AnalysisResult } from "@shared/schema";

export default function ArticleAnalyzer() {
  const [url, setUrl] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [showSOPHelper, setShowSOPHelper] = useState(false);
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
      toast({
        title: "Analysis failed",
        description: error.message || "Failed to analyze article. Please check the URL and try again.",
        variant: "destructive",
      });
    },
  });

  const handleAnalyze = () => {
    if (!url.trim()) {
      toast({
        title: "URL required",
        description: "Please enter an article URL to analyze.",
        variant: "destructive",
      });
      return;
    }

    if (keywords.length === 0) {
      toast({
        title: "Keywords required",
        description: "Please add at least one keyword to track.",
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

    analyzeMutation.mutate({ url, keywords });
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
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Input Section */}
      <div className="lg:col-span-2 space-y-6">
        {/* Keywords Input */}
        <KeywordManager
          keywords={keywords}
          onKeywordsChange={setKeywords}
          placeholder="Enter keywords (e.g., Board of Governors, climate change)"
        />

        {/* Article URL Input */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm" data-testid="article-url-input">
          <h3 className="text-lg font-semibold text-charcoal mb-4 flex items-center gap-2">
            <Link2 className="text-purple-primary" />
            Article URL
          </h3>
          <div className="space-y-4">
            <Input
              type="url"
              placeholder="Paste article URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0 text-gray-900 placeholder-gray-500 text-lg"
              data-testid="input-article-url"
            />
            <Button
              onClick={handleAnalyze}
              disabled={analyzeMutation.isPending}
              className="w-full bg-purple-primary hover:bg-purple-600 text-white font-medium py-4 px-6 rounded-xl transition-colors shadow-purple"
              data-testid="button-analyze-article"
            >
              <div className="flex items-center gap-2">
                🔍 {analyzeMutation.isPending ? "Analyzing..." : "Analyze Article"}
              </div>
            </Button>
          </div>
        </div>

        {/* Optional SOP Upload */}
        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200" data-testid="sop-upload">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-md font-medium text-gray-700 flex items-center gap-2">
              <Upload className="text-gray-500 w-4 h-4" />
              Optional: Upload Report Template/SOP
            </h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSOPHelper(!showSOPHelper)}
              className="text-purple-primary hover:text-purple-600"
              data-testid="button-sop-helper"
            >
              <Info className="w-4 h-4" />
            </Button>
          </div>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-purple-primary hover:bg-purple-50 transition-colors cursor-pointer">
            <Upload className="text-gray-400 text-2xl mb-2 mx-auto" />
            <p className="text-gray-600 text-sm">Drop files here or click to browse</p>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-1">
        <div className="sticky top-24">
          <AnalysisResults
            result={result}
            loading={analyzeMutation.isPending}
            onExport={handleExport}
          />
        </div>
      </div>

      {/* SOP Helper Panel */}
      {showSOPHelper && (
        <div className="fixed right-4 top-20 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl z-40 p-6" data-testid="sop-helper">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-charcoal flex items-center gap-2">
              <Info className="text-purple-primary" />
              SOP Guidelines
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSOPHelper(false)}
              className="text-gray-400 hover:text-gray-600"
              data-testid="button-close-sop"
            >
              ✕
            </Button>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p><strong>Report Structure:</strong></p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Media Source (Bold)</li>
              <li>Headline (Italic)</li>
              <li>Publication Date</li>
              <li>Keyword Relevance Summary</li>
            </ul>
            <p><strong>Format:</strong> Calibri, 11pt font</p>
            <p><strong>Breakout boxes</strong> for key terms when mentioned 3+ times</p>
          </div>
        </div>
      )}
    </div>
  );
}
