
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Calendar, Clock, Target, Download, ArrowRight } from "lucide-react";

interface WizardQuestion {
  id: string;
  question: string;
  options: {
    value: string;
    label: string;
    weight: number;
  }[];
}

interface SelfCarePlan {
  title: string;
  description: string;
  duration: string;
  focus: string[];
  dailyActivities: DailyActivity[];
}

interface DailyActivity {
  day: number;
  title: string;
  activities: Activity[];
}

interface Activity {
  time: string;
  title: string;
  description: string;
  duration: string;
  type: "mindfulness" | "physical" | "social" | "creative" | "rest";
}

const wizardQuestions: WizardQuestion[] = [
  {
    id: "stress-level",
    question: "How would you describe your current stress level?",
    options: [
      { value: "low", label: "Low - I feel generally calm and balanced", weight: 1 },
      { value: "moderate", label: "Moderate - Some stress but manageable", weight: 2 },
      { value: "high", label: "High - Feeling overwhelmed frequently", weight: 3 },
      { value: "severe", label: "Severe - Stress is significantly impacting my life", weight: 4 }
    ]
  },
  {
    id: "time-availability",
    question: "How much time can you realistically dedicate to self-care daily?",
    options: [
      { value: "minimal", label: "5-10 minutes - I have very limited time", weight: 1 },
      { value: "moderate", label: "15-30 minutes - I can make some time", weight: 2 },
      { value: "good", label: "30-60 minutes - I can prioritize self-care", weight: 3 },
      { value: "flexible", label: "60+ minutes - I have flexible schedule", weight: 4 }
    ]
  },
  {
    id: "preferred-activities",
    question: "What type of activities do you find most appealing?",
    options: [
      { value: "mindful", label: "Mindfulness and meditation practices", weight: 1 },
      { value: "physical", label: "Physical movement and exercise", weight: 2 },
      { value: "creative", label: "Creative and expressive activities", weight: 3 },
      { value: "social", label: "Social connection and community", weight: 4 }
    ]
  },
  {
    id: "main-challenge",
    question: "What's your biggest challenge right now?",
    options: [
      { value: "anxiety", label: "Managing anxiety and worry", weight: 1 },
      { value: "energy", label: "Low energy and motivation", weight: 2 },
      { value: "sleep", label: "Sleep problems and fatigue", weight: 3 },
      { value: "overwhelm", label: "Feeling overwhelmed and scattered", weight: 4 }
    ]
  },
  {
    id: "support-system",
    question: "How would you describe your current support system?",
    options: [
      { value: "strong", label: "Strong - I have good support from others", weight: 1 },
      { value: "moderate", label: "Moderate - Some support but could be better", weight: 2 },
      { value: "limited", label: "Limited - I often feel alone in challenges", weight: 3 },
      { value: "isolated", label: "Isolated - I lack meaningful connections", weight: 4 }
    ]
  }
];

export default function AISelfCarePlanWizard() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<SelfCarePlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const nextQuestion = () => {
    if (currentQuestion < wizardQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      generatePlan();
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const generatePlan = async () => {
    setIsGenerating(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const plan = createPersonalizedPlan(answers);
    setGeneratedPlan(plan);
    setIsComplete(true);
    setIsGenerating(false);
  };

  const createPersonalizedPlan = (answers: Record<string, string>): SelfCarePlan => {
    const stressLevel = answers["stress-level"];
    const timeAvailable = answers["time-availability"];
    const preferredActivity = answers["preferred-activities"];
    const mainChallenge = answers["main-challenge"];
    const supportSystem = answers["support-system"];

    // Generate plan based on answers
    const plans = {
      "high-stress-minimal-time": {
        title: "Quick Stress Relief Plan",
        description: "A focused 7-day plan with short, effective stress-relief techniques for busy schedules.",
        duration: "7 days",
        focus: ["Stress Reduction", "Quick Techniques", "Breathing"],
        dailyActivities: [
          {
            day: 1,
            title: "Foundation Day - Breathing Basics",
            activities: [
              {
                time: "Morning",
                title: "2-Minute Breathing Reset",
                description: "Start your day with simple box breathing to center yourself",
                duration: "2 minutes",
                type: "mindfulness" as const
              },
              {
                time: "Midday",
                title: "Stress Check-In",
                description: "Quick body scan to notice tension and stress signals",
                duration: "3 minutes",
                type: "mindfulness" as const
              },
              {
                time: "Evening",
                title: "Gratitude Moment",
                description: "Name three things you're grateful for today",
                duration: "2 minutes",
                type: "mindfulness" as const
              }
            ]
          },
          {
            day: 2,
            title: "Movement for Stress",
            activities: [
              {
                time: "Morning",
                title: "Gentle Stretching",
                description: "Simple neck and shoulder stretches to release tension",
                duration: "5 minutes",
                type: "physical" as const
              },
              {
                time: "Midday",
                title: "Walking Break",
                description: "Take a short walk, even if just around your space",
                duration: "5 minutes",
                type: "physical" as const
              },
              {
                time: "Evening",
                title: "Progressive Muscle Relaxation",
                description: "Tense and release muscle groups to promote relaxation",
                duration: "5 minutes",
                type: "physical" as const
              }
            ]
          }
        ]
      },
      "moderate-stress-good-time": {
        title: "Balanced Wellness Plan",
        description: "A comprehensive 7-day plan combining multiple self-care approaches for sustainable wellness.",
        duration: "7 days",
        focus: ["Balance", "Variety", "Sustainable Habits"],
        dailyActivities: [
          {
            day: 1,
            title: "Mindful Monday",
            activities: [
              {
                time: "Morning",
                title: "Meditation Practice",
                description: "10-minute guided meditation to start the week mindfully",
                duration: "10 minutes",
                type: "mindfulness" as const
              },
              {
                time: "Afternoon",
                title: "Nature Connection",
                description: "Spend time outdoors, even if just sitting by a window",
                duration: "15 minutes",
                type: "mindfulness" as const
              },
              {
                time: "Evening",
                title: "Journaling",
                description: "Reflect on your day and set intentions for tomorrow",
                duration: "10 minutes",
                type: "creative" as const
              }
            ]
          }
        ]
      }
    };

    // Simple logic to select appropriate plan
    if (stressLevel === "high" && timeAvailable === "minimal") {
      return plans["high-stress-minimal-time"];
    } else {
      return plans["moderate-stress-good-time"];
    }
  };

  const resetWizard = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setGeneratedPlan(null);
    setIsGenerating(false);
  };

  const exportPlan = () => {
    if (!generatedPlan) return;
    
    const planText = `
${generatedPlan.title}
${generatedPlan.description}

Duration: ${generatedPlan.duration}
Focus Areas: ${generatedPlan.focus.join(", ")}

Daily Activities:
${generatedPlan.dailyActivities.map(day => `
Day ${day.day}: ${day.title}
${day.activities.map(activity => `
  ${activity.time}: ${activity.title} (${activity.duration})
  ${activity.description}
`).join("")}
`).join("")}
    `;

    const blob = new Blob([planText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `self-care-plan-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
  };

  if (isGenerating) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="text-center py-12">
          <Sparkles className="w-12 h-12 text-sage-600 mx-auto mb-4 animate-spin" />
          <h3 className="text-lg font-semibold mb-2">Creating Your Personalized Plan</h3>
          <p className="text-gray-600 mb-4">
            Our AI is analyzing your responses and crafting a custom 7-day self-care plan just for you...
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-sage-600 h-2 rounded-full animate-pulse" style={{ width: "75%" }}></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isComplete && generatedPlan) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-sage-600" />
                Your Personalized Self-Care Plan
              </CardTitle>
              <div className="flex gap-2">
                <Button onClick={exportPlan} variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export Plan
                </Button>
                <Button onClick={resetWizard} variant="outline" size="sm">
                  Create New Plan
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold">{generatedPlan.title}</h3>
                <p className="text-gray-600">{generatedPlan.description}</p>
              </div>
              
              <div className="flex gap-4 flex-wrap">
                <Badge className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {generatedPlan.duration}
                </Badge>
                {generatedPlan.focus.map(focus => (
                  <Badge key={focus} variant="outline">
                    <Target className="w-3 h-3 mr-1" />
                    {focus}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {generatedPlan.dailyActivities.map((day) => (
            <Card key={day.day}>
              <CardHeader>
                <CardTitle className="text-lg">Day {day.day}: {day.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {day.activities.map((activity, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0">
                        <Badge variant="outline" className="text-xs">
                          {activity.time}
                        </Badge>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{activity.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                        <div className="flex items-center gap-2">
                          <Badge className="text-xs flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {activity.duration}
                          </Badge>
                          <Badge variant="secondary" className="text-xs capitalize">
                            {activity.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-sage-200 bg-sage-50">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2">Ready to start your journey?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Remember, self-care is a practice. Be gentle with yourself and adjust the plan as needed.
            </p>
            <Button className="bg-sage-600 hover:bg-sage-700">
              Begin Day 1
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / wizardQuestions.length) * 100;
  const currentQ = wizardQuestions[currentQuestion];
  const hasAnswered = answers[currentQ.id] !== undefined;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-sage-600" />
          AI Self-Care Plan Wizard
        </CardTitle>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Question {currentQuestion + 1} of {wizardQuestions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-700">
            <strong>Personalized Plan:</strong> Answer these questions to receive a custom 7-day self-care plan tailored to your needs.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">{currentQ.question}</h3>
          
          <RadioGroup
            value={answers[currentQ.id] || ""}
            onValueChange={(value) => handleAnswer(currentQ.id, value)}
          >
            {currentQ.options.map((option) => (
              <div key={option.value} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200">
                <RadioGroupItem value={option.value} id={`${currentQ.id}-${option.value}`} />
                <Label htmlFor={`${currentQ.id}-${option.value}`} className="flex-1 cursor-pointer">
                  {option.label}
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
            {currentQuestion === wizardQuestions.length - 1 ? "Generate Plan" : "Next"}
          </Button>
        </div>

        <div className="text-xs text-gray-500 text-center">
          <p>
            Your responses help us create a personalized self-care plan. All data is processed locally and not stored.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
