
import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Send, 
  Mic, 
  MicOff, 
  Phone, 
  Video, 
  FileText,
  Paperclip,
  Smile,
  MoreVertical
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "therapist" | "system";
  timestamp: Date;
  type: "text" | "voice" | "file" | "appointment";
  metadata?: {
    duration?: number;
    fileName?: string;
    fileSize?: number;
    appointmentDate?: string;
  };
}

interface AdvancedChatInterfaceProps {
  therapistName?: string;
  isOnline?: boolean;
  onMessageSend?: (message: Message) => void;
  onVoiceCall?: () => void;
  onVideoCall?: () => void;
}

export default function AdvancedChatInterface({ 
  therapistName = "Kevin B. Stachowiak, LMSW",
  isOnline = true,
  onMessageSend,
  onVoiceCall,
  onVideoCall
}: AdvancedChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initialize with welcome message
    const welcomeMessage: Message = {
      id: "welcome",
      content: "Hello! I'm here to support you. Feel free to share what's on your mind, or let me know if you'd like to schedule a session.",
      sender: "therapist",
      timestamp: new Date(),
      type: "text"
    };
    setMessages([welcomeMessage]);
  }, []);

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
      type: "text"
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage("");
    onMessageSend?.(newMessage);

    // Simulate therapist typing
    setIsTyping(true);
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        content: "Thank you for sharing that with me. I understand this can be difficult to talk about. Would you like to explore this further in our next session?",
        sender: "therapist",
        timestamp: new Date(),
        type: "text"
      };
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 2000);
  };

  const startRecording = () => {
    setIsRecording(true);
    // Simulate recording
    setTimeout(() => {
      setIsRecording(false);
      const voiceMessage: Message = {
        id: Date.now().toString(),
        content: "Voice message",
        sender: "user",
        timestamp: new Date(),
        type: "voice",
        metadata: { duration: 15 }
      };
      setMessages(prev => [...prev, voiceMessage]);
    }, 3000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getMessageBubbleClass = (sender: string) => {
    switch (sender) {
      case "user":
        return "bg-sage-600 text-white ml-auto";
      case "therapist":
        return "bg-gray-100 text-gray-800";
      case "system":
        return "bg-blue-50 text-blue-800 mx-auto text-center";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto h-[600px] flex flex-col">
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sage-600 rounded-full flex items-center justify-center text-white font-semibold">
              {therapistName.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <CardTitle className="text-lg">{therapistName}</CardTitle>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                <span className="text-sm text-gray-600">
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onVoiceCall}>
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onVideoCall}>
              <Video className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : message.sender === "system" ? "justify-center" : "justify-start"}`}
            >
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${getMessageBubbleClass(message.sender)}`}>
                {message.type === "text" && (
                  <p className="text-sm">{message.content}</p>
                )}
                
                {message.type === "voice" && (
                  <div className="flex items-center gap-2">
                    <Mic className="h-4 w-4" />
                    <span className="text-sm">Voice message ({message.metadata?.duration}s)</span>
                  </div>
                )}
                
                {message.type === "file" && (
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm">{message.metadata?.fileName}</span>
                  </div>
                )}
                
                <p className="text-xs opacity-70 mt-1">
                  {formatTime(message.timestamp)}
                </p>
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
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t p-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Paperclip className="h-4 w-4" />
            </Button>
            
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1"
            />
            
            <Button variant="ghost" size="sm">
              <Smile className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={isRecording ? () => setIsRecording(false) : startRecording}
              className={isRecording ? "text-red-500" : ""}
            >
              {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
            
            <Button onClick={sendMessage} disabled={!inputMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
          
          {isRecording && (
            <div className="flex items-center gap-2 mt-2 text-red-500">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm">Recording...</span>
            </div>
          )}
        </div>
      </CardContent>

      {/* HIPAA Notice */}
      <div className="px-4 py-2 bg-gray-50 border-t">
        <p className="text-xs text-gray-500 text-center">
          This conversation is HIPAA compliant and encrypted. For crisis situations, please call 988 or go to your nearest emergency room.
        </p>
      </div>
    </Card>
  );
}
