// START: interactive-mental-health-symptom-quiz
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, ArrowRight, Brain, Heart, AlertCircle, Phone } from "lucide-react";

interface QuizQuestion {
  id: number;
  question: string;
  type: 'scale' | 'multiple' | 'boolean';
  options?: string[];
  category: 'anxiety' | 'depression' | 'stress' | 'general';
  weight: number;
}

interface QuizResult {
  category: string;
  score: number;
  level: 'low' | 'moderate' | 'high';
  recommendations: string[];
  resources: string[];
}

export default function InteractiveMentalHealthQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [isStarted, setIsStarted] = useState(false);

  const questions: QuizQuestion[] = [
    {
      id: 1,
      question: "Over the past two weeks, how often have you felt nervous, anxious, or on edge?",
      type: 'scale',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
      category: 'anxiety',
      weight: 1.2
    },
    {
      id: 2,
      question: "How often have you felt down, depressed, or hopeless?",
      type: 'scale',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
      category: 'depression',
      weight: 1.3
    },
    {
      id: 3,
      question: "How would you rate your current stress level?",
      type: 'scale',
      options: ['Very low', 'Low', 'Moderate', 'High', 'Very high'],
      category: 'stress',
      weight: 1.0
    },
    {
      id: 4,
      question: "Have you had trouble falling or staying asleep?",
      type: 'scale',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
      category: 'general',
      weight: 0.8
    },
    {
      id: 5,
      question: "How often have you felt tired or had little energy?",
      type: 'scale',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
      category: 'depression',
      weight: 1.0
    },
    {
      id: 6,
      question: "Have you experienced panic attacks or sudden feelings of terror?",
      type: 'boolean',
      options: ['No', 'Yes'],
      category: 'anxiety',
      weight: 1.5
    },
    {
      id: 7,
      question: "How often do you worry about things that might go wrong?",
      type: 'scale',
      options: ['Rarely', 'Sometimes', 'Often', 'Almost constantly'],
      category: 'anxiety',
      weight: 1.1
    },
    {
      id: 8,
      question: "Have you lost interest in activities you used to enjoy?",
      type: 'scale',
      options: ['Not at all', 'A little', 'Somewhat', 'Very much'],
      category: 'depression',
      weight: 1.4
    }
  ];

  const calculateResults = (): QuizResult[] => {
    const categoryScores = {
      anxiety: 0,
      depression: 0,
      stress: 0,
      general: 0
    };

    const categoryCounts = {
      anxiety: 0,
      depression: 0,
      stress: 0,
      general: 0
    };

    // Calculate weighted scores by category
    questions.forEach(question => {
      const answer = answers[question.id] || 0;
      const weightedScore = answer * question.weight;
      
      categoryScores[question.category] += weightedScore;
      categoryCounts[question.category]++;
    });

    // Generate results for each category
    const results: QuizResult[] = [];

    Object.entries(categoryScores).forEach(([category, totalScore]) => {
      const count = categoryCounts[category as keyof typeof categoryCounts];
      if (count === 0) return;

      const averageScore = totalScore / count;
      const maxPossibleScore = questions
        .filter(q => q.category === category)
        .reduce((max, q) => Math.max(max, (q.options?.length || 1) - 1), 0);
      
      const normalizedScore = (averageScore / maxPossibleScore) * 100;
      
      let level: 'low' | 'moderate' | 'high';
      let recommendations: string[];
      let resources: string[];

      if (normalizedScore < 30) {
        level = 'low';
        recommendations = [
          'Continue maintaining healthy habits',
          'Practice regular self-care',
          'Stay connected with supportive people'
        ];
        resources = [
          'Mindfulness and meditation apps',
          'Regular exercise routine',
          'Healthy sleep hygiene'
        ];
      } else if (normalizedScore < 70) {
        level = 'moderate';
        recommendations = [
          'Consider speaking with a mental health professional',
          'Implement stress management techniques',
          'Build a stronger support network'
        ];
        resources = [
          'Therapy or counseling services',
          'Support groups',
          'Stress management workshops'
        ];
      } else {
        level = 'high';
        recommendations = [
          'Seek professional mental health support',
          'Consider therapy or counseling',
          'Reach out to trusted friends or family'
        ];
        resources = [
          'Professional therapy services',
          'Crisis support hotlines',
          'Intensive outpatient programs'
        ];
      }

      results.push({
        category: category.charAt(0).toUpperCase() + category.slice(1),
        score: Math.round(normalizedScore),
        level,
        recommendations,
        resources
      });
    });

    return results.filter(result => result.category !== 'General');
  };

  const handleAnswer = (value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestion].id]: value
    }));

    // Track quiz progress
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'quiz_question_answered', {
        event_category: 'engagement',
        event_label: `question_${currentQuestion + 1}`,
        question_category: questions[currentQuestion].category
      });
    }

    // Auto-advance after a short delay
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        const calculatedResults = calculateResults();
        setResults(calculatedResults);
        setShowResults(true);
        
        // Track quiz completion
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'quiz_completed', {
            event_category: 'engagement',
            event_label: 'mental_health_assessment',
            total_questions: questions.length
          });
        }
      }
    }, 500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setResults([]);
    setIsStarted(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (!isStarted) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Card className="border-sage-200">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Brain className="h-12 w-12 text-sage-600" />
            </div>
            <CardTitle className="text-2xl text-sage-800">Mental Health Assessment</CardTitle>
            <p className="text-sage-600 mt-2">
              Take this brief assessment to better understand your current mental health status. 
              This is not a diagnostic tool, but can help guide your next steps.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-sage-50 p-4 rounded-lg">
              <h4 className="font-semibold text-sage-800 mb-2">What to expect:</h4>
              <ul className="text-sm text-sage-600 space-y-1">
                <li>• 8 questions about your recent experiences</li>
                <li>• Takes about 3-5 minutes to complete</li>
                <li>• Personalized recommendations based on your responses</li>
                <li>• Completely confidential and anonymous</li>
              </ul>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div className="text-sm text-yellow-800">
                  <strong>Important:</strong> If you're experiencing thoughts of self-harm or suicide, 
                  please reach out for immediate help by calling 988 (Suicide & Crisis Lifeline) or 
                  contacting emergency services.
                </div>
              </div>
            </div>

            <Button 
              onClick={() => setIsStarted(true)}
              className="w-full bg-sage-600 hover:bg-sage-700 text-white py-3"
              size="lg"
            >
              Start Assessment
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="border-sage-200">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-12 w-12 text-sage-600" />
            </div>
            <CardTitle className="text-2xl text-sage-800">Your Assessment Results</CardTitle>
            <p className="text-sage-600 mt-2">
              Based on your responses, here's what we found and our recommendations for you.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {results.map((result, index) => (
              <div key={index} className="border border-sage-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-sage-800">{result.category}</h3>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    result.level === 'low' 
                      ? 'bg-green-100 text-green-800'
                      : result.level === 'moderate'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                  }`}>
                    {result.level.charAt(0).toUpperCase() + result.level.slice(1)} Level
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-sage-600 mb-1">
                    <span>Score</span>
                    <span>{result.score}/100</span>
                  </div>
                  <Progress value={result.score} className="h-2" />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-sage-800 mb-2">Recommendations</h4>
                    <ul className="space-y-1">
                      {result.recommendations.map((rec, recIndex) => (
                        <li key={recIndex} className="text-sm text-sage-600 flex items-start">
                          <ArrowRight className="h-4 w-4 text-sage-400 mr-2 mt-0.5 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sage-800 mb-2">Helpful Resources</h4>
                    <ul className="space-y-1">
                      {result.resources.map((resource, resIndex) => (
                        <li key={resIndex} className="text-sm text-sage-600 flex items-start">
                          <ArrowRight className="h-4 w-4 text-sage-400 mr-2 mt-0.5 flex-shrink-0" />
                          {resource}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-sage-50 p-6 rounded-lg text-center">
              <Heart className="h-8 w-8 text-sage-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-sage-800 mb-2">
                Ready to take the next step?
              </h3>
              <p className="text-sage-600 mb-4">
                Professional support can make a significant difference in your mental health journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={() => window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank')}
                  className="bg-sage-600 hover:bg-sage-700 text-white"
                >
                  Schedule Consultation
                </Button>
                <Button
                  onClick={() => window.location.href = 'tel:+18662272708'}
                  variant="outline"
                  className="border-sage-300 text-sage-700 hover:bg-sage-50"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </Button>
                <Button
                  onClick={resetQuiz}
                  variant="ghost"
                  className="text-sage-600 hover:text-sage-800"
                >
                  Retake Assessment
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="border-sage-200">
        <CardHeader>
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-sage-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm text-sage-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="mb-4" />
          <CardTitle className="text-xl text-sage-800">
            {question.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {question.options?.map((option, index) => (
              <Button
                key={index}
                onClick={() => handleAnswer(index)}
                variant="outline"
                className="w-full text-left justify-start p-4 h-auto border-sage-200 hover:border-sage-400 hover:bg-sage-50 transition-all duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 border-2 border-sage-400 rounded-full flex items-center justify-center">
                    {answers[question.id] === index && (
                      <div className="w-2 h-2 bg-sage-600 rounded-full"></div>
                    )}
                  </div>
                  <span className="text-sage-700">{option}</span>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
