
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, ChevronLeft, Phone, Calendar, FileText, MessageCircle, Award, ChevronUp, ChevronDown } from "lucide-react";

interface JourneyStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  testimonial?: {
    quote: string;
    author: string;
  };
  details: string[];
}

export default function PatientJourneyVisualization() {
  const [activeStep, setActiveStep] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  const journeySteps: JourneyStep[] = [
    {
      id: "initial-contact",
      title: "Initial Contact",
      description: "Reach out to schedule your first appointment through our online portal, by phone, or email.",
      icon: <Phone className="h-8 w-8 text-sage-600" />,
      testimonial: {
        quote: "I was nervous about reaching out, but the scheduling process was so easy and the staff was incredibly warm and welcoming.",
        author: "Sarah K."
      },
      details: [
        "Complete a brief intake form with your contact information",
        "Indicate your primary concerns and goals for therapy",
        "Provide insurance information for verification",
        "Choose between in-person or telehealth sessions",
        "Select from available appointment times"
      ]
    },
    {
      id: "first-session",
      title: "First Session",
      description: "Your initial appointment focuses on understanding your needs and establishing a therapeutic relationship.",
      icon: <Calendar className="h-8 w-8 text-sage-600" />,
      testimonial: {
        quote: "Kevin made me feel comfortable right away. He really listened and helped me clarify what I wanted to work on.",
        author: "Michael T."
      },
      details: [
        "Session lasts approximately 50-55 minutes",
        "Discussion of your background, current concerns, and goals",
        "Explanation of therapy approach and methods",
        "Completion of initial assessments if appropriate",
        "Opportunity to ask questions about the therapy process",
        "Development of an initial treatment plan"
      ]
    },
    {
      id: "ongoing-therapy",
      title: "Ongoing Sessions",
      description: "Regular sessions help you develop insights, learn coping skills, and work toward your goals.",
      icon: <MessageCircle className="h-8 w-8 text-sage-600" />,
      testimonial: {
        quote: "The consistent support and practical strategies Kevin provided helped me manage my anxiety in ways I never thought possible.",
        author: "Jamie R."
      },
      details: [
        "Weekly or bi-weekly sessions based on your needs",
        "Exploration of patterns, thoughts, and behaviors",
        "Learning and practicing new coping strategies",
        "Regular progress reviews and adjustment of goals",
        "Homework assignments to reinforce skills between sessions",
        "Integration of various therapeutic techniques based on your response"
      ]
    },
    {
      id: "assessment",
      title: "Progress Evaluation",
      description: "Regular check-ins to measure progress, adjust approaches, and ensure therapy is meeting your needs.",
      icon: <FileText className="h-8 w-8 text-sage-600" />,
      testimonial: {
        quote: "I appreciated how Kevin regularly checked in on my progress. It helped me see how far I'd come, even when I couldn't see it myself.",
        author: "Alex P."
      },
      details: [
        "Periodic assessment of symptom improvement",
        "Review and adjustment of treatment goals as needed",
        "Discussion of what's working and what needs adjustment",
        "Celebration of progress and milestones",
        "Identification of any barriers to improvement",
        "Collaborative decision-making about next steps"
      ]
    },
    {
      id: "completion",
      title: "Completion & Maintenance",
      description: "As you achieve your goals, sessions may become less frequent with a focus on maintaining progress.",
      icon: <Award className="h-8 w-8 text-sage-600" />,
      testimonial: {
        quote: "The skills I learned in therapy with Kevin continue to help me years later. I know I can always return if I need a refresher.",
        author: "Taylor M."
      },
      details: [
        "Gradual reduction in session frequency",
        "Development of relapse prevention strategies",
        "Review of skills learned and progress made",
        "Creation of a maintenance plan",
        "Discussion of when and how to return to therapy if needed",
        "Celebration of growth and achievements"
      ]
    }
  ];

  const nextStep = () => {
    setActiveStep((prev) => (prev === journeySteps.length - 1 ? 0 : prev + 1));
    setShowDetails(false);
  };

  const prevStep = () => {
    setActiveStep((prev) => (prev === 0 ? journeySteps.length - 1 : prev - 1));
    setShowDetails(false);
  };

  const toggleDetails = () => {
    setShowDetails((prev) => !prev);
  };

  const currentStep = journeySteps[activeStep];

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Journey Progress Bar */}
      <div className="relative mb-10">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2"></div>
        <div className="relative flex justify-between">
          {journeySteps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => {
                setActiveStep(index);
                setShowDetails(false);
              }}
              className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                index === activeStep
                  ? "bg-sage-600 text-white scale-110 shadow-md"
                  : index < activeStep
                  ? "bg-sage-200 text-sage-700"
                  : "bg-gray-100 text-gray-400"
              }`}
              aria-label={`Go to step ${index + 1}: ${step.title}`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Current Step Display */}
      <div className="relative">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-xl shadow-md border border-sage-100 overflow-hidden"
        >
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="bg-sage-50 p-4 rounded-full">
                {currentStep.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{currentStep.title}</h3>
                <p className="text-gray-600">{currentStep.description}</p>
              </div>
            </div>

            {/* Testimonial */}
            {currentStep.testimonial && (
              <div className="mt-6 bg-sage-50 p-4 rounded-lg border border-sage-100">
                <blockquote className="text-gray-700 italic">
                  "{currentStep.testimonial.quote}"
                </blockquote>
                <p className="text-right text-sm text-gray-500 mt-2">— {currentStep.testimonial.author}</p>
              </div>
            )}

            {/* Expandable Details */}
            <div className="mt-6">
              <Button
                variant="outline"
                onClick={toggleDetails}
                className="w-full border-sage-200 text-sage-700 hover:bg-sage-50 justify-between"
                aria-expanded={showDetails}
                aria-controls="journey-details"
              >
                <span>{showDetails ? "Hide Details" : "Show Details"}</span>
                <span className="ml-2">
                  {showDetails ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </Button>

              {showDetails && (
                <motion.div
                  id="journey-details"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 bg-gray-50 p-4 rounded-lg border border-gray-200"
                >
                  <h4 className="font-medium text-gray-900 mb-3">What to Expect:</h4>
                  <ul className="space-y-2">
                    {currentStep.details.map((detail, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-sage-600 mr-2">•</span>
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between bg-gray-50 p-4 border-t border-gray-200">
            <Button
              variant="outline"
              size="sm"
              onClick={prevStep}
              className="flex items-center space-x-1"
              aria-label="Go to previous step"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </Button>
            <div className="text-sm text-gray-500">
              Step {activeStep + 1} of {journeySteps.length}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={nextStep}
              className="flex items-center space-x-1"
              aria-label="Go to next step"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
