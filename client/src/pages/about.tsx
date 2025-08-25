import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import logoUrl from '../assets/logo.png';
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="min-h-screen bg-white font-calibri">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50" data-testid="about-header">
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
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm" data-testid="about-content">
          <h1 className="text-4xl font-bold text-charcoal mb-6" data-testid="about-heading">
            About StoryGoggles
          </h1>
          
          <div className="space-y-8 text-gray-700 leading-relaxed">
            <p className="text-lg" data-testid="about-description">
              StoryGoggles helps you see stories clearly. We built this tool so you can cut through noise and quickly understand how topics are framed.
            </p>

            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-charcoal" data-testid="vision-heading">
                Our Vision
              </h2>
              <p data-testid="vision-description">
                With StoryGoggles, you can analyze articles, spot patterns, and track the keywords you care about. This is just the beginning—future features will include social snapshots and dashboards.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-charcoal" data-testid="creator-heading">
                Created by
              </h2>
              <p data-testid="creator-description">
                StoryGoggles is a project by Jerome Patrick Jr., a product innovator passionate about design and clarity in the digital age.
              </p>
            </div>

            {/* Call to Action */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <Link href="/">
                <Button className="bg-purple-primary hover:bg-purple-600 text-white font-medium px-8 py-3 rounded-xl transition-colors shadow-purple" data-testid="button-start-analyzing">
                  Start Analyzing Stories
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}