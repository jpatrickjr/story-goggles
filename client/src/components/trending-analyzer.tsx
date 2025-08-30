import { useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { 
  FileText, 
  Upload, 
  Download, 
  Copy, 
  TrendingUp, 
  Calendar, 
  MessageSquare,
  Hash,
  Loader2,
  Tag,
  BarChart3
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface TrendingItem {
  title: string;
  mentions: number;
  latest_date: string | null;
  avg_sentiment: number | null;
  heat_score: number;
  sources: string[];
  explain_why: string;
}

interface TrendingAnalysisResult {
  items: TrendingItem[];
  summary: {
    total_inputs: number;
    unique_titles: number;
    time_window: string;
    top_tags: Array<[string, number]>;
  };
  session_id: string;
}

interface TrendingAnalyzerProps {
  onAnalysisComplete?: () => void;
}

export function TrendingAnalyzer({ onAnalysisComplete }: TrendingAnalyzerProps) {
  const [mode, setMode] = useState<'paste' | 'upload'>('paste');
  const [text, setText] = useState('');
  const [lineType, setLineType] = useState('mixed');
  const [file, setFile] = useState<File | null>(null);
  const [results, setResults] = useState<TrendingAnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const analyzeMutation = useMutation({
    mutationFn: async (data: { mode: string; text?: string; file?: File; lineType: string }) => {
      if (data.mode === 'paste') {
        return await apiRequest('/api/trending/analyze-text', {
          method: 'POST',
          body: JSON.stringify({
            text: data.text,
            lineType: data.lineType
          })
        });
      } else {
        const formData = new FormData();
        formData.append('file', data.file!);
        formData.append('lineType', data.lineType);
        
        return await fetch('/api/trending/analyze-file', {
          method: 'POST',
          body: formData
        }).then(res => {
          if (!res.ok) throw new Error('Analysis failed');
          return res.json();
        });
      }
    },
    onSuccess: (result: TrendingAnalysisResult) => {
      setResults(result);
      // Refresh counters
      queryClient.invalidateQueries({ queryKey: ['/api/counters'] });
      onAnalysisComplete?.();
      toast({
        title: "Analysis Complete!",
        description: `Found ${result.items.length} trending items from ${result.summary.total_inputs} inputs.`,
      });
    },
    onError: (error: Error) => {
      console.error('Analysis error:', error);
      toast({
        title: "Analysis Failed",
        description: error.message || "Unable to analyze content. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAnalyze = () => {
    if (mode === 'paste') {
      if (!text.trim()) {
        toast({
          title: "Input Required",
          description: "Please paste some text to analyze.",
          variant: "destructive",
        });
        return;
      }
      analyzeMutation.mutate({ mode: 'paste', text, lineType });
    } else {
      if (!file) {
        toast({
          title: "File Required",
          description: "Please select a file to upload.",
          variant: "destructive",
        });
        return;
      }
      analyzeMutation.mutate({ mode: 'upload', file, lineType });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validTypes = ['.txt', '.docx', '.pdf'];
      const fileExt = '.' + selectedFile.name.split('.').pop()?.toLowerCase();
      
      if (validTypes.includes(fileExt)) {
        setFile(selectedFile);
      } else {
        toast({
          title: "Invalid File Type",
          description: "Please select a .txt, .docx, or .pdf file.",
          variant: "destructive",
        });
        e.target.value = '';
      }
    }
  };

  const handleCopyTop10 = () => {
    if (!results || results.items.length === 0) return;
    
    const top10 = results.items.slice(0, 10);
    const copyText = [
      "🔥 TOP TRENDING ARTICLES",
      "=" .repeat(30),
      "",
      ...top10.map((item, idx) => 
        `${idx + 1}. ${item.title}\n   📊 Heat Score: ${item.heat_score} | 📝 Mentions: ${item.mentions}${item.latest_date ? ` | 📅 ${item.latest_date}` : ''}`
      ),
      "",
      `📈 Analysis Summary: ${results.summary.unique_titles} unique articles from ${results.summary.total_inputs} inputs`,
      results.summary.time_window !== "No dates found" ? `🕐 Time Range: ${results.summary.time_window}` : ""
    ].filter(Boolean).join('\n');
    
    navigator.clipboard.writeText(copyText);
    toast({
      title: "Copied!",
      description: "Top 10 trending articles copied to clipboard.",
    });
  };

  const handleExportCSV = () => {
    if (!results) return;
    
    const csvUrl = `/api/trending/export-csv/${results.session_id}`;
    window.open(csvUrl, '_blank');
  };

  const getSentimentColor = (sentiment: number | null) => {
    if (sentiment === null) return "bg-gray-500";
    if (sentiment > 0.1) return "bg-green-500";
    if (sentiment < -0.1) return "bg-red-500";
    return "bg-yellow-500";
  };

  const getSentimentLabel = (sentiment: number | null) => {
    if (sentiment === null) return "Neutral";
    if (sentiment > 0.1) return "Positive";
    if (sentiment < -0.1) return "Negative";
    return "Neutral";
  };

  const getHeatScoreColor = (score: number) => {
    if (score >= 80) return "text-red-600 font-bold";
    if (score >= 60) return "text-orange-500 font-semibold";
    if (score >= 40) return "text-yellow-600";
    return "text-gray-500";
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-purple-600" />
            Document-Based Trending Analyzer
          </CardTitle>
          <CardDescription>
            Paste a list or upload a document. We'll rank the top trending articles with heat scores and explain-why notes.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Mode Selection */}
          <div className="flex gap-2">
            <Button
              variant={mode === 'paste' ? 'default' : 'outline'}
              onClick={() => setMode('paste')}
              className="flex items-center gap-2"
              data-testid="button-paste-mode"
            >
              <FileText className="h-4 w-4" />
              Paste Text
            </Button>
            <Button
              variant={mode === 'upload' ? 'default' : 'outline'}
              onClick={() => setMode('upload')}
              className="flex items-center gap-2"
              data-testid="button-upload-mode"
            >
              <Upload className="h-4 w-4" />
              Upload File
            </Button>
          </div>

          {/* Content Type Selection */}
          <div className="space-y-2">
            <Label htmlFor="line-type">Content Type</Label>
            <Select value={lineType} onValueChange={setLineType}>
              <SelectTrigger data-testid="select-content-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mixed">Mixed (Headlines & URLs)</SelectItem>
                <SelectItem value="headline">Headlines Only</SelectItem>
                <SelectItem value="url">URLs Only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Input Area */}
          {mode === 'paste' ? (
            <div className="space-y-2">
              <Label htmlFor="content">Paste Your Content</Label>
              <Textarea
                id="content"
                placeholder="Paste headlines, snippets, or URLs here - one per line..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={8}
                className="font-mono text-sm"
                data-testid="textarea-content"
              />
              <p className="text-xs text-muted-foreground">
                💡 Tip: Each line can be a headline, snippet, or URL
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <Label htmlFor="file">Upload Document</Label>
              <Input
                ref={fileInputRef}
                id="file"
                type="file"
                accept=".txt,.docx,.pdf"
                onChange={handleFileSelect}
                className="cursor-pointer"
                data-testid="input-file-upload"
              />
              {file && (
                <p className="text-sm text-green-600">
                  ✓ Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                📁 Supports .txt, .docx, and .pdf files up to 10MB
              </p>
            </div>
          )}

          {/* Analyze Button */}
          <Button
            onClick={handleAnalyze}
            disabled={analyzeMutation.isPending}
            className="w-full bg-purple-600 hover:bg-purple-700"
            size="lg"
            data-testid="button-analyze"
          >
            {analyzeMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <TrendingUp className="h-4 w-4 mr-2" />
                Analyze Trending Articles
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results Section */}
      {results && (
        <div className="space-y-6">
          {/* Summary Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hash className="h-5 w-5 text-purple-600" />
                Analysis Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{results.summary.total_inputs}</div>
                  <div className="text-sm text-muted-foreground">Total Inputs</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{results.summary.unique_titles}</div>
                  <div className="text-sm text-muted-foreground">Unique Articles</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {results.items.length > 0 ? results.items[0].heat_score : 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Top Heat Score</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-medium text-blue-600">
                    {results.summary.time_window !== "No dates found" ? "✓" : "—"}
                  </div>
                  <div className="text-sm text-muted-foreground">Date Range</div>
                </div>
              </div>

              {/* Time Window */}
              {results.summary.time_window !== "No dates found" && (
                <div className="mb-4">
                  <p className="text-sm">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    <strong>Time Range:</strong> {results.summary.time_window}
                  </p>
                </div>
              )}

              {/* Top Tags */}
              {results.summary.top_tags.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Top Keywords
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {results.summary.top_tags.slice(0, 10).map(([tag, count]) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag} ({count})
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4">
                <Button
                  onClick={handleCopyTop10}
                  variant="outline"
                  className="flex items-center gap-2"
                  data-testid="button-copy-top10"
                >
                  <Copy className="h-4 w-4" />
                  Copy Top 10
                </Button>
                <Button
                  onClick={handleExportCSV}
                  variant="outline"
                  className="flex items-center gap-2"
                  data-testid="button-export-csv"
                >
                  <Download className="h-4 w-4" />
                  Export CSV
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results List */}
          <Card>
            <CardHeader>
              <CardTitle>Trending Articles Ranking</CardTitle>
              <CardDescription>
                Ranked by Heat Score (frequency + recency + sentiment analysis)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {results.items.map((item, index) => (
                  <div
                    key={`${item.title}-${index}`}
                    className="border rounded-lg p-4 space-y-3"
                    data-testid={`result-item-${index}`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs font-mono">
                            #{index + 1}
                          </Badge>
                          <div className={`text-lg font-bold ${getHeatScoreColor(item.heat_score)}`}>
                            {item.heat_score}
                          </div>
                          <span className="text-xs text-muted-foreground">Heat Score</span>
                        </div>
                        <h3 className="font-semibold text-lg leading-tight" data-testid={`text-title-${index}`}>
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4 text-blue-500" />
                        <span className="font-medium">{item.mentions}</span>
                        <span className="text-muted-foreground">mentions</span>
                      </div>

                      {item.latest_date && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-green-500" />
                          <span className="text-muted-foreground">{item.latest_date}</span>
                        </div>
                      )}

                      {item.avg_sentiment !== null && (
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${getSentimentColor(item.avg_sentiment)}`}></div>
                          <span className="text-muted-foreground">
                            {getSentimentLabel(item.avg_sentiment)} 
                            ({item.avg_sentiment > 0 ? '+' : ''}{item.avg_sentiment.toFixed(2)})
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Sources */}
                    {item.sources.length > 0 && (
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Sources:</div>
                        <div className="flex flex-wrap gap-1">
                          {item.sources.slice(0, 5).map((source, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {source}
                            </Badge>
                          ))}
                          {item.sources.length > 5 && (
                            <Badge variant="secondary" className="text-xs">
                              +{item.sources.length - 5} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Explanation */}
                    <div className="bg-muted/30 rounded p-3">
                      <div className="text-xs text-muted-foreground mb-1">Why it's trending:</div>
                      <p className="text-sm" data-testid={`text-explain-${index}`}>
                        {item.explain_why}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}