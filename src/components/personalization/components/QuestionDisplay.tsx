
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RadioGroup } from "@/components/ui/radio-group";
import { Question } from "../types";
import QuestionOption from "./QuestionOption";

interface QuestionDisplayProps {
  question: Question;
  onAnswer: (questionId: string, optionId: string, tags: string[]) => void;
}

export default function QuestionDisplay({ 
  question, 
  onAnswer 
}: QuestionDisplayProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
        className="focus:outline-none"
        role="region"
        aria-live="polite"
        aria-atomic="true"
        data-testid={`question-${question.id}`}
      >
        <h3 className="text-xl font-bold text-gray-900 mb-4" id={`question-title-${question.id}`}>
          {question.text}
        </h3>
        
        <RadioGroup 
          className="space-y-3"
          aria-labelledby={`question-title-${question.id}`}
        >
          {question.options.map(option => (
            <QuestionOption
              key={option.id}
              questionId={question.id}
              option={option}
              onSelect={() => onAnswer(question.id, option.id, option.tags)}
            />
          ))}
        </RadioGroup>
      </motion.div>
    </AnimatePresence>
  );
}
