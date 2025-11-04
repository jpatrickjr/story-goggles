import { Download, ExternalLink, Star, Copy, Check, FileText, Shield, AlertCircle, MapPin, Globe, Calendar, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import type { AnalysisResult } from "@shared/schema";

interface AnalysisResultsProps {
  result: AnalysisResult | null;
  loading: boolean;
  onExport?: () => void;
}

export default function AnalysisResults({ result, loading, onExport }: AnalysisResultsProps) {
  const [copiedSource, setCopiedSource] = useState(false);
  const [copiedHeadline, setCopiedHeadline] = useState(false);
  const { toast } = useToast();

  const copyToClipboard = async (text: string, type: 'source' | 'headline') => {
    try {
      await navigator.clipboard.writeText(text);
      
      if (type === 'source') {
        setCopiedSource(true);
        setTimeout(() => setCopiedSource(false), 2000);
      } else {
        setCopiedHeadline(true);
        setTimeout(() => setCopiedHeadline(false), 2000);
      }
      
      toast({
        title: "Copied!",
        description: `${type === 'source' ? 'Source' : 'Headline'} copied to clipboard`,
      });
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive",
      });
    }
  };
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm" data-testid="analysis-loading">
        <div className="animate-pulse">
          <div className="h-5 sm:h-6 bg-gray-200 rounded w-1/2 mb-3 sm:mb-4"></div>
          <div className="space-y-2 sm:space-y-3">
            <div className="h-3 sm:h-4 bg-gray-200 rounded"></div>
            <div className="h-3 sm:h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-16 sm:h-20 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm" data-testid="analysis-empty">
        <h3 className="text-base sm:text-lg font-semibold text-charcoal mb-3 sm:mb-4 flex items-center gap-2">
          📊 Analysis Results
        </h3>
        <div className="text-center text-gray-400 py-6 sm:py-8">
          <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🔍</div>
          <p className="text-xs sm:text-sm">Enter content to begin analysis</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Date not available';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm" data-testid="analysis-results">
      <h3 className="text-base sm:text-lg font-semibold text-charcoal mb-3 sm:mb-4 flex items-center gap-2">
        📊 Analysis Results
      </h3>

      <div className="space-y-3 sm:space-y-4">
        {/* Result Card */}
        <div className="border border-gray-100 rounded-xl p-4" data-testid="result-card">
          {/* Preview Image for Social Posts */}
          {result.type === 'social' && result.previewImage && (
            <div className="mb-4" data-testid="social-preview-image">
              <img
                src={result.previewImage}
                alt="Social media post preview"
                className="w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm"
                style={{ maxHeight: '300px', objectFit: 'contain' }}
              />
            </div>
          )}

          {/* Source and Headline */}
          <div className="mb-3">
            {result.metadata.source && (
              <div className="flex items-center gap-2 mb-1" data-testid="result-source-container">
                <div className="text-sm font-medium text-charcoal" data-testid="result-source">
                  {result.metadata.source}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(result.metadata.source!, 'source')}
                  className="p-1 h-6 w-6 hover:bg-purple-50"
                  data-testid="button-copy-source"
                >
                  {copiedSource ? (
                    <Check className="w-3 h-3 text-green-600" />
                  ) : (
                    <Copy className="w-3 h-3 text-purple-primary hover:text-purple-600" />
                  )}
                </Button>
              </div>
            )}
            {result.metadata.headline && (
              <div className="flex items-start gap-2 mb-2" data-testid="result-headline-container">
                <div className="text-sm italic text-gray-700" data-testid="result-headline">
                  {result.metadata.headline}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(result.metadata.headline!, 'headline')}
                  className="p-1 h-6 w-6 hover:bg-purple-50 mt-[-2px]"
                  data-testid="button-copy-headline"
                >
                  {copiedHeadline ? (
                    <Check className="w-3 h-3 text-green-600" />
                  ) : (
                    <Copy className="w-3 h-3 text-purple-primary hover:text-purple-600" />
                  )}
                </Button>
              </div>
            )}
            {result.metadata.date && (
              <div className="flex items-center gap-2 mb-3 p-2 bg-purple-50 border border-purple-200 rounded-md" data-testid="result-date">
                <Calendar className="w-3 h-3 text-purple-600" />
                <span className="text-xs font-medium text-purple-700">
                  {formatDate(result.metadata.date)}
                </span>
              </div>
            )}
          </div>

          {/* Publication Headquarters - prominent display */}
          {result.metadata.publisherLocation && (
            <div className="mb-4 p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg" data-testid="headquarters-section">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-xs font-medium text-gray-600 uppercase tracking-wide mb-1">
                    Publication Headquarters
                  </div>
                  <div className="text-base font-semibold text-gray-900 flex items-center gap-2" data-testid="headquarters-location">
                    {result.metadata.publisherLocation}
                    {result.metadata.publisherScope && (
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        result.metadata.publisherScope === 'international' ? 'bg-blue-100 text-blue-700' :
                        result.metadata.publisherScope === 'national' ? 'bg-purple-100 text-purple-700' :
                        result.metadata.publisherScope === 'regional' ? 'bg-green-100 text-green-700' :
                        result.metadata.publisherScope === 'state' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-orange-100 text-orange-700'
                      }`} data-testid="headquarters-scope">
                        {result.metadata.publisherScope.charAt(0).toUpperCase() + result.metadata.publisherScope.slice(1)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Title Validation - only show for URL-based analysis */}
          {result.titleValidation && result.sourceUrl && (
            <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200" data-testid="title-validation">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">Headline Validation</span>
              </div>
              
              <div className="space-y-2">
                <div className="text-xs font-medium text-blue-700 mb-2">Sources found on page:</div>
                
                {result.titleValidation.h1Text && (
                  <div className="flex items-start gap-2" data-testid="validation-h1">
                    <div className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-medium">H1</div>
                    <div className="text-sm text-gray-700 flex-1">{result.titleValidation.h1Text}</div>
                  </div>
                )}
                
                {result.titleValidation.ogTitle && (
                  <div className="flex items-start gap-2" data-testid="validation-og">
                    <div className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-medium">OG</div>
                    <div className="text-sm text-gray-700 flex-1">{result.titleValidation.ogTitle}</div>
                  </div>
                )}
                
                {result.titleValidation.twitterTitle && (
                  <div className="flex items-start gap-2" data-testid="validation-twitter">
                    <div className="text-xs bg-sky-100 text-sky-700 px-2 py-1 rounded font-medium">Twitter</div>
                    <div className="text-sm text-gray-700 flex-1">{result.titleValidation.twitterTitle}</div>
                  </div>
                )}
                
                {result.titleValidation.titleText && (
                  <div className="flex items-start gap-2" data-testid="validation-title">
                    <div className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded font-medium">Title</div>
                    <div className="text-sm text-gray-700 flex-1">{result.titleValidation.titleText}</div>
                  </div>
                )}
              </div>
              
              <div className="mt-3 pt-2 border-t border-blue-200">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-3 h-3 text-blue-600" />
                  <div className="text-xs text-blue-700">
                    Verify the detected headline matches one of these sources
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* OG Description for Social Posts */}
          {result.type === 'social' && result.metadata.ogDescription && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3" data-testid="og-description">
              <h4 className="text-xs font-medium text-green-700 mb-1">POST DESCRIPTION</h4>
              <p className="text-sm text-gray-700">{result.metadata.ogDescription}</p>
            </div>
          )}

          {/* Summary */}
          {result.summary && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3" data-testid="result-summary">
              <h4 className="text-xs font-medium text-blue-700 mb-1">SUMMARY</h4>
              <p className="text-sm text-gray-700">{result.summary}</p>
            </div>
          )}

          {/* Keyword Matches */}
          <div className="space-y-2 mb-4" data-testid="keyword-matches">
            {result.keywordMatches.map((match, index) => (
              <div
                key={index}
                className={`rounded-lg p-3 border ${
                  match.found
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
                }`}
                data-testid={`keyword-match-${index}`}
              >
                <div className={`text-xs font-medium mb-1 ${
                  match.found ? 'text-green-600' : 'text-red-600'
                }`}>
                  {match.found ? '✓' : '✗'} {match.keyword.toUpperCase()}
                  {match.mentions > 0 && ` (${match.mentions} mentions)`}
                </div>
                {match.relevancySummary && (
                  <p className="text-xs text-gray-600">{match.relevancySummary}</p>
                )}
              </div>
            ))}
          </div>

          {/* Source Link */}
          {result.sourceUrl && (
            <div className="mb-4">
              <a
                href={result.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-primary hover:text-purple-600 text-sm font-medium flex items-center gap-1"
                data-testid="link-original"
              >
                <ExternalLink className="w-3 h-3" />
                View original {result.type === 'social' ? 'post' : 'article'}
              </a>
            </div>
          )}

          {/* Export Button */}
          <div className="pt-4 border-t border-gray-100">
            <Button
              variant="outline"
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
              onClick={onExport}
              data-testid="button-export"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Breakout Boxes */}
        {result.breakoutBoxes.map((box, index) => (
          <div
            key={index}
            className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
            data-testid={`breakout-box-${index}`}
          >
            <h4 className="text-sm font-medium text-yellow-800 mb-2 flex items-center gap-1">
              <Star className="w-4 h-4" />
              Breakout Box: {box.keyword}
            </h4>
            <p className="text-xs text-yellow-700">
              {box.description} ({box.mentions} mentions)
            </p>
          </div>
        ))}

        {/* Special Breakout Panels */}
        {result.specialBreakouts && result.specialBreakouts.map((breakout, breakoutIndex) => (
          <div 
            key={breakoutIndex} 
            className={breakout.mentions > 0 
              ? "bg-purple-50 border border-purple-200 rounded-xl p-4" 
              : "bg-gray-50 border border-gray-200 rounded-xl p-4"
            } 
            data-testid={`special-breakout-panel-${breakoutIndex}`}
          >
            <h4 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${
              breakout.mentions > 0 ? "text-purple-800" : "text-gray-600"
            }`}>
              {breakout.mentions > 0 ? "🎯" : "⚪"} Special Breakout: "{breakout.term}"
            </h4>
            
            <div className="mb-3">
              <div className={`text-sm font-medium ${
                breakout.mentions > 0 ? "text-purple-700" : "text-gray-600"
              }`}>
                Total Mentions: {breakout.mentions}
                {breakout.mentions === 0 && (
                  <span className="ml-2 text-xs italic text-gray-500">
                    (not found in article)
                  </span>
                )}
              </div>
            </div>
            
            {breakout.snippets.length > 0 && (
              <div className="space-y-3" data-testid={`special-snippets-${breakoutIndex}`}>
                <h5 className="text-xs font-medium text-purple-700 uppercase tracking-wide">
                  Key Snippets
                </h5>
                <ul className="space-y-2">
                  {breakout.snippets.map((snippet, index) => (
                    <li 
                      key={index} 
                      className="text-xs text-gray-700 bg-white rounded-lg p-3 border border-purple-100"
                      data-testid={`special-snippet-${breakoutIndex}-${index}`}
                      dangerouslySetInnerHTML={{ __html: snippet }}
                    />
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
