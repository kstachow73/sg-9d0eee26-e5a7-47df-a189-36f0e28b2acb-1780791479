
import { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { 
  Heart, 
  Smile, 
  Frown, 
  Meh, 
  TrendingUp,
  Calendar as CalendarIcon,
  Save,
  Eye,
  BarChart3,
  AlertTriangle
} from "lucide-react";

interface MoodEntry {
  id: string;
  date: Date;
  mood: "very-happy" | "happy" | "neutral" | "sad" | "very-sad";
  energy: number;
  anxiety: number;
  notes: string;
  tags: string[];
}

interface MoodJournalProps {
  onEntryAdd?: (entry: MoodEntry) => void;
  onPatternDetected?: (pattern: string) => void;
}

const MOOD_OPTIONS = [
  { value: "very-happy", label: "Very Happy", icon: <Smile className="h-6 w-6" />, color: "text-green-600" },
  { value: "happy", label: "Happy", icon: <Smile className="h-5 w-5" />, color: "text-green-500" },
  { value: "neutral", label: "Neutral", icon: <Meh className="h-5 w-5" />, color: "text-yellow-500" },
  { value: "sad", label: "Sad", icon: <Frown className="h-5 w-5" />, color: "text-orange-500" },
  { value: "very-sad", label: "Very Sad", icon: <Frown className="h-6 w-6" />, color: "text-red-500" }
];

// Input sanitization utility
const sanitizeInput = (input: string): string => {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, 1000); // Limit length
};

export default function MoodJournal({ onEntryAdd, onPatternDetected }: MoodJournalProps) {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentMood, setCurrentMood] = useState<MoodEntry["mood"] | null>(null);
  const [energyLevel, setEnergyLevel] = useState(5);
  const [anxietyLevel, setAnxietyLevel] = useState(5);
  const [notes, setNotes] = useState("");
  const [tags, setTags] = useState("");
  const [viewMode, setViewMode] = useState<"entry" | "calendar" | "insights">("entry");
  const [hasAgreed, setHasAgreed] = useState(false);

  const saveEntry = useCallback(() => {
    if (!currentMood || !hasAgreed) return;

    const sanitizedNotes = sanitizeInput(notes);
    const sanitizedTags = tags.split(",").map(tag => sanitizeInput(tag)).filter(Boolean);

    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: selectedDate,
      mood: currentMood,
      energy: energyLevel,
      anxiety: anxietyLevel,
      notes: sanitizedNotes,
      tags: sanitizedTags
    };

    setEntries(prev => [...prev, newEntry]);
    onEntryAdd?.(newEntry);

    setCurrentMood(null);
    setEnergyLevel(5);
    setAnxietyLevel(5);
    setNotes("");
    setTags("");
  }, [currentMood, selectedDate, energyLevel, anxietyLevel, notes, tags, onEntryAdd, hasAgreed]);

  const getMoodColor = useCallback((mood: MoodEntry["mood"]) => {
    const option = MOOD_OPTIONS.find(opt => opt.value === mood);
    return option?.color || "text-gray-500";
  }, []);

  const getMoodIcon = useCallback((mood: MoodEntry["mood"]) => {
    const option = MOOD_OPTIONS.find(opt => opt.value === mood);
    return option?.icon || <Meh className="h-5 w-5" />;
  }, []);

  const getWeeklyAverage = useCallback(() => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const recentEntries = entries.filter(entry => entry.date >= weekAgo);
    if (recentEntries.length === 0) return null;

    const moodValues = { "very-sad": 1, "sad": 2, "neutral": 3, "happy": 4, "very-happy": 5 };
    const avgMood = recentEntries.reduce((sum, entry) => sum + moodValues[entry.mood], 0) / recentEntries.length;
    const avgEnergy = recentEntries.reduce((sum, entry) => sum + entry.energy, 0) / recentEntries.length;
    const avgAnxiety = recentEntries.reduce((sum, entry) => sum + entry.anxiety, 0) / recentEntries.length;

    return { mood: avgMood, energy: avgEnergy, anxiety: avgAnxiety };
  }, [entries]);

  const detectPatterns = useCallback(() => {
    const weeklyAvg = getWeeklyAverage();
    if (!weeklyAvg) return [];

    const patterns = [];
    if (weeklyAvg.mood < 2.5) patterns.push("Low mood trend detected");
    if (weeklyAvg.energy < 3) patterns.push("Low energy pattern");
    if (weeklyAvg.anxiety > 7) patterns.push("High anxiety levels");
    
    return patterns;
  }, [getWeeklyAverage]);

  const tagCounts = useMemo(() => {
    return entries.reduce((acc, entry) => {
      entry.tags.forEach(tag => {
        acc[tag] = (acc[tag] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>);
  }, [entries]);

  const sortedTags = useMemo(() => {
    return Object.entries(tagCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10);
  }, [tagCounts]);

  const recentEntries = useMemo(() => {
    return entries.slice(-5).reverse();
  }, [entries]);

  useEffect(() => {
    const patterns = detectPatterns();
    patterns.forEach(pattern => onPatternDetected?.(pattern));
  }, [detectPatterns, onPatternDetected]);

  // Legal compliance disclaimer
  if (!hasAgreed) {
    return (
      <div className="space-y-6">
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-800">
              <AlertTriangle className="h-5 w-5" />
              Important Disclaimer
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-amber-800 space-y-3">
              <p><strong>This is not a substitute for professional medical advice, diagnosis, or treatment.</strong></p>
              
              <p>This mood tracking tool is designed for educational and self-awareness purposes only. It should not be used as a replacement for professional mental health care.</p>
              
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>If you are experiencing thoughts of self-harm or suicide, please contact emergency services (911) or the National Suicide Prevention Lifeline (988) immediately.</li>
                <li>This tool does not provide medical advice or diagnosis</li>
                <li>Data entered is stored locally on your device only</li>
                <li>Always consult with a qualified mental health professional for personalized care</li>
              </ul>
              
              <p>By clicking "I Understand and Agree," you acknowledge that you have read and understood this disclaimer.</p>
            </div>
            
            <div className="flex gap-3">
              <Button 
                onClick={() => setHasAgreed(true)}
                className="bg-sage-600 hover:bg-sage-700"
              >
                I Understand and Agree
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.history.back()}
              >
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            Mood Journal
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant={viewMode === "entry" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("entry")}
            >
              New Entry
            </Button>
            <Button
              variant={viewMode === "calendar" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("calendar")}
            >
              <CalendarIcon className="h-4 w-4 mr-1" />
              Calendar
            </Button>
            <Button
              variant={viewMode === "insights" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("insights")}
            >
              <BarChart3 className="h-4 w-4 mr-1" />
              Insights
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {viewMode === "entry" && (
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-3 block">How are you feeling today?</label>
                <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Mood selection">
                  {MOOD_OPTIONS.map((option) => (
                    <Button
                      key={option.value}
                      variant={currentMood === option.value ? "default" : "outline"}
                      className="h-16 flex flex-col items-center gap-1"
                      onClick={() => setCurrentMood(option.value as MoodEntry["mood"])}
                      role="radio"
                      aria-checked={currentMood === option.value}
                      aria-label={`Select ${option.label} mood`}
                    >
                      <div className={option.color}>
                        {option.icon}
                      </div>
                      <span className="text-xs">{option.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="energy-slider" className="text-sm font-medium mb-2 block">
                    Energy Level: {energyLevel}/10
                  </label>
                  <input
                    id="energy-slider"
                    type="range"
                    min="1"
                    max="10"
                    value={energyLevel}
                    onChange={(e) => setEnergyLevel(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-sage-500"
                    aria-label={`Energy level: ${energyLevel} out of 10`}
                    aria-valuemin={1}
                    aria-valuemax={10}
                    aria-valuenow={energyLevel}
                  />
                </div>

                <div>
                  <label htmlFor="anxiety-slider" className="text-sm font-medium mb-2 block">
                    Anxiety Level: {anxietyLevel}/10
                  </label>
                  <input
                    id="anxiety-slider"
                    type="range"
                    min="1"
                    max="10"
                    value={anxietyLevel}
                    onChange={(e) => setAnxietyLevel(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-sage-500"
                    aria-label={`Anxiety level: ${anxietyLevel} out of 10`}
                    aria-valuemin={1}
                    aria-valuemax={10}
                    aria-valuenow={anxietyLevel}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="notes-textarea" className="text-sm font-medium mb-2 block">Notes</label>
                <Textarea
                  id="notes-textarea"
                  placeholder="How was your day? What influenced your mood?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  maxLength={1000}
                  aria-describedby="notes-help"
                />
                <p id="notes-help" className="text-xs text-gray-500 mt-1">
                  Share your thoughts about your day (max 1000 characters)
                </p>
              </div>

              <div>
                <label htmlFor="tags-input" className="text-sm font-medium mb-2 block">Tags (comma separated)</label>
                <Input
                  id="tags-input"
                  placeholder="work, family, exercise, sleep"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  maxLength={200}
                  aria-describedby="tags-help"
                />
                <p id="tags-help" className="text-xs text-gray-500 mt-1">
                  Add tags to categorize your mood entry
                </p>
              </div>

              <Button 
                onClick={saveEntry} 
                disabled={!currentMood}
                className="w-full"
                aria-describedby="save-help"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Entry
              </Button>
              {!currentMood && (
                <p id="save-help" className="text-xs text-gray-500 text-center">
                  Please select a mood to save your entry
                </p>
              )}
            </div>
          )}

          {viewMode === "calendar" && (
            <div className="space-y-4">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                className="rounded-md border"
                aria-label="Select date to view mood entries"
              />
              
              <div className="space-y-2">
                <h3 className="font-medium">Recent Entries</h3>
                {recentEntries.length === 0 ? (
                  <p className="text-gray-500 text-sm">No entries yet. Start by adding your first mood entry!</p>
                ) : (
                  recentEntries.map((entry) => (
                    <div key={entry.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className={getMoodColor(entry.mood)} aria-label={`Mood: ${entry.mood}`}>
                        {getMoodIcon(entry.mood)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">
                          {entry.date.toLocaleDateString()}
                        </p>
                        <p className="text-xs text-gray-600">
                          Energy: {entry.energy}/10 | Anxiety: {entry.anxiety}/10
                        </p>
                      </div>
                      <Button variant="ghost" size="sm" aria-label="View entry details">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {viewMode === "insights" && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                {(() => {
                  const weeklyAvg = getWeeklyAverage();
                  if (!weeklyAvg) return (
                    <div className="col-span-3">
                      <p className="text-gray-500 text-center">No data available yet. Add some mood entries to see insights!</p>
                    </div>
                  );
                  
                  return (
                    <>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-sm text-gray-600">Average Mood</p>
                          <p className="text-2xl font-bold" aria-label={`Average mood: ${weeklyAvg.mood.toFixed(1)} out of 5`}>
                            {weeklyAvg.mood.toFixed(1)}/5
                          </p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-sm text-gray-600">Average Energy</p>
                          <p className="text-2xl font-bold" aria-label={`Average energy: ${weeklyAvg.energy.toFixed(1)} out of 10`}>
                            {weeklyAvg.energy.toFixed(1)}/10
                          </p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-sm text-gray-600">Average Anxiety</p>
                          <p className="text-2xl font-bold" aria-label={`Average anxiety: ${weeklyAvg.anxiety.toFixed(1)} out of 10`}>
                            {weeklyAvg.anxiety.toFixed(1)}/10
                          </p>
                        </CardContent>
                      </Card>
                    </>
                  );
                })()}
              </div>

              <div>
                <h3 className="font-medium mb-3">Detected Patterns</h3>
                <div className="space-y-2">
                  {detectPatterns().map((pattern, index) => (
                    <Badge key={index} variant="outline" className="mr-2">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {pattern}
                    </Badge>
                  ))}
                  {detectPatterns().length === 0 && (
                    <p className="text-gray-500 text-sm">No significant patterns detected</p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-3">Most Common Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {sortedTags.length === 0 ? (
                    <p className="text-gray-500 text-sm">No tags added yet</p>
                  ) : (
                    sortedTags.map(([tag, count]) => (
                      <Badge key={tag} variant="secondary">
                        {tag} ({count})
                      </Badge>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
