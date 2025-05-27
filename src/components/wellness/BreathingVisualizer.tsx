
import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Wind, Play, Pause, RotateCcw, Volume2, VolumeX } from "lucide-react";

interface BreathingPattern {
  id: string;
  name: string;
  description: string;
  inhale: number;
  hold: number;
  exhale: number;
  holdEmpty?: number;
  cycles: number;
}

interface BodyScanStep {
  id: string;
  bodyPart: string;
  instruction: string;
  duration: number;
}

const breathingPatterns: BreathingPattern[] = [
  {
    id: "4-7-8",
    name: "4-7-8 Breathing",
    description: "Calming technique for anxiety and sleep",
    inhale: 4,
    hold: 7,
    exhale: 8,
    cycles: 4
  },
  {
    id: "box",
    name: "Box Breathing",
    description: "Equal timing for focus and balance",
    inhale: 4,
    hold: 4,
    exhale: 4,
    holdEmpty: 4,
    cycles: 6
  },
  {
    id: "coherent",
    name: "Coherent Breathing",
    description: "5-second rhythm for heart rate variability",
    inhale: 5,
    hold: 0,
    exhale: 5,
    cycles: 10
  },
  {
    id: "energizing",
    name: "Energizing Breath",
    description: "Quick technique to boost energy",
    inhale: 3,
    hold: 2,
    exhale: 3,
    cycles: 8
  }
];

const bodyScanSteps: BodyScanStep[] = [
  { id: "feet", bodyPart: "Feet and Toes", instruction: "Notice any sensations in your feet and toes. Allow them to relax completely.", duration: 30 },
  { id: "legs", bodyPart: "Legs", instruction: "Feel your calves, knees, and thighs. Let any tension melt away.", duration: 30 },
  { id: "hips", bodyPart: "Hips and Pelvis", instruction: "Bring awareness to your hips and pelvis. Release any holding or tightness.", duration: 25 },
  { id: "abdomen", bodyPart: "Abdomen", instruction: "Notice your belly rising and falling with each breath. Let it soften.", duration: 25 },
  { id: "chest", bodyPart: "Chest and Heart", instruction: "Feel your chest expanding and contracting. Allow your heart space to open.", duration: 30 },
  { id: "arms", bodyPart: "Arms and Hands", instruction: "Scan your shoulders, arms, and hands. Let them become heavy and relaxed.", duration: 30 },
  { id: "neck", bodyPart: "Neck and Throat", instruction: "Gently release tension in your neck and throat area.", duration: 20 },
  { id: "face", bodyPart: "Face and Head", instruction: "Relax your jaw, eyes, and forehead. Let your whole face soften.", duration: 25 },
  { id: "whole", bodyPart: "Whole Body", instruction: "Take a moment to feel your entire body as one unified, relaxed whole.", duration: 35 }
];

export default function BreathingVisualizer() {
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern>(breathingPatterns[0]);
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<"inhale" | "hold" | "exhale" | "holdEmpty">("inhale");
  const [phaseTime, setPhaseTime] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(0);
  const [mode, setMode] = useState<"breathing" | "bodyscan">("breathing");
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [volume, setVolume] = useState([70]);
  const [breathingSpeed, setBreathingSpeed] = useState([1]);
  
  // Body scan state
  const [currentScanStep, setCurrentScanStep] = useState(0);
  const [scanTime, setScanTime] = useState(0);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const getCurrentPhaseDuration = useCallback(() => {
    switch (currentPhase) {
      case "inhale": return selectedPattern.inhale;
      case "hold": return selectedPattern.hold;
      case "exhale": return selectedPattern.exhale;
      case "holdEmpty": return selectedPattern.holdEmpty || 0;
      default: return 0;
    }
  }, [currentPhase, selectedPattern]);

  const speakPhase = useCallback((phase: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;
    
    const utterance = new SpeechSynthesisUtterance();
    utterance.volume = volume[0] / 100;
    utterance.rate = 0.8;
    
    switch (phase) {
      case "inhale":
        utterance.text = "Breathe in";
        break;
      case "hold":
        utterance.text = "Hold";
        break;
      case "exhale":
        utterance.text = "Breathe out";
        break;
      case "complete":
        utterance.text = "Breathing exercise complete";
        break;
    }
    
    window.speechSynthesis.speak(utterance);
  }, [voiceEnabled, volume]);

  const speakInstruction = useCallback((instruction: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;
    
    const utterance = new SpeechSynthesisUtterance(instruction);
    utterance.volume = volume[0] / 100;
    utterance.rate = 0.7;
    window.speechSynthesis.speak(utterance);
  }, [voiceEnabled, volume]);

  const completeCycle = useCallback(() => {
    setCurrentCycle(prev => {
      const newCycle = prev + 1;
      if (newCycle >= selectedPattern.cycles) {
        setIsActive(false);
        if (voiceEnabled) speakPhase("complete");
        return 0;
      } else {
        setCurrentPhase("inhale");
        if (voiceEnabled) speakPhase("inhale");
        return newCycle;
      }
    });
  }, [selectedPattern.cycles, voiceEnabled, speakPhase]);

  const moveToNextPhase = useCallback(() => {
    switch (currentPhase) {
      case "inhale":
        if (selectedPattern.hold > 0) {
          setCurrentPhase("hold");
          if (voiceEnabled) speakPhase("hold");
        } else {
          setCurrentPhase("exhale");
          if (voiceEnabled) speakPhase("exhale");
        }
        break;
      case "hold":
        setCurrentPhase("exhale");
        if (voiceEnabled) speakPhase("exhale");
        break;
      case "exhale":
        if (selectedPattern.holdEmpty && selectedPattern.holdEmpty > 0) {
          setCurrentPhase("holdEmpty");
          if (voiceEnabled) speakPhase("hold");
        } else {
          completeCycle();
        }
        break;
      case "holdEmpty":
        completeCycle();
        break;
    }
  }, [currentPhase, selectedPattern, voiceEnabled, speakPhase, completeCycle]);

  const updateBreathingPhase = useCallback(() => {
    const speed = breathingSpeed[0];
    const increment = 0.1 / speed;
    
    setPhaseTime(prev => {
      const newTime = prev + increment;
      const currentPhaseDuration = getCurrentPhaseDuration();
      
      if (newTime >= currentPhaseDuration) {
        moveToNextPhase();
        return 0;
      }
      return newTime;
    });
  }, [breathingSpeed, getCurrentPhaseDuration, moveToNextPhase]);

  const updateBodyScan = useCallback(() => {
    setScanTime(prev => {
      const newTime = prev + 0.1;
      const currentStep = bodyScanSteps[currentScanStep];
      
      if (newTime >= currentStep.duration) {
        if (currentScanStep < bodyScanSteps.length - 1) {
          setCurrentScanStep(prev => prev + 1);
          speakInstruction(bodyScanSteps[currentScanStep + 1].instruction);
          return 0;
        } else {
          setIsActive(false);
          return 0;
        }
      }
      return newTime;
    });
  }, [currentScanStep, speakInstruction]);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        if (mode === "breathing") {
          updateBreathingPhase();
        } else {
          updateBodyScan();
        }
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, mode, updateBreathingPhase, updateBodyScan]);

  const startSession = () => {
    setIsActive(true);
    setCurrentCycle(0);
    setPhaseTime(0);
    setCurrentScanStep(0);
    setScanTime(0);
    
    if (mode === "breathing") {
      setCurrentPhase("inhale");
      if (voiceEnabled) speakPhase("inhale");
    } else {
      if (voiceEnabled) speakInstruction(bodyScanSteps[0].instruction);
    }
  };

  const pauseSession = () => {
    setIsActive(false);
  };

  const resetSession = () => {
    setIsActive(false);
    setCurrentCycle(0);
    setPhaseTime(0);
    setCurrentPhase("inhale");
    setCurrentScanStep(0);
    setScanTime(0);
  };

  const getCircleScale = () => {
    if (mode !== "breathing") return 1;
    
    const progress = phaseTime / getCurrentPhaseDuration();
    
    switch (currentPhase) {
      case "inhale":
        return 0.5 + (progress * 0.5); // Scale from 0.5 to 1
      case "hold":
        return 1; // Stay at full size
      case "exhale":
        return 1 - (progress * 0.5); // Scale from 1 to 0.5
      case "holdEmpty":
        return 0.5; // Stay at small size
      default:
        return 0.5;
    }
  };

  const getPhaseColor = () => {
    switch (currentPhase) {
      case "inhale": return "#10b981"; // Green
      case "hold": return "#f59e0b"; // Amber
      case "exhale": return "#3b82f6"; // Blue
      case "holdEmpty": return "#6b7280"; // Gray
      default: return "#10b981";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="w-6 h-6 text-sage-600" />
            Breathing & Body Scan Visualizer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-4 flex-wrap">
            <div className="flex items-center space-x-2">
              <Switch
                id="mode"
                checked={mode === "bodyscan"}
                onCheckedChange={(checked) => setMode(checked ? "bodyscan" : "breathing")}
              />
              <Label htmlFor="mode">Body Scan Mode</Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch
                id="voice"
                checked={voiceEnabled}
                onCheckedChange={setVoiceEnabled}
              />
              <Label htmlFor="voice">Voice Guidance</Label>
              {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </div>
          </div>

          {mode === "breathing" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">Breathing Pattern</Label>
                <Select value={selectedPattern.id} onValueChange={(value) => {
                  const pattern = breathingPatterns.find(p => p.id === value);
                  if (pattern) setSelectedPattern(pattern);
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {breathingPatterns.map(pattern => (
                      <SelectItem key={pattern.id} value={pattern.id}>
                        {pattern.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-600 mt-1">{selectedPattern.description}</p>
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Speed: {breathingSpeed[0]}x</Label>
                <Slider
                  value={breathingSpeed}
                  onValueChange={setBreathingSpeed}
                  min={0.5}
                  max={2}
                  step={0.1}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {voiceEnabled && (
            <div>
              <Label className="text-sm font-medium mb-2 block">Voice Volume: {volume[0]}%</Label>
              <Slider
                value={volume}
                onValueChange={setVolume}
                min={0}
                max={100}
                step={5}
                className="w-full"
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-8">
          <div className="flex flex-col items-center space-y-8">
            {mode === "breathing" ? (
              <>
                <div className="relative w-64 h-64 flex items-center justify-center">
                  <div
                    className="w-48 h-48 rounded-full border-4 transition-all duration-100 ease-in-out flex items-center justify-center"
                    style={{
                      transform: `scale(${getCircleScale()})`,
                      borderColor: getPhaseColor(),
                      backgroundColor: `${getPhaseColor()}20`
                    }}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold capitalize" style={{ color: getPhaseColor() }}>
                        {currentPhase === "holdEmpty" ? "Hold" : currentPhase}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {Math.ceil(getCurrentPhaseDuration() - phaseTime)}s
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <div className="text-lg font-semibold">{selectedPattern.name}</div>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>Cycle: {currentCycle + 1}/{selectedPattern.cycles}</span>
                    <span>•</span>
                    <span>Inhale: {selectedPattern.inhale}s</span>
                    {selectedPattern.hold > 0 && (
                      <>
                        <span>•</span>
                        <span>Hold: {selectedPattern.hold}s</span>
                      </>
                    )}
                    <span>•</span>
                    <span>Exhale: {selectedPattern.exhale}s</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="w-64 h-64 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-sage-100 to-sage-200 border-4 border-sage-300 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="text-lg font-bold text-sage-800 mb-2">
                        {bodyScanSteps[currentScanStep]?.bodyPart}
                      </div>
                      <div className="text-sm text-sage-600">
                        {Math.ceil((bodyScanSteps[currentScanStep]?.duration || 0) - scanTime)}s remaining
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center max-w-md">
                  <div className="text-lg font-semibold mb-2">Body Scan Meditation</div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {bodyScanSteps[currentScanStep]?.instruction}
                  </p>
                  <div className="mt-4">
                    <Badge variant="outline">
                      Step {currentScanStep + 1} of {bodyScanSteps.length}
                    </Badge>
                  </div>
                </div>
              </>
            )}

            <div className="flex gap-3">
              {!isActive ? (
                <Button onClick={startSession} className="bg-sage-600 hover:bg-sage-700">
                  <Play className="w-4 h-4 mr-2" />
                  Start
                </Button>
              ) : (
                <Button onClick={pauseSession} variant="outline">
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </Button>
              )}
              
              <Button onClick={resetSession} variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {mode === "breathing" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Breathing Pattern Guide</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {breathingPatterns.map(pattern => (
                <div
                  key={pattern.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    selectedPattern.id === pattern.id
                      ? "border-sage-300 bg-sage-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedPattern(pattern)}
                >
                  <h4 className="font-semibold">{pattern.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{pattern.description}</p>
                  <div className="text-xs text-gray-500">
                    Pattern: {pattern.inhale}-{pattern.hold}-{pattern.exhale}
                    {pattern.holdEmpty ? `-${pattern.holdEmpty}` : ""} • {pattern.cycles} cycles
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
