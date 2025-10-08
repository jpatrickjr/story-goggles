import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Copy, Plus, X, Info } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Platform = 'google' | 'twitter' | 'linkedin' | 'generic';
type Operator = 'AND' | 'OR' | 'NOT';

interface KeywordGroup {
  id: string;
  keywords: string[];
  operator: Operator;
}

const platformInfo = {
  google: {
    name: 'Google',
    andSyntax: 'Spaces (implicit)',
    orSyntax: 'OR (uppercase)',
    notSyntax: '- (minus sign)',
    exactPhrase: '" " (quotes)',
    tips: [
      'Spaces automatically mean AND',
      'Use quotes for exact phrases: "social media"',
      'Use - to exclude: marketing -digital',
      'site:domain.com to search specific sites',
      'Use OR (uppercase) for alternatives'
    ]
  },
  twitter: {
    name: 'Twitter/X',
    andSyntax: 'Spaces (implicit)',
    orSyntax: 'OR (uppercase)',
    notSyntax: '- (minus sign)',
    exactPhrase: '" " (quotes)',
    tips: [
      'Spaces automatically mean AND',
      'Use quotes for exact phrases: "breaking news"',
      'Use - to exclude: cats -dogs',
      'from:username for specific users',
      'since:YYYY-MM-DD and until:YYYY-MM-DD for dates',
      'filter:media for posts with images/videos'
    ]
  },
  linkedin: {
    name: 'LinkedIn',
    andSyntax: 'AND (must type)',
    orSyntax: 'OR (uppercase)',
    notSyntax: 'NOT (word)',
    exactPhrase: '" " (quotes)',
    tips: [
      'LinkedIn requires explicit AND (not automatic)',
      'Use quotes for exact phrases: "software engineer"',
      'Use NOT to exclude: developer NOT junior',
      'Use parentheses for complex queries: (manager OR director) AND sales',
      'Boolean works best in LinkedIn Recruiter'
    ]
  },
  generic: {
    name: 'Generic Boolean',
    andSyntax: 'AND',
    orSyntax: 'OR',
    notSyntax: 'NOT',
    exactPhrase: '" " (quotes)',
    tips: [
      'Use AND to require all terms',
      'Use OR for alternatives',
      'Use NOT to exclude terms',
      'Use parentheses to group logic',
      'Use quotes for exact phrases'
    ]
  }
};

export default function BooleanBuddy() {
  const { toast } = useToast();
  const [platform, setPlatform] = useState<Platform>('google');
  const [keywordGroups, setKeywordGroups] = useState<KeywordGroup[]>([
    { id: '1', keywords: [''], operator: 'AND' }
  ]);
  const [exactPhrase, setExactPhrase] = useState(false);

  const addKeywordToGroup = (groupId: string) => {
    setKeywordGroups(groups =>
      groups.map(g =>
        g.id === groupId ? { ...g, keywords: [...g.keywords, ''] } : g
      )
    );
  };

  const removeKeywordFromGroup = (groupId: string, index: number) => {
    setKeywordGroups(groups =>
      groups.map(g =>
        g.id === groupId
          ? { ...g, keywords: g.keywords.filter((_, i) => i !== index) }
          : g
      )
    );
  };

  const updateKeyword = (groupId: string, index: number, value: string) => {
    setKeywordGroups(groups =>
      groups.map(g =>
        g.id === groupId
          ? {
              ...g,
              keywords: g.keywords.map((k, i) => (i === index ? value : k))
            }
          : g
      )
    );
  };

  const addKeywordGroup = () => {
    setKeywordGroups([
      ...keywordGroups,
      { id: Date.now().toString(), keywords: [''], operator: 'AND' }
    ]);
  };

  const removeKeywordGroup = (groupId: string) => {
    if (keywordGroups.length > 1) {
      setKeywordGroups(groups => groups.filter(g => g.id !== groupId));
    }
  };

  const updateGroupOperator = (groupId: string, operator: Operator) => {
    setKeywordGroups(groups =>
      groups.map(g => (g.id === groupId ? { ...g, operator } : g))
    );
  };

  const generateBooleanQuery = (): string => {
    const nonEmptyGroups = keywordGroups.filter(g =>
      g.keywords.some(k => k.trim() !== '')
    );

    if (nonEmptyGroups.length === 0) return '';

    const groupQueries = nonEmptyGroups.map(group => {
      const validKeywords = group.keywords.filter(k => k.trim() !== '');
      if (validKeywords.length === 0) return '';

      const formattedKeywords = validKeywords.map(k =>
        exactPhrase ? `"${k.trim()}"` : k.trim()
      );

      if (formattedKeywords.length === 1) {
        // Handle single keyword - apply NOT operator if needed
        const keyword = formattedKeywords[0];
        if (group.operator === 'NOT') {
          if (platform === 'google' || platform === 'twitter') {
            return `-${keyword}`;
          } else {
            return `NOT ${keyword}`;
          }
        }
        return keyword;
      }

      // Platform-specific formatting
      if (platform === 'google' || platform === 'twitter') {
        if (group.operator === 'AND') {
          return formattedKeywords.join(' ');
        } else if (group.operator === 'OR') {
          return formattedKeywords.join(' OR ');
        } else {
          // NOT - negate all keywords
          return formattedKeywords.map(k => `-${k}`).join(' ');
        }
      } else if (platform === 'linkedin' || platform === 'generic') {
        if (group.operator === 'NOT') {
          // NOT - negate all keywords and join with AND
          return formattedKeywords.map(k => `NOT ${k}`).join(' AND ');
        } else {
          return formattedKeywords.join(` ${group.operator} `);
        }
      }

      return formattedKeywords.join(` ${group.operator} `);
    });

    const validQueries = groupQueries.filter(q => q !== '');
    
    if (validQueries.length === 0) return '';
    if (validQueries.length === 1) return validQueries[0];

    // Multiple groups - wrap in parentheses if needed
    const needsParentheses = nonEmptyGroups.some(g => g.keywords.filter(k => k.trim()).length > 1);
    
    if (needsParentheses) {
      const wrappedQueries = validQueries.map((q, i) => {
        const group = nonEmptyGroups[i];
        if (group.keywords.filter(k => k.trim()).length > 1) {
          return `(${q})`;
        }
        return q;
      });
      
      if (platform === 'google' || platform === 'twitter') {
        return wrappedQueries.join(' ');
      } else {
        return wrappedQueries.join(' AND ');
      }
    }

    if (platform === 'google' || platform === 'twitter') {
      return validQueries.join(' ');
    } else {
      return validQueries.join(' AND ');
    }
  };

  const copyToClipboard = async () => {
    const query = generateBooleanQuery();
    if (!query) {
      toast({
        title: "No query to copy",
        description: "Please add some keywords first",
        variant: "destructive",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(query);
      toast({
        title: "✓ Copied to clipboard!",
        description: "Your boolean query is ready to use",
      });
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  const clearAll = () => {
    setKeywordGroups([{ id: Date.now().toString(), keywords: [''], operator: 'AND' }]);
    setExactPhrase(false);
  };

  const booleanQuery = generateBooleanQuery();

  return (
    <div className="space-y-6" data-testid="boolean-buddy">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2" data-testid="boolean-buddy-title">
          🔍 Boolean Buddy
        </h2>
        <p className="text-sm sm:text-base text-gray-600 max-w-3xl mx-auto" data-testid="boolean-buddy-description">
          Build powerful boolean search queries for Google, Twitter, LinkedIn, and other platforms
        </p>
      </div>

      <Card className="p-6">
        {/* Platform Selector */}
        <div className="mb-6">
          <Label htmlFor="platform-select" className="text-sm font-medium mb-2 block">
            Select Platform
          </Label>
          <Select value={platform} onValueChange={(v) => setPlatform(v as Platform)}>
            <SelectTrigger id="platform-select" data-testid="select-platform">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="google">Google</SelectItem>
              <SelectItem value="twitter">Twitter/X</SelectItem>
              <SelectItem value="linkedin">LinkedIn</SelectItem>
              <SelectItem value="generic">Generic Boolean</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Keyword Groups */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Keyword Groups</Label>
            <Button
              onClick={addKeywordGroup}
              variant="outline"
              size="sm"
              data-testid="button-add-group"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Group
            </Button>
          </div>

          {keywordGroups.map((group, groupIndex) => (
            <Card key={group.id} className="p-4 bg-gray-50" data-testid={`group-${groupIndex}`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm">Group {groupIndex + 1}</Label>
                  {keywordGroups.length > 1 && (
                    <Button
                      onClick={() => removeKeywordGroup(group.id)}
                      variant="ghost"
                      size="sm"
                      data-testid={`button-remove-group-${groupIndex}`}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="space-y-2">
                  {group.keywords.map((keyword, keywordIndex) => (
                    <div key={keywordIndex} className="flex gap-2">
                      <Input
                        value={keyword}
                        onChange={(e) => updateKeyword(group.id, keywordIndex, e.target.value)}
                        placeholder="Enter keyword or phrase"
                        data-testid={`input-keyword-${groupIndex}-${keywordIndex}`}
                      />
                      {group.keywords.length > 1 && (
                        <Button
                          onClick={() => removeKeywordFromGroup(group.id, keywordIndex)}
                          variant="ghost"
                          size="sm"
                          data-testid={`button-remove-keyword-${groupIndex}-${keywordIndex}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 items-center">
                  <Button
                    onClick={() => addKeywordToGroup(group.id)}
                    variant="outline"
                    size="sm"
                    data-testid={`button-add-keyword-${groupIndex}`}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Keyword
                  </Button>

                  <Select
                    value={group.operator}
                    onValueChange={(v) => updateGroupOperator(group.id, v as Operator)}
                  >
                    <SelectTrigger className="w-32" data-testid={`select-operator-${groupIndex}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AND">AND</SelectItem>
                      <SelectItem value="OR">OR</SelectItem>
                      <SelectItem value="NOT">NOT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Options */}
        <div className="mb-6 flex items-center gap-2">
          <input
            type="checkbox"
            id="exact-phrase"
            checked={exactPhrase}
            onChange={(e) => setExactPhrase(e.target.checked)}
            className="h-4 w-4 text-purple-primary rounded border-gray-300"
            data-testid="checkbox-exact-phrase"
          />
          <Label htmlFor="exact-phrase" className="text-sm cursor-pointer">
            Use exact phrase matching (add quotes)
          </Label>
        </div>

        {/* Generated Query */}
        <div className="mb-6">
          <Label className="text-sm font-medium mb-2 block">Generated Boolean Query</Label>
          <div className="relative">
            <div
              className="p-4 bg-purple-50 border border-purple-200 rounded-lg min-h-20 font-mono text-sm break-all"
              data-testid="generated-query"
            >
              {booleanQuery || 'Add keywords to generate your boolean query...'}
            </div>
            {booleanQuery && (
              <Button
                onClick={copyToClipboard}
                variant="outline"
                size="sm"
                className="absolute top-2 right-2"
                data-testid="button-copy-query"
              >
                <Copy className="h-4 w-4 mr-1" />
                Copy
              </Button>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            onClick={clearAll}
            variant="outline"
            data-testid="button-clear-all"
          >
            Clear All
          </Button>
        </div>
      </Card>

      {/* Platform Tips */}
      <Card className="p-6">
        <Accordion type="single" collapsible>
          <AccordionItem value="tips">
            <AccordionTrigger className="text-sm font-medium">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4" />
                {platformInfo[platform].name} Search Tips
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">AND:</span> {platformInfo[platform].andSyntax}
                  </div>
                  <div>
                    <span className="font-medium">OR:</span> {platformInfo[platform].orSyntax}
                  </div>
                  <div>
                    <span className="font-medium">NOT:</span> {platformInfo[platform].notSyntax}
                  </div>
                  <div>
                    <span className="font-medium">Exact phrase:</span> {platformInfo[platform].exactPhrase}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="font-medium text-sm mb-2">Tips:</div>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    {platformInfo[platform].tips.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Card>
    </div>
  );
}
