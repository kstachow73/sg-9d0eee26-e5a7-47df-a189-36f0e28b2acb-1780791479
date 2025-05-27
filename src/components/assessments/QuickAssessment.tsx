
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, CheckCircle, AlertCircle, Info } from "lucide-react";
import Link from "next/link";
import { announce } from "@/lib/accessibility";
import AccessibleIcon from "@/components/accessibility/AccessibleIcon";

// Define assessment questions
const questions = [
  {
    id: "mood",
    question: "Over the past two weeks, how often have you felt down, depressed, or hopeless?",
    options: [
      { value: "0", label: "Not at all" },
      { value: "1", label: "Several days" },
      { value: "2", label: "More than half the days" },
      { value: "3", label: "Nearly every day" }
    ]
  },
  {
    id: "interest",
    question: "Over the past two weeks, how often have you had little interest or pleasure in doing things?",
    options: [
      { value: "0", label: "Not at all" },
      { value: "1", label: "Several days" },
      { value: "2", label: "More than half the days" },
      { value: "3", label: "Nearly every day" }
    ]
  },
  {
    id: "sleep",
    question: "Over the past two weeks, how often have you had trouble falling or staying asleep, or sleeping too much?",
    options: [
      { value: "0", label: "Not at all" },
      { value: "1", label: "Several days" },
      { value: "2", label: "More than half the days" },
      { value: "3", label: "Nearly every day" }
    ]
  },
  {
    id: "energy",
    question: "Over the past two weeks, how often have you felt tired or had little energy?",
    options: [
      { value: "0", label: "Not at all" },
      { value: "1", label: "Several days" },
      { value: "2", label: "More than half the days" },
      { value: "3", label: "Nearly every day" }
    ]
  },
  {
    id: "anxiety",
    question: "Over the past two weeks, how often have you felt nervous, anxious, or on edge?",
    options: [
      { value: "0", label: "Not at all" },
      { value: "1", label: "Several days" },
      { value: "2", label: "More than half the days" },
      { value: "3", label: "Nearly every day" }
    ]
  },
  {
    id: "worry",
    question: "Over the past two weeks, how often have you not been able to stop or control worrying?",
    options: [
      { value: "0", label: "Not at all" },
      { value: "1", label: "Several days" },
      { value: "2", label: "More than half the days" },
      { value: "3", label: "Nearly every day" }
    ]
  },
  {
    id: "michigan_winter",
    question: "During Michigan's winter months, do you notice a significant change in your mood or energy levels?",
    options: [
      { value: "0", label: "No change" },
      { value: "1", label: "Slight change" },
      { value: "2", label: "Moderate change" },
      { value: "3", label: "Significant change" }
    ]
  }
];

// Define result categories
const resultCategories = [
  {
    range: [0, 5],
    title: "Minimal Symptoms",
    description: "Your responses suggest minimal symptoms of depression or anxiety. It's always good to maintain your mental wellness with self-care practices.",
    recommendations: [
      "Continue practicing self-care activities",
      "Maintain social connections",
      "Consider preventative mental wellness check-ins"
    ],
    resourceLinks: [
      { label: "Michigan Wellness Resources", url: "/resources/michigan" },
      { label: "Self-Care Toolkit", url: "/resources/self-care" }
    ]
  },
  {
    range: [6, 10],
    title: "Mild Symptoms",
    description: "Your responses suggest mild symptoms that might benefit from additional support or self-help strategies.",
    recommendations: [
      "Try incorporating mindfulness or relaxation techniques",
      "Consider speaking with a mental health professional",
      "Explore our self-help resources"
    ],
    resourceLinks: [
      { label: "Anxiety Management Toolkit", url: "/resources/anxiety-toolkit" },
      { label: "Local Support Groups", url: "/resources/community" }
    ]
  },
  {
    range: [11, 15],
    title: "Moderate Symptoms",
    description: "Your responses suggest moderate symptoms that would likely benefit from professional support.",
    recommendations: [
      "Consider scheduling a consultation with a therapist",
      "Explore evidence-based coping strategies",
      "Maintain regular self-care practices"
    ],
    resourceLinks: [
      { label: "Schedule a Consultation", url: "https://portal.monarchtherapy.com/" },
      { label: "Michigan Crisis Resources", url: "/resources/michigan-crisis" }
    ]
  },
  {
    range: [16, 21],
    title: "Significant Symptoms",
    description: "Your responses suggest significant symptoms that would benefit from professional support soon.",
    recommendations: [
      "Schedule an appointment with a mental health professional",
      "Consider speaking with your primary care physician",
      "Utilize support systems and self-care strategies"
    ],
    resourceLinks: [
      { label: "Schedule an Appointment", url: "https://portal.monarchtherapy.com/" },
      { label: "Crisis Support Resources", url: "/resources/crisis-support" }
    ]
  }
];

export default function QuickAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [resultCategory, setResultCategory] = useState<typeof resultCategories[0] | null>(null);
  const [michiganSpecificScore, setMichiganSpecificScore] = useState(0);

  const handleAnswer = (value: string) => {
    const questionId = questions[currentQuestion].id;
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    
    // Special handling for Michigan-specific question
    if (questionId === "michigan_winter") {
      setMichiganSpecificScore(parseInt(value));
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      // Announce for screen readers
      announce(`Question ${currentQuestion + 2} of ${questions.length}: ${questions[currentQuestion + 1].question}`);
    } else {
      // Calculate total score
      const score = Object.values(newAnswers).reduce((sum, value) => sum + parseInt(value), 0);
      setTotalScore(score);
      
      // Determine result category
      const category = resultCategories.find(
        cat => score >= cat.range[0] && score <= cat.range[1]
      ) || resultCategories[0];
      
      setResultCategory(category);
      setShowResults(true);
      
      // Announce results for screen readers
      announce(`Assessment complete. Your result: ${category.title}`, "polite");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      // Announce for screen readers
      announce(`Question ${currentQuestion} of ${questions.length}: ${questions[currentQuestion - 1].question}`);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setTotalScore(0);
    setResultCategory(null);
    setMichiganSpecificScore(0);
    // Announce for screen readers
    announce("Assessment reset. Starting over with question 1.");
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <Card className="w-full max-w-3xl mx-auto border-sage-200" role="region" aria-label="Mental Health Assessment">
      {!showResults ? (
        <>
          <CardHeader>
            <CardTitle className="text-xl md:text-2xl text-gray-900">
              Mental Health Check-In
            </CardTitle>
            <CardDescription>
              This quick assessment can help you understand your current mental health needs.
              Your responses are private and not stored.
            </CardDescription>
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span>{Math.round(progress)}% complete</span>
              </div>
              <Progress 
                value={progress} 
                className="h-2 bg-gray-100" 
                aria-label={`Assessment progress: ${Math.round(progress)}%`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
              />
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="space-y-6">
              <div 
                className="text-lg font-medium text-gray-900"
                id={`question-${currentQuestion}`}
                aria-live="polite"
              >
                {questions[currentQuestion].question}
              </div>
              <RadioGroup 
                value={answers[questions[currentQuestion].id] || ""}
                onValueChange={handleAnswer}
                className="space-y-3"
                aria-labelledby={`question-${currentQuestion}`}
              >
                {questions[currentQuestion].options.map((option) => (
                  <div 
                    key={option.value} 
                    className="flex items-center space-x-2 border border-gray-200 rounded-md p-3 hover:bg-sage-50 transition-colors focus-within:ring-2 focus-within:ring-sage-500 focus-within:ring-offset-2"
                  >
                    <RadioGroupItem 
                      value={option.value} 
                      id={`option-${currentQuestion}-${option.value}`} 
                      className="text-sage-600"
                    />
                    <Label 
                      htmlFor={`option-${currentQuestion}-${option.value}`}
                      className="flex-grow cursor-pointer font-medium"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="border-sage-300 text-sage-700 hover:bg-sage-50"
              aria-label="Go to previous question"
            >
              <AccessibleIcon 
                icon={<ArrowLeft className="mr-2 h-4 w-4" />} 
                label="Previous" 
              />
              Previous
            </Button>
            <div className="text-sm text-gray-500" aria-hidden="true">
              Question {currentQuestion + 1} of {questions.length}
            </div>
          </CardFooter>
        </>
      ) : (
        <>
          <CardHeader>
            <CardTitle className="text-xl md:text-2xl text-gray-900 flex items-center">
              {resultCategory?.title}
              {totalScore <= 5 ? (
                <AccessibleIcon 
                  icon={<CheckCircle className="ml-2 h-5 w-5 text-green-500" />} 
                  label="Minimal symptoms indicator" 
                />
              ) : totalScore <= 10 ? (
                <AccessibleIcon 
                  icon={<Info className="ml-2 h-5 w-5 text-blue-500" />} 
                  label="Mild symptoms indicator" 
                />
              ) : (
                <AccessibleIcon 
                  icon={<AlertCircle className="ml-2 h-5 w-5 text-sage-500" />} 
                  label="Significant symptoms indicator" 
                />
              )}
            </CardTitle>
            <CardDescription>
              Based on your responses to the assessment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-gray-700">
              {resultCategory?.description}
            </p>
            
            {michiganSpecificScore >= 2 && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100" role="alert">
                <h4 className="font-medium text-blue-800 mb-2">Michigan Winter Blues Note</h4>
                <p className="text-blue-700 text-sm">
                  You indicated that Michigan's winter months affect your mood. This could be related to Seasonal Affective Disorder (SAD), which is common in northern regions with limited winter sunlight. Consider exploring our Michigan-specific resources for seasonal mood changes.
                </p>
                <Link 
                  href="/resources/seasonal-depression" 
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-2 inline-block focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                  aria-label="Learn about managing seasonal mood changes"
                >
                  Learn about managing seasonal mood changes →
                </Link>
              </div>
            )}
            
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Recommendations:</h4>
              <ul className="space-y-2" aria-label="Recommendations based on your assessment">
                {resultCategory?.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <AccessibleIcon 
                      icon={<CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />} 
                      label="Recommendation" 
                    />
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Helpful Resources:</h4>
              <div className="space-y-2">
                {resultCategory?.resourceLinks.map((link, index) => (
                  <Button 
                    key={index}
                    asChild
                    variant="outline" 
                    className="w-full justify-start border-sage-200 hover:bg-sage-50 text-sage-700"
                  >
                    <Link href={link.url}>
                      {link.label}
                      <AccessibleIcon 
                        icon={<ArrowRight className="ml-auto h-4 w-4" />} 
                        label="Go to resource" 
                      />
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm text-gray-600" role="alert">
              <p className="font-medium text-gray-800 mb-1">Important Note:</p>
              <p>
                This assessment is not a diagnostic tool and does not replace professional evaluation. 
                If you're experiencing distress, please reach out to a mental health professional.
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={handleReset}
              className="border-sage-300 text-sage-700 hover:bg-sage-50"
              aria-label="Take the assessment again"
            >
              Take Assessment Again
            </Button>
            
            <Button 
              className="bg-sage-600 hover:bg-sage-700 text-white"
              onClick={() => window.open("https://portal.monarchtherapy.com/", "_blank", "noopener,noreferrer")}
              aria-label="Schedule a consultation with a therapist"
            >
              Schedule a Consultation
            </Button>
          </CardFooter>
        </>
      )}
    </Card>
  );
}
