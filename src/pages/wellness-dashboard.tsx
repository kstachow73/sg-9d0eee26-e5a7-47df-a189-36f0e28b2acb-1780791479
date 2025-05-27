
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AICompanion from "@/components/wellness/AICompanion";
import WellnessModules from "@/components/wellness/WellnessModules";
import { Brain, Heart, Target, TrendingUp, Calendar, Award } from "lucide-react";
import Head from "next/head";

export default function WellnessDashboard() {
  const [currentMood, setCurrentMood] = useState<string | null>(null);
  const [wellnessGoals, setWellnessGoals] = useState<string[]>([]);
  const [completedModules, setCompletedModules] = useState<string[]>([]);

  const handleMoodUpdate = (mood: string) => {
    setCurrentMood(mood);
  };

  const handleGoalSet = (goal: string) => {
    setWellnessGoals(prev => [...prev, goal]);
  };

  const handleResourceRequest = (type: string) => {
    console.log("Resource requested:", type);
  };

  const handleModuleComplete = (moduleId: string) => {
    setCompletedModules(prev => [...prev, moduleId]);
  };

  const wellnessStats = [
    {
      title: "Current Mood",
      value: currentMood || "Not set",
      icon: <Heart className="h-5 w-5" />,
      color: "text-red-500"
    },
    {
      title: "Goals Set",
      value: wellnessGoals.length.toString(),
      icon: <Target className="h-5 w-5" />,
      color: "text-blue-500"
    },
    {
      title: "Modules Completed",
      value: completedModules.length.toString(),
      icon: <Award className="h-5 w-5" />,
      color: "text-green-500"
    },
    {
      title: "Wellness Score",
      value: "85%",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "text-purple-500"
    }
  ];

  return (
    <Layout>
      <Head>
        <title>Wellness Dashboard | A Healthier You Counseling Center</title>
        <meta name="description" content="Track your mental health journey with our interactive wellness dashboard featuring AI companion, wellness modules, and progress tracking." />
      </Head>

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Wellness Dashboard</h1>
            <p className="text-gray-600">
              Track your mental health journey with personalized tools and insights
            </p>
          </div>

          {/* Wellness Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {wellnessStats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={stat.color}>
                      {stat.icon}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Dashboard Content */}
          <Tabs defaultValue="companion" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="companion">AI Companion</TabsTrigger>
              <TabsTrigger value="modules">Wellness Modules</TabsTrigger>
              <TabsTrigger value="progress">Progress Tracking</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="companion" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    AI Wellness Companion
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <AICompanion
                    onMoodUpdate={handleMoodUpdate}
                    onGoalSet={handleGoalSet}
                    onResourceRequest={handleResourceRequest}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="modules" className="space-y-6">
              <WellnessModules
                onModuleComplete={handleModuleComplete}
              />
            </TabsContent>

            <TabsContent value="progress" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Mood Tracking</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Current Mood</span>
                        <Badge variant={currentMood ? "default" : "secondary"}>
                          {currentMood || "Not set"}
                        </Badge>
                      </div>
                      <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">Mood chart placeholder</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Goals Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {wellnessGoals.length > 0 ? (
                        wellnessGoals.map((goal, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-700">{goal}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-center py-8">
                          No goals set yet. Use the AI Companion to set your first goal!
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="resources" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>Breathing Exercises</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">
                      Guided breathing techniques for anxiety and stress relief
                    </p>
                    <Button className="w-full">Start Exercise</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Mindfulness Meditation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">
                      Short meditation sessions for daily practice
                    </p>
                    <Button className="w-full">Begin Meditation</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Crisis Resources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">
                      Immediate help and support resources
                    </p>
                    <Button variant="outline" className="w-full">View Resources</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Quick Actions */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Button>
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Session
                </Button>
                <Button variant="outline">
                  <Heart className="h-4 w-4 mr-2" />
                  Log Mood
                </Button>
                <Button variant="outline">
                  <Target className="h-4 w-4 mr-2" />
                  Set Goal
                </Button>
                <Button variant="outline">
                  <Brain className="h-4 w-4 mr-2" />
                  Start Module
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
