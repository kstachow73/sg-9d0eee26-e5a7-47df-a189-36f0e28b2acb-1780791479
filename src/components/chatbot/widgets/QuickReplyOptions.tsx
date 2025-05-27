
import React from "react";
import { Button } from "@/components/ui/button";

interface QuickReplyOption {
  text: string;
  value: string;
}

interface QuickReplyOptionsProps {
  payload?: {
    options: QuickReplyOption[];
  };
  setState: (state: any) => void;
  actionProvider: any;
}

const QuickReplyOptions: React.FC<QuickReplyOptionsProps> = ({ 
  payload, 
  setState, 
  actionProvider 
}) => {
  if (!payload || !payload.options || payload.options.length === 0) {
    return null;
  }

  const options = payload.options;

  const handleOptionClick = (option: QuickReplyOption) => {
    // Add user message to the chat
    const userMessage = {
      message: option.text,
      type: "user",
      id: Math.random(),
    };

    setState((prev: any) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
    }));

    // Handle the command
    setTimeout(() => {
      actionProvider.parse(`/${option.value}`);
    }, 300);
  };

  return (
    <div className="quick-reply-options">
      <div className="flex flex-wrap gap-2 mt-2">
        {options.map((option, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            className="border-sage-300 text-sage-700 hover:bg-sage-50 text-sm"
            onClick={() => handleOptionClick(option)}
          >
            {option.text}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickReplyOptions;
