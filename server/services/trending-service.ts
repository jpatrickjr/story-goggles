import { spawn, ChildProcess } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface TrendingItem {
  title: string;
  mentions: number;
  latest_date: string | null;
  avg_sentiment: number | null;
  heat_score: number;
  sources: string[];
  explain_why: string;
}

export interface TrendingAnalysisResult {
  items: TrendingItem[];
  summary: {
    total_inputs: number;
    unique_titles: number;
    time_window: string;
    top_tags: Array<[string, number]>;
  };
  session_id: string;
}

class TrendingService {
  private pythonProcess: ChildProcess | null = null;
  private readonly TRENDING_PORT = 8001;
  private readonly BASE_URL = `http://localhost:${this.TRENDING_PORT}`;

  constructor() {
    this.startPythonService();
  }

  private startPythonService() {
    try {
      const pythonScript = path.join(__dirname, 'trending-api.py');
      
      this.pythonProcess = spawn('python3', [pythonScript], {
        env: {
          ...process.env,
          TRENDING_PORT: this.TRENDING_PORT.toString()
        },
        stdio: 'pipe'
      });

      this.pythonProcess.stdout?.on('data', (data) => {
        console.log(`[Trending Service] ${data.toString()}`);
      });

      this.pythonProcess.stderr?.on('data', (data) => {
        console.error(`[Trending Service Error] ${data.toString()}`);
      });

      this.pythonProcess.on('exit', (code) => {
        console.log(`[Trending Service] Process exited with code ${code}`);
        this.pythonProcess = null;
      });

      // Wait a moment for the service to start
      setTimeout(() => {
        console.log(`[Trending Service] Started on port ${this.TRENDING_PORT}`);
      }, 2000);

    } catch (error) {
      console.error('[Trending Service] Failed to start:', error);
    }
  }

  async analyzeText(text: string, lineType: string = 'mixed'): Promise<TrendingAnalysisResult> {
    try {
      const formData = new FormData();
      formData.append('mode', 'paste');
      formData.append('text', text);
      formData.append('line_type', lineType);

      const response = await fetch(`${this.BASE_URL}/analyze`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Analysis failed');
      }

      return await response.json();
    } catch (error) {
      console.error('[Trending Service] Analysis failed:', error);
      throw error;
    }
  }

  async analyzeFile(fileBuffer: Buffer, filename: string, lineType: string = 'mixed'): Promise<TrendingAnalysisResult> {
    try {
      const formData = new FormData();
      formData.append('mode', 'upload');
      formData.append('line_type', lineType);
      
      // Create a File-like object from buffer
      const file = new Blob([fileBuffer], { type: 'application/octet-stream' });
      formData.append('file', file, filename);

      const response = await fetch(`${this.BASE_URL}/analyze`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Analysis failed');
      }

      return await response.json();
    } catch (error) {
      console.error('[Trending Service] File analysis failed:', error);
      throw error;
    }
  }

  async exportCSV(sessionId: string): Promise<string> {
    try {
      const response = await fetch(`${this.BASE_URL}/export-csv?session_id=${sessionId}`);
      
      if (!response.ok) {
        throw new Error('Export failed');
      }

      return await response.text();
    } catch (error) {
      console.error('[Trending Service] CSV export failed:', error);
      throw error;
    }
  }

  async isHealthy(): Promise<boolean> {
    try {
      const response = await fetch(`${this.BASE_URL}/health`, {
        method: 'GET',
        timeout: 5000
      } as any);
      return response.ok;
    } catch {
      return false;
    }
  }

  shutdown() {
    if (this.pythonProcess) {
      this.pythonProcess.kill();
      this.pythonProcess = null;
    }
  }
}

export const trendingService = new TrendingService();

// Cleanup on process exit
process.on('exit', () => {
  trendingService.shutdown();
});

process.on('SIGINT', () => {
  trendingService.shutdown();
  process.exit();
});

process.on('SIGTERM', () => {
  trendingService.shutdown();
  process.exit();
});