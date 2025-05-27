
import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mic, MicOff, Volume2, VolumeX, MessageSquare } from "lucide-react";

interface SpeechInteractionProps {
  onVoiceCommand?: (command: string) => void;
  onTranscript?: (transcript: string) => void;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function SpeechInteraction({ onVoiceCommand, onTranscript }: SpeechInteractionProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const recognitionRef = useRef<any>(null);

  const handleVoiceCommand = useCallback((command: string) => {
    const lowerCommand = command.toLowerCase();
    
    if (lowerCommand.includes("schedule") || lowerCommand.includes("appointment")) {
      speak("I'll help you schedule an appointment. Please use the schedule button or call our office.");
      onVoiceCommand?.("schedule");
    } else if (lowerCommand.includes("services") || lowerCommand.includes("therapy")) {
      speak("We offer depression therapy, anxiety treatment, and LGBTQ+ affirming care.");
      onVoiceCommand?.("services");
    } else if (lowerCommand.includes("contact") || lowerCommand.includes("phone")) {
      speak("You can reach us at 866-227-2708 or visit our contact page.");
      onVoiceCommand?.("contact");
    } else if (lowerCommand.includes("location") || lowerCommand.includes("address")) {
      speak("We're located at 10751 South Saginaw Street, Suite L, in Grand Blanc, Michigan.");
      onVoiceCommand?.("location");
    } else {
      speak("I heard you say: " + command + ". How can I help you today?");
      onVoiceCommand?.(command);
    }
  }, [onVoiceCommand]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      setIsSupported(!!SpeechRecognition && !!window.speechSynthesis);

      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = "en-US";

        recognitionRef.current.onresult = (event: any) => {
          let finalTranscript = "";
          let interimTranscript = "";

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            const confidence = event.results[i][0].confidence;

            if (event.results[i].isFinal) {
              finalTranscript += transcript;
              setConfidence(confidence);
            } else {
              interimTranscript += transcript;
            }
          }

          const fullTranscript = finalTranscript || interimTranscript;
          setTranscript(fullTranscript);
          onTranscript?.(fullTranscript);

          if (finalTranscript) {
            handleVoiceCommand(finalTranscript);
          }
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }
  }, [handleVoiceCommand, onTranscript]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript("");
      setConfidence(0);
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const speak = (text: string) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  if (!isSupported) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="p-6 text-center">
          <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600">
            Speech interaction is not supported in your browser.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Voice Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button
            onClick={isListening ? stopListening : startListening}
            variant={isListening ? "destructive" : "default"}
            className="flex-1"
          >
            {isListening ? (
              <>
                <MicOff className="h-4 w-4 mr-2" />
                Stop Listening
              </>
            ) : (
              <>
                <Mic className="h-4 w-4 mr-2" />
                Start Listening
              </>
            )}
          </Button>

          <Button
            onClick={isSpeaking ? stopSpeaking : () => speak("Hello! How can I help you today?")}
            variant={isSpeaking ? "destructive" : "outline"}
          >
            {isSpeaking ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </Button>
        </div>

        {isListening && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Listening...</span>
              {confidence > 0 && (
                <Badge variant="outline">
                  {Math.round(confidence * 100)}% confident
                </Badge>
              )}
            </div>
          </div>
        )}

        {transcript && (
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-700">You said:</p>
            <p className="text-sm text-gray-600 mt-1">{transcript}</p>
          </div>
        )}

        {isSpeaking && (
          <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
            <Volume2 className="h-4 w-4 text-blue-600 animate-pulse" />
            <span className="text-sm text-blue-600">Speaking...</span>
          </div>
        )}

        <div className="text-xs text-gray-500 space-y-1">
          <p><strong>Try saying:</strong></p>
          <ul className="list-disc list-inside space-y-1">
            <li>"Schedule an appointment"</li>
            <li>"What services do you offer?"</li>
            <li>"How can I contact you?"</li>
            <li>"Where are you located?"</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
