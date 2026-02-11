import { useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Share2, Upload, Image, Link2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import KeywordManager from "./keyword-manager";
import AnalysisResults from "./analysis-results";
import type { AnalyzeSocialRequest, AnalysisResult } from "@shared/schema";

export default function SocialAnalyzer() {
  const [inputType, setInputType] = useState<'url' | 'upload'>('url');
  const [url, setUrl] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const analyzeMutation = useMutation({
    mutationFn: async (data: AnalyzeSocialRequest) => {
      const response = await apiRequest('POST', '/api/analyze/social', data);
      return await response.json();
    },
    onSuccess: (data: AnalysisResult) => {
      setResult(data);
      queryClient.invalidateQueries({ queryKey: ['/api/counters'] });
      toast({
        title: "Analysis complete",
        description: "Social post has been successfully analyzed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis failed",
        description: error.message || "Failed to analyze social post. Please check your input and try again.",
        variant: "destructive",
      });
    },
  });

  const MAX_FILE_SIZE_MB = 10;
  const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid file type",
          description: "Please upload an image file (PNG, JPG, JPEG).",
          variant: "destructive",
        });
        return;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        toast({
          title: "File too large",
          description: `Please upload an image under ${MAX_FILE_SIZE_MB}MB.`,
          variant: "destructive",
        });
        return;
      }
      setUploadedFile(file);
      toast({
        title: "File uploaded",
        description: `${file.name} has been uploaded successfully.`,
      });
    }
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]); // Remove data:image/jpeg;base64, prefix
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleAnalyze = async () => {
    if (keywords.length === 0) {
      toast({
        title: "Keywords required",
        description: "Please add at least one keyword to track.",
        variant: "destructive",
      });
      return;
    }

    let requestData: AnalyzeSocialRequest;

    if (inputType === 'url') {
      if (!url.trim()) {
        toast({
          title: "URL required",
          description: "Please enter a social media post URL to analyze.",
          variant: "destructive",
        });
        return;
      }

      try {
        new URL(url);
      } catch {
        toast({
          title: "Invalid URL",
          description: "Please enter a valid social media post URL.",
          variant: "destructive",
        });
        return;
      }

      requestData = { url, keywords };
    } else {
      if (!uploadedFile) {
        toast({
          title: "Image required",
          description: "Please upload a screenshot to analyze.",
          variant: "destructive",
        });
        return;
      }

      try {
        const base64Image = await convertFileToBase64(uploadedFile);
        requestData = { imageBase64: base64Image, keywords };
      } catch (error) {
        toast({
          title: "File processing failed",
          description: "Failed to process the uploaded image. Please try again.",
          variant: "destructive",
        });
        return;
      }
    }

    analyzeMutation.mutate(requestData);
  };

  const handleExport = () => {
    if (!result) return;

    const exportData = {
      type: 'Social Post Analysis Report',
      url: result.sourceUrl,
      generatedAt: new Date().toISOString(),
      platform: result.metadata.platform,
      summary: result.summary,
      keywordMatches: result.keywordMatches,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `social-analysis-${Date.now()}.json`;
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
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
      {/* Input Section */}
      <div className="space-y-4 sm:space-y-6">
        {/* Keywords Input */}
        <KeywordManager
          keywords={keywords}
          onKeywordsChange={setKeywords}
          placeholder="Enter keywords to track in social posts..."
        />

        {/* Social Post Input Options */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm" data-testid="social-input">
          <h3 className="text-base sm:text-lg font-semibold text-charcoal mb-3 sm:mb-4 flex items-center gap-2">
            <Share2 className="text-purple-primary w-4 h-4 sm:w-5 sm:h-5" />
            Social Post Input
          </h3>
          
          {/* Tab switcher for URL vs Upload */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-3 sm:mb-4" data-testid="input-type-toggle">
            <Button
              variant={inputType === 'url' ? 'default' : 'ghost'}
              className={`flex-1 py-2 px-2 sm:px-4 rounded-md font-medium text-xs sm:text-sm ${
                inputType === 'url' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setInputType('url')}
              data-testid="button-url-input"
            >
              <Link2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
              <span className="hidden sm:inline">Post URL</span>
              <span className="sm:hidden">URL</span>
            </Button>
            <Button
              variant={inputType === 'upload' ? 'default' : 'ghost'}
              className={`flex-1 py-2 px-2 sm:px-4 rounded-md font-medium text-xs sm:text-sm ${
                inputType === 'upload' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setInputType('upload')}
              data-testid="button-upload-input"
            >
              <Image className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
              <span className="hidden sm:inline">Screenshot Upload</span>
              <span className="sm:hidden">Upload</span>
            </Button>
          </div>

          {/* URL Input */}
          {inputType === 'url' && (
            <div className="space-y-4" data-testid="url-input-section">
              <Input
                type="url"
                placeholder="Paste social media post URL..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full px-3 sm:px-4 py-3 sm:py-4 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0 text-gray-900 placeholder-gray-500 text-base sm:text-lg"
                data-testid="input-social-url"
              />
              <p className="text-xs text-gray-500">Supports X (Twitter), Facebook, LinkedIn, Instagram public posts</p>
            </div>
          )}

          {/* Screenshot Upload */}
          {inputType === 'upload' && (
            <div className="space-y-4" data-testid="upload-input-section">
              <div 
                className="border-2 border-dashed border-gray-300 rounded-xl p-6 sm:p-8 text-center hover:border-purple-primary hover:bg-purple-50 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
                data-testid="upload-zone"
              >
                <Upload className="text-gray-400 w-8 h-8 sm:w-12 sm:h-12 mb-3 sm:mb-4 mx-auto" />
                <p className="text-sm sm:text-base text-gray-600 mb-2">
                  {uploadedFile ? uploadedFile.name : "Drop screenshot here or click to browse"}
                </p>
                <p className="text-xs text-gray-500">Supports PNG, JPG, JPEG files</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                data-testid="file-input"
              />
            </div>
          )}

          <Button
            onClick={handleAnalyze}
            disabled={analyzeMutation.isPending}
            className="w-full bg-purple-primary hover:bg-purple-600 text-white font-medium py-3 sm:py-4 px-4 sm:px-6 rounded-xl transition-colors shadow-purple mt-3 sm:mt-4 text-sm sm:text-base"
            data-testid="button-analyze-social"
          >
            <div className="flex items-center justify-center gap-2">
              🔍 {analyzeMutation.isPending ? "Analyzing..." : "Analyze Social Post"}
            </div>
          </Button>
        </div>
      </div>

      {/* Results Section */}
      <AnalysisResults
        result={result}
        loading={analyzeMutation.isPending}
        onExport={handleExport}
      />
    </div>
  );
}
