import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const apiKey = process.env.OPENAI_API_KEY || "";

if (!apiKey) {
  console.error("OPENAI_API_KEY environment variable is not set");
} else if (!apiKey.startsWith('sk-')) {
  console.error("OPENAI_API_KEY does not appear to be a valid format (should start with 'sk-')");
} else {
}

const openai = new OpenAI({ 
  apiKey: apiKey
});

export class OpenAIService {
  async summarizeText(text: string, maxWords: number = 100): Promise<string> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are a professional content summarizer. Summarize the given text in exactly ${maxWords} words or less while maintaining key points and context.`
          },
          {
            role: "user",
            content: text
          }
        ],
        max_tokens: Math.max(150, maxWords * 2),
      });

      return response.choices[0].message.content || "";
    } catch (error) {
      console.error("OpenAI summarization error:", error);
      throw new Error("Failed to summarize content");
    }
  }

  async analyzeKeywordRelevance(text: string, keywords: string[]): Promise<Array<{
    keyword: string;
    found: boolean;
    relevancySummary?: string;
    mentions: number;
  }>> {
    try {
      const prompt = `Analyze the following text for keyword relevance. For each keyword, determine:
1. Whether it appears in the text (exact match or close variations)
2. How many times it's mentioned
3. A 2-3 sentence relevancy summary explaining the context

Keywords to analyze: ${keywords.join(', ')}

Text to analyze:
${text}

Respond with JSON in this exact format:
{
  "analysis": [
    {
      "keyword": "keyword name",
      "found": true/false,
      "mentions": number,
      "relevancySummary": "2-3 sentences about relevance and context"
    }
  ]
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return result.analysis || [];
    } catch (error) {
      console.error("OpenAI keyword analysis error:", error);
      throw new Error("Failed to analyze keyword relevance");
    }
  }

  async analyzeImage(base64Image: string, keywords: string[]): Promise<{
    description: string;
    keywordMatches: Array<{
      keyword: string;
      found: boolean;
      relevancySummary?: string;
      mentions: number;
    }>;
  }> {
    try {
      const prompt = `Analyze this social media screenshot image. Please:
1. Describe what you see in the post (text content, platform, context)
2. Check for mentions of these keywords: ${keywords.join(', ')}
3. For each keyword found, provide a brief relevancy summary

Respond with JSON in this exact format:
{
  "description": "Description of the post content",
  "keywordMatches": [
    {
      "keyword": "keyword name",
      "found": true/false,
      "mentions": number,
      "relevancySummary": "brief explanation if found"
    }
  ]
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: prompt
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 1000,
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return {
        description: result.description || "Unable to analyze image",
        keywordMatches: result.keywordMatches || []
      };
    } catch (error) {
      console.error("OpenAI image analysis error:", error);
      throw new Error("Failed to analyze image");
    }
  }

  async chatCompletion(prompt: string, options?: {
    temperature?: number;
    responseFormat?: 'json' | 'text';
  }): Promise<string> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: 'user', content: prompt }],
        temperature: options?.temperature ?? 0.7,
        ...(options?.responseFormat === 'json' ? { response_format: { type: "json_object" } } : {}),
      });

      return response.choices[0].message.content || "";
    } catch (error) {
      console.error("OpenAI chat completion error:", error);
      throw new Error("Failed to complete chat request");
    }
  }

  async identifyBreakoutBoxes(text: string, keywordMatches: Array<{
    keyword: string;
    mentions: number;
    found: boolean;
  }>): Promise<Array<{
    keyword: string;
    description: string;
    mentions: number;
  }>> {
    // Filter keywords with 3+ mentions
    const candidates = keywordMatches.filter(match => match.found && match.mentions >= 3);
    
    if (candidates.length === 0) {
      return [];
    }

    try {
      const prompt = `Based on the following text and keyword analysis, create breakout boxes for keywords that are mentioned 3 or more times and are central themes.

Keywords with high mentions: ${candidates.map(c => `${c.keyword} (${c.mentions} mentions)`).join(', ')}

Text:
${text}

For each qualifying keyword, provide a brief description of why it's a central theme. Respond with JSON:
{
  "breakoutBoxes": [
    {
      "keyword": "keyword name",
      "description": "Brief description of central importance",
      "mentions": number
    }
  ]
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return result.breakoutBoxes || [];
    } catch (error) {
      console.error("OpenAI breakout box analysis error:", error);
      return candidates.map(c => ({
        keyword: c.keyword,
        description: `Key regulatory term mentioned ${c.mentions} times throughout the content.`,
        mentions: c.mentions
      }));
    }
  }
}

export const openAIService = new OpenAIService();
