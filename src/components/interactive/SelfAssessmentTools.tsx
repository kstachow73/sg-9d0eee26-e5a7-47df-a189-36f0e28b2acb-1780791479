
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Brain, Heart, Zap, Clock, Download, Share2 } from "lucide-react";

interface AssessmentQuestion {
  id: string;
  text: string;
  type: "scale" | "multiple" | "boolean";
  options?: string[];
  scaleMin?: number;
  scaleMax?: number;
  scaleLabels?: string[];
}

interface Assessment {
  id: string;
  title: string;
  description: string;
  category: "burnout" | "anxiety" | "depression" | "stress" | "wellness";
  icon: React.ReactNode;
  questions: AssessmentQuestion[];
  scoringRubric: {
    ranges: Array<{
      min: number;
      max: number;
      label: string;
      description: string;
      color: string;
    }>;
  };
  estimatedTime: number;
}

interface AssessmentResult {
  assessmentId: string;
  score: number;
  category: string;
  recommendations: string[];
  timestamp: string;
}

interface SelfAssessmentToolsProps {
  onAssessmentComplete: (result: AssessmentResult) => void;
  onDataSave: (data: any, type: string) => void;
}

export default function SelfAssessmentTools({ onAssessmentComplete, onDataSave }: SelfAssessmentToolsProps) {
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [savedResults, setSavedResults] = useState<AssessmentResult[]>([]);

  const assessments: Assessment[] = [
    {
      id: "burnout-assessment",
      title: "Professional Burnout Assessment",
      description: "Evaluate your level of workplace burnout and emotional exhaustion",
      category: "burnout",
      icon: <Zap className="h-6 w-6" />,
      estimatedTime: 5,
      questions: [
        {
          id: "emotional-exhaustion",
          text: "How often do you feel emotionally drained from your work?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 5,
          scaleLabels: ["Never", "Rarely", "Sometimes", "Often", "Always"]
        },
        {
          id: "cynicism",
          text: "How often do you doubt the significance of your work?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 5,
          scaleLabels: ["Never", "Rarely", "Sometimes", "Often", "Always"]
        },
        {
          id: "accomplishment",
          text: "How often do you feel accomplished at work?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 5,
          scaleLabels: ["Always", "Often", "Sometimes", "Rarely", "Never"]
        },
        {
          id: "physical-symptoms",
          text: "Do you experience physical symptoms like headaches or sleep problems?",
          type: "multiple",
          options: ["Never", "Occasionally", "Frequently", "Daily"]
        },
        {
          id: "work-life-balance",
          text: "How would you rate your current work-life balance?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 5,
          scaleLabels: ["Very Poor", "Poor", "Fair", "Good", "Excellent"]
        }
      ],
      scoringRubric: {
        ranges: [
          { min: 5, max: 10, label: "Low Burnout", description: "You're managing well with minimal burnout symptoms", color: "bg-green-100 text-green-800" },
          { min: 11, max: 15, label: "Moderate Burnout", description: "Some signs of burnout - consider stress management strategies", color: "bg-yellow-100 text-yellow-800" },
          { min: 16, max: 20, label: "High Burnout", description: "Significant burnout symptoms - professional support recommended", color: "bg-orange-100 text-orange-800" },
          { min: 21, max: 25, label: "Severe Burnout", description: "Critical burnout levels - immediate intervention needed", color: "bg-red-100 text-red-800" }
        ]
      }
    },
    {
      id: "anxiety-screening",
      title: "Anxiety Self-Screening",
      description: "Quick assessment to identify potential anxiety symptoms",
      category: "anxiety",
      icon: <Heart className="h-6 w-6" />,
      estimatedTime: 3,
      questions: [
        {
          id: "worry-frequency",
          text: "How often do you worry about things?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 4,
          scaleLabels: ["Not at all", "Several days", "More than half the days", "Nearly every day"]
        },
        {
          id: "restlessness",
          text: "How often do you feel restless or on edge?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 4,
          scaleLabels: ["Not at all", "Several days", "More than half the days", "Nearly every day"]
        },
        {
          id: "concentration",
          text: "How often do you have trouble concentrating?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 4,
          scaleLabels: ["Not at all", "Several days", "More than half the days", "Nearly every day"]
        },
        {
          id: "physical-symptoms-anxiety",
          text: "Do you experience physical symptoms like rapid heartbeat or sweating?",
          type: "multiple",
          options: ["Never", "Rarely", "Sometimes", "Often"]
        }
      ],
      scoringRubric: {
        ranges: [
          { min: 4, max: 6, label: "Minimal Anxiety", description: "Low levels of anxiety symptoms", color: "bg-green-100 text-green-800" },
          { min: 7, max: 10, label: "Mild Anxiety", description: "Some anxiety symptoms present", color: "bg-yellow-100 text-yellow-800" },
          { min: 11, max: 14, label: "Moderate Anxiety", description: "Noticeable anxiety symptoms - consider professional help", color: "bg-orange-100 text-orange-800" },
          { min: 15, max: 16, label: "Severe Anxiety", description: "Significant anxiety symptoms - professional evaluation recommended", color: "bg-red-100 text-red-800" }
        ]
      }
    },
    {
      id: "wellness-check",
      title: "Overall Wellness Assessment",
      description: "Comprehensive evaluation of your mental and emotional well-being",
      category: "wellness",
      icon: <Brain className="h-6 w-6" />,
      estimatedTime: 7,
      questions: [
        {
          id: "mood-rating",
          text: "How would you rate your overall mood this week?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 10,
          scaleLabels: ["Very Poor", "", "", "", "Fair", "", "", "", "", "Excellent"]
        },
        {
          id: "sleep-quality",
          text: "How would you rate your sleep quality?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 5,
          scaleLabels: ["Very Poor", "Poor", "Fair", "Good", "Excellent"]
        },
        {
          id: "social-connections",
          text: "How satisfied are you with your social relationships?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 5,
          scaleLabels: ["Very Dissatisfied", "Dissatisfied", "Neutral", "Satisfied", "Very Satisfied"]
        },
        {
          id: "stress-management",
          text: "How well do you manage daily stress?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 5,
          scaleLabels: ["Very Poorly", "Poorly", "Adequately", "Well", "Very Well"]
        },
        {
          id: "life-satisfaction",
          text: "How satisfied are you with your life overall?",
          type: "scale",
          scaleMin: 1,
          scaleMax: 10,
          scaleLabels: ["Very Dissatisfied", "", "", "", "Neutral", "", "", "", "", "Very Satisfied"]
        }
      ],
      scoringRubric: {
        ranges: [
          { min: 5, max: 15, label: "Low Wellness", description: "Several areas need attention - consider professional support", color: "bg-red-100 text-red-800" },
          { min: 16, max: 25, label: "Moderate Wellness", description: "Some areas for improvement identified", color: "bg-yellow-100 text-yellow-800" },
          { min: 26, max: 35, label: "Good Wellness", description: "Generally positive well-being with minor areas to address", color: "bg-green-100 text-green-800" },
          { min: 36, max: 45, label: "Excellent Wellness", description: "Strong overall well-being and life satisfaction", color: "bg-blue-100 text-blue-800" }
        ]
      }
    }
  ];

  useEffect(() => {
    const saved = localStorage.getItem('assessment_results');
    if (saved) {
      setSavedResults(JSON.parse(saved));
    }
  }, []);

  const handleAssessmentSelect = (assessment: Assessment) => {
    setSelectedAssessment(assessment);
    setCurrentQuestionIndex(0);
    setResponses({});
    setIsCompleted(false);
    setResult(null);
  };

  const handleResponse = (questionId: string, value: any) => {
    const newResponses = { ...responses, [questionId]: value };
    setResponses(newResponses);
    
    onDataSave(newResponses, 'assessment_responses');
  };

  const handleNext = () => {
    if (selectedAssessment && currentQuestionIndex < selectedAssessment.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      completeAssessment();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const calculateScore = (assessment: Assessment, responses: Record<string, any>): number => {
    let totalScore = 0;
    
    assessment.questions.forEach(question => {
      const response = responses[question.id];
      if (response !== undefined) {
        if (question.type === "scale") {
          totalScore += parseInt(response);
        } else if (question.type === "multiple") {
          const optionIndex = question.options?.indexOf(response) || 0;
          totalScore += optionIndex + 1;
        } else if (question.type === "boolean") {
          totalScore += response ? 2 : 1;
        }
      }
    });
    
    return totalScore;
  };

  const generateRecommendations = (assessment: Assessment, score: number): string[] => {
    const range = assessment.scoringRubric.ranges.find(r => score >= r.min && score <= r.max);
    
    const baseRecommendations = {
      burnout: [
        "Consider setting clearer work boundaries",
        "Practice stress-reduction techniques like meditation",
        "Prioritize self-care activities",
        "Speak with a supervisor about workload concerns",
        "Consider professional counseling if symptoms persist"
      ],
      anxiety: [
        "Practice deep breathing exercises",
        "Try progressive muscle relaxation",
        "Limit caffeine intake",
        "Maintain a regular sleep schedule",
        "Consider therapy for anxiety management"
      ],
      wellness: [
        "Maintain regular exercise routine",
        "Focus on healthy nutrition",
        "Prioritize quality sleep",
        "Cultivate social connections",
        "Practice mindfulness or meditation"
      ]
    };

    return baseRecommendations[assessment.category] || [];
  };

  const completeAssessment = () => {
    if (!selectedAssessment) return;

    const score = calculateScore(selectedAssessment, responses);
    const recommendations = generateRecommendations(selectedAssessment, score);
    
    const assessmentResult: AssessmentResult = {
      assessmentId: selectedAssessment.id,
      score,
      category: selectedAssessment.category,
      recommendations,
      timestamp: new Date().toISOString()
    };

    setResult(assessmentResult);
    setIsCompleted(true);
    
    const updatedResults = [...savedResults, assessmentResult];
    setSavedResults(updatedResults);
    localStorage.setItem('assessment_results', JSON.stringify(updatedResults));
    
    onAssessmentComplete(assessmentResult);
  };

  const exportResults = () => {
    const exportData = {
      assessment: selectedAssessment?.title,
      score: result?.score,
      category: result?.category,
      recommendations: result?.recommendations,
      timestamp: result?.timestamp,
      responses: responses
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `assessment_results_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const resetAssessment = () => {
    setSelectedAssessment(null);
    setCurrentQuestionIndex(0);
    setResponses({});
    setIsCompleted(false);
    setResult(null);
  };

  const getScoreRange = (assessment: Assessment, score: number) => {
    return assessment.scoringRubric.ranges.find(r => score >= r.min && score <= r.max);
  };

  const renderQuestion = (question: AssessmentQuestion) => {
    const currentResponse = responses[question.id];

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-sage-800">{question.text}</h3>
        
        {question.type === "scale" && (
          <div className="space-y-3">
            <div className="flex justify-between text-sm text-sage-600">
              <span>{question.scaleLabels?.[0]}</span>
              <span>{question.scaleLabels?.[question.scaleLabels.length - 1]}</span>
            </div>
            <div className="flex gap-2 justify-center">
              {Array.from({ length: (question.scaleMax || 5) - (question.scaleMin || 1) + 1 }, (_, i) => {
                const value = (question.scaleMin || 1) + i;
                return (
                  <button
                    key={value}
                    onClick={() => handleResponse(question.id, value)}
                    className={`w-12 h-12 rounded-full border-2 transition-colors ${
                      currentResponse === value
                        ? "bg-sage-600 text-white border-sage-600"
                        : "border-sage-300 hover:border-sage-500"
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
            {question.scaleLabels && (
              <div className="flex justify-between text-xs text-sage-500">
                {question.scaleLabels.map((label, index) => (
                  <span key={index} className="text-center" style={{ width: `${100 / question.scaleLabels!.length}%` }}>
                    {label}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {question.type === "multiple" && (
          <div className="space-y-2">
            {question.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleResponse(question.id, option)}
                className={`w-full p-3 text-left rounded-md border transition-colors ${
                  currentResponse === option
                    ? "bg-sage-100 border-sage-300 text-sage-800"
                    : "border-sage-200 hover:border-sage-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {question.type === "boolean" && (
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => handleResponse(question.id, true)}
              className={`px-6 py-3 rounded-md transition-colors ${
                currentResponse === true
                  ? "bg-sage-600 text-white"
                  : "bg-sage-100 text-sage-700 hover:bg-sage-200"
              }`}
            >
              Yes
            </button>
            <button
              onClick={() => handleResponse(question.id, false)}
              className={`px-6 py-3 rounded-md transition-colors ${
                currentResponse === false
                  ? "bg-sage-600 text-white"
                  : "bg-sage-100 text-sage-700 hover:bg-sage-200"
              }`}
            >
              No
            </button>
          </div>
        )}
      </div>
    );
  };

  if (!selectedAssessment) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-sage-800 mb-2">Self-Assessment Tools</h2>
          <p className="text-sage-600">Choose an assessment to better understand your mental health and well-being</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assessments.map((assessment) => (
            <Card key={assessment.id} className="border-sage-200 hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-sage-100 rounded-md text-sage-600">
                    {assessment.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg text-sage-800">{assessment.title}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-sage-500">
                      <Clock className="h-4 w-4" />
                      <span>{assessment.estimatedTime} min</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sage-600 mb-4">{assessment.description}</p>
                <Button 
                  onClick={() => handleAssessmentSelect(assessment)}
                  className="w-full bg-sage-600 hover:bg-sage-700"
                >
                  Start Assessment
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {savedResults.length > 0 && (
          <Card className="border-sage-200">
            <CardHeader>
              <CardTitle className="text-sage-800">Previous Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {savedResults.slice(-5).map((result, index) => {
                  const assessment = assessments.find(a => a.id === result.assessmentId);
                  const scoreRange = assessment ? getScoreRange(assessment, result.score) : null;
                  
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-sage-50 rounded-md">
                      <div>
                        <h4 className="font-medium text-sage-800">{assessment?.title}</h4>
                        <p className="text-sm text-sage-600">
                          {new Date(result.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-sage-800">{result.score}</div>
                        {scoreRange && (
                          <Badge className={scoreRange.color}>
                            {scoreRange.label}
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  if (isCompleted && result) {
    const scoreRange = getScoreRange(selectedAssessment, result.score);
    
    return (
      <div className="space-y-6">
        <Card className="border-sage-200">
          <CardHeader>
            <CardTitle className="text-sage-800">Assessment Complete</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-3xl font-bold text-sage-800">{result.score}</div>
              {scoreRange && (
                <div>
                  <Badge className={`${scoreRange.color} text-lg px-4 py-2`}>
                    {scoreRange.label}
                  </Badge>
                  <p className="text-sage-600 mt-2">{scoreRange.description}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-sage-200">
          <CardHeader>
            <CardTitle className="text-sage-800">Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-sage-600 mt-1">•</span>
                  <span className="text-sage-700">{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button onClick={exportResults} variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Results
          </Button>
          <Button onClick={resetAssessment} className="bg-sage-600 hover:bg-sage-700">
            Take Another Assessment
          </Button>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestionIndex + 1) / selectedAssessment.questions.length) * 100;
  const currentQuestion = selectedAssessment.questions[currentQuestionIndex];
  const hasResponse = responses[currentQuestion.id] !== undefined;

  return (
    <div className="space-y-6">
      <Card className="border-sage-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-sage-800">{selectedAssessment.title}</CardTitle>
            <Button onClick={resetAssessment} variant="outline" size="sm">
              Exit
            </Button>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-sage-600">
              <span>Question {currentQuestionIndex + 1} of {selectedAssessment.questions.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>
        <CardContent>
          {renderQuestion(currentQuestion)}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button 
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          variant="outline"
        >
          Previous
        </Button>
        <Button 
          onClick={handleNext}
          disabled={!hasResponse}
          className="bg-sage-600 hover:bg-sage-700"
        >
          {currentQuestionIndex === selectedAssessment.questions.length - 1 ? "Complete" : "Next"}
        </Button>
      </div>
    </div>
  );
}
