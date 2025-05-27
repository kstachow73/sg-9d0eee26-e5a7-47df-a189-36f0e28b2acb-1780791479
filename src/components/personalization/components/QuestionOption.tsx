
import React from "react";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface QuestionOptionProps {
  questionId: string;
  option: {
    id: string;
    text: string;
    tags: string[];
  };
  onSelect: () => void;
}

export default function QuestionOption({ 
  questionId, 
  option, 
  onSelect 
}: QuestionOptionProps) {
  const optionId = `${questionId}-${option.id}`;
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
    }
  };

  return (
    <div 
      className="flex items-center space-x-2 p-3 rounded-lg border border-gray-200 hover:border-sage-300 hover:bg-sage-50 cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-sage-500 focus-within:ring-opacity-50"
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="radio"
      aria-checked="false"
      aria-labelledby={`label-${optionId}`}
      data-testid={`option-${option.id}`}
    >
      <RadioGroupItem 
        value={option.id} 
        id={optionId} 
        className="text-sage-600"
      />
      <Label 
        htmlFor={optionId}
        id={`label-${optionId}`}
        className="flex-grow cursor-pointer"
      >
        {option.text}
      </Label>
    </div>
  );
}
