
import React from "react";

interface QuestionnaireProgressProps {
  currentIndex: number;
  totalQuestions: number;
}

export default function QuestionnaireProgress({ 
  currentIndex, 
  totalQuestions 
}: QuestionnaireProgressProps) {
  const progressPercentage = ((currentIndex + 1) / totalQuestions) * 100;
  const progressText = `Question ${currentIndex + 1} of ${totalQuestions}`;
  
  return (
    <div className="mb-6" aria-live="polite">
      <div 
        className="h-2 w-full bg-gray-200 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPercentage}
        aria-label={progressText}
      >
        <div 
          className="h-full bg-sage-600 transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      <p className="text-right text-sm text-gray-500 mt-1">
        {progressText}
      </p>
    </div>
  );
}
