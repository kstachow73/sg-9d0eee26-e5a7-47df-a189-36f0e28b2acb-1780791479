
import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, Send, Brain, Heart, AlertTriangle } from "lucide-react";

interface ChatMessage {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  tone: "supportive" | "concerned" | "urgent" | "neutral";
  context?: string[];
}

interface UserContext {
  pastIssues: string[];
  currentMood: string;
  riskLevel: "low" | "medium" | "high";
  sessionCount: number;
  lastInteraction: Date;
}

export default function ContextAwareChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [userContext, setUserContext] = useState<UserContext>({
    pastIssues: [],
    currentMood: "neutral",
    riskLevel: "low",
    sessionCount: 0,
    lastInteraction: new Date()
  });
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const riskPhrases = [
    "want to give up", "can't go on", "end it all", "no point", "hurt myself",
    "kill myself", "suicide", "better off dead", "can't take it", "hopeless"
  ];

  const crisisResources = {
    suicide: "988",
    crisis: "1-800-273-8255",
    text: "Text HOME to 741741"
  };

  const addMessage = useCallback((content: string, sender: "user" | "ai", tone: "supportive" | "concerned" | "urgent" | "neutral" = "neutral") => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      sender,
      timestamp: new Date(),
      tone,
      context: sender === "ai" ? userContext.pastIssues : undefined
    };

    setMessages(prev => [...prev, newMessage]);
  }, [userContext.pastIssues]);

  useEffect(() => {
    const savedContext = localStorage.getItem("chatbot-context");
    if (savedContext) {
      setUserContext(JSON.parse(savedContext));
    }
    
    addMessage("Hello! I'm here to support you. How are you feeling today?", "ai", "supportive");
  }, [addMessage]);

  useEffect(() => {
    localStorage.setItem("chatbot-context", JSON.stringify(userContext));
  }, [userContext]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const detectRiskLevel = (message: string): "low" | "medium" | "high" => {
    const lowerMessage = message.toLowerCase();
    const riskCount = riskPhrases.filter(phrase => lowerMessage.includes(phrase)).length;
    
    if (riskCount >= 2) return "high";
    if (riskCount === 1) return "medium";
    return "low";
  };

  const generateContextualResponse = (userMessage: string): string => {
    const riskLevel = detectRiskLevel(userMessage);
    const lowerMessage = userMessage.toLowerCase();

    if (riskLevel === "high") {
      return `I'm very concerned about what you're sharing. Please reach out for immediate help:
      
🆘 National Suicide Prevention Lifeline: 988
📱 Crisis Text Line: Text HOME to 741741
🏥 Emergency Services: 911

You matter, and there are people who want to help you through this difficult time. Would you like me to help you find local crisis resources?`;
    }

    if (riskLevel === "medium") {
      return `I hear that you're going through a really tough time right now. These feelings can be overwhelming, but you don't have to face them alone. 

If you're having thoughts of self-harm, please consider reaching out to:
• 988 Suicide & Crisis Lifeline
• Your therapist or doctor
• A trusted friend or family member

What's one small thing that has helped you feel even slightly better in the past?`;
    }

    // Context-aware responses based on past issues
    if (userContext.pastIssues.includes("anxiety") && lowerMessage.includes("anxious")) {
      return `I remember you've mentioned anxiety before. It sounds like those feelings are coming up again. The breathing exercises we discussed last time might help - would you like me to guide you through one? Or would you prefer to talk about what's triggering these feelings today?`;
    }

    if (userContext.pastIssues.includes("depression") && (lowerMessage.includes("sad") || lowerMessage.includes("down"))) {
      return `I can hear the sadness in your words, and I remember this has been something you've been working through. You've shown such strength in our previous conversations. What's one tiny thing you accomplished today, even if it feels small?`;
    }

    // Mood-based responses
    if (lowerMessage.includes("angry") || lowerMessage.includes("frustrated")) {
      return `That frustration sounds really intense. It's completely valid to feel angry - emotions are information. Would it help to talk about what's behind these feelings, or would you prefer some strategies to help manage the intensity right now?`;
    }

    if (lowerMessage.includes("lonely") || lowerMessage.includes("alone")) {
      return `Loneliness can feel so heavy. I want you to know that reaching out here shows courage, and you're not as alone as it might feel. Sometimes connection can start small - even this conversation is a form of connection. What does feeling less alone look like for you?`;
    }

    // Default supportive response
    return `Thank you for sharing that with me. I can sense there's a lot going on for you right now. Your feelings are valid, and it takes courage to express them. What feels most important for you to talk about today?`;
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    addMessage(userMessage, "user");
    setInput("");
    setIsTyping(true);

    // Update user context
    const riskLevel = detectRiskLevel(userMessage);
    const newIssues = [...userContext.pastIssues];
    
    if (userMessage.toLowerCase().includes("anxiety") && !newIssues.includes("anxiety")) {
      newIssues.push("anxiety");
    }
    if (userMessage.toLowerCase().includes("depression") && !newIssues.includes("depression")) {
      newIssues.push("depression");
    }

    setUserContext(prev => ({
      ...prev,
      pastIssues: newIssues,
      riskLevel,
      sessionCount: prev.sessionCount + 1,
      lastInteraction: new Date()
    }));

    // Simulate AI thinking time
    setTimeout(() => {
      const response = generateContextualResponse(userMessage);
      const tone = riskLevel === "high" ? "urgent" : riskLevel === "medium" ? "concerned" : "supportive";
      addMessage(response, "ai", tone);
      setIsTyping(false);
    }, 1500);
  };

  const getToneColor = (tone: string) => {
    switch (tone) {
      case "urgent": return "text-red-600 bg-red-50";
      case "concerned": return "text-orange-600 bg-orange-50";
      case "supportive": return "text-green-600 bg-green-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const getToneIcon = (tone: string) => {
    switch (tone) {
      case "urgent": return <AlertTriangle className="w-4 h-4" />;
      case "concerned": return <Heart className="w-4 h-4" />;
      case "supportive": return <Brain className="w-4 h-4" />;
      default: return <MessageCircle className="w-4 h-4" />;
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto h-[600px] flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-sage-600" />
          AI Wellness Companion
          <Badge variant="outline" className="ml-auto">
            Session {userContext.sessionCount}
          </Badge>
        </CardTitle>
        {userContext.pastIssues.length > 0 && (
          <div className="flex gap-1 flex-wrap">
            <span className="text-sm text-gray-600">Context:</span>
            {userContext.pastIssues.map(issue => (
              <Badge key={issue} variant="secondary" className="text-xs">
                {issue}
              </Badge>
            ))}
          </div>
        )}
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === "user"
                      ? "bg-sage-600 text-white"
                      : `${getToneColor(message.tone)} border`
                  }`}
                >
                  {message.sender === "ai" && (
                    <div className="flex items-center gap-1 mb-1">
                      {getToneIcon(message.tone)}
                      <span className="text-xs font-medium capitalize">{message.tone}</span>
                    </div>
                  )}
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                  <div className="flex items-center gap-1">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                    </div>
                    <span className="text-xs text-gray-500 ml-2">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Share what's on your mind..."
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1"
            />
            <Button onClick={handleSendMessage} disabled={!input.trim() || isTyping}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          {userContext.riskLevel !== "low" && (
            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
              <strong>Crisis Resources:</strong> 988 (Suicide & Crisis Lifeline) • Text HOME to 741741
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
