
import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Phone, MessageCircle, ExternalLink, Shield } from "lucide-react";

interface RiskPhrase {
  phrase: string;
  severity: "high" | "medium" | "low";
  category: "suicide" | "self-harm" | "hopelessness" | "crisis";
}

interface CrisisResource {
  name: string;
  number: string;
  description: string;
  available: string;
  type: "call" | "text" | "chat" | "website";
}

const riskPhrases: RiskPhrase[] = [
  // High severity - immediate intervention
  { phrase: "want to kill myself", severity: "high", category: "suicide" },
  { phrase: "going to end it", severity: "high", category: "suicide" },
  { phrase: "better off dead", severity: "high", category: "suicide" },
  { phrase: "can't go on", severity: "high", category: "suicide" },
  { phrase: "end it all", severity: "high", category: "suicide" },
  { phrase: "no point in living", severity: "high", category: "suicide" },
  { phrase: "want to die", severity: "high", category: "suicide" },
  { phrase: "kill myself", severity: "high", category: "suicide" },
  { phrase: "suicide", severity: "high", category: "suicide" },
  
  // Medium severity - significant concern
  { phrase: "want to give up", severity: "medium", category: "hopelessness" },
  { phrase: "hurt myself", severity: "medium", category: "self-harm" },
  { phrase: "can't take it anymore", severity: "medium", category: "crisis" },
  { phrase: "no hope", severity: "medium", category: "hopelessness" },
  { phrase: "hopeless", severity: "medium", category: "hopelessness" },
  { phrase: "worthless", severity: "medium", category: "hopelessness" },
  { phrase: "nothing matters", severity: "medium", category: "hopelessness" },
  { phrase: "give up", severity: "medium", category: "hopelessness" },
  
  // Low severity - monitoring needed
  { phrase: "overwhelmed", severity: "low", category: "crisis" },
  { phrase: "can't cope", severity: "low", category: "crisis" },
  { phrase: "falling apart", severity: "low", category: "crisis" },
  { phrase: "breaking down", severity: "low", category: "crisis" }
];

const crisisResources: CrisisResource[] = [
  {
    name: "988 Suicide & Crisis Lifeline",
    number: "988",
    description: "Free and confidential emotional support 24/7",
    available: "24/7",
    type: "call"
  },
  {
    name: "Crisis Text Line",
    number: "741741",
    description: "Text HOME for crisis support via text message",
    available: "24/7",
    type: "text"
  },
  {
    name: "National Suicide Prevention Lifeline",
    number: "1-800-273-8255",
    description: "National network of local crisis centers",
    available: "24/7",
    type: "call"
  },
  {
    name: "SAMHSA National Helpline",
    number: "1-800-662-4357",
    description: "Treatment referral and information service",
    available: "24/7",
    type: "call"
  },
  {
    name: "Crisis Chat",
    number: "suicidepreventionlifeline.org/chat",
    description: "Online chat with crisis counselors",
    available: "24/7",
    type: "chat"
  }
];

export default function RiskPhraseDetection() {
  const [inputText, setInputText] = useState("");
  const [detectedRisks, setDetectedRisks] = useState<RiskPhrase[]>([]);
  const [showCrisisIntervention, setShowCrisisIntervention] = useState(false);
  const [highestSeverity, setHighestSeverity] = useState<"high" | "medium" | "low" | null>(null);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const alertShownRef = useRef(false);

  const analyzeText = useCallback((text: string) => {
    const lowerText = text.toLowerCase();
    const detected: RiskPhrase[] = [];
    let maxSeverity: "high" | "medium" | "low" | null = null;

    riskPhrases.forEach(riskPhrase => {
      if (lowerText.includes(riskPhrase.phrase.toLowerCase())) {
        detected.push(riskPhrase);
        
        // Update max severity
        if (!maxSeverity || getSeverityWeight(riskPhrase.severity) > getSeverityWeight(maxSeverity)) {
          maxSeverity = riskPhrase.severity;
        }
      }
    });

    setDetectedRisks(detected);
    setHighestSeverity(maxSeverity);
  }, []);

  useEffect(() => {
    if (isMonitoring && inputText.trim()) {
      analyzeText(inputText);
    } else {
      setDetectedRisks([]);
      setHighestSeverity(null);
    }
  }, [inputText, isMonitoring, analyzeText]);

  useEffect(() => {
    if (highestSeverity === "high" && !alertShownRef.current) {
      setShowCrisisIntervention(true);
      alertShownRef.current = true;
      
      // Reset the alert flag after a delay to allow re-triggering
      setTimeout(() => {
        alertShownRef.current = false;
      }, 5000);
    }
  }, [highestSeverity]);

  const getSeverityWeight = (severity: "high" | "medium" | "low"): number => {
    switch (severity) {
      case "high": return 3;
      case "medium": return 2;
      case "low": return 1;
      default: return 0;
    }
  };

  const getSeverityColor = (severity: "high" | "medium" | "low"): string => {
    switch (severity) {
      case "high": return "bg-red-100 text-red-800 border-red-200";
      case "medium": return "bg-orange-100 text-orange-800 border-orange-200";
      case "low": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "suicide": return "🆘";
      case "self-harm": return "⚠️";
      case "hopelessness": return "💔";
      case "crisis": return "🚨";
      default: return "⚠️";
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "call": return <Phone className="w-4 h-4" />;
      case "text": return <MessageCircle className="w-4 h-4" />;
      case "chat": return <MessageCircle className="w-4 h-4" />;
      case "website": return <ExternalLink className="w-4 h-4" />;
      default: return <Phone className="w-4 h-4" />;
    }
  };

  const callResource = (number: string) => {
    if (number.startsWith("http") || number.includes(".")) {
      window.open(number.startsWith("http") ? number : `https://${number}`, "_blank");
    } else {
      window.open(`tel:${number}`, "_self");
    }
  };

  const dismissCrisisIntervention = () => {
    setShowCrisisIntervention(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Crisis Intervention Modal */}
      {showCrisisIntervention && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl border-red-300 bg-red-50">
            <CardHeader className="bg-red-100 border-b border-red-200">
              <CardTitle className="flex items-center gap-2 text-red-800">
                <AlertTriangle className="w-6 h-6" />
                Crisis Support Available
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-red-200">
                  <h3 className="font-semibold text-red-800 mb-2">You're Not Alone</h3>
                  <p className="text-red-700 text-sm">
                    If you're having thoughts of suicide or self-harm, please reach out for help immediately. 
                    There are people who want to support you through this difficult time.
                  </p>
                </div>

                <div className="grid gap-3">
                  <h4 className="font-semibold text-red-800">Immediate Help Available:</h4>
                  {crisisResources.slice(0, 3).map((resource, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-red-200">
                      <div className="flex items-center gap-3">
                        {getResourceIcon(resource.type)}
                        <div>
                          <div className="font-medium text-red-800">{resource.name}</div>
                          <div className="text-sm text-red-600">{resource.description}</div>
                        </div>
                      </div>
                      <Button
                        onClick={() => callResource(resource.number)}
                        className="bg-red-600 hover:bg-red-700 text-white"
                        size="sm"
                      >
                        {resource.type === "call" ? "Call" : resource.type === "text" ? "Text" : "Chat"}
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => callResource("988")}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call 988 Now
                  </Button>
                  <Button
                    onClick={dismissCrisisIntervention}
                    variant="outline"
                    className="border-red-300 text-red-700 hover:bg-red-50"
                  >
                    I'm Safe For Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-sage-600" />
              Crisis Detection & Safety Net
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant={isMonitoring ? "default" : "secondary"}>
                {isMonitoring ? "Monitoring Active" : "Monitoring Paused"}
              </Badge>
              <Button
                onClick={() => setIsMonitoring(!isMonitoring)}
                variant="outline"
                size="sm"
              >
                {isMonitoring ? "Pause" : "Resume"}
              </Button>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            This tool monitors text for crisis language and provides immediate access to support resources.
          </p>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Text Analysis</CardTitle>
          <p className="text-sm text-gray-600">
            Type or paste text to analyze for crisis indicators. This is a demonstration of how crisis detection works.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type something to analyze for crisis language..."
              className="w-full"
            />
          </div>

          {detectedRisks.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span className="font-semibold">Crisis Language Detected</span>
                {highestSeverity && (
                  <Badge className={getSeverityColor(highestSeverity)}>
                    {highestSeverity.toUpperCase()} RISK
                  </Badge>
                )}
              </div>

              <div className="grid gap-2">
                {detectedRisks.map((risk, index) => (
                  <div key={index} className={`p-3 rounded-lg border ${getSeverityColor(risk.severity)}`}>
                    <div className="flex items-center gap-2">
                      <span>{getCategoryIcon(risk.category)}</span>
                      <span className="font-medium">"{risk.phrase}"</span>
                      <Badge variant="outline" className="text-xs capitalize">
                        {risk.category}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>

              {highestSeverity === "high" && (
                <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-red-700 font-semibold mb-2">
                    <AlertTriangle className="w-5 h-5" />
                    Immediate Support Recommended
                  </div>
                  <p className="text-red-700 text-sm mb-3">
                    High-risk language detected. Please consider reaching out for immediate support.
                  </p>
                  <Button
                    onClick={() => setShowCrisisIntervention(true)}
                    className="bg-red-600 hover:bg-red-700 text-white"
                    size="sm"
                  >
                    Get Help Now
                  </Button>
                </div>
              )}
            </div>
          )}

          {isMonitoring && inputText && detectedRisks.length === 0 && (
            <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
              <div className="flex items-center gap-2 text-green-700">
                <Shield className="w-4 h-4" />
                <span className="text-sm">No crisis language detected</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Crisis Resources</CardTitle>
          <p className="text-sm text-gray-600">
            These resources are always available if you or someone you know needs support.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {crisisResources.map((resource, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  {getResourceIcon(resource.type)}
                  <div>
                    <div className="font-medium">{resource.name}</div>
                    <div className="text-sm text-gray-600">{resource.description}</div>
                    <div className="text-xs text-gray-500">Available: {resource.available}</div>
                  </div>
                </div>
                <Button
                  onClick={() => callResource(resource.number)}
                  variant="outline"
                  size="sm"
                >
                  {resource.type === "call" ? "Call" : resource.type === "text" ? "Text" : "Visit"}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-6">
          <h3 className="font-semibold mb-2 text-blue-800">How This Works</h3>
          <div className="text-sm text-blue-700 space-y-2">
            <p>
              • This system monitors text input for phrases that may indicate crisis or suicidal ideation
            </p>
            <p>
              • When high-risk language is detected, immediate crisis resources are presented
            </p>
            <p>
              • The system is designed to interrupt harmful thought patterns and provide immediate help
            </p>
            <p>
              • All analysis happens locally - no text is stored or transmitted
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
