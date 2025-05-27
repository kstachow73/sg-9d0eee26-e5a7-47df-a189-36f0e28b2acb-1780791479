
import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Mic, Search, TrendingUp, MapPin, Clock, Phone, Calendar } from "lucide-react";

interface VoiceSearchOptimizerProps {
  phrases: string[];
  onQueryDetected?: (query: string, intent: string) => void;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function VoiceSearchOptimizer({ phrases, onQueryDetected }: VoiceSearchOptimizerProps) {
  const [isListening, setIsListening] = useState(false);
  const [currentQuery, setCurrentQuery] = useState("");
  const [detectedIntent, setDetectedIntent] = useState("");
  const [optimizedPhrases, setOptimizedPhrases] = useState<string[]>([]);
  const [isSupported, setIsSupported] = useState(false);

  const handleVoiceQuery = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase();
    let intent = "general";

    if (lowerQuery.includes("near me") || lowerQuery.includes("location") || lowerQuery.includes("address")) {
      intent = "local";
    } else if (lowerQuery.includes("hours") || lowerQuery.includes("open") || lowerQuery.includes("closed")) {
      intent = "hours";
    } else if (lowerQuery.includes("phone") || lowerQuery.includes("call") || lowerQuery.includes("contact")) {
      intent = "contact";
    } else if (lowerQuery.includes("appointment") || lowerQuery.includes("schedule") || lowerQuery.includes("book")) {
      intent = "booking";
    } else if (lowerQuery.includes("cost") || lowerQuery.includes("price") || lowerQuery.includes("insurance")) {
      intent = "pricing";
    } else if (lowerQuery.includes("services") || lowerQuery.includes("therapy") || lowerQuery.includes("treatment")) {
      intent = "services";
    }

    setDetectedIntent(intent);
    onQueryDetected?.(query, intent);
  }, [onQueryDetected]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      setIsSupported(!!SpeechRecognition);

      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = "en-US";

        recognition.onresult = (event: any) => {
          const query = event.results[0][0].transcript;
          setCurrentQuery(query);
          handleVoiceQuery(query);
        };

        recognition.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        if (isListening) {
          recognition.start();
        }
      }
    }
  }, [isListening, handleVoiceQuery]);

  useEffect(() => {
    const generateOptimizedPhrases = () => {
      const baseLocation = "Grand Blanc MI";
      const businessType = "therapist";
      
      const optimized = [
        ...phrases,
        `${businessType} near me`,
        `${businessType} in ${baseLocation}`,
        `best ${businessType} ${baseLocation}`,
        `mental health counselor ${baseLocation}`,
        `therapy services near me`,
        `depression therapy ${baseLocation}`,
        `anxiety treatment near me`,
        `LGBTQ+ affirming therapist ${baseLocation}`,
        `telehealth therapy Michigan`,
        `how to find a therapist near me`,
        `what time does therapy office open`,
        `therapy appointment booking`,
        `mental health help ${baseLocation}`,
        `counseling services Michigan`
      ];
      
      setOptimizedPhrases(optimized);
    };

    generateOptimizedPhrases();
  }, [phrases]);

  const startListening = () => {
    if (isSupported) {
      setIsListening(true);
      setCurrentQuery("");
      setDetectedIntent("");
    }
  };

  const getIntentIcon = (intent: string) => {
    switch (intent) {
      case "local": return <MapPin className="h-4 w-4" />;
      case "hours": return <Clock className="h-4 w-4" />;
      case "contact": return <Phone className="h-4 w-4" />;
      case "booking": return <Calendar className="h-4 w-4" />;
      default: return <Search className="h-4 w-4" />;
    }
  };

  const getIntentColor = (intent: string) => {
    switch (intent) {
      case "local": return "bg-blue-100 text-blue-800";
      case "hours": return "bg-green-100 text-green-800";
      case "contact": return "bg-purple-100 text-purple-800";
      case "booking": return "bg-orange-100 text-orange-800";
      case "pricing": return "bg-yellow-100 text-yellow-800";
      case "services": return "bg-indigo-100 text-indigo-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="h-5 w-5" />
            Voice Search Optimizer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Type or speak your search query..."
              value={currentQuery}
              onChange={(e) => setCurrentQuery(e.target.value)}
              className="flex-1"
            />
            <Button
              onClick={startListening}
              disabled={!isSupported || isListening}
              variant={isListening ? "destructive" : "outline"}
            >
              <Mic className="h-4 w-4" />
            </Button>
          </div>

          {isListening && (
            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-blue-700">Listening for voice query...</span>
            </div>
          )}

          {currentQuery && (
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Search className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium">Detected Query:</span>
              </div>
              <p className="text-sm text-gray-700">{currentQuery}</p>
              {detectedIntent && (
                <div className="mt-2">
                  <Badge className={getIntentColor(detectedIntent)}>
                    {getIntentIcon(detectedIntent)}
                    <span className="ml-1 capitalize">{detectedIntent} Intent</span>
                  </Badge>
                </div>
              )}
            </div>
          )}

          {!isSupported && (
            <div className="p-3 bg-yellow-50 rounded-lg">
              <p className="text-sm text-yellow-700">
                Voice recognition is not supported in your browser. You can still type queries above.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Optimized Voice Search Phrases
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            {optimizedPhrases.slice(0, 12).map((phrase, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors"
              >
                <span className="text-sm text-gray-700">{phrase}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setCurrentQuery(phrase);
                    handleVoiceQuery(phrase);
                  }}
                >
                  <Search className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
          
          {optimizedPhrases.length > 12 && (
            <p className="text-xs text-gray-500 mt-2">
              +{optimizedPhrases.length - 12} more optimized phrases
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
