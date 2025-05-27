
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { UserPreference } from "./RecommendationEngine";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Sparkles, Save, RotateCcw } from "lucide-react";

interface UserPreferenceManagerProps {
  availableCategories: string[];
  availableTags: string[];
  onPreferencesUpdated?: (preferences: UserPreference) => void;
  className?: string;
}

export default function UserPreferenceManager({
  availableCategories,
  availableTags,
  onPreferencesUpdated,
  className
}: UserPreferenceManagerProps) {
  const [userPreferences, setUserPreferences] = useLocalStorage<UserPreference>("user-preferences", {
    categories: [],
    tags: [],
    viewedResources: [],
    completedAssessments: [],
    favoriteResources: [],
    difficulty: "beginner"
  });
  
  const [activeTab, setActiveTab] = useState("categories");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(userPreferences.categories);
  const [selectedTags, setSelectedTags] = useState<string[]>(userPreferences.tags);
  const [difficulty, setDifficulty] = useState<"beginner" | "intermediate" | "advanced">(
    userPreferences.difficulty || "beginner"
  );
  const [isChanged, setIsChanged] = useState(false);
  
  // Update local state when user preferences change
  useEffect(() => {
    setSelectedCategories(userPreferences.categories);
    setSelectedTags(userPreferences.tags);
    setDifficulty(userPreferences.difficulty || "beginner");
    setIsChanged(false);
  }, [userPreferences]);
  
  // Handle category selection
  const handleCategoryChange = (category: string, checked: boolean) => {
    setIsChanged(true);
    if (checked) {
      setSelectedCategories(prev => [...prev, category]);
    } else {
      setSelectedCategories(prev => prev.filter(c => c !== category));
    }
  };
  
  // Handle tag selection
  const handleTagChange = (tag: string, checked: boolean) => {
    setIsChanged(true);
    if (checked) {
      setSelectedTags(prev => [...prev, tag]);
    } else {
      setSelectedTags(prev => prev.filter(t => t !== tag));
    }
  };
  
  // Handle difficulty change
  const handleDifficultyChange = (value: "beginner" | "intermediate" | "advanced") => {
    setIsChanged(true);
    setDifficulty(value);
  };
  
  // Save preferences
  const savePreferences = () => {
    const updatedPreferences = {
      ...userPreferences,
      categories: selectedCategories,
      tags: selectedTags,
      difficulty
    };
    
    setUserPreferences(updatedPreferences);
    setIsChanged(false);
    
    if (onPreferencesUpdated) {
      onPreferencesUpdated(updatedPreferences);
    }
  };
  
  // Reset preferences
  const resetPreferences = () => {
    setSelectedCategories([]);
    setSelectedTags([]);
    setDifficulty("beginner");
    setIsChanged(true);
  };
  
  // Auto-suggest preferences based on viewed resources and assessments
  const suggestPreferences = () => {
    // This would typically involve an algorithm that analyzes user behavior
    // For this example, we'll just add some random categories and tags
    const suggestedCategories = availableCategories
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
      
    const suggestedTags = availableTags
      .sort(() => 0.5 - Math.random())
      .slice(0, 5);
    
    setSelectedCategories(suggestedCategories);
    setSelectedTags(suggestedTags);
    setIsChanged(true);
  };
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Sparkles className="h-5 w-5 mr-2 text-sage-600" />
          Personalize Your Experience
        </CardTitle>
        <CardDescription>
          Customize your preferences to get more relevant content recommendations
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="categories" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-4">
            <TabsTrigger value="categories">Topics</TabsTrigger>
            <TabsTrigger value="tags">Specific Interests</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          
          <TabsContent value="categories" className="space-y-4">
            <div className="text-sm text-gray-500 mb-2">
              Select topics you're interested in:
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableCategories.map(category => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`category-${category}`} 
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={(checked) => 
                      handleCategoryChange(category, checked as boolean)
                    }
                  />
                  <Label 
                    htmlFor={`category-${category}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="tags" className="space-y-4">
            <div className="text-sm text-gray-500 mb-2">
              Select specific interests to refine your recommendations:
            </div>
            
            <div className="flex flex-wrap gap-2">
              {availableTags.map(tag => (
                <Badge 
                  key={tag}
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  className={`
                    cursor-pointer
                    ${selectedTags.includes(tag) 
                      ? 'bg-sage-100 text-sage-800 hover:bg-sage-200 border-sage-200' 
                      : 'bg-transparent hover:bg-gray-100 text-gray-700'}
                  `}
                  onClick={() => handleTagChange(tag, !selectedTags.includes(tag))}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="settings" className="space-y-6">
            <div>
              <h4 className="text-sm font-medium mb-2">Content Difficulty</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="difficulty-beginner">Beginner</Label>
                  <Checkbox 
                    id="difficulty-beginner" 
                    checked={difficulty === "beginner"}
                    onCheckedChange={(checked) => 
                      checked && handleDifficultyChange("beginner")
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="difficulty-intermediate">Intermediate</Label>
                  <Checkbox 
                    id="difficulty-intermediate" 
                    checked={difficulty === "intermediate"}
                    onCheckedChange={(checked) => 
                      checked && handleDifficultyChange("intermediate")
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="difficulty-advanced">Advanced</Label>
                  <Checkbox 
                    id="difficulty-advanced" 
                    checked={difficulty === "advanced"}
                    onCheckedChange={(checked) => 
                      checked && handleDifficultyChange("advanced")
                    }
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium mb-2">Privacy</h4>
              <p className="text-sm text-gray-500 mb-4">
                Your preferences are stored locally on your device and are not shared with anyone.
              </p>
              
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => {
                  setUserPreferences({
                    categories: [],
                    tags: [],
                    viewedResources: [],
                    completedAssessments: [],
                    favoriteResources: [],
                    difficulty: "beginner"
                  });
                }}
              >
                Clear All Data
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      
      <CardFooter className="flex justify-between">
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={resetPreferences}
          >
            <RotateCcw className="h-4 w-4 mr-1" />
            Reset
          </Button>
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={suggestPreferences}
          >
            <Sparkles className="h-4 w-4 mr-1" />
            Auto-Suggest
          </Button>
        </div>
        
        <Button 
          size="sm"
          onClick={savePreferences}
          disabled={!isChanged}
          className="bg-sage-600 hover:bg-sage-700 text-white"
        >
          <Save className="h-4 w-4 mr-1" />
          Save Preferences
        </Button>
      </CardFooter>
    </Card>
  );
}
