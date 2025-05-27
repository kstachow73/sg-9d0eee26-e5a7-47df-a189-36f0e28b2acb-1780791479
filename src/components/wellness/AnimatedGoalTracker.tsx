
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Target, Plus, CheckCircle, Calendar, TrendingUp, Download, Flame, Star } from "lucide-react";

interface Goal {
  id: string;
  title: string;
  description: string;
  category: "mental-health" | "physical" | "social" | "personal" | "professional";
  targetValue: number;
  currentValue: number;
  unit: string;
  frequency: "daily" | "weekly" | "monthly";
  startDate: Date;
  endDate: Date;
  checkIns: CheckIn[];
  streak: number;
  isCompleted: boolean;
}

interface CheckIn {
  id: string;
  date: Date;
  value: number;
  note?: string;
  mood: number; // 1-5 scale
}

const goalCategories = [
  { value: "mental-health", label: "Mental Health", emoji: "🧠", color: "bg-blue-100 text-blue-800" },
  { value: "physical", label: "Physical", emoji: "💪", color: "bg-green-100 text-green-800" },
  { value: "social", label: "Social", emoji: "👥", color: "bg-purple-100 text-purple-800" },
  { value: "personal", label: "Personal", emoji: "🌱", color: "bg-yellow-100 text-yellow-800" },
  { value: "professional", label: "Professional", emoji: "💼", color: "bg-gray-100 text-gray-800" }
];

const frequencyOptions = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" }
];

export default function AnimatedGoalTracker() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [checkInValue, setCheckInValue] = useState("");
  const [checkInNote, setCheckInNote] = useState("");
  const [checkInMood, setCheckInMood] = useState(3);
  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    category: "mental-health" as Goal["category"],
    targetValue: 0,
    unit: "",
    frequency: "daily" as Goal["frequency"],
    endDate: ""
  });

  useEffect(() => {
    const savedGoals = localStorage.getItem("wellness-goals");
    if (savedGoals) {
      const parsed = JSON.parse(savedGoals);
      setGoals(parsed.map((goal: any) => ({
        ...goal,
        startDate: new Date(goal.startDate),
        endDate: new Date(goal.endDate),
        checkIns: goal.checkIns.map((checkIn: any) => ({
          ...checkIn,
          date: new Date(checkIn.date)
        }))
      })));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("wellness-goals", JSON.stringify(goals));
  }, [goals]);

  const createGoal = () => {
    if (!newGoal.title || !newGoal.targetValue || !newGoal.endDate) return;

    const goal: Goal = {
      id: Date.now().toString(),
      title: newGoal.title,
      description: newGoal.description,
      category: newGoal.category,
      targetValue: newGoal.targetValue,
      currentValue: 0,
      unit: newGoal.unit,
      frequency: newGoal.frequency,
      startDate: new Date(),
      endDate: new Date(newGoal.endDate),
      checkIns: [],
      streak: 0,
      isCompleted: false
    };

    setGoals(prev => [...prev, goal]);
    setNewGoal({
      title: "",
      description: "",
      category: "mental-health",
      targetValue: 0,
      unit: "",
      frequency: "daily",
      endDate: ""
    });
    setIsAddingGoal(false);
  };

  const addCheckIn = (goalId: string) => {
    if (!checkInValue) return;

    const checkIn: CheckIn = {
      id: Date.now().toString(),
      date: new Date(),
      value: parseFloat(checkInValue),
      note: checkInNote,
      mood: checkInMood
    };

    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const newCurrentValue = goal.currentValue + checkIn.value;
        const newCheckIns = [...goal.checkIns, checkIn];
        const newStreak = calculateStreak(newCheckIns, goal.frequency);
        const isCompleted = newCurrentValue >= goal.targetValue;

        return {
          ...goal,
          currentValue: newCurrentValue,
          checkIns: newCheckIns,
          streak: newStreak,
          isCompleted
        };
      }
      return goal;
    }));

    setCheckInValue("");
    setCheckInNote("");
    setCheckInMood(3);
    setSelectedGoal(null);
  };

  const calculateStreak = (checkIns: CheckIn[], frequency: Goal["frequency"]): number => {
    if (checkIns.length === 0) return 0;

    const sortedCheckIns = [...checkIns].sort((a, b) => b.date.getTime() - a.date.getTime());
    const today = new Date();
    let streak = 0;
    let currentDate = new Date(today);

    for (let i = 0; i < sortedCheckIns.length; i++) {
      const checkInDate = new Date(sortedCheckIns[i].date);
      const daysDiff = Math.floor((currentDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));

      let expectedInterval = 1;
      if (frequency === "weekly") expectedInterval = 7;
      if (frequency === "monthly") expectedInterval = 30;

      if (daysDiff <= expectedInterval) {
        streak++;
        currentDate = new Date(checkInDate);
      } else {
        break;
      }
    }

    return streak;
  };

  const getProgressPercentage = (goal: Goal): number => {
    return Math.min((goal.currentValue / goal.targetValue) * 100, 100);
  };

  const getCategoryInfo = (category: Goal["category"]) => {
    return goalCategories.find(cat => cat.value === category) || goalCategories[0];
  };

  const exportGoalData = () => {
    const exportData = {
      goals: goals,
      exportDate: new Date().toISOString(),
      summary: {
        totalGoals: goals.length,
        completedGoals: goals.filter(g => g.isCompleted).length,
        totalCheckIns: goals.reduce((sum, g) => sum + g.checkIns.length, 0)
      }
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `wellness-goals-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const getStreakIcon = (streak: number) => {
    if (streak >= 30) return <Star className="w-4 h-4 text-yellow-500" />;
    if (streak >= 7) return <Flame className="w-4 h-4 text-orange-500" />;
    return <Flame className="w-4 h-4 text-gray-400" />;
  };

  const activeGoals = goals.filter(g => !g.isCompleted);
  const completedGoals = goals.filter(g => g.isCompleted);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Target className="w-6 h-6 text-sage-600" />
              Wellness Goal Tracker
            </CardTitle>
            <div className="flex gap-2">
              <Button onClick={exportGoalData} variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Dialog open={isAddingGoal} onOpenChange={setIsAddingGoal}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Goal
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Goal</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Goal Title</Label>
                      <Input
                        id="title"
                        value={newGoal.title}
                        onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="e.g., Daily meditation practice"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={newGoal.description}
                        onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Describe your goal and why it's important to you"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <Select value={newGoal.category} onValueChange={(value: Goal["category"]) => 
                          setNewGoal(prev => ({ ...prev, category: value }))
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {goalCategories.map(cat => (
                              <SelectItem key={cat.value} value={cat.value}>
                                {cat.emoji} {cat.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="frequency">Frequency</Label>
                        <Select value={newGoal.frequency} onValueChange={(value: Goal["frequency"]) => 
                          setNewGoal(prev => ({ ...prev, frequency: value }))
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {frequencyOptions.map(freq => (
                              <SelectItem key={freq.value} value={freq.value}>
                                {freq.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="target">Target Value</Label>
                        <Input
                          id="target"
                          type="number"
                          value={newGoal.targetValue}
                          onChange={(e) => setNewGoal(prev => ({ ...prev, targetValue: parseFloat(e.target.value) || 0 }))}
                          placeholder="e.g., 30"
                        />
                      </div>

                      <div>
                        <Label htmlFor="unit">Unit</Label>
                        <Input
                          id="unit"
                          value={newGoal.unit}
                          onChange={(e) => setNewGoal(prev => ({ ...prev, unit: e.target.value }))}
                          placeholder="e.g., minutes, sessions, days"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="endDate">Target End Date</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={newGoal.endDate}
                        onChange={(e) => setNewGoal(prev => ({ ...prev, endDate: e.target.value }))}
                      />
                    </div>

                    <Button onClick={createGoal} className="w-full">
                      Create Goal
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="active">Active Goals ({activeGoals.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedGoals.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeGoals.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No active goals yet. Create your first wellness goal!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {activeGoals.map((goal) => {
                const categoryInfo = getCategoryInfo(goal.category);
                const progress = getProgressPercentage(goal);
                const daysLeft = Math.ceil((goal.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

                return (
                  <Card key={goal.id} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={categoryInfo.color}>
                              {categoryInfo.emoji} {categoryInfo.label}
                            </Badge>
                            <div className="flex items-center gap-1">
                              {getStreakIcon(goal.streak)}
                              <span className="text-sm font-medium">{goal.streak} streak</span>
                            </div>
                          </div>
                          <h3 className="text-lg font-semibold">{goal.title}</h3>
                          <p className="text-sm text-gray-600">{goal.description}</p>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              onClick={() => setSelectedGoal(goal)}
                              className="bg-sage-600 hover:bg-sage-700"
                            >
                              <Plus className="w-4 h-4 mr-1" />
                              Check In
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Check In: {goal.title}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="checkInValue">Progress ({goal.unit})</Label>
                                <Input
                                  id="checkInValue"
                                  type="number"
                                  value={checkInValue}
                                  onChange={(e) => setCheckInValue(e.target.value)}
                                  placeholder={`How many ${goal.unit}?`}
                                />
                              </div>

                              <div>
                                <Label htmlFor="mood">How are you feeling? (1-5)</Label>
                                <div className="flex gap-2 mt-2">
                                  {[1, 2, 3, 4, 5].map(rating => (
                                    <Button
                                      key={rating}
                                      variant={checkInMood === rating ? "default" : "outline"}
                                      size="sm"
                                      onClick={() => setCheckInMood(rating)}
                                    >
                                      {rating}
                                    </Button>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <Label htmlFor="note">Notes (optional)</Label>
                                <Textarea
                                  id="note"
                                  value={checkInNote}
                                  onChange={(e) => setCheckInNote(e.target.value)}
                                  placeholder="How did it go? Any insights or challenges?"
                                />
                              </div>

                              <Button 
                                onClick={() => addCheckIn(goal.id)} 
                                className="w-full"
                                disabled={!checkInValue}
                              >
                                Record Check-In
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span>Progress: {goal.currentValue} / {goal.targetValue} {goal.unit}</span>
                          <span className="text-gray-500">{Math.round(progress)}%</span>
                        </div>
                        
                        <Progress value={progress} className="h-3">
                          <div 
                            className="h-full bg-gradient-to-r from-sage-500 to-sage-600 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                          />
                        </Progress>

                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {daysLeft > 0 ? `${daysLeft} days left` : "Overdue"}
                          </span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            {goal.checkIns.length} check-ins
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedGoals.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No completed goals yet. Keep working on your active goals!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {completedGoals.map((goal) => {
                const categoryInfo = getCategoryInfo(goal.category);

                return (
                  <Card key={goal.id} className="border-green-200 bg-green-50">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={categoryInfo.color}>
                              {categoryInfo.emoji} {categoryInfo.label}
                            </Badge>
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Completed
                            </Badge>
                          </div>
                          <h3 className="text-lg font-semibold">{goal.title}</h3>
                          <p className="text-sm text-gray-600">{goal.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">100%</div>
                          <div className="text-sm text-gray-500">
                            {goal.currentValue} {goal.unit}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
