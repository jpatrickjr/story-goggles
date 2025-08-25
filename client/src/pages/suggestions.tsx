import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, Send } from "lucide-react";
import logoUrl from '../assets/logo.png';
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Suggestions() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    idea: ""
  });
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest('POST', '/api/suggestions', data);
    },
    onSuccess: () => {
      setSuccess(true);
      setFormData({ name: "", email: "", idea: "" });
      toast({
        title: "Suggestion submitted!",
        description: "Thanks—your idea was received!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Submission failed",
        description: error.message || "Please check your input and try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email.trim()) {
      toast({
        title: "Email required",
        description: "Please provide a valid email address.",
        variant: "destructive",
      });
      return;
    }
    if (!formData.idea.trim() || formData.idea.length < 8) {
      toast({
        title: "Idea too short",
        description: "Please share at least a couple of sentences.",
        variant: "destructive",
      });
      return;
    }
    submitMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-white font-calibri">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50" data-testid="suggestions-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <img 
                src={logoUrl} 
                alt="StoryGoggles Logo" 
                className="w-12 h-12 rounded-xl shadow-sm border border-gray-100" 
                data-testid="logo-icon" 
              />
              <h1 className="text-2xl font-bold text-purple-primary" data-testid="app-title">StoryGoggles</h1>
            </div>
            <Link href="/">
              <Button variant="ghost" className="flex items-center gap-2 text-purple-primary hover:text-purple-600" data-testid="link-home">
                <ArrowLeft className="w-4 h-4" />
                Back to Tools
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm" data-testid="suggestions-form">
          <h1 className="text-4xl font-bold text-charcoal mb-6" data-testid="suggestions-heading">
            Share a Suggestion
          </h1>
          
          <p className="text-lg text-gray-700 mb-8" data-testid="suggestions-description">
            Have an idea to make StoryGoggles better? Tell us below.
          </p>

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6" data-testid="success-message">
              <p className="text-green-800 font-medium">Thanks—your idea was received!</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" data-testid="suggestion-form">
            <div>
              <Input
                type="text"
                placeholder="Name (optional)"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0"
                data-testid="input-name"
              />
            </div>

            <div>
              <Input
                type="email"
                placeholder="Email (required)"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0"
                required
                data-testid="input-email"
              />
            </div>

            <div>
              <Textarea
                placeholder="Your idea (required)"
                value={formData.idea}
                onChange={(e) => setFormData({...formData, idea: e.target.value})}
                className="w-full min-h-32 px-4 py-3 border border-gray-200 rounded-xl focus:border-purple-focus focus:ring-0 resize-none"
                required
                data-testid="textarea-idea"
              />
            </div>

            <div className="space-y-4">
              <Button
                type="submit"
                disabled={submitMutation.isPending}
                className="w-full bg-purple-primary hover:bg-purple-600 text-white font-medium py-4 px-6 rounded-xl transition-colors shadow-purple"
                data-testid="button-submit-suggestion"
              >
                <div className="flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  {submitMutation.isPending ? "Sending..." : "Send suggestion"}
                </div>
              </Button>

              <p className="text-sm text-gray-600 text-center" data-testid="privacy-notice">
                We may follow up for clarification. By submitting, you agree we can contact you about your idea.
              </p>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}