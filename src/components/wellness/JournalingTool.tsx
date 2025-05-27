
import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Brain, Calendar, Search, Plus, Trash2, Sparkles } from "lucide-react";

interface JournalEntry {
  id: string;
  title: string;
  content: string;
  mood: string;
  tags: string[];
  date: Date;
  aiReflection?: string;
}

interface MoodOption {
  emoji: string;
  label: string;
  value: string;
}

const moodOptions: MoodOption[] = [
  { emoji: "😊", label: "Happy", value: "happy" },
  { emoji: "😌", label: "Calm", value: "calm" },
  { emoji: "😔", label: "Sad", value: "sad" },
  { emoji: "😰", label: "Anxious", value: "anxious" },
  { emoji: "😠", label: "Angry", value: "angry" },
  { emoji: "😴", label: "Tired", value: "tired" },
  { emoji: "🤔", label: "Thoughtful", value: "thoughtful" },
  { emoji: "😐", label: "Neutral", value: "neutral" }
];

const journalPrompts = [
  "What am I grateful for today?",
  "What challenged me today and how did I handle it?",
  "What emotions am I experiencing right now?",
  "What would I tell a friend going through what I'm experiencing?",
  "What patterns do I notice in my thoughts or behaviors?",
  "What small win can I celebrate today?",
  "What do I need more of in my life right now?",
  "How have I grown or changed recently?",
  "What boundaries do I need to set or maintain?",
  "What brings me peace and how can I incorporate more of it?"
];

export default function JournalingTool() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [currentEntry, setCurrentEntry] = useState({
    title: "",
    content: "",
    mood: "",
    tags: [] as string[],
    tagInput: ""
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [aiReflectionEnabled, setAiReflectionEnabled] = useState(false);
  const [isGeneratingReflection, setIsGeneratingReflection] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState("");

  useEffect(() => {
    const savedEntries = localStorage.getItem("journal-entries");
    if (savedEntries) {
      const parsed = JSON.parse(savedEntries);
      setEntries(parsed.map((entry: any) => ({
        ...entry,
        date: new Date(entry.date)
      })));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("journal-entries", JSON.stringify(entries));
  }, [entries]);

  const generateAIReflection = useCallback(async (content: string): Promise<string> => {
    setIsGeneratingReflection(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const reflections = [
      "I notice themes of growth and resilience in your writing. You're showing great self-awareness in recognizing your emotional patterns.",
      "Your entry reveals strength in facing challenges. Consider how these experiences are building your emotional intelligence.",
      "There's a beautiful vulnerability in your words. This kind of honest self-reflection is a powerful tool for healing and growth.",
      "I can sense both struggle and hope in your writing. Remember that difficult emotions are temporary and part of the human experience.",
      "Your awareness of your thoughts and feelings shows emotional maturity. This mindfulness can be a foundation for positive change.",
      "The way you're processing these experiences shows courage. Journaling is giving you space to understand yourself better.",
      "I notice you're being compassionate with yourself in this entry. This self-kindness is essential for mental well-being.",
      "Your writing reveals insights about your values and what matters to you. These realizations can guide your future decisions."
    ];
    
    setIsGeneratingReflection(false);
    return reflections[Math.floor(Math.random() * reflections.length)];
  }, []);

  const saveEntry = useCallback(async () => {
    if (!currentEntry.content.trim()) return;

    let aiReflection;
    if (aiReflectionEnabled && currentEntry.content.length > 50) {
      aiReflection = await generateAIReflection(currentEntry.content);
    }

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      title: currentEntry.title || `Entry - ${new Date().toLocaleDateString()}`,
      content: currentEntry.content,
      mood: currentEntry.mood,
      tags: currentEntry.tags,
      date: new Date(),
      aiReflection
    };

    setEntries(prev => [newEntry, ...prev]);
    setCurrentEntry({
      title: "",
      content: "",
      mood: "",
      tags: [],
      tagInput: ""
    });
    setSelectedPrompt("");
  }, [currentEntry, aiReflectionEnabled, generateAIReflection]);

  const deleteEntry = useCallback((id: string) => {
    setEntries(prev => prev.filter(entry => entry.id !== id));
  }, []);

  const addTag = useCallback(() => {
    if (currentEntry.tagInput.trim() && !currentEntry.tags.includes(currentEntry.tagInput.trim())) {
      setCurrentEntry(prev => ({
        ...prev,
        tags: [...prev.tags, prev.tagInput.trim()],
        tagInput: ""
      }));
    }
  }, [currentEntry.tagInput, currentEntry.tags]);

  const removeTag = useCallback((tagToRemove: string) => {
    setCurrentEntry(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  }, []);

  const handleUsePrompt = useCallback((prompt: string) => {
    setSelectedPrompt(prompt);
    setCurrentEntry(prev => ({
      ...prev,
      content: prev.content + (prev.content ? "\n\n" : "") + prompt + "\n\n"
    }));
  }, []);

  const filteredEntries = entries.filter(entry =>
    entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getMoodEmoji = (mood: string) => {
    const moodOption = moodOptions.find(option => option.value === mood);
    return moodOption ? moodOption.emoji : "📝";
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-sage-600" />
            Digital Journal
          </CardTitle>
        </CardHeader>
      </Card>

      <Tabs defaultValue="write" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="write">Write</TabsTrigger>
          <TabsTrigger value="entries">Entries</TabsTrigger>
          <TabsTrigger value="prompts">Prompts</TabsTrigger>
        </TabsList>

        <TabsContent value="write" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">New Entry</h3>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="ai-reflection"
                    checked={aiReflectionEnabled}
                    onCheckedChange={setAiReflectionEnabled}
                  />
                  <Label htmlFor="ai-reflection" className="text-sm">
                    <Brain className="w-4 h-4 inline mr-1" />
                    AI Reflection
                  </Label>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Entry title (optional)"
                value={currentEntry.title}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, title: e.target.value }))}
              />

              <div>
                <Label className="text-sm font-medium mb-2 block">How are you feeling?</Label>
                <div className="flex flex-wrap gap-2">
                  {moodOptions.map((mood) => (
                    <Button
                      key={mood.value}
                      variant={currentEntry.mood === mood.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentEntry(prev => ({ ...prev, mood: mood.value }))}
                      className="h-auto p-2"
                    >
                      <span className="text-lg mr-1">{mood.emoji}</span>
                      <span className="text-xs">{mood.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <Textarea
                placeholder="What's on your mind? Write freely about your thoughts, feelings, or experiences..."
                value={currentEntry.content}
                onChange={(e) => setCurrentEntry(prev => ({ ...prev, content: e.target.value }))}
                className="min-h-[200px] resize-none"
              />

              <div>
                <Label className="text-sm font-medium mb-2 block">Tags</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    placeholder="Add a tag..."
                    value={currentEntry.tagInput}
                    onChange={(e) => setCurrentEntry(prev => ({ ...prev, tagInput: e.target.value }))}
                    onKeyPress={(e) => e.key === "Enter" && addTag()}
                    className="flex-1"
                  />
                  <Button onClick={addTag} size="sm">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {currentEntry.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-red-600"
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4">
                <div className="text-sm text-gray-500">
                  {currentEntry.content.length} characters
                </div>
                <Button 
                  onClick={saveEntry} 
                  disabled={!currentEntry.content.trim() || isGeneratingReflection}
                >
                  {isGeneratingReflection ? (
                    <>
                      <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                      Generating Reflection...
                    </>
                  ) : (
                    "Save Entry"
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="entries" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <h3 className="text-lg font-semibold">Your Entries</h3>
                <div className="flex-1 max-w-sm">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search entries..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-4">
                  {filteredEntries.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      {searchTerm ? "No entries match your search." : "No entries yet. Start writing!"}
                    </div>
                  ) : (
                    filteredEntries.map((entry) => (
                      <Card key={entry.id} className="border border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{getMoodEmoji(entry.mood)}</span>
                              <h4 className="font-semibold">{entry.title}</h4>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-500">
                                {entry.date.toLocaleDateString()}
                              </span>
                              <Button
                                onClick={() => deleteEntry(entry.id)}
                                variant="ghost"
                                size="sm"
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                          
                          <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                            {entry.content}
                          </p>

                          {entry.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-3">
                              {entry.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}

                          {entry.aiReflection && (
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-3">
                              <div className="flex items-center gap-2 mb-2">
                                <Brain className="w-4 h-4 text-blue-600" />
                                <span className="text-sm font-medium text-blue-800">AI Reflection</span>
                              </div>
                              <p className="text-sm text-blue-700">{entry.aiReflection}</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prompts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sage-600" />
                Writing Prompts
              </CardTitle>
              <p className="text-sm text-gray-600">
                Use these prompts to inspire your journaling and explore your thoughts and feelings.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {journalPrompts.map((prompt, index) => (
                  <Card key={index} className="border border-gray-200 hover:border-sage-300 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <p className="text-sm text-gray-700 flex-1">{prompt}</p>
                        <Button
                          onClick={() => handleUsePrompt(prompt)}
                          size="sm"
                          variant="outline"
                          className="ml-3"
                        >
                          Use Prompt
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
