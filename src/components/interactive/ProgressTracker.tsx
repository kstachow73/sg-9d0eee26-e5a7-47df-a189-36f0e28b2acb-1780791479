import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Target, TrendingUp, Calendar, Plus, Edit, Trash2 } from "lucide-react";
import PatientJourneyVisualization from "./PatientJourneyVisualization";

interface Goal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  progress: number;
  milestones: Milestone[];
}

interface Milestone {
  id: string;
  title: string;
  completed: boolean;
}

export default function ProgressTracker() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: "1",
      title: "Reduce anxiety symptoms",
      description: "Work on reducing daily anxiety levels through mindfulness and cognitive techniques",
      targetDate: "2025-08-15",
      progress: 65,
      milestones: [
        { id: "1-1", title: "Learn 3 breathing techniques", completed: true },
        { id: "1-2", title: "Practice mindfulness 10 minutes daily", completed: true },
        { id: "1-3", title: "Identify 5 cognitive distortions", completed: true },
        { id: "1-4", title: "Apply cognitive reframing in 3 situations", completed: false },
        { id: "1-5", title: "Reduce anxiety rating from 8/10 to 4/10", completed: false }
      ]
    }
  ]);

  const [activeGoal, setActiveGoal] = useState<Goal | null>(null);
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [newGoal, setNewGoal] = useState<Omit<Goal, "id" | "progress" | "milestones">>({
    title: "",
    description: "",
    targetDate: ""
  });

  const handleAddGoal = () => {
    if (newGoal.title.trim() === "") return;
    
    const goal: Goal = {
      id: Date.now().toString(),
      title: newGoal.title,
      description: newGoal.description,
      targetDate: newGoal.targetDate,
      progress: 0,
      milestones: []
    };
    
    setGoals([...goals, goal]);
    setNewGoal({ title: "", description: "", targetDate: "" });
    setIsAddingGoal(false);
  };

  return (
    <Tabs defaultValue="goals" className="w-full">
      <TabsList className="grid grid-cols-2 mb-8">
        <TabsTrigger value="goals">Therapy Goals</TabsTrigger>
        <TabsTrigger value="journey">Therapy Journey</TabsTrigger>
      </TabsList>
      
      <TabsContent value="goals" className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-sage-900">Your Therapy Goals</h2>
          {!isAddingGoal && (
            <Button 
              onClick={() => setIsAddingGoal(true)}
              className="bg-sage-600 hover:bg-sage-700"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add New Goal
            </Button>
          )}
        </div>
        
        {isAddingGoal && (
          <Card>
            <CardHeader>
              <CardTitle>Create New Goal</CardTitle>
              <CardDescription>
                Define a specific, measurable goal for your therapy journey
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="goal-title">Goal Title</Label>
                <Input 
                  id="goal-title" 
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                  placeholder="e.g., Reduce anxiety symptoms"
                />
              </div>
              <div>
                <Label htmlFor="goal-description">Description</Label>
                <Textarea 
                  id="goal-description" 
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
                  placeholder="Describe what you want to achieve..."
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="target-date">Target Date</Label>
                <Input 
                  id="target-date" 
                  type="date"
                  value={newGoal.targetDate}
                  onChange={(e) => setNewGoal({...newGoal, targetDate: e.target.value})}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => setIsAddingGoal(false)}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleAddGoal}
                className="bg-sage-600 hover:bg-sage-700"
                disabled={!newGoal.title.trim()}
              >
                Save Goal
              </Button>
            </CardFooter>
          </Card>
        )}

        <div className="grid gap-6">
          {goals.map((goal) => (
            <Card key={goal.id} className="border-sage-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{goal.title}</CardTitle>
                    <CardDescription>{goal.description}</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-sage-600">{goal.progress}%</div>
                    <div className="text-sm text-gray-500">Complete</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={goal.progress} className="mb-4" />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Target: {new Date(goal.targetDate).toLocaleDateString()}</span>
                  <span>{goal.milestones.filter(m => m.completed).length} of {goal.milestones.length} milestones</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>
      
      <TabsContent value="journey">
        <PatientJourneyVisualization />
      </TabsContent>
    </Tabs>
  );
}
