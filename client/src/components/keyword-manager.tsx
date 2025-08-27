import { useState } from "react";
import { X, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface KeywordManagerProps {
  keywords: string[];
  onKeywordsChange: (keywords: string[]) => void;
  placeholder?: string;
}

export default function KeywordManager({ keywords, onKeywordsChange, placeholder = "Enter keywords (separate with commas)..." }: KeywordManagerProps) {
  const [inputValue, setInputValue] = useState("");

  const addKeyword = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    
    // Split by commas and clean up each keyword
    const newKeywords = trimmed
      .split(',')
      .map(k => k.trim())
      .filter(k => k.length > 0 && !keywords.includes(k));
    
    if (newKeywords.length > 0) {
      onKeywordsChange([...keywords, ...newKeywords]);
      setInputValue("");
    }
  };

  const removeKeyword = (keyword: string) => {
    onKeywordsChange(keywords.filter(k => k !== keyword));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addKeyword();
    }
  };

  return (
    <div className="bg-mist-gray rounded-2xl p-4 sm:p-6" data-testid="keyword-manager">
      <h3 className="text-base sm:text-lg font-semibold text-charcoal mb-3 sm:mb-4 flex items-center gap-2">
        🏷️ Keywords to Track
      </h3>
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            type="text"
            placeholder={placeholder}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 px-3 sm:px-4 py-4 sm:py-3 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0 text-gray-900 placeholder-gray-500 text-sm sm:text-base min-h-[48px]"
            data-testid="input-keyword"
          />
          <Button
            onClick={addKeyword}
            disabled={!inputValue.trim()}
            className="bg-purple-primary hover:bg-purple-600 text-white px-4 py-4 sm:py-2 w-full sm:w-auto min-h-[48px] flex items-center justify-center"
            data-testid="button-add-keyword"
          >
            <Plus className="w-4 h-4 mr-2 sm:mr-0" />
            <span className="sm:hidden">Add Keywords</span>
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-2" data-testid="keywords-list">
          {keywords.map((keyword, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="bg-lavender-accent text-purple-primary px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm flex items-center gap-1"
              data-testid={`keyword-${index}`}
            >
              {keyword}
              <button
                onClick={() => removeKeyword(keyword)}
                className="ml-1 hover:bg-purple-primary hover:text-white rounded-full p-0.5 transition-colors"
                data-testid={`button-remove-keyword-${index}`}
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
        
        {keywords.length === 0 && (
          <p className="text-sm text-gray-500 italic">Add keywords to start tracking mentions</p>
        )}
      </div>
    </div>
  );
}
