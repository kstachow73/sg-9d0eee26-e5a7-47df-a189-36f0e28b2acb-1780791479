
import { useState, useCallback, useMemo } from "react";
import { Resource, Question } from "../types";
import { sortResourcesByRelevance } from "../utils/personalizationUtils";

interface UsePersonalizationProps {
  questions: Question[];
  resources: Resource[];
  maxItems?: number;
}

/**
 * Custom hook for managing personalization questionnaire flow and resource recommendations
 * 
 * @param questions - Array of questions to be presented to the user
 * @param resources - Array of resources that can be recommended
 * @param maxItems - Maximum number of resources to recommend (default: 3)
 * @returns Object containing state and handlers for the personalization flow
 */
export default function usePersonalization({
  questions,
  resources,
  maxItems = 3
}: UsePersonalizationProps) {
  // State for tracking questionnaire progress
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [personalizedResources, setPersonalizedResources] = useState<Resource[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isMichigan, setIsMichigan] = useState(false);

  // Memoize the current question to prevent unnecessary re-renders
  const currentQuestion = useMemo(() => 
    questions[currentQuestionIndex], 
    [questions, currentQuestionIndex]
  );

  /**
   * Starts the questionnaire
   */
  const handleStart = useCallback(() => {
    setIsStarted(true);
  }, []);

  /**
   * Handles user's answer to a question
   * 
   * @param questionId - ID of the question being answered
   * @param optionId - ID of the selected option
   * @param tags - Tags associated with the selected option
   */
  const handleAnswer = useCallback((questionId: string, optionId: string, tags: string[]) => {
    // Save the answer
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));

    // Add tags to selected tags (deduplicating)
    setSelectedTags(prev => {
      const newTags = [...prev];
      tags.forEach(tag => {
        if (!newTags.includes(tag)) {
          newTags.push(tag);
        }
      });
      return newTags;
    });

    // Check if Michigan-related answer was selected
    if (tags.includes("michigan") || tags.includes("grand-blanc")) {
      setIsMichigan(true);
    }

    // Move to next question or finish
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Last question answered, generate recommendations
      const sortedResources = sortResourcesByRelevance(resources, tags, isMichigan);
      setPersonalizedResources(sortedResources.slice(0, maxItems));
      setIsCompleted(true);
    }
  }, [currentQuestionIndex, questions.length, resources, isMichigan, maxItems]);

  /**
   * Resets the questionnaire to its initial state
   */
  const resetQuestionnaire = useCallback(() => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setSelectedTags([]);
    setPersonalizedResources([]);
    setIsCompleted(false);
    setIsStarted(false);
    setIsMichigan(false);
  }, []);

  return {
    currentQuestionIndex,
    currentQuestion,
    answers,
    selectedTags,
    personalizedResources,
    isCompleted,
    isStarted,
    isMichigan,
    handleStart,
    handleAnswer,
    resetQuestionnaire,
    totalQuestions: questions.length
  };
}
