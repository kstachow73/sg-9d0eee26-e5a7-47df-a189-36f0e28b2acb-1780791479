
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, BookOpen, Brain, Lightbulb, ThumbsUp, Clock } from "lucide-react";
import Link from "next/link";
import { useLocalStorage } from "@/hooks/useLocalStorage";

// Types for the recommendation engine
export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
  categories: string[];
  tags: string[];
  relevanceScore?: number;
  readTime?: string;
  type: "article" | "video" | "tool" | "assessment" | "guide";
  difficulty?: "beginner" | "intermediate" | "advanced";
  lastViewed?: string;
  viewCount?: number;
}

export interface UserPreference {
  categories: string[];
  tags: string[];
  viewedResources: string[];
  completedAssessments: string[];
  favoriteResources: string[];
  lastAssessmentScores?: Record<string, number>;
  difficulty?: "beginner" | "intermediate" | "advanced";
}

interface RecommendationEngineProps {
  resources: Resource[];
  maxRecommendations?: number;
  title?: string;
  description?: string;
  showCategories?: boolean;
  showRelevanceScore?: boolean;
  onResourceClick?: (resource: Resource) => void;
}

export default function RecommendationEngine({
  resources,
  maxRecommendations = 6,
  title = "Recommended Resources",
  description = "Personalized resources based on your interests and needs",
  showCategories = true,
  showRelevanceScore = true,
  onResourceClick
}: RecommendationEngineProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [recommendations, setRecommendations] = useState<Resource[]>([]);
  const [userPreferences, setUserPreferences] = useLocalStorage<UserPreference>("user-preferences", {
    categories: [],
    tags: [],
    viewedResources: [],
    completedAssessments: [],
    favoriteResources: [],
    difficulty: "beginner"
  });

  // Extract unique categories from resources
  const categories = Array.from(new Set(resources.flatMap(r => r.categories)));

  // Calculate recommendations based on user preferences
  useEffect(() => {
    // Clone resources to avoid mutating the original
    const resourcesWithScores = resources.map(resource => {
      // Calculate relevance score based on multiple factors
      let score = 0;
      
      // Category match
      const categoryMatches = resource.categories.filter(c => 
        userPreferences.categories.includes(c)
      ).length;
      score += categoryMatches * 10;
      
      // Tag match
      const tagMatches = resource.tags.filter(t => 
        userPreferences.tags.includes(t)
      ).length;
      score += tagMatches * 5;
      
      // Favorite bonus
      if (userPreferences.favoriteResources.includes(resource.id)) {
        score += 15;
      }
      
      // Recently viewed penalty (to avoid showing the same content)
      if (userPreferences.viewedResources.includes(resource.id)) {
        score -= 10;
      }
      
      // Difficulty match
      if (resource.difficulty === userPreferences.difficulty) {
        score += 8;
      }
      
      // Assessment-based recommendations
      if (userPreferences.lastAssessmentScores) {
        // Example: If user scored high on anxiety assessment, boost anxiety resources
        if (userPreferences.lastAssessmentScores.anxiety > 10 && 
            resource.tags.includes("anxiety")) {
          score += 20;
        }
        
        // Example: If user scored high on depression assessment, boost depression resources
        if (userPreferences.lastAssessmentScores.depression > 10 && 
            resource.tags.includes("depression")) {
          score += 20;
        }
      }
      
      // Normalize score to 0-100 range
      const normalizedScore = Math.min(100, Math.max(0, score));
      
      return {
        ...resource,
        relevanceScore: normalizedScore
      };
    });
    
    // Sort by relevance score and limit to maxRecommendations
    const sortedResources = resourcesWithScores
      .sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0))
      .slice(0, maxRecommendations);
    
    setRecommendations(sortedResources);
  }, [resources, userPreferences, maxRecommendations]);

  // Filter recommendations by category
  const filteredRecommendations = activeTab === "all" 
    ? recommendations 
    : recommendations.filter(r => r.categories.includes(activeTab));

  // Handle resource click
  const handleResourceClick = (resource: Resource) => {
    // Update viewed resources in user preferences
    setUserPreferences(prev => ({
      ...prev,
      viewedResources: [...new Set([...prev.viewedResources, resource.id])]
    }));
    
    // Call the onResourceClick callback if provided
    if (onResourceClick) {
      onResourceClick(resource);
    }
  };

  // Handle favorite toggle
  const toggleFavorite = (resourceId: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    
    setUserPreferences(prev => {
      const isFavorite = prev.favoriteResources.includes(resourceId);
      return {
        ...prev,
        favoriteResources: isFavorite
          ? prev.favoriteResources.filter(id => id !== resourceId)
          : [...prev.favoriteResources, resourceId]
      };
    });
  };

  // Get icon for resource type
  const getResourceTypeIcon = (type: Resource["type"]) => {
    switch (type) {
      case "article":
        return <BookOpen className="h-4 w-4" />;
      case "video":
        return <BookOpen className="h-4 w-4" />;
      case "tool":
        return <Lightbulb className="h-4 w-4" />;
      case "assessment":
        return <Brain className="h-4 w-4" />;
      case "guide":
        return <BookOpen className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>
      
      {showCategories && categories.length > 0 && (
        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All</TabsTrigger>
            {categories.map(category => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}
      
      {filteredRecommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRecommendations.map(resource => (
            <Card 
              key={resource.id} 
              className="h-full flex flex-col hover:shadow-md transition-shadow duration-300 border-sage-200"
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Badge 
                    variant="outline" 
                    className="mb-2 bg-sage-50 text-sage-700 hover:bg-sage-100 border-sage-200"
                  >
                    <span className="flex items-center">
                      {getResourceTypeIcon(resource.type)}
                      <span className="ml-1 capitalize">{resource.type}</span>
                    </span>
                  </Badge>
                  
                  {showRelevanceScore && resource.relevanceScore !== undefined && (
                    <Badge 
                      className={`
                        ${resource.relevanceScore > 80 ? 'bg-green-100 text-green-800 hover:bg-green-200' : 
                          resource.relevanceScore > 50 ? 'bg-sage-100 text-sage-800 hover:bg-sage-200' : 
                          'bg-gray-100 text-gray-800 hover:bg-gray-200'}
                      `}
                    >
                      {resource.relevanceScore}% Match
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-lg">{resource.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {resource.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pb-2 flex-grow">
                <div className="flex flex-wrap gap-2">
                  {resource.tags.slice(0, 3).map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              
              <CardFooter className="pt-2 flex justify-between items-center">
                <div className="flex items-center text-sm text-gray-500">
                  {resource.readTime && (
                    <span className="flex items-center mr-3">
                      <Clock className="h-3 w-3 mr-1" />
                      {resource.readTime}
                    </span>
                  )}
                </div>
                
                <Button 
                  asChild 
                  variant="ghost" 
                  size="sm" 
                  className="text-sage-700 hover:text-sage-800 hover:bg-sage-50 p-0"
                  onClick={() => handleResourceClick(resource)}
                >
                  <Link href={resource.url}>
                    View
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-gray-600">No resources found matching your preferences.</p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => setUserPreferences(prev => ({
              ...prev,
              categories: [],
              tags: []
            }))}
          >
            Reset Preferences
          </Button>
        </div>
      )}
    </div>
  );
}
