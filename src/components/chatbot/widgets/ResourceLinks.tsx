
import React from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, FileText, ExternalLink } from "lucide-react";

interface ResourceLinksProps {
  setState: Function;
  actionProvider: any;
}

const ResourceLinks: React.FC<ResourceLinksProps> = ({ setState, actionProvider }) => {
  const handleResourceClick = (resource: string, url: string) => {
    // Add the user's selection to the message list
    setState((prev: any) => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          type: "user",
          message: `I'd like to check out ${resource}`,
        },
      ],
    }));

    // Open the resource link
    window.open(url, "_blank", "noopener,noreferrer");
    
    // Send a follow-up message
    setTimeout(() => {
      const message = actionProvider.createChatBotMessage(
        "I've opened that resource for you. Is there anything specific about it you'd like to discuss?",
        { delay: 500 }
      );
      actionProvider.addMessageToState(message);
    }, 1000);
  };

  return (
    <div className="resource-links-widget">
      <div className="flex flex-col gap-2 mt-2 mb-4">
        <Button
          variant="outline"
          className="flex items-center justify-start gap-2 border-sage-200 hover:bg-sage-50 hover:text-sage-700"
          onClick={() => handleResourceClick("Mental Health Resources", "/resources")}
        >
          <BookOpen className="h-4 w-4" />
          <span>Mental Health Resources</span>
          <ExternalLink className="h-3 w-3 ml-auto" />
        </Button>
        
        <Button
          variant="outline"
          className="flex items-center justify-start gap-2 border-sage-200 hover:bg-sage-50 hover:text-sage-700"
          onClick={() => handleResourceClick("Insurance & Fees Information", "/insurance-fees")}
        >
          <FileText className="h-4 w-4" />
          <span>Insurance & Fees Information</span>
          <ExternalLink className="h-3 w-3 ml-auto" />
        </Button>
        
        <Button
          variant="outline"
          className="flex items-center justify-start gap-2 border-sage-200 hover:bg-sage-50 hover:text-sage-700"
          onClick={() => handleResourceClick("New Client Information", "/new-clients")}
        >
          <FileText className="h-4 w-4" />
          <span>New Client Information</span>
          <ExternalLink className="h-3 w-3 ml-auto" />
        </Button>
      </div>
    </div>
  );
};

export default ResourceLinks;
