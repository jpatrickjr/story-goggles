import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Brain, Trophy, Clock, Star, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface Quiz {
  id: string;
  slug: string;
  title: string;
  description: string;
  badge: string;
  difficulty: string;
  estimatedMinutes: number;
  createdAt: Date | null;
}

export default function Quizzes() {
  const { data: quizzes, isLoading, error } = useQuery<Quiz[]>({
    queryKey: ['/api/help/quizzes'],
    queryFn: async () => {
      const response = await fetch('/api/help/quizzes');
      if (!response.ok) throw new Error('Failed to fetch quizzes');
      return response.json();
    }
  });

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Failed to load quizzes</h2>
          <p className="text-gray-600 dark:text-gray-300">Please try again later</p>
        </div>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button
              data-testid="button-back-to-home"
              variant="ghost"
              size="sm"
              asChild
            >
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to StoryGoggles
              </Link>
            </Button>
            <span className="text-gray-300">|</span>
            <Button
              data-testid="button-back-to-help"
              variant="ghost"
              size="sm"
              asChild
            >
              <Link href="/help">
                Help Center
              </Link>
            </Button>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
            <Brain className="w-4 h-4" />
            <span>Quizzes</span>
          </div>
        </div>

        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Brain className="w-10 h-10 text-orange-600" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Interactive Quizzes
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Test your knowledge and earn badges while learning social listening best practices
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="h-72">
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4 mb-4" />
                  <Skeleton className="h-8 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Quizzes Grid */}
        {quizzes && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <Card
                key={quiz.id}
                className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-200 dark:hover:border-orange-800 h-full flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-2 mb-3">
                        {quiz.title}
                      </CardTitle>
                      <div className="flex items-center space-x-2">
                        <Badge className={getDifficultyColor(quiz.difficulty)}>
                          {quiz.difficulty}
                        </Badge>
                        <div className="flex items-center space-x-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{quiz.estimatedMinutes} min</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div>
                    <CardDescription className="text-sm mb-6 line-clamp-3">
                      {quiz.description}
                    </CardDescription>
                    
                    <div className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-lg p-4 mb-6">
                      <div className="flex items-center space-x-2 mb-2">
                        <Trophy className="w-4 h-4 text-orange-600" />
                        <span className="text-sm font-medium text-orange-800 dark:text-orange-300">
                          Earn Badge
                        </span>
                      </div>
                      <p className="text-xs text-orange-700 dark:text-orange-400">
                        {quiz.badge}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <Users className="w-3 h-3" />
                        <span>Multiple choice</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3" />
                        <span>Pass: 70%</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    data-testid={`button-start-quiz-${quiz.slug}`}
                    asChild
                    className="w-full mt-auto"
                  >
                    <Link href={`/help/quizzes/${quiz.slug}`}>
                      Start Quiz
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {quizzes && quizzes.length === 0 && (
          <div className="text-center py-12">
            <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">
              No quizzes available
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Interactive quizzes are coming soon. Check back later to test your knowledge.
            </p>
          </div>
        )}

        {/* Features */}
        <div className="mt-16 bg-white dark:bg-gray-800 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            How Our Quizzes Work
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Brain className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Interactive Questions</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Multiple choice questions based on real scenarios
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Earn Badges</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Get certified and showcase your expertise
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Quick Learning</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Short, focused sessions that fit your schedule
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Instant Feedback</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Detailed explanations for every answer
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}