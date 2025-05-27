
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Heart, ArrowRight, BookOpen, Headphones, Users, Activity } from "lucide-react";

interface Emotion {
  id: string;
  name: string;
  emoji: string;
  category: "positive" | "negative" | "neutral";
  intensity: "low" | "medium" | "high";
}

interface Resource {
  id: string;
  title: string;
  type: "article" | "exercise" | "audio" | "video" | "tool";
  description: string;
  duration?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  emotions: string[];
}

const emotions: Emotion[] = [
  { id: "happy", name: "Happy", emoji: "😊", category: "positive", intensity: "medium" },
  { id: "excited", name: "Excited", emoji: "🤩", category: "positive", intensity: "high" },
  { id: "calm", name: "Calm", emoji: "😌", category: "positive", intensity: "low" },
  { id: "grateful", name: "Grateful", emoji: "🙏", category: "positive", intensity: "medium" },
  { id: "confident", name: "Confident", emoji: "💪", category: "positive", intensity: "medium" },
  { id: "sad", name: "Sad", emoji: "😢", category: "negative", intensity: "medium" },
  { id: "anxious", name: "Anxious", emoji: "😰", category: "negative", intensity: "high" },
  { id: "angry", name: "Angry", emoji: "😠", category: "negative", intensity: "high" },
  { id: "frustrated", name: "Frustrated", emoji: "😤", category: "negative", intensity: "medium" },
  { id: "overwhelmed", name: "Overwhelmed", emoji: "😵", category: "negative", intensity: "high" },
  { id: "lonely", name: "Lonely", emoji: "😔", category: "negative", intensity: "medium" },
  { id: "stressed", name: "Stressed", emoji: "😫", category: "negative", intensity: "high" },
  { id: "tired", name: "Tired", emoji: "😴", category: "negative", intensity: "low" },
  { id: "confused", name: "Confused", emoji: "😕", category: "negative", intensity: "medium" },
  { id: "neutral", name: "Neutral", emoji: "😐", category: "neutral", intensity: "low" },
  { id: "curious", name: "Curious", emoji: "🤔", category: "neutral", intensity: "low" },
  { id: "hopeful", name: "Hopeful", emoji: "🌟", category: "positive", intensity: "medium" },
  { id: "proud", name: "Proud", emoji: "😌", category: "positive", intensity: "medium" }
];

const resources: Resource[] = [
  {
    id: "breathing-anxiety",
    title: "4-7-8 Breathing Technique",
    type: "exercise",
    description: "A simple breathing exercise to reduce anxiety and promote calm",
    duration: "5 minutes",
    difficulty: "beginner",
    emotions: ["anxious", "stressed", "overwhelmed"]
  },
  {
    id: "gratitude-journal",
    title: "Daily Gratitude Practice",
    type: "tool",
    description: "Build a habit of recognizing positive moments in your day",
    duration: "10 minutes",
    difficulty: "beginner",
    emotions: ["sad", "lonely", "neutral"]
  },
  {
    id: "progressive-muscle",
    title: "Progressive Muscle Relaxation",
    type: "audio",
    description: "Guided relaxation to release physical tension and stress",
    duration: "15 minutes",
    difficulty: "beginner",
    emotions: ["stressed", "anxious", "tired", "overwhelmed"]
  },
  {
    id: "anger-management",
    title: "Healthy Ways to Express Anger",
    type: "article",
    description: "Learn constructive techniques for managing and expressing anger",
    duration: "8 minutes",
    difficulty: "intermediate",
    emotions: ["angry", "frustrated"]
  },
  {
    id: "mindful-walking",
    title: "Mindful Walking Meditation",
    type: "exercise",
    description: "Connect with the present moment through mindful movement",
    duration: "10-20 minutes",
    difficulty: "beginner",
    emotions: ["anxious", "overwhelmed", "confused", "neutral"]
  },
  {
    id: "self-compassion",
    title: "Self-Compassion Break",
    type: "exercise",
    description: "Practice treating yourself with kindness during difficult moments",
    duration: "5 minutes",
    difficulty: "intermediate",
    emotions: ["sad", "frustrated", "lonely", "angry"]
  },
  {
    id: "energy-boost",
    title: "Quick Energy Boosting Techniques",
    type: "video",
    description: "Simple exercises to increase energy and motivation",
    duration: "7 minutes",
    difficulty: "beginner",
    emotions: ["tired", "sad", "neutral"]
  },
  {
    id: "celebration-ritual",
    title: "Creating Personal Celebration Rituals",
    type: "article",
    description: "Learn to acknowledge and celebrate your achievements",
    duration: "6 minutes",
    difficulty: "beginner",
    emotions: ["happy", "excited", "proud", "confident"]
  },
  {
    id: "grounding-technique",
    title: "5-4-3-2-1 Grounding Exercise",
    type: "exercise",
    description: "Use your senses to anchor yourself in the present moment",
    duration: "3 minutes",
    difficulty: "beginner",
    emotions: ["anxious", "overwhelmed", "confused", "stressed"]
  },
  {
    id: "social-connection",
    title: "Building Meaningful Connections",
    type: "tool",
    description: "Strategies for creating and maintaining supportive relationships",
    duration: "12 minutes",
    difficulty: "intermediate",
    emotions: ["lonely", "sad", "neutral"]
  }
];

export default function EmotionPicker() {
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [showResources, setShowResources] = useState(false);
  const [filteredResources, setFilteredResources] = useState<Resource[]>([]);

  const handleEmotionSelect = (emotionId: string) => {
    setSelectedEmotions(prev => {
      if (prev.includes(emotionId)) {
        return prev.filter(id => id !== emotionId);
      } else {
        return [...prev, emotionId];
      }
    });
  };

  const generateResources = () => {
    if (selectedEmotions.length === 0) return;

    const matchingResources = resources.filter(resource =>
      resource.emotions.some(emotion => selectedEmotions.includes(emotion))
    );

    // Sort by relevance (number of matching emotions)
    const sortedResources = matchingResources.sort((a, b) => {
      const aMatches = a.emotions.filter(emotion => selectedEmotions.includes(emotion)).length;
      const bMatches = b.emotions.filter(emotion => selectedEmotions.includes(emotion)).length;
      return bMatches - aMatches;
    });

    setFilteredResources(sortedResources);
    setShowResources(true);
  };

  const resetSelection = () => {
    setSelectedEmotions([]);
    setShowResources(false);
    setFilteredResources([]);
  };

  const getEmotionsByCategory = (category: "positive" | "negative" | "neutral") => {
    return emotions.filter(emotion => emotion.category === category);
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "article": return <BookOpen className="w-4 h-4" />;
      case "audio": return <Headphones className="w-4 h-4" />;
      case "exercise": return <Activity className="w-4 h-4" />;
      case "video": return <Users className="w-4 h-4" />;
      case "tool": return <Heart className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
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

  if (showResources) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-6 h-6 text-sage-600" />
                Personalized Resources
              </CardTitle>
              <Button onClick={resetSelection} variant="outline">
                Choose Different Emotions
              </Button>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-sm text-gray-600">Selected emotions:</span>
              {selectedEmotions.map(emotionId => {
                const emotion = emotions.find(e => e.id === emotionId);
                return emotion ? (
                  <Badge key={emotionId} variant="secondary" className="text-sm">
                    {emotion.emoji} {emotion.name}
                  </Badge>
                ) : null;
              })}
            </div>
          </CardHeader>
        </Card>

        <div className="grid gap-4">
          {filteredResources.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No resources found for the selected emotions.</p>
              </CardContent>
            </Card>
          ) : (
            filteredResources.map((resource) => (
              <Card key={resource.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-sage-100 rounded-lg">
                        {getResourceIcon(resource.type)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{resource.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs capitalize">
                            {resource.type}
                          </Badge>
                          <Badge className={`text-xs ${getDifficultyColor(resource.difficulty)}`}>
                            {resource.difficulty}
                          </Badge>
                          {resource.duration && (
                            <Badge variant="outline" className="text-xs">
                              {resource.duration}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button size="sm" className="bg-sage-600 hover:bg-sage-700">
                      <ArrowRight className="w-4 h-4 mr-1" />
                      Start
                    </Button>
                  </div>
                  
                  <p className="text-gray-700 mb-3">{resource.description}</p>
                  
                  <div className="flex gap-1 flex-wrap">
                    <span className="text-xs text-gray-500">Helps with:</span>
                    {resource.emotions.filter(emotion => selectedEmotions.includes(emotion)).map(emotionId => {
                      const emotion = emotions.find(e => e.id === emotionId);
                      return emotion ? (
                        <Badge key={emotionId} variant="secondary" className="text-xs">
                          {emotion.emoji} {emotion.name}
                        </Badge>
                      ) : null;
                    })}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-sage-600" />
            How are you feeling right now?
          </CardTitle>
          <p className="text-gray-600">
            Select one or more emotions that describe how you're feeling. We'll suggest personalized resources to help.
          </p>
        </CardHeader>
      </Card>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-700">Positive Emotions</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {getEmotionsByCategory("positive").map((emotion) => (
              <Button
                key={emotion.id}
                onClick={() => handleEmotionSelect(emotion.id)}
                variant={selectedEmotions.includes(emotion.id) ? "default" : "outline"}
                className={`h-auto p-4 flex flex-col items-center gap-2 ${
                  selectedEmotions.includes(emotion.id) 
                    ? "bg-green-600 hover:bg-green-700 text-white" 
                    : "hover:bg-green-50 hover:border-green-300"
                }`}
              >
                <span className="text-2xl">{emotion.emoji}</span>
                <span className="text-sm font-medium">{emotion.name}</span>
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-orange-700">Challenging Emotions</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {getEmotionsByCategory("negative").map((emotion) => (
              <Button
                key={emotion.id}
                onClick={() => handleEmotionSelect(emotion.id)}
                variant={selectedEmotions.includes(emotion.id) ? "default" : "outline"}
                className={`h-auto p-4 flex flex-col items-center gap-2 ${
                  selectedEmotions.includes(emotion.id) 
                    ? "bg-orange-600 hover:bg-orange-700 text-white" 
                    : "hover:bg-orange-50 hover:border-orange-300"
                }`}
              >
                <span className="text-2xl">{emotion.emoji}</span>
                <span className="text-sm font-medium">{emotion.name}</span>
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-700">Neutral Emotions</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {getEmotionsByCategory("neutral").map((emotion) => (
              <Button
                key={emotion.id}
                onClick={() => handleEmotionSelect(emotion.id)}
                variant={selectedEmotions.includes(emotion.id) ? "default" : "outline"}
                className={`h-auto p-4 flex flex-col items-center gap-2 ${
                  selectedEmotions.includes(emotion.id) 
                    ? "bg-gray-600 hover:bg-gray-700 text-white" 
                    : "hover:bg-gray-50 hover:border-gray-300"
                }`}
              >
                <span className="text-2xl">{emotion.emoji}</span>
                <span className="text-sm font-medium">{emotion.name}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {selectedEmotions.length > 0 && (
        <Card className="border-sage-200 bg-sage-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-2">Ready to get personalized resources?</h3>
                <p className="text-sm text-gray-600">
                  You've selected {selectedEmotions.length} emotion{selectedEmotions.length !== 1 ? 's' : ''}. 
                  We'll find resources specifically tailored to help you.
                </p>
              </div>
              <div className="flex gap-2">
                <Button onClick={resetSelection} variant="outline">
                  Clear All
                </Button>
                <Button onClick={generateResources} className="bg-sage-600 hover:bg-sage-700">
                  Get Resources
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
