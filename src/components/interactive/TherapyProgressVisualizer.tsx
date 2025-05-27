
import { useState, useEffect, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Calendar, 
  Award, 
  Star, 
  CheckCircle2, 
  Clock, 
  BarChart2,
  LineChart as LineChartIcon
} from 'lucide-react';

interface TherapyProgressVisualizerProps {
  patientId?: string;
  initialData?: any;
  onSaveProgress?: (data: any) => void;
}

// Mock data for demonstration
const generateMockData = () => {
  const today = new Date();
  const moodData = [];
  const goalData = [];
  const sessionData = [];
  
  // Generate 30 days of data
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    // Mood data (1-10 scale)
    moodData.push({
      date: dateStr,
      value: Math.floor(Math.random() * 5) + 3 + (i > 20 ? 0 : 2), // Show improvement trend
      name: 'Mood'
    });
    
    // Goal progress (percentage)
    goalData.push({
      name: 'Goal ' + (i % 5 + 1),
      progress: Math.min(100, Math.floor(Math.random() * 30) + 50 + (i > 15 ? 0 : 20))
    });
    
    // Session data (every 7 days)
    if (i % 7 === 0) {
      sessionData.push({
        date: dateStr,
        notes: `Session ${Math.floor(i / 7) + 1}: Discussed coping strategies and progress on goals.`,
        rating: Math.floor(Math.random() * 2) + 4 // 4-5 rating
      });
    }
  }
  
  return { moodData, goalData, sessionData };
};

export default function TherapyProgressVisualizer({ 
  patientId, 
  initialData, 
  onSaveProgress 
}: TherapyProgressVisualizerProps) {
  const [activeTab, setActiveTab] = useState('mood');
  const [data, setData] = useState(initialData || generateMockData());
  const [streakDays, setStreakDays] = useState(0);
  const [totalSessions, setTotalSessions] = useState(0);
  const [averageMood, setAverageMood] = useState(0);
  const [goalCompletion, setGoalCompletion] = useState(0);
  
  // Calculate streak days (consecutive days with mood tracking)
  const calculateStreakDays = useCallback(() => {
    const { moodData } = data;
    if (!moodData || moodData.length === 0) return 0;
    
    let streak = 1;
    const today = new Date().toISOString().split('T')[0];
    
    // Check if there's an entry for today
    const hasTodayEntry = moodData.some(entry => entry.date === today);
    if (!hasTodayEntry) return 0;
    
    // Count consecutive days
    for (let i = 1; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const hasEntry = moodData.some(entry => entry.date === dateStr);
      if (hasEntry) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  }, [data]);
  
  // Calculate statistics
  useEffect(() => {
    const { moodData, sessionData, goalData } = data;
    
    // Calculate streak
    const streak = calculateStreakDays();
    setStreakDays(streak);
    
    // Calculate total sessions
    setTotalSessions(sessionData.length);
    
    // Calculate average mood (last 7 days)
    const recentMoods = moodData.slice(-7);
    const avgMood = recentMoods.reduce((sum, entry) => sum + entry.value, 0) / recentMoods.length;
    setAverageMood(Math.round(avgMood * 10) / 10);
    
    // Calculate goal completion percentage
    const avgGoalCompletion = goalData.reduce((sum, goal) => sum + goal.progress, 0) / goalData.length;
    setGoalCompletion(Math.round(avgGoalCompletion));
  }, [data, calculateStreakDays]);
  
  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-2 border rounded shadow-sm">
          <p className="text-sm">{`Date: ${label}`}</p>
          <p className="text-sm font-semibold">{`${payload[0].name}: ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-blue-500" />
          Therapy Progress Tracker
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <Calendar className="h-8 w-8 text-blue-500 mb-2" />
              <p className="text-sm text-gray-500">Current Streak</p>
              <p className="text-2xl font-bold">{streakDays} days</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <Star className="h-8 w-8 text-amber-500 mb-2" />
              <p className="text-sm text-gray-500">Average Mood</p>
              <p className="text-2xl font-bold">{averageMood}/10</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-8 w-8 text-green-500 mb-2" />
              <p className="text-sm text-gray-500">Goal Completion</p>
              <p className="text-2xl font-bold">{goalCompletion}%</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <Clock className="h-8 w-8 text-purple-500 mb-2" />
              <p className="text-sm text-gray-500">Total Sessions</p>
              <p className="text-2xl font-bold">{totalSessions}</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Tabs for different visualizations */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="mood" className="flex items-center gap-1">
              <LineChartIcon className="h-4 w-4" />
              <span>Mood Tracking</span>
            </TabsTrigger>
            <TabsTrigger value="goals" className="flex items-center gap-1">
              <BarChart2 className="h-4 w-4" />
              <span>Goal Progress</span>
            </TabsTrigger>
            <TabsTrigger value="sessions" className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>Session History</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="mood" className="space-y-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={data.moodData}
                  margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    name="Mood" 
                    stroke="#3b82f6" 
                    strokeWidth={2} 
                    dot={{ r: 3 }} 
                    activeDot={{ r: 5 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-medium text-blue-800 mb-2">Mood Insights</h3>
              <p className="text-sm text-blue-700">
                Your mood has shown {averageMood > 6 ? 'positive' : 'some'} trends over the past month. 
                {streakDays > 7 
                  ? ` Great job maintaining a ${streakDays}-day tracking streak!` 
                  : ' Try to track your mood daily for better insights.'}
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="goals" className="space-y-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data.goalData}
                  margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="progress" name="Completion" fill="#10b981">
                    {data.goalData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.progress > 80 ? '#10b981' : entry.progress > 50 ? '#3b82f6' : '#f59e0b'} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="space-y-3">
              {data.goalData.slice(0, 3).map((goal, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{goal.name}</span>
                    <span>{goal.progress}%</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="sessions" className="space-y-4">
            <div className="space-y-4">
              {data.sessionData.map((session, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">Session {index + 1}</h4>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${
                              i < session.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{session.date}</p>
                    <p className="text-sm">{session.notes}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
        
        {/* Action buttons */}
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setData(generateMockData())}>
            Refresh Data
          </Button>
          <Button onClick={() => onSaveProgress?.(data)}>
            Save Progress
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
