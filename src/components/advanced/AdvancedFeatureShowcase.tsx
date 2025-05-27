
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, 
  Heart, 
  Zap, 
  Target, 
  Mic,
  MessageCircle,
  Calendar,
  TrendingUp,
  Shield,
  Sparkles
} from "lucide-react";
import SpeechInteraction from "@/components/interactivity/SpeechInteraction";
import VoiceSearchOptimizer from "@/components/seo/VoiceSearchOptimizer";
import AdvancedChatInterface from "@/components/interactive/AdvancedChatInterface";
import CardMicrointeractions from "@/components/animations/CardMicrointeractions";

export default function AdvancedFeatureShowcase() {
  const [activeFeature, setActiveFeature] = useState<string>("speech");

  const sampleCards = [
    {
      id: "1",
      title: "Depression Therapy",
      description: "Evidence-based therapy approaches for managing depression and improving mental health outcomes.",
      category: "Mental Health",
      image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      likes: 24,
      comments: 8,
      views: 156,
      isBookmarked: false,
      rating: 5
    },
    {
      id: "2",
      title: "Anxiety Management",
      description: "Practical techniques and strategies for managing anxiety in daily life and stressful situations.",
      category: "Coping Skills",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      likes: 31,
      comments: 12,
      views: 203,
      isBookmarked: true,
      rating: 4
    },
    {
      id: "3",
      title: "LGBTQ+ Affirming Care",
      description: "Specialized therapy services that provide affirming and supportive care for LGBTQ+ individuals.",
      category: "Specialized Care",
      image: "https://images.unsplash.com/photo-1596075780750-81249df16d19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      likes: 18,
      comments: 6,
      views: 89,
      isBookmarked: false,
      rating: 5
    }
  ];

  const voiceSearchPhrases = [
    "therapist near me",
    "mental health counselor",
    "depression therapy",
    "anxiety treatment",
    "LGBTQ+ affirming therapist"
  ];

  const features = [
    {
      id: "speech",
      title: "Voice Interaction",
      description: "Advanced speech recognition and voice commands",
      icon: <Mic className="h-5 w-5" />,
      color: "bg-blue-100 text-blue-800"
    },
    {
      id: "chat",
      title: "Advanced Chat",
      description: "HIPAA-compliant messaging with multimedia support",
      icon: <MessageCircle className="h-5 w-5" />,
      color: "bg-green-100 text-green-800"
    },
    {
      id: "voice-seo",
      title: "Voice Search SEO",
      description: "Optimize for voice search queries and local SEO",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "bg-purple-100 text-purple-800"
    },
    {
      id: "animations",
      title: "Interactive Cards",
      description: "Engaging microinteractions and animations",
      icon: <Sparkles className="h-5 w-5" />,
      color: "bg-orange-100 text-orange-800"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Advanced Features Showcase</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Explore cutting-edge features designed to enhance user experience and improve accessibility
        </p>
      </div>

      {/* Feature Navigation */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {features.map((feature) => (
          <Button
            key={feature.id}
            variant={activeFeature === feature.id ? "default" : "outline"}
            className="h-auto p-4 flex flex-col items-center gap-2"
            onClick={() => setActiveFeature(feature.id)}
          >
            <Badge className={feature.color}>
              {feature.icon}
            </Badge>
            <div className="text-center">
              <p className="font-medium text-sm">{feature.title}</p>
              <p className="text-xs text-gray-500">{feature.description}</p>
            </div>
          </Button>
        ))}
      </div>

      {/* Feature Content */}
      <div className="min-h-[600px]">
        {activeFeature === "speech" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5" />
                Voice Interaction System
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Try Voice Commands</h3>
                  <SpeechInteraction
                    onVoiceCommand={(command) => console.log("Voice command:", command)}
                    onTranscript={(transcript) => console.log("Transcript:", transcript)}
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Features</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span className="text-sm">HIPAA-compliant voice processing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Brain className="h-4 w-4 text-blue-600" />
                      <span className="text-sm">Natural language understanding</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-purple-600" />
                      <span className="text-sm">Context-aware responses</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-red-600" />
                      <span className="text-sm">Accessibility-focused design</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeFeature === "chat" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Advanced Chat Interface
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AdvancedChatInterface
                onMessageSend={(message) => console.log("Message sent:", message)}
                onVoiceCall={() => console.log("Voice call initiated")}
                onVideoCall={() => console.log("Video call initiated")}
              />
            </CardContent>
          </Card>
        )}

        {activeFeature === "voice-seo" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Voice Search Optimization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <VoiceSearchOptimizer
                phrases={voiceSearchPhrases}
                onQueryDetected={(query, intent) => console.log("Query detected:", query, intent)}
              />
            </CardContent>
          </Card>
        )}

        {activeFeature === "animations" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Interactive Card Animations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardMicrointeractions
                cards={sampleCards}
                onCardClick={(card) => console.log("Card clicked:", card)}
                onLike={(cardId) => console.log("Card liked:", cardId)}
                onBookmark={(cardId) => console.log("Card bookmarked:", cardId)}
                onShare={(cardId) => console.log("Card shared:", cardId)}
              />
            </CardContent>
          </Card>
        )}
      </div>

      {/* Integration Notice */}
      <Card className="bg-sage-50 border-sage-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-sage-600" />
            <div>
              <h3 className="font-semibold text-sage-900">HIPAA Compliance & Privacy</h3>
              <p className="text-sm text-sage-700">
                All advanced features are designed with healthcare privacy regulations in mind. 
                Voice data is processed securely and not stored permanently.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
