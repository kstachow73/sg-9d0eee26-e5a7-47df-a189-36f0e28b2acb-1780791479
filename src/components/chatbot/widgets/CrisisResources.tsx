
import React from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Phone, ExternalLink } from "lucide-react";

interface CrisisResourcesProps {
  setState: Function;
  actionProvider: any;
}

const CrisisResources: React.FC<CrisisResourcesProps> = ({ setState, actionProvider }) => {
  const handleResourceClick = (resource: string, url: string) => {
    // Add the user's selection to the message list
    setState((prev: any) => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          type: "user",
          message: `I'll check out ${resource}`,
        },
      ],
    }));

    // Open the resource link
    window.open(url, "_blank", "noopener,noreferrer");
    
    // Send a follow-up message
    setTimeout(() => {
      const message = actionProvider.createChatBotMessage(
        "I've opened that resource for you. Please remember that if you're experiencing a mental health emergency, it's important to reach out to these services directly rather than using this chat.",
        { delay: 500 }
      );
      actionProvider.addMessageToState(message);
    }, 1000);
  };

  return (
    <div className="crisis-resources-widget">
      <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-3">
        <div className="flex items-start">
          <AlertTriangle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-red-700">
            If you're experiencing a mental health emergency, please use one of these resources immediately:
          </p>
        </div>
      </div>
      
      <div className="flex flex-col gap-2 mt-2 mb-4">
        <Button
          variant="outline"
          className="flex items-center justify-start gap-2 border-red-200 hover:bg-red-50 text-red-700 hover:text-red-800"
          onClick={() => handleResourceClick("988 Suicide & Crisis Lifeline", "https://988lifeline.org/")}
        >
          <Phone className="h-4 w-4" />
          <span>988 Suicide & Crisis Lifeline (Call or Text 988)</span>
          <ExternalLink className="h-3 w-3 ml-auto" />
        </Button>
        
        <Button
          variant="outline"
          className="flex items-center justify-start gap-2 border-red-200 hover:bg-red-50 text-red-700 hover:text-red-800"
          onClick={() => handleResourceClick("Crisis Text Line", "https://www.crisistextline.org/")}
        >
          <Phone className="h-4 w-4" />
          <span>Crisis Text Line (Text HOME to 741741)</span>
          <ExternalLink className="h-3 w-3 ml-auto" />
        </Button>
        
        <Button
          variant="outline"
          className="flex items-center justify-start gap-2 border-red-200 hover:bg-red-50 text-red-700 hover:text-red-800"
          onClick={() => {
            // This would typically call 911, but we'll just show a message
            setState((prev: any) => ({
              ...prev,
              messages: [
                ...prev.messages,
                {
                  type: "user",
                  message: "I need emergency services",
                },
              ],
            }));
            
            setTimeout(() => {
              const message = actionProvider.createChatBotMessage(
                "If you're in immediate danger, please call 911 or go to your nearest emergency room. This chatbot cannot connect you directly to emergency services.",
                { delay: 500 }
              );
              actionProvider.addMessageToState(message);
            }, 1000);
          }}
        >
          <Phone className="h-4 w-4" />
          <span>Call 911 for immediate emergency</span>
        </Button>
      </div>
    </div>
  );
};

export default CrisisResources;
