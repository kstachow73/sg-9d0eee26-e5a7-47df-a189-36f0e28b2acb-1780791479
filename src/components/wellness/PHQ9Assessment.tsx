
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Heart } from "lucide-react";

interface PHQ9Question {
  id: number;
  text: string;
}

interface PHQ9Result {
  score: number;
  severity: "minimal" | "mild" | "moderate" | "moderately-severe" | "severe";
  description: string;
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
}

const phq9Questions: PHQ9Question[] = [
  { id: 1, text: "Little interest or pleasure in doing things" },
  { id: 2, text: "Feeling down, depressed, or hopeless" },
  { id: 3, text: "Trouble falling or staying asleep, or sleeping too much" },
  { id: 4, text: "Feeling tired or having little energy" },
  { id: 5, text: "Poor appetite or overeating" },
  { id: 6, text: "Feeling bad about yourself - or that you are a failure or have let yourself or your family down" },
  { id: 7, text: "Trouble concentrating on things, such as reading the newspaper or watching television" },
  { id: 8, text: "Moving or speaking so slowly that other people could have noticed. Or the opposite - being so fidgety or restless that you have been moving around a lot more than usual" },
  { id: 9, text: "Thoughts that you would be better off dead, or of hurting yourself" }
];

const scoreOptions = [
  { value: "0", label: "Not at all", points: 0 },
  { value: "1", label: "Several days", points: 1 },
  { value: "2", label: "More than half the days", points: 2 },
  { value: "3", label: "Nearly every day", points: 3 }
];

export default function PHQ9Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<PHQ9Result | null>(null);

  const handleAnswer = (questionId: number, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const nextQuestion = () => {
    if (currentQuestion < phq9Questions.length - 1) {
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
    const suicidalIdeation = answers[9] > 0; // Question 9 about self-harm thoughts
    
    let severity: PHQ9Result["severity"];
    let description: string;
    let recommendations: string[];
    let riskLevel: PHQ9Result["riskLevel"] = "low";

    if (totalScore <= 4) {
      severity = "minimal";
      description = "Minimal depression symptoms. Your responses suggest low levels of depressive symptoms that are within the normal range.";
      recommendations = [
        "Continue with healthy lifestyle habits",
        "Maintain regular exercise and sleep schedule",
        "Practice stress management techniques",
        "Stay connected with supportive relationships",
        "Consider mindfulness or meditation practices"
      ];
    } else if (totalScore <= 9) {
      severity = "mild";
      description = "Mild depression symptoms. You may be experiencing some depressive symptoms that could benefit from attention and self-care strategies.";
      recommendations = [
        "Increase physical activity and outdoor time",
        "Consider talking to a counselor or therapist",
        "Maintain regular sleep and eating schedules",
        "Engage in enjoyable activities and hobbies",
        "Practice relaxation techniques",
        "Connect with supportive friends and family"
      ];
      riskLevel = "low";
    } else if (totalScore <= 14) {
      severity = "moderate";
      description = "Moderate depression symptoms. Your depression levels may be significantly impacting your daily life and well-being.";
      recommendations = [
        "Strongly consider professional counseling or therapy",
        "Speak with your healthcare provider",
        "Consider both therapy and medication options",
        "Establish a daily routine and structure",
        "Join a support group",
        "Monitor symptoms and mood changes"
      ];
      riskLevel = "medium";
    } else if (totalScore <= 19) {
      severity = "moderately-severe";
      description = "Moderately severe depression symptoms. Your responses indicate significant depression that requires professional attention.";
      recommendations = [
        "Seek professional help immediately",
        "Contact a mental health professional",
        "Speak with your primary care physician about treatment options",
        "Consider intensive therapy or partial hospitalization",
        "Ensure you have a strong support system",
        "Monitor for worsening symptoms"
      ];
      riskLevel = "medium";
    } else {
      severity = "severe";
      description = "Severe depression symptoms. Your responses indicate severe depression that requires immediate professional attention.";
      recommendations = [
        "Seek immediate professional help",
        "Contact a mental health crisis line if needed",
        "Speak with your doctor about intensive treatment options",
        "Consider inpatient or intensive outpatient treatment",
        "Ensure 24/7 support system availability",
        "Do not delay seeking help"
      ];
      riskLevel = "high";
    }

    // Adjust risk level if suicidal ideation is present
    if (suicidalIdeation) {
      riskLevel = "high";
      recommendations.unshift("URGENT: You indicated thoughts of self-harm. Please reach out for immediate help: 988 (Suicide & Crisis Lifeline)");
    }

    setResult({
      score: totalScore,
      severity,
      description,
      recommendations,
      riskLevel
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
      case "moderately-severe": return "text-red-600 bg-red-50 border-red-200";
      case "severe": return "text-red-700 bg-red-100 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "minimal": return <CheckCircle className="w-5 h-5" />;
      case "mild": return <Info className="w-5 h-5" />;
      case "moderate": return <AlertTriangle className="w-5 h-5" />;
      case "moderately-severe": return <AlertTriangle className="w-5 h-5" />;
      case "severe": return <AlertTriangle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  if (isComplete && result) {
    const suicidalIdeation = answers[9] > 0;

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center flex items-center justify-center gap-2">
            <Heart className="w-6 h-6 text-sage-600" />
            PHQ-9 Assessment Results
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-sage-600 mb-2">{result.score}/27</div>
            <Badge className={`${getSeverityColor(result.severity)} border px-3 py-1`}>
              <div className="flex items-center gap-2">
                {getSeverityIcon(result.severity)}
                <span className="capitalize font-medium">{result.severity.replace("-", " ")} Depression</span>
              </div>
            </Badge>
          </div>

          {suicidalIdeation && (
            <div className="bg-red-100 border-2 border-red-300 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-red-800 font-bold mb-2">
                <AlertTriangle className="w-6 h-6" />
                IMMEDIATE ATTENTION NEEDED
              </div>
              <p className="text-red-800 font-semibold mb-3">
                You indicated having thoughts of self-harm or suicide. Please reach out for help immediately:
              </p>
              <div className="space-y-2 text-red-800">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">🆘 Crisis Hotline:</span>
                  <span>988 (Suicide & Crisis Lifeline)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">📱 Crisis Text:</span>
                  <span>Text HOME to 741741</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">🏥 Emergency:</span>
                  <span>911 or go to nearest emergency room</span>
                </div>
              </div>
            </div>
          )}

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">What This Means:</h3>
            <p className="text-gray-700">{result.description}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Recommended Next Steps:</h3>
            <ul className="space-y-2">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    rec.includes("URGENT") ? "bg-red-600" : "bg-sage-600"
                  }`}></div>
                  <span className={`${rec.includes("URGENT") ? "text-red-700 font-semibold" : "text-gray-700"}`}>
                    {rec}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {(result.severity === "severe" || result.severity === "moderately-severe") && (
            <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-orange-700 font-semibold mb-2">
                <AlertTriangle className="w-5 h-5" />
                Important Notice
              </div>
              <p className="text-orange-700 text-sm">
                Your responses indicate significant depression symptoms. Professional support is strongly recommended. 
                Depression is treatable, and you don't have to face this alone.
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
              PHQ-9 (Patient Health Questionnaire-9) is a validated screening tool for depression. 
              This assessment is for informational purposes only and does not replace professional medical advice.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const progress = ((currentQuestion + 1) / phq9Questions.length) * 100;
  const currentQ = phq9Questions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;
  const isLastQuestion = currentQuestion === phq9Questions.length - 1;
  const isSuicideQuestion = currentQ.id === 9;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="w-6 h-6 text-sage-600" />
          PHQ-9 Depression Assessment
        </CardTitle>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Question {currentQuestion + 1} of {phq9Questions.length}</span>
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

        {isSuicideQuestion && (
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <div className="flex items-center gap-2 text-red-700 font-semibold mb-2">
              <AlertTriangle className="w-5 h-5" />
              Important Question
            </div>
            <p className="text-sm text-red-700">
              This question asks about thoughts of self-harm. If you're having these thoughts, please know that help is available. 
              Consider reaching out to 988 (Suicide & Crisis Lifeline) for immediate support.
            </p>
          </div>
        )}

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
            {isLastQuestion ? "Get Results" : "Next"}
          </Button>
        </div>

        <div className="text-xs text-gray-500 text-center">
          <p>
            PHQ-9 is a validated screening tool for depression developed by Drs. Robert L. Spitzer, Janet B.W. Williams, and Kurt Kroenke.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
