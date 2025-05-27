
import React, { useState, useEffect } from "react";
import Chatbot from "react-chatbot-kit";
import "react-chatbot-kit/build/main.css";
import config from "./config";
import MessageParser from "./MessageParser";
import ActionProvider from "./ActionProvider";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ChatbotComponent() {
  const [showBot, setShowBot] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const toggleBot = () => {
    setShowBot(!showBot);
    setMinimized(false);
  };

  const minimizeBot = () => {
    setMinimized(!minimized);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {showBot && (
        <div className={`mb-4 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden transition-all duration-300 ${minimized ? 'h-16' : ''}`}>
          <div className="bg-sage-600 p-4 flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-white mr-3 flex-shrink-0">
                <Image 
                  src="/ahycc-transparent-logo-mar6gb1g.png"
                  alt="A Healthier You Counseling Center"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-white font-medium text-sm">Chat with Kevin's Assistant</h3>
                <p className="text-white/80 text-xs">A Healthier You Counseling Center</p>
              </div>
            </div>
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-sage-700 h-8 w-8"
                onClick={minimizeBot}
                aria-label={minimized ? "Expand chat" : "Minimize chat"}
              >
                {minimized ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-sage-700 h-8 w-8 ml-1"
                onClick={toggleBot}
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {!minimized && (
            <>
              <div className="w-[350px] max-w-full">
                <Chatbot
                  config={config}
                  messageParser={MessageParser}
                  actionProvider={ActionProvider}
                />
              </div>
              
              <div className="p-3 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-500">
                    <span className="font-medium">HIPAA Notice:</span> This chat is for general inquiries only.
                  </p>
                  <Link 
                    href="https://ahealthieryoucounselingcenter.clientsecure.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-sage-600 hover:underline"
                  >
                    Schedule Now
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      )}
      
      {!showBot && (
        <div className="flex flex-col items-end">
          <div className="mb-2 max-w-[220px] bg-white p-3 rounded-lg shadow-md border border-sage-200 animate-bounce">
            <p className="text-sm font-medium text-gray-800">
              Have questions? I'm here to help!
            </p>
          </div>
          <Button
            onClick={toggleBot}
            className="bg-sage-600 hover:bg-sage-700 text-white shadow-lg rounded-full h-14 w-14 flex items-center justify-center"
            size="icon"
            aria-label="Open chat assistant"
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
        </div>
      )}
    </div>
  );
}
