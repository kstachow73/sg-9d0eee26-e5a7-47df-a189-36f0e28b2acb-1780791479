
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";

interface GAD7Question {
  id: number;
  text: string;
}

interface GAD7Result {
  score: number;
  severity: "minimal" | "mild" | "moderate" | "severe";
  description: string;
  recommendations: string[];
}

const gad7Questions: GAD7Question[] = [
  { id: 1, text: "Feeling nervous, anxious, or on edge" },
  { id: 2, text: "Not being able to stop or control worrying" },
  { id: 3, text: "Worrying too much about different things" },
  { id: 4, text: "Trouble relaxing" },
  { id: 5, text: "Being so restless that it's hard to sit still" },
  { id: 6, text: "Becoming easily annoyed or irritable" },
  { id: 7, text: "Feeling afraid as if something awful might happen" }
];

const scoreOptions = [
  { value: "0", label: "Not at all", points: 0 },
  { value: "1", label: "Several days", points: 1 },
  { value: "2", label: "More than half the days", points: 2 },
  { value: "3", label: "Nearly every day", points: 3 }
];

export default function GAD7Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<GAD7Result | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < gad7Questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResult();
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    
    let severity: GAD7Result["severity"];
    let description: string;
    let recommendations: string[];

    if (totalScore <= 4) {
      severity = "minimal";
      description = "Minimal anxiety symptoms. Your responses suggest low levels of anxiety that are within the normal range.";
      recommendations = [
        "Continue with healthy lifestyle habits",
        "Practice stress management techniques",
        "Maintain regular exercise and sleep schedule",
        "Consider mindfulness or meditation practices"
      ];
    } else if (totalScore <= 9) {
      severity = "mild";
      description = "Mild anxiety symptoms. You may be experiencing some anxiety that could benefit from attention and self-care strategies.";
      recommendations = [
        "Practice relaxation techniques daily",
        "Consider talking to a counselor or therapist",
        "Limit caffeine and alcohol intake",
        "Engage in regular physical activity",
        "Try journaling or mindfulness exercises"
      ];
    } else if (totalScore <= 14) {
      severity = "moderate";
      description = "Moderate anxiety symptoms. Your anxiety levels may be significantly impacting your daily life and well-being.";
      recommendations = [
        "Strongly consider professional counseling or therapy",
        "Speak with your healthcare provider",
        "Learn and practice anxiety management techniques",
        "Consider support groups",
        "Evaluate lifestyle factors that may contribute to anxiety"
      ];
    } else {
      severity = "severe";
      description = "Severe anxiety symptoms. Your responses indicate high levels of anxiety that likely require professional attention.";
      recommendations = [
        "Seek professional help immediately",
        "Contact a mental health professional",
        "Speak with your primary care physician",
        "Consider both therapy and medication options",
        "Reach out to crisis support if needed: 988"
      ];
    }

    setResult({
      score: totalScore,
      severity,
      description,
      recommendations
    });
    setIsComplete(true);
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setResult(null);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "minimal": return "text-green-600 bg-green-50 border-green-200";
      case "mild": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "moderate": return "text-orange-600 bg-orange-50 border-orange-200";
      case "severe": return "text-red-600 bg-red-50 border-red-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "minimal": return <CheckCircle className="w-5 h-5" />;
      case "mild": return <Info className="w-5 h-5" />;
      case "moderate": return <AlertTriangle className="w-5 h-5" />;
      case "severe": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center">GAD-7 Assessment Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-sage-600 mb-2">{result.score}/21</div>
            <Badge className={`${getSeverityColor(result.severity)} border px-3 py-1`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize font-medium">{result.severity} Anxiety</span>
              </div>
            </Badge>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">What This Means:</h3>
            <p className="text-gray-700">{result.description}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Recommended Next Steps:</h3>
            <ul className="space-y-2">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-sage-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {result.severity === "severe" && (
            <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-red-700 font-semibold mb-2">
                <AlertTriangle className="w-5 h-5" />
                Important Notice
              </div>
              <p className="text-red-700 text-sm">
                Your responses indicate severe anxiety symptoms. Please consider reaching out for professional support. 
                If you're in crisis, contact 988 (Suicide & Crisis Lifeline) or emergency services.
              </p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button onClick={resetAssessment} variant="outline" className="flex-1">
              Take Again
            </Button>
            <Button className="flex-1">
              Find Resources
            </Button>
          </div>

          <div className="text-xs text-gray-500 text-center">
            <p>
              This assessment is for informational purposes only and does not replace professional medical advice. 
              Please consult with a healthcare provider for proper diagnosis and treatment.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const progress = ((currentQuestion + 1) / gad7Questions.length) * 100;
  const currentQ = gad7Questions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>GAD-7 Anxiety Assessment</CardTitle>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Question {currentQuestion + 1} of {gad7Questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-700 mb-2">
            <strong>Instructions:</strong> Over the last 2 weeks, how often have you been bothered by the following problem?
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">{currentQ.text}</h3>
          
          <RadioGroup
            value={answers[currentQ.id]?.toString() || ""}
            onValueChange={(value) => handleAnswer(currentQ.id, parseInt(value))}
          >
            {scoreOptions.map((option) => (
              <div key={option.value} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200">
                <RadioGroupItem value={option.points.toString()} id={`q${currentQ.id}-${option.value}`} />
                <Label htmlFor={`q${currentQ.id}-${option.value}`} className="flex-1 cursor-pointer">
                  <div className="flex justify-between items-center">
                    <span>{option.label}</span>
                    <Badge variant="outline" className="text-xs">
                      {option.points} {option.points === 1 ? "point" : "points"}
                    </Badge>
                  </div>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="flex justify-between pt-4">
          <Button
            onClick={previousQuestion}
            disabled={currentQuestion === 0}
            variant="outline"
          >
            Previous
          </Button>
          
          <Button
            onClick={nextQuestion}
            disabled={!hasAnswered}
          >
            {currentQuestion === gad7Questions.length - 1 ? "Get Results" : "Next"}
          </Button>
        </div>

        <div className="text-xs text-gray-500 text-center">
          <p>
            GAD-7 (Generalized Anxiety Disorder 7-item scale) is a validated screening tool for anxiety disorders.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
