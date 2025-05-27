
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Brain, ArrowRight, RotateCcw } from "lucide-react";

interface AssessmentQuestion {
  id: string;
  text: string;
  category: "anxiety" | "depression" | "stress" | "trauma" | "relationships" | "sleep";
  options: {
    value: string;
    label: string;
    score: number;
    nextQuestionId?: string;
    skipCategories?: string[];
  }[];
  followUpQuestions?: string[];
}

interface AssessmentResult {
  categories: Record<string, number>;
  totalQuestions: number;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
  suggestedResources: string[];
}

const assessmentQuestions: Record<string, AssessmentQuestion> = {
  "start": {
    id: "start",
    text: "What brings you here today? What would you most like support with?",
    category: "anxiety",
    options: [
      { value: "anxiety", label: "Feeling anxious or worried", score: 0, nextQuestionId: "anxiety-1" },
      { value: "depression", label: "Feeling sad or down", score: 0, nextQuestionId: "depression-1" },
      { value: "stress", label: "Feeling overwhelmed or stressed", score: 0, nextQuestionId: "stress-1" },
      { value: "trauma", label: "Dealing with past trauma", score: 0, nextQuestionId: "trauma-1" },
      { value: "relationships", label: "Relationship difficulties", score: 0, nextQuestionId: "relationships-1" },
      { value: "sleep", label: "Sleep problems", score: 0, nextQuestionId: "sleep-1" }
    ]
  },
  "anxiety-1": {
    id: "anxiety-1",
    text: "How often do you feel nervous, anxious, or on edge?",
    category: "anxiety",
    options: [
      { value: "0", label: "Not at all", score: 0, nextQuestionId: "anxiety-2" },
      { value: "1", label: "Several days", score: 1, nextQuestionId: "anxiety-2" },
      { value: "2", label: "More than half the days", score: 2, nextQuestionId: "anxiety-3" },
      { value: "3", label: "Nearly every day", score: 3, nextQuestionId: "anxiety-3" }
    ]
  },
  "anxiety-2": {
    id: "anxiety-2",
    text: "Do you have trouble controlling your worrying?",
    category: "anxiety",
    options: [
      { value: "0", label: "Not at all", score: 0, nextQuestionId: "general-1" },
      { value: "1", label: "Sometimes", score: 1, nextQuestionId: "anxiety-3" },
      { value: "2", label: "Often", score: 2, nextQuestionId: "anxiety-3" },
      { value: "3", label: "Almost always", score: 3, nextQuestionId: "anxiety-4" }
    ]
  },
  "anxiety-3": {
    id: "anxiety-3",
    text: "Do you worry excessively about different things?",
    category: "anxiety",
    options: [
      { value: "0", label: "Not at all", score: 0, nextQuestionId: "general-1" },
      { value: "1", label: "Sometimes", score: 1, nextQuestionId: "general-1" },
      { value: "2", label: "Often", score: 2, nextQuestionId: "anxiety-4" },
      { value: "3", label: "Almost always", score: 3, nextQuestionId: "anxiety-4" }
    ]
  },
  "anxiety-4": {
    id: "anxiety-4",
    text: "Do you experience physical symptoms when anxious (racing heart, sweating, trembling)?",
    category: "anxiety",
    options: [
      { value: "0", label: "Never", score: 0, nextQuestionId: "general-1" },
      { value: "1", label: "Rarely", score: 1, nextQuestionId: "general-1" },
      { value: "2", label: "Sometimes", score: 2, nextQuestionId: "general-1" },
      { value: "3", label: "Frequently", score: 3, nextQuestionId: "general-1" }
    ]
  },
  "depression-1": {
    id: "depression-1",
    text: "How often do you feel down, depressed, or hopeless?",
    category: "depression",
    options: [
      { value: "0", label: "Not at all", score: 0, nextQuestionId: "depression-2" },
      { value: "1", label: "Several days", score: 1, nextQuestionId: "depression-2" },
      { value: "2", label: "More than half the days", score: 2, nextQuestionId: "depression-3" },
      { value: "3", label: "Nearly every day", score: 3, nextQuestionId: "depression-3" }
    ]
  },
  "depression-2": {
    id: "depression-2",
    text: "Have you lost interest or pleasure in activities you used to enjoy?",
    category: "depression",
    options: [
      { value: "0", label: "Not at all", score: 0, nextQuestionId: "general-1" },
      { value: "1", label: "A little", score: 1, nextQuestionId: "depression-3" },
      { value: "2", label: "Quite a bit", score: 2, nextQuestionId: "depression-3" },
      { value: "3", label: "Completely", score: 3, nextQuestionId: "depression-4" }
    ]
  },
  "depression-3": {
    id: "depression-3",
    text: "How has your energy level been lately?",
    category: "depression",
    options: [
      { value: "0", label: "Normal energy", score: 0, nextQuestionId: "general-1" },
      { value: "1", label: "Slightly tired", score: 1, nextQuestionId: "general-1" },
      { value: "2", label: "Very tired", score: 2, nextQuestionId: "depression-4" },
      { value: "3", label: "Exhausted most days", score: 3, nextQuestionId: "depression-4" }
    ]
  },
  "depression-4": {
    id: "depression-4",
    text: "Have you had thoughts that you would be better off dead or of hurting yourself?",
    category: "depression",
    options: [
      { value: "0", label: "Never", score: 0, nextQuestionId: "general-1" },
      { value: "1", label: "Rarely", score: 1, nextQuestionId: "general-1" },
      { value: "2", label: "Sometimes", score: 2, nextQuestionId: "general-1" },
      { value: "3", label: "Often", score: 3, nextQuestionId: "general-1" }
    ]
  },
  "stress-1": {
    id: "stress-1",
    text: "How overwhelmed do you feel by daily responsibilities?",
    category: "stress",
    options: [
      { value: "0", label: "Not at all", score: 0, nextQuestionId: "stress-2" },
      { value: "1", label: "Slightly", score: 1, nextQuestionId: "stress-2" },
      { value: "2", label: "Moderately", score: 2, nextQuestionId: "stress-3" },
      { value: "3", label: "Extremely", score: 3, nextQuestionId: "stress-3" }
    ]
  },
  "stress-2": {
    id: "stress-2",
    text: "Do you feel like you have enough time to complete your tasks?",
    category: "stress",
    options: [
      { value: "0", label: "Always", score: 0, nextQuestionId: "general-1" },
      { value: "1", label: "Usually", score: 1, nextQuestionId: "general-1" },
      { value: "2", label: "Rarely", score: 2, nextQuestionId: "stress-3" },
      { value: "3", label: "Never", score: 3, nextQuestionId: "stress-3" }
    ]
  },
  "stress-3": {
    id: "stress-3",
    text: "How often do you feel irritable or short-tempered due to stress?",
    category: "stress",
    options: [
      { value: "0", label: "Never", score: 0, nextQuestionId: "general-1" },
      { value: "1", label: "Rarely", score: 1, nextQuestionId: "general-1" },
      { value: "2", label: "Sometimes", score: 2, nextQuestionId: "general-1" },
      { value: "3", label: "Frequently", score: 3, nextQuestionId: "general-1" }
    ]
  },
  "general-1": {
    id: "general-1",
    text: "How would you rate your overall sleep quality?",
    category: "sleep",
    options: [
      { value: "0", label: "Excellent", score: 0, nextQuestionId: "general-2" },
      { value: "1", label: "Good", score: 1, nextQuestionId: "general-2" },
      { value: "2", label: "Poor", score: 2, nextQuestionId: "general-2" },
      { value: "3", label: "Very poor", score: 3, nextQuestionId: "general-2" }
    ]
  },
  "general-2": {
    id: "general-2",
    text: "How satisfied are you with your current support system?",
    category: "relationships",
    options: [
      { value: "0", label: "Very satisfied", score: 0 },
      { value: "1", label: "Somewhat satisfied", score: 1 },
      { value: "2", label: "Somewhat dissatisfied", score: 2 },
      { value: "3", label: "Very dissatisfied", score: 3 }
    ]
  }
};

export default function AdaptiveAssessmentEngine() {
  const [currentQuestionId, setCurrentQuestionId] = useState("start");
  const [answers, setAnswers] = useState<Record<string, { score: number; category: string }>>({});
  const [questionPath, setQuestionPath] = useState<string[]>(["start"]);
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const currentQuestion = assessmentQuestions[currentQuestionId];

  const handleAnswer = (optionValue: string) => {
    const option = currentQuestion.options.find(opt => opt.value === optionValue);
    if (!option) return;

    // Record the answer
    setAnswers(prev => ({
      ...prev,
      [currentQuestionId]: {
        score: option.score,
        category: currentQuestion.category
      }
    }));

    // Determine next question
    if (option.nextQuestionId && assessmentQuestions[option.nextQuestionId]) {
      setCurrentQuestionId(option.nextQuestionId);
      setQuestionPath(prev => [...prev, option.nextQuestionId!]);
    } else {
      // Assessment complete
      calculateResult();
    }
  };

  const calculateResult = () => {
    const categoryScores: Record<string, number> = {};
    const categoryCounts: Record<string, number> = {};

    // Calculate scores by category
    Object.values(answers).forEach(answer => {
      if (!categoryScores[answer.category]) {
        categoryScores[answer.category] = 0;
        categoryCounts[answer.category] = 0;
      }
      categoryScores[answer.category] += answer.score;
      categoryCounts[answer.category]++;
    });

    // Calculate average scores
    const avgScores: Record<string, number> = {};
    Object.keys(categoryScores).forEach(category => {
      avgScores[category] = categoryScores[category] / categoryCounts[category];
    });

    // Determine risk level
    const maxScore = Math.max(...Object.values(avgScores));
    let riskLevel: "low" | "medium" | "high" = "low";
    if (maxScore >= 2.5) riskLevel = "high";
    else if (maxScore >= 1.5) riskLevel = "medium";

    // Check for suicide risk
    const suicideAnswer = answers["depression-4"];
    if (suicideAnswer && suicideAnswer.score > 0) {
      riskLevel = "high";
    }

    // Generate recommendations
    const recommendations: string[] = [];
    const suggestedResources: string[] = [];

    Object.entries(avgScores).forEach(([category, score]) => {
      if (score >= 2) {
        switch (category) {
          case "anxiety":
            recommendations.push("Consider anxiety management techniques like deep breathing and mindfulness");
            recommendations.push("Explore cognitive behavioral therapy (CBT) for anxiety");
            suggestedResources.push("Anxiety self-help resources");
            suggestedResources.push("Relaxation techniques guide");
            break;
          case "depression":
            recommendations.push("Consider speaking with a mental health professional about depression");
            recommendations.push("Engage in regular physical activity and maintain social connections");
            suggestedResources.push("Depression support resources");
            suggestedResources.push("Mood tracking tools");
            break;
          case "stress":
            recommendations.push("Develop stress management strategies and time management skills");
            recommendations.push("Consider setting boundaries and prioritizing self-care");
            suggestedResources.push("Stress management toolkit");
            suggestedResources.push("Work-life balance guide");
            break;
          case "sleep":
            recommendations.push("Focus on sleep hygiene and establishing a consistent bedtime routine");
            suggestedResources.push("Sleep improvement guide");
            break;
          case "relationships":
            recommendations.push("Consider relationship counseling or communication skills training");
            suggestedResources.push("Relationship building resources");
            break;
        }
      }
    });

    if (recommendations.length === 0) {
      recommendations.push("Continue maintaining your current mental health practices");
      recommendations.push("Consider preventive mental health strategies");
    }

    if (riskLevel === "high") {
      recommendations.unshift("Seek professional mental health support as soon as possible");
      if (suicideAnswer && suicideAnswer.score > 0) {
        recommendations.unshift("URGENT: Contact 988 (Suicide & Crisis Lifeline) for immediate support");
      }
    }

    setResult({
      categories: avgScores,
      totalQuestions: questionPath.length,
      recommendations,
      riskLevel,
      suggestedResources
    });
    setIsComplete(true);
  };

  const resetAssessment = () => {
    setCurrentQuestionId("start");
    setAnswers({});
    setQuestionPath(["start"]);
    setIsComplete(false);
    setResult(null);
  };

  const goBack = () => {
    if (questionPath.length > 1) {
      const newPath = questionPath.slice(0, -1);
      const previousQuestionId = newPath[newPath.length - 1];
      setQuestionPath(newPath);
      setCurrentQuestionId(previousQuestionId);
      
      // Remove the answer for the current question
      const newAnswers = { ...answers };
      delete newAnswers[currentQuestionId];
      setAnswers(newAnswers);
    }
  };

  if (isComplete && result) {
    const highestCategory = Object.entries(result.categories).reduce((a, b) => 
      result.categories[a[0]] > result.categories[b[0]] ? a : b
    );

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center flex items-center justify-center gap-2">
            <Brain className="w-6 h-6 text-sage-600" />
            Adaptive Assessment Results
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <Badge className={`px-3 py-1 ${
              result.riskLevel === "high" ? "bg-red-100 text-red-700 border-red-200" :
              result.riskLevel === "medium" ? "bg-orange-100 text-orange-700 border-orange-200" :
              "bg-green-100 text-green-700 border-green-200"
            }`}>
              {result.riskLevel.charAt(0).toUpperCase() + result.riskLevel.slice(1)} Priority
            </Badge>
            <p className="text-sm text-gray-600 mt-2">
              Based on {result.totalQuestions} personalized questions
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Assessment Areas:</h3>
            {Object.entries(result.categories).map(([category, score]) => (
              <div key={category} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="capitalize font-medium">{category}</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        score >= 2.5 ? "bg-red-500" :
                        score >= 1.5 ? "bg-orange-500" :
                        "bg-green-500"
                      }`}
                      style={{ width: `${(score / 3) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium">{score.toFixed(1)}/3</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-semibold mb-2 text-blue-800">Primary Focus Area:</h3>
            <p className="text-blue-700 capitalize">
              {highestCategory[0]} (Score: {highestCategory[1].toFixed(1)}/3)
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Personalized Recommendations:</h3>
            <ul className="space-y-2">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-sage-600 mt-0.5 flex-shrink-0" />
                  <span className={`text-sm ${rec.includes("URGENT") ? "text-red-700 font-semibold" : "text-gray-700"}`}>
                    {rec}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {result.suggestedResources.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Suggested Resources:</h3>
              <div className="flex flex-wrap gap-2">
                {result.suggestedResources.map((resource, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {resource}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button onClick={resetAssessment} variant="outline" className="flex-1">
              <RotateCcw className="w-4 h-4 mr-2" />
              Take Again
            </Button>
            <Button className="flex-1">
              Get Resources
            </Button>
          </div>

          <div className="text-xs text-gray-500 text-center">
            <p>
              This adaptive assessment personalizes questions based on your responses. 
              Results are for informational purposes and do not replace professional evaluation.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const progress = (questionPath.length / 8) * 100; // Estimated max questions

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-6 h-6 text-sage-600" />
          Adaptive Mental Health Assessment
        </CardTitle>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Question {questionPath.length}</span>
            <span>Personalized Path</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-700">
            <strong>Adaptive Assessment:</strong> Questions adjust based on your responses to provide personalized insights.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">{currentQuestion.text}</h3>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <Button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                variant="outline"
                className="w-full justify-start text-left h-auto p-4 hover:bg-sage-50 hover:border-sage-300"
              >
                <div className="flex justify-between items-center w-full">
                  <span>{option.label}</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
              </Button>
            ))}
          </div>
        </div>

        {questionPath.length > 1 && (
          <div className="flex justify-start pt-4">
            <Button onClick={goBack} variant="ghost" size="sm">
              ← Go Back
            </Button>
          </div>
        )}

        <div className="text-xs text-gray-500 text-center">
          <p>
            This assessment adapts to your responses, asking relevant follow-up questions for accurate insights.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
