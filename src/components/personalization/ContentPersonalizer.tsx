
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { personalizedQuestions } from "./data/questionsData";
import { personalizedResources as allResources } from "./data/resourcesData";
import { generatePersonalizedCTA } from "./utils/personalizationUtils";
import usePersonalization from "./hooks/usePersonalization";
import QuestionnaireProgress from "./components/QuestionnaireProgress";
import QuestionDisplay from "./components/QuestionDisplay";
import ResourcesGrid from "./components/ResourcesGrid";
import CallToAction from "./components/CallToAction";

interface ContentPersonalizerProps {
  title?: string;
  description?: string;
  maxItems?: number;
}

/**
 * A component that personalizes content recommendations based on user responses
 * to a brief questionnaire.
 */
export default function ContentPersonalizer({
  title = "Find Resources Tailored to Your Needs",
  description = "Answer a few questions to get personalized mental health resources",
  maxItems = 3
}: ContentPersonalizerProps) {
  // Track if the component has been viewed for analytics
  const [hasBeenViewed, setHasBeenViewed] = useState(false);
  
  // Use the personalization hook to manage state and logic
  const {
    currentQuestionIndex,
    currentQuestion,
    answers,
    personalizedResources,
    isCompleted,
    isStarted,
    handleStart,
    handleAnswer,
    resetQuestionnaire,
    totalQuestions
  } = usePersonalization({
    questions: personalizedQuestions,
    resources: allResources,
    maxItems
  });

  // Generate a personalized CTA message based on the primary concern
  const ctaMessage = generatePersonalizedCTA(answers["primary_concern"]);
  
  // Track when the component is viewed
  useEffect(() => {
    if (!hasBeenViewed) {
      // In a real app, you would track this event with your analytics provider
      // Example: analytics.track('content_personalizer_viewed');
      setHasBeenViewed(true);
    }
  }, [hasBeenViewed]);

  return (
    <section 
      className="bg-white py-12 px-4 sm:px-6 rounded-lg shadow-sm border border-gray-100"
      aria-labelledby="personalizer-title"
    >
      <div className="max-w-3xl mx-auto">
        <h2 
          id="personalizer-title"
          className="text-2xl font-bold text-center text-gray-900 mb-3"
        >
          {title}
        </h2>
        
        <p className="text-center text-gray-600 mb-8">
          {description}
        </p>
        
        {!isStarted ? (
          <div className="text-center">
            <Button 
              onClick={handleStart}
              className="bg-sage-600 hover:bg-sage-700 text-white px-6 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
              aria-label="Start personalization questionnaire"
              data-testid="start-questionnaire-button"
            >
              Get Started
            </Button>
          </div>
        ) : !isCompleted ? (
          <div>
            <QuestionnaireProgress 
              currentIndex={currentQuestionIndex} 
              totalQuestions={totalQuestions} 
            />
            
            <QuestionDisplay 
              question={currentQuestion} 
              onAnswer={handleAnswer} 
            />
          </div>
        ) : (
          <div>
            <h3 className="text-xl font-bold text-center text-gray-900 mb-6">
              Your Personalized Resources
            </h3>
            
            <ResourcesGrid resources={personalizedResources} />
            
            <CallToAction 
              message={ctaMessage} 
              onReset={resetQuestionnaire} 
            />
          </div>
        )}
      </div>
    </section>
  );
}
