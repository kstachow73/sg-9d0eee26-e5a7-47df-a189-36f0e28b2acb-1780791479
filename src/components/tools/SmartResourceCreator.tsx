
import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Download, Mail, Printer, RefreshCw, Heart, BookOpen, FileText } from "lucide-react";

interface ResourceSuggestion {
  type: "affirmation" | "article" | "exercise" | "tip";
  title: string;
  content: string;
  category: string;
}

interface GeneratedResource {
  id: string;
  timestamp: Date;
  userStruggle: string;
  aiSummary: string;
  suggestions: ResourceSuggestion[];
  affirmations: string[];
  downloadableContent: string;
}

export default function SmartResourceCreator() {
  const [userInput, setUserInput] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResource, setGeneratedResource] = useState<GeneratedResource | null>(null);
  const [exportFormat, setExportFormat] = useState<"pdf" | "email" | "print">("pdf");

  const generateAffirmations = useCallback((struggle: string): string[] => {
    const keywords = struggle.toLowerCase();
    const affirmations: string[] = [];

    if (keywords.includes("anxiety") || keywords.includes("worried") || keywords.includes("nervous")) {
      affirmations.push(
        "I am safe in this moment, and I can handle whatever comes my way.",
        "My anxiety does not define me; I am stronger than my fears.",
        "I breathe deeply and release tension with each exhale.",
        "I trust in my ability to navigate through difficult emotions."
      );
    }

    if (keywords.includes("depression") || keywords.includes("sad") || keywords.includes("hopeless")) {
      affirmations.push(
        "This feeling is temporary, and brighter days are ahead.",
        "I am worthy of love, happiness, and all good things in life.",
        "Each small step I take is progress toward healing.",
        "I have survived difficult times before, and I will again."
      );
    }

    if (keywords.includes("stress") || keywords.includes("overwhelmed") || keywords.includes("pressure")) {
      affirmations.push(
        "I can only control what is within my power, and that is enough.",
        "I give myself permission to take breaks and rest when needed.",
        "I am doing the best I can with the resources I have.",
        "I choose to focus on one thing at a time."
      );
    }

    if (keywords.includes("relationship") || keywords.includes("lonely") || keywords.includes("isolated")) {
      affirmations.push(
        "I am worthy of healthy, loving relationships.",
        "I attract people who appreciate and value me.",
        "I can communicate my needs clearly and kindly.",
        "I deserve to be heard and understood."
      );
    }

    if (keywords.includes("work") || keywords.includes("career") || keywords.includes("job")) {
      affirmations.push(
        "I have valuable skills and talents to offer.",
        "I deserve a work environment that supports my growth.",
        "I can set healthy boundaries between work and personal life.",
        "My worth is not determined by my productivity."
      );
    }

    if (affirmations.length === 0) {
      affirmations.push(
        "I am resilient and capable of overcoming challenges.",
        "I treat myself with the same kindness I would show a good friend.",
        "I am on a journey of growth and healing.",
        "I have the strength to face whatever comes my way."
      );
    }

    return affirmations.slice(0, 4);
  }, []);

  const generateSuggestions = useCallback((struggle: string): ResourceSuggestion[] => {
    const keywords = struggle.toLowerCase();
    const suggestions: ResourceSuggestion[] = [];

    if (keywords.includes("anxiety")) {
      suggestions.push(
        {
          type: "exercise",
          title: "4-7-8 Breathing Technique",
          content: "Inhale for 4 counts, hold for 7 counts, exhale for 8 counts. Repeat 4 times to activate your parasympathetic nervous system.",
          category: "Coping Skills"
        },
        {
          type: "article",
          title: "Understanding Anxiety: What Your Body Is Telling You",
          content: "Anxiety is your body's natural alarm system. Learning to recognize physical symptoms can help you respond rather than react.",
          category: "Education"
        }
      );
    }

    if (keywords.includes("depression")) {
      suggestions.push(
        {
          type: "exercise",
          title: "Behavioral Activation: Small Steps",
          content: "Choose one small, meaningful activity each day. Start with 5-10 minutes of something that previously brought you joy.",
          category: "Behavioral Health"
        },
        {
          type: "tip",
          title: "The 3-3-3 Grounding Technique",
          content: "Name 3 things you can see, 3 sounds you can hear, and move 3 parts of your body. This helps anchor you in the present moment.",
          category: "Mindfulness"
        }
      );
    }

    if (keywords.includes("stress")) {
      suggestions.push(
        {
          type: "exercise",
          title: "Progressive Muscle Relaxation",
          content: "Tense and release each muscle group for 5 seconds, starting from your toes and working up to your head.",
          category: "Relaxation"
        },
        {
          type: "tip",
          title: "Time Blocking for Stress Management",
          content: "Schedule specific times for work, rest, and self-care. Having structure can reduce feelings of overwhelm.",
          category: "Organization"
        }
      );
    }

    if (keywords.includes("relationship")) {
      suggestions.push(
        {
          type: "exercise",
          title: "I-Statement Practice",
          content: "Practice expressing feelings using 'I feel...' instead of 'You always...' to improve communication.",
          category: "Communication"
        },
        {
          type: "article",
          title: "Healthy Boundaries in Relationships",
          content: "Boundaries are not walls; they are guidelines that help you maintain your well-being while staying connected.",
          category: "Relationships"
        }
      );
    }

    if (suggestions.length < 3) {
      suggestions.push(
        {
          type: "exercise",
          title: "Daily Gratitude Practice",
          content: "Write down 3 things you're grateful for each day. This helps rewire your brain to notice positive experiences.",
          category: "Mindfulness"
        },
        {
          type: "tip",
          title: "Self-Compassion Break",
          content: "When struggling, place your hand on your heart and say: 'This is a moment of suffering. Suffering is part of life. May I be kind to myself.'",
          category: "Self-Care"
        }
      );
    }

    return suggestions;
  }, []);

  const generateAISummary = useCallback((struggle: string): string => {
    const keywords = struggle.toLowerCase();
    
    if (keywords.includes("anxiety")) {
      return "Your experience with anxiety is valid and treatable. Anxiety often stems from our brain's attempt to protect us, but sometimes this protection becomes overwhelming. The resources below focus on grounding techniques, breathing exercises, and cognitive strategies to help you regain a sense of control and calm.";
    }
    
    if (keywords.includes("depression")) {
      return "Depression can make everything feel heavy and difficult, but you've taken an important step by seeking support. The suggestions below emphasize small, manageable actions that can help lift your mood gradually. Remember that healing is not linear, and every small step counts.";
    }
    
    if (keywords.includes("stress")) {
      return "Stress is your body's response to demands and changes in your life. While some stress is normal, chronic stress can impact your well-being. The resources provided focus on stress management techniques, boundary setting, and ways to build resilience in your daily life.";
    }
    
    if (keywords.includes("relationship")) {
      return "Relationship challenges are among the most common reasons people seek support. Healthy relationships require communication, boundaries, and mutual respect. The tools below can help you navigate conflicts, express your needs, and build stronger connections.";
    }
    
    return "Thank you for sharing your experience. Mental health challenges are common and treatable. The personalized resources below are designed to provide you with practical tools and supportive insights. Remember that seeking help is a sign of strength, not weakness.";
  }, []);

  const handleGenerate = async () => {
    if (!userInput.trim()) return;

    setIsGenerating(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    const resource: GeneratedResource = {
      id: Date.now().toString(),
      timestamp: new Date(),
      userStruggle: userInput,
      aiSummary: generateAISummary(userInput),
      suggestions: generateSuggestions(userInput),
      affirmations: generateAffirmations(userInput),
      downloadableContent: createDownloadableContent(userInput)
    };

    setGeneratedResource(resource);
    setIsGenerating(false);
  };

  const createDownloadableContent = (struggle: string): string => {
    const affirmations = generateAffirmations(struggle);
    const suggestions = generateSuggestions(struggle);
    const summary = generateAISummary(struggle);

    return `
PERSONALIZED MENTAL HEALTH RESOURCE GUIDE
Generated on: ${new Date().toLocaleDateString()}

YOUR SITUATION:
${struggle}

AI SUMMARY:
${summary}

DAILY AFFIRMATIONS:
${affirmations.map((affirmation, index) => `${index + 1}. ${affirmation}`).join('\n')}

RECOMMENDED STRATEGIES:
${suggestions.map((suggestion, index) => `
${index + 1}. ${suggestion.title} (${suggestion.category})
   ${suggestion.content}
`).join('\n')}

NEXT STEPS:
• Practice one affirmation daily
• Try one recommended strategy this week
• Consider scheduling a therapy appointment for additional support
• Keep this resource handy for difficult moments

Remember: Healing is a journey, not a destination. Be patient and kind with yourself.

---
Generated by A Healthier You Counseling Center
For professional support: (866) 227-2708
    `.trim();
  };

  const handleExport = (format: "pdf" | "email" | "print") => {
    if (!generatedResource) return;

    switch (format) {
      case "pdf":
        downloadAsPDF();
        break;
      case "email":
        emailResource();
        break;
      case "print":
        printResource();
        break;
    }
  };

  const downloadAsPDF = () => {
    const content = generatedResource?.downloadableContent || "";
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mental-health-resource-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const emailResource = () => {
    if (!userEmail.trim()) {
      alert("Please enter your email address to receive the resource.");
      return;
    }

    const subject = "Your Personalized Mental Health Resource Guide";
    const body = encodeURIComponent(generatedResource?.downloadableContent || "");
    const mailtoLink = `mailto:${userEmail}?subject=${subject}&body=${body}`;
    
    window.open(mailtoLink);
  };

  const printResource = () => {
    const content = generatedResource?.downloadableContent || "";
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Mental Health Resource Guide</title>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; margin: 40px; }
              h1 { color: #4a5568; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
              pre { white-space: pre-wrap; font-family: inherit; }
            </style>
          </head>
          <body>
            <h1>Personalized Mental Health Resource Guide</h1>
            <pre>${content}</pre>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-sage-600" />
            Smart Resource Creator
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Describe what you're going through, and I'll create personalized resources, affirmations, and coping strategies just for you.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="struggle">What are you struggling with right now?</Label>
            <Textarea
              id="struggle"
              placeholder="Share what's on your mind... (e.g., 'I've been feeling anxious about work and having trouble sleeping')"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="min-h-[120px] mt-2"
            />
          </div>

          <div>
            <Label htmlFor="email">Email (optional - for sending resources)</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              className="mt-2"
            />
          </div>

          <Button 
            onClick={handleGenerate}
            disabled={!userInput.trim() || isGenerating}
            className="w-full"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Creating Your Resources...
              </>
            ) : (
              <>
                <Heart className="h-4 w-4 mr-2" />
                Generate Personalized Resources
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {generatedResource && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Summary & Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {generatedResource.aiSummary}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-500" />
                Your Daily Affirmations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {generatedResource.affirmations.map((affirmation, index) => (
                  <div key={index} className="p-4 bg-sage-50 rounded-lg border-l-4 border-sage-500">
                    <p className="font-medium text-sage-800">{affirmation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommended Strategies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {generatedResource.suggestions.map((suggestion, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{suggestion.title}</h4>
                      <Badge variant="secondary">{suggestion.category}</Badge>
                    </div>
                    <p className="text-muted-foreground">{suggestion.content}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Export Your Resources
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Save or share your personalized resource guide
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  onClick={() => handleExport("pdf")}
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download as File
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => handleExport("email")}
                  disabled={!userEmail.trim()}
                  className="flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  Email to Myself
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => handleExport("print")}
                  className="flex items-center gap-2"
                >
                  <Printer className="h-4 w-4" />
                  Print Resource
                </Button>
              </div>
              
              {!userEmail.trim() && (
                <p className="text-xs text-muted-foreground mt-2">
                  Enter your email above to enable email export
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <h4 className="font-semibold text-blue-900">Need Additional Support?</h4>
                <p className="text-sm text-blue-700">
                  These resources are a starting point. For personalized therapy and ongoing support, 
                  consider scheduling an appointment.
                </p>
                <Button className="mt-3">
                  Schedule a Consultation
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
