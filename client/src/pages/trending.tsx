import { TrendingAnalyzer } from "@/components/trending-analyzer";
import { useQueryClient } from "@tanstack/react-query";

export default function TrendingPage() {
  const queryClient = useQueryClient();

  const handleAnalysisComplete = () => {
    // Invalidate counters to refresh the display
    queryClient.invalidateQueries({ queryKey: ['/api/counters'] });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <TrendingAnalyzer onAnalysisComplete={handleAnalysisComplete} />
      </div>
    </div>
  );
}