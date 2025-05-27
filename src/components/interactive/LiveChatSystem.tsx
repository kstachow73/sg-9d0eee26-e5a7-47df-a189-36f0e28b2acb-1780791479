
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  MessageCircle, 
  Send, 
  User, 
  Bot, 
  Phone, 
  Mail,
  Clock,
  CheckCircle,
  AlertCircle,
  Minimize2,
  Maximize2
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot' | 'agent';
  timestamp: Date;
  type?: 'text' | 'quick_reply' | 'appointment' | 'contact_info';
  metadata?: Record<string, any>;
}

interface LiveChatSystemProps {
  onAppointmentRequest?: (data: any) => void;
  onContactSubmit?: (data: any) => void;
  isMinimized?: boolean;
  onToggleMinimize?: () => void;
}

const QUICK_REPLIES = [
  { id: 'services', text: 'What services do you offer?', category: 'services' },
  { id: 'appointment', text: 'Schedule an appointment', category: 'booking' },
  { id: 'insurance', text: 'Do you accept my insurance?', category: 'insurance' },
  { id: 'telehealth', text: 'Telehealth options', category: 'telehealth' },
  { id: 'crisis', text: 'I need immediate help', category: 'crisis' },
  { id: 'contact', text: 'Contact information', category: 'contact' }
];

const BOT_RESPONSES = {
  services: "I offer therapy for depression, anxiety, LGBTQ+ affirming care, and general mental health support. Would you like to know more about any specific service?",
  appointment: "I'd be happy to help you schedule an appointment. You can book online through our scheduling system or call (866) 227-2708. What works better for you?",
  insurance: "I accept most major insurance plans. For specific coverage verification, please call (866) 227-2708 or use our insurance verification tool. What insurance do you have?",
  telehealth: "Yes, I offer secure telehealth sessions for your convenience. This allows you to receive therapy from the comfort of your home. Would you like to schedule a telehealth appointment?",
  crisis: "If you're experiencing thoughts of self-harm or suicide, please contact emergency services (911) or the National Suicide Prevention Lifeline (988) immediately. For non-emergency support, I'm here to help.",
  contact: "You can reach me at (866) 227-2708 or help@ahycc.com. My office is located at 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439. How can I assist you today?",
  default: "Thank you for your message. I'm here to help with any questions about therapy services, scheduling, or mental health resources. How can I assist you today?"
};

export default function LiveChatSystem({ 
  onAppointmentRequest, 
  onContactSubmit, 
  isMinimized = false, 
  onToggleMinimize 
}: LiveChatSystemProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatStatus, setChatStatus] = useState<'online' | 'offline' | 'busy'>('online');
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const addBotMessage = useCallback((content: string, type: Message['type'] = 'text', metadata?: Record<string, any>) => {
    const botMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'bot',
      timestamp: new Date(),
      type,
      metadata
    };
    setMessages(prev => [...prev, botMessage]);
  }, []);

  const addUserMessage = useCallback((content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };
    setMessages(prev => [...prev, userMessage]);
  }, []);

  const handleQuickReply = useCallback((replyId: string) => {
    const reply = QUICK_REPLIES.find(r => r.id === replyId);
    if (!reply) return;

    addUserMessage(reply.text);
    setShowQuickReplies(false);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const response = BOT_RESPONSES[replyId as keyof typeof BOT_RESPONSES] || BOT_RESPONSES.default;
      addBotMessage(response);
      
      if (replyId === 'crisis') {
        setTimeout(() => {
          addBotMessage(
            "I want to make sure you get the support you need. Would you like me to provide some immediate coping resources or help you connect with emergency services?",
            'quick_reply',
            { options: ['Coping Resources', 'Emergency Services', 'Schedule Urgent Appointment'] }
          );
        }, 1000);
      }
    }, 1500);
  }, [addUserMessage, addBotMessage]);

  const handleSendMessage = useCallback(() => {
    if (!inputValue.trim()) return;

    addUserMessage(inputValue);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      addBotMessage(BOT_RESPONSES.default);
    }, 1500);
  }, [inputValue, addUserMessage, addBotMessage]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  }, [handleSendMessage]);

  // Initialize chat with welcome message
  useEffect(() => {
    if (messages.length === 0) {
      addBotMessage(
        "Hello! I'm here to help you with any questions about therapy services, scheduling, or mental health resources. How can I assist you today?",
        'text'
      );
    }
  }, [messages.length, addBotMessage]);

  // Scroll to bottom when new messages are added
  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const formatTime = useMemo(() => {
    return (date: Date) => {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
  }, []);

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={onToggleMinimize}
          className="rounded-full w-14 h-14 bg-sage-600 hover:bg-sage-700 shadow-lg"
          aria-label="Open chat"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 h-96 max-w-[calc(100vw-2rem)]">
      <Card className="h-full flex flex-col shadow-xl">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-sm">
              <MessageCircle className="h-4 w-4" />
              Live Chat Support
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge 
                variant={chatStatus === 'online' ? 'default' : 'secondary'}
                className="text-xs"
              >
                <div className={`w-2 h-2 rounded-full mr-1 ${
                  chatStatus === 'online' ? 'bg-green-500' : 'bg-gray-400'
                }`} />
                {chatStatus}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleMinimize}
                aria-label="Minimize chat"
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0">
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] ${
                  message.sender === 'user' 
                    ? 'bg-sage-600 text-white' 
                    : 'bg-gray-100 text-gray-900'
                } rounded-lg p-3`}>
                  <div className="flex items-start gap-2">
                    {message.sender === 'bot' && <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    {message.sender === 'user' && <User className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    <div className="flex-1">
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'user' ? 'text-sage-100' : 'text-gray-500'
                      }`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {showQuickReplies && (
            <div className="p-4 border-t bg-gray-50">
              <p className="text-xs text-gray-600 mb-2">Quick replies:</p>
              <div className="grid grid-cols-2 gap-1">
                {QUICK_REPLIES.slice(0, 4).map((reply) => (
                  <Button
                    key={reply.id}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickReply(reply.id)}
                    className="text-xs h-8 justify-start"
                  >
                    {reply.text}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
                maxLength={500}
              />
              <Button 
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                size="sm"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
