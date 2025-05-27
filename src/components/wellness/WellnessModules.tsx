
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  Heart, 
  Zap, 
  Target, 
  Calendar,
  CheckCircle,
  Play,
  Pause,
  RotateCcw
} from "lucide-react";

interface WellnessModule {
  id: string;
  title: string;
  description: string;
  category: "mindfulness" | "coping" | "goals" | "assessment";
  duration: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  completed: boolean;
  progress: number;
}

interface WellnessModulesProps {
  onModuleStart?: (moduleId: string) => void;
  onModuleComplete?: (moduleId: string) => void;
}

export default function WellnessModules({ onModuleStart, onModuleComplete }: WellnessModulesProps) {
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [moduleProgress, setModuleProgress] = useState<Record<string, number>>({});

  const modules: WellnessModule[] = [
    {
      id: "breathing-basics",
      title: "Breathing Fundamentals",
      description: "Learn basic breathing techniques to manage anxiety and stress in daily life.",
      category: "mindfulness",
      duration: 10,
      difficulty: "beginner",
      completed: false,
      progress: 0
    },
    {
      id: "thought-challenging",
      title: "Challenging Negative Thoughts",
      description: "Develop skills to identify and reframe unhelpful thinking patterns.",
      category: "coping",
      duration: 15,
      difficulty: "intermediate",
      completed: false,
      progress: 0
    },
    {
      id: "goal-setting",
      title: "SMART Goal Setting",
      description: "Create achievable mental health goals using the SMART framework.",
      category: "goals",
      duration: 20,
      difficulty: "beginner",
      completed: false,
      progress: 0
    },
    {
      id: "mood-tracking",
      title: "Understanding Your Mood Patterns",
      description: "Learn to track and understand your emotional patterns over time.",
      category: "assessment",
      duration: 12,
      difficulty: "beginner",
      completed: false,
      progress: 0
    },
    {
      id: "progressive-relaxation",
      title: "Progressive Muscle Relaxation",
      description: "Master the technique of systematic muscle relaxation for stress relief.",
      category: "mindfulness",
      duration: 25,
      difficulty: "intermediate",
      completed: false,
      progress: 0
    },
    {
      id: "crisis-planning",
      title: "Creating Your Crisis Plan",
      description: "Develop a personalized plan for managing mental health crises.",
      category: "coping",
      duration: 30,
      difficulty: "advanced",
      completed: false,
      progress: 0
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "mindfulness": return <Brain className="h-4 w-4" />;
      case "coping": return <Heart className="h-4 w-4" />;
      case "goals": return <Target className="h-4 w-4" />;
      case "assessment": return <Zap className="h-4 w-4" />;
      default: return <Brain className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "mindfulness": return "bg-blue-100 text-blue-800";
      case "coping": return "bg-green-100 text-green-800";
      case "goals": return "bg-purple-100 text-purple-800";
      case "assessment": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-100 text-green-800";
      case "intermediate": return "bg-yellow-100 text-yellow-800";
      case "advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const startModule = (moduleId: string) => {
    setActiveModule(moduleId);
    onModuleStart?.(moduleId);
    
    // Simulate module progress
    const interval = setInterval(() => {
      setModuleProgress(prev => {
        const currentProgress = prev[moduleId] || 0;
        const newProgress = Math.min(currentProgress + 10, 100);
        
        if (newProgress === 100) {
          clearInterval(interval);
          setActiveModule(null);
          onModuleComplete?.(moduleId);
        }
        
        return { ...prev, [moduleId]: newProgress };
      });
    }, 1000);
  };

  const pauseModule = () => {
    setActiveModule(null);
  };

  const resetModule = (moduleId: string) => {
    setModuleProgress(prev => ({ ...prev, [moduleId]: 0 }));
    setActiveModule(null);
  };

  const groupedModules = modules.reduce((acc, module) => {
    if (!acc[module.category]) {
      acc[module.category] = [];
    }
    acc[module.category].push(module);
    return acc;
  }, {} as Record<string, WellnessModule[]>);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Interactive Wellness Modules</h2>
        <p className="text-gray-600">
          Develop essential mental health skills through guided, interactive exercises
        </p>
      </div>

      {Object.entries(groupedModules).map(([category, categoryModules]) => (
        <div key={category} className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 capitalize flex items-center gap-2">
            {getCategoryIcon(category)}
            {category} Modules
          </h3>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categoryModules.map((module) => {
              const progress = moduleProgress[module.id] || 0;
              const isActive = activeModule === module.id;
              const isCompleted = progress === 100;
              
              return (
                <Card key={module.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg leading-tight mb-2">
                          {module.title}
                        </CardTitle>
                        <div className="flex gap-2 mb-2">
                          <Badge className={getCategoryColor(module.category)}>
                            {getCategoryIcon(module.category)}
                            <span className="ml-1 capitalize">{module.category}</span>
                          </Badge>
                          <Badge className={getDifficultyColor(module.difficulty)}>
                            {module.difficulty}
                          </Badge>
                        </div>
                      </div>
                      {isCompleted && (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600">
                      {module.description}
                    </p>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>{module.duration} minutes</span>
                    </div>

                    {progress > 0 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium">{progress}%</span>
                        </div>
                        <Progress value={progress} className="w-full" />
                      </div>
                    )}

                    <div className="flex gap-2">
                      {!isActive && progress === 0 && (
                        <Button
                          onClick={() => startModule(module.id)}
                          className="flex-1"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Start Module
                        </Button>
                      )}

                      {!isActive && progress > 0 && progress < 100 && (
                        <Button
                          onClick={() => startModule(module.id)}
                          className="flex-1"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Continue
                        </Button>
                      )}

                      {isActive && (
                        <Button
                          onClick={pauseModule}
                          variant="outline"
                          className="flex-1"
                        >
                          <Pause className="h-4 w-4 mr-2" />
                          Pause
                        </Button>
                      )}

                      {progress > 0 && (
                        <Button
                          onClick={() => resetModule(module.id)}
                          variant="ghost"
                          size="sm"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    {isCompleted && (
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-1" />
                        <p className="text-sm text-green-800 font-medium">
                          Module Completed!
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
