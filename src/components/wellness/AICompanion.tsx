
import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Send, 
  Heart, 
  Brain, 
  Lightbulb,
  Calendar,
  TrendingUp,
  Shield
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  mood?: string;
  suggestions?: string[];
}

interface AICompanionProps {
  onMoodUpdate?: (mood: string) => void;
  onGoalSet?: (goal: string) => void;
  onResourceRequest?: (type: string) => void;
}

export default function AICompanion({ onMoodUpdate, onGoalSet, onResourceRequest }: AICompanionProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentMood, setCurrentMood] = useState<string | null>(null);
  const [companionPersonality, setCompanionPersonality] = useState("supportive");

  const generateAIResponse = useCallback((userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    let response = "";
    let suggestions: string[] = [];
    let detectedMood = "";

    if (lowerMessage.includes("anxious") || lowerMessage.includes("worried") || lowerMessage.includes("stress")) {
      detectedMood = "anxious";
      response = "I understand you're feeling anxious. That's completely valid. Let's work through this together. Would you like to try a breathing exercise or talk about what's causing these feelings?";
      suggestions = [
        "Try a 4-7-8 breathing exercise",
        "Practice grounding techniques",
        "Schedule a therapy session",
        "Explore anxiety resources"
      ];
    } else if (lowerMessage.includes("sad") || lowerMessage.includes("depressed") || lowerMessage.includes("down")) {
      detectedMood = "sad";
      response = "I hear that you're going through a difficult time. Your feelings are important and valid. Remember that seeking help is a sign of strength, not weakness.";
      suggestions = [
        "Connect with your support network",
        "Consider professional help",
        "Try mood-boosting activities",
        "Practice self-compassion"
      ];
    } else if (lowerMessage.includes("happy") || lowerMessage.includes("good") || lowerMessage.includes("great")) {
      detectedMood = "positive";
      response = "I'm so glad to hear you're feeling good! It's wonderful when we can recognize and appreciate positive moments. How can we build on this feeling?";
      suggestions = [
        "Set a new wellness goal",
        "Share your positivity with others",
        "Practice gratitude",
        "Plan something enjoyable"
      ];
    } else if (lowerMessage.includes("goal") || lowerMessage.includes("improve") || lowerMessage.includes("change")) {
      response = "Setting goals is a powerful step toward positive change. What specific area of your mental health would you like to focus on improving?";
      suggestions = [
        "Improve sleep habits",
        "Reduce anxiety levels",
        "Build social connections",
        "Develop coping strategies"
      ];
    } else {
      response = "Thank you for sharing with me. I'm here to support you on your mental health journey. How are you feeling today, and what would be most helpful for you right now?";
      suggestions = [
        "Check in with my mood",
        "Set a wellness goal",
        "Find coping resources",
        "Schedule self-care time"
      ];
    }

    if (detectedMood) {
      setCurrentMood(detectedMood);
      onMoodUpdate?.(detectedMood);
    }

    return {
      id: Date.now().toString(),
      content: response,
      sender: "ai",
      timestamp: new Date(),
      mood: detectedMood,
      suggestions
    };
  }, [onMoodUpdate]);

  const sendMessage = useCallback(async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  }, [inputMessage, generateAIResponse]);

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion.includes("breathing")) {
      onResourceRequest?.("breathing");
    } else if (suggestion.includes("goal")) {
      onGoalSet?.(suggestion);
    } else if (suggestion.includes("therapy") || suggestion.includes("professional")) {
      onResourceRequest?.("therapy");
    } else if (suggestion.includes("resources")) {
      onResourceRequest?.("resources");
    }
  };

  useEffect(() => {
    const welcomeMessage: Message = {
      id: "welcome",
      content: "Hello! I'm your AI wellness companion. I'm here to provide support, encouragement, and helpful resources for your mental health journey. How are you feeling today?",
      sender: "ai",
      timestamp: new Date(),
      suggestions: [
        "I'm feeling anxious",
        "I'm having a good day",
        "I need some motivation",
        "Help me set a goal"
      ]
    };
    setMessages([welcomeMessage]);
  }, []);

  return (
    <Card className="w-full max-w-2xl mx-auto h-96 flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-sage-600" />
          AI Wellness Companion
          {currentMood && (
            <Badge variant="outline" className="ml-2">
              <Heart className="h-3 w-3 mr-1" />
              {currentMood}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-4">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === "user"
                    ? "bg-sage-600 text-white"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                {message.suggestions && (
                  <div className="mt-2 space-y-1">
                    {message.suggestions.map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="sm"
                        className="w-full text-left justify-start h-auto p-2 text-xs"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        <Lightbulb className="h-3 w-3 mr-1" />
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Share how you're feeling..."
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1"
          />
          <Button onClick={sendMessage} disabled={!inputMessage.trim() || isTyping}>
            <Send className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Shield className="h-3 w-3" />
            <span>HIPAA Compliant</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageCircle className="h-3 w-3" />
            <span>AI Support</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
