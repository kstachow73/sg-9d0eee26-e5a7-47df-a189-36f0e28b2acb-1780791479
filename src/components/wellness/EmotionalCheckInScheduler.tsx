
import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, Clock, Calendar, Heart, TrendingUp, Plus, Trash2 } from "lucide-react";

interface CheckInReminder {
  id: string;
  name: string;
  time: string;
  frequency: "daily" | "weekdays" | "weekends" | "custom";
  days?: number[]; // 0-6 (Sunday-Saturday)
  isActive: boolean;
  message: string;
  type: "mood" | "energy" | "stress" | "gratitude" | "general";
}

interface CheckInEntry {
  id: string;
  date: Date;
  type: string;
  mood: number;
  energy: number;
  stress: number;
  notes: string;
  gratitude?: string[];
}

const defaultReminders: CheckInReminder[] = [
  {
    id: "morning-mood",
    name: "Morning Mood Check",
    time: "09:00",
    frequency: "daily",
    isActive: true,
    message: "How are you feeling this morning?",
    type: "mood"
  },
  {
    id: "midday-energy",
    name: "Midday Energy Check",
    time: "13:00",
    frequency: "weekdays",
    isActive: true,
    message: "How's your energy level right now?",
    type: "energy"
  },
  {
    id: "evening-reflection",
    name: "Evening Reflection",
    time: "20:00",
    frequency: "daily",
    isActive: true,
    message: "Take a moment to reflect on your day",
    type: "general"
  }
];

const moodEmojis = ["😢", "😔", "😐", "🙂", "😊"];
const energyLabels = ["Exhausted", "Low", "Moderate", "Good", "High"];
const stressLabels = ["None", "Mild", "Moderate", "High", "Overwhelming"];

export default function EmotionalCheckInScheduler() {
  const [reminders, setReminders] = useState<CheckInReminder[]>(defaultReminders);
  const [checkInEntries, setCheckInEntries] = useState<CheckInEntry[]>([]);
  const [isAddingReminder, setIsAddingReminder] = useState(false);
  const [showQuickCheckIn, setShowQuickCheckIn] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  
  // Quick check-in state
  const [quickMood, setQuickMood] = useState(3);
  const [quickEnergy, setQuickEnergy] = useState(3);
  const [quickStress, setQuickStress] = useState(2);
  const [quickNotes, setQuickNotes] = useState("");
  const [quickGratitude, setQuickGratitude] = useState(["", "", ""]);

  // New reminder state
  const [newReminder, setNewReminder] = useState({
    name: "",
    time: "09:00",
    frequency: "daily" as CheckInReminder["frequency"],
    message: "",
    type: "mood" as CheckInReminder["type"],
    days: [] as number[]
  });

  const showNotification = useCallback((reminder: CheckInReminder) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Emotional Check-In Reminder", {
        body: reminder.message,
        icon: "/favicon.ico",
        tag: reminder.id
      });
    }
  }, []);

  const checkReminders = useCallback(() => {
    if (!notificationsEnabled) return;

    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const currentDay = now.getDay();

    reminders.forEach(reminder => {
      if (!reminder.isActive || reminder.time !== currentTime) return;

      let shouldNotify = false;
      
      switch (reminder.frequency) {
        case "daily":
          shouldNotify = true;
          break;
        case "weekdays":
          shouldNotify = currentDay >= 1 && currentDay <= 5;
          break;
        case "weekends":
          shouldNotify = currentDay === 0 || currentDay === 6;
          break;
        case "custom":
          shouldNotify = reminder.days?.includes(currentDay) || false;
          break;
      }

      if (shouldNotify) {
        showNotification(reminder);
      }
    });
  }, [notificationsEnabled, reminders, showNotification]);

  useEffect(() => {
    const savedReminders = localStorage.getItem("checkin-reminders");
    if (savedReminders) {
      setReminders(JSON.parse(savedReminders));
    }

    const savedEntries = localStorage.getItem("checkin-entries");
    if (savedEntries) {
      const parsed = JSON.parse(savedEntries);
      setCheckInEntries(parsed.map((entry: any) => ({
        ...entry,
        date: new Date(entry.date)
      })));
    }

    // Request notification permission
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        setNotificationsEnabled(permission === "granted");
      });
    }

    // Set up reminder checking
    const interval = setInterval(checkReminders, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [checkReminders]);

  useEffect(() => {
    localStorage.setItem("checkin-reminders", JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem("checkin-entries", JSON.stringify(checkInEntries));
  }, [checkInEntries]);

  const addReminder = () => {
    if (!newReminder.name || !newReminder.message) return;

    const reminder: CheckInReminder = {
      id: Date.now().toString(),
      name: newReminder.name,
      time: newReminder.time,
      frequency: newReminder.frequency,
      days: newReminder.frequency === "custom" ? newReminder.days : undefined,
      isActive: true,
      message: newReminder.message,
      type: newReminder.type
    };

    setReminders(prev => [...prev, reminder]);
    setNewReminder({
      name: "",
      time: "09:00",
      frequency: "daily",
      message: "",
      type: "mood",
      days: []
    });
    setIsAddingReminder(false);
  };

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(reminder =>
      reminder.id === id ? { ...reminder, isActive: !reminder.isActive } : reminder
    ));
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(reminder => reminder.id !== id));
  };

  const submitQuickCheckIn = () => {
    const entry: CheckInEntry = {
      id: Date.now().toString(),
      date: new Date(),
      type: "manual",
      mood: quickMood,
      energy: quickEnergy,
      stress: quickStress,
      notes: quickNotes,
      gratitude: quickGratitude.filter(item => item.trim() !== "")
    };

    setCheckInEntries(prev => [entry, ...prev]);
    
    // Reset form
    setQuickMood(3);
    setQuickEnergy(3);
    setQuickStress(2);
    setQuickNotes("");
    setQuickGratitude(["", "", ""]);
    setShowQuickCheckIn(false);
  };

  const getRecentEntries = () => {
    return checkInEntries.slice(0, 7); // Last 7 entries
  };

  const getAverageMood = () => {
    const recent = getRecentEntries();
    if (recent.length === 0) return 0;
    return recent.reduce((sum, entry) => sum + entry.mood, 0) / recent.length;
  };

  const getDayName = (dayIndex: number) => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return days[dayIndex];
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-6 h-6 text-sage-600" />
              Emotional Check-In Scheduler
            </CardTitle>
            <div className="flex items-center gap-2">
              <Switch
                id="notifications"
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
                disabled={!("Notification" in window)}
              />
              <Label htmlFor="notifications" className="text-sm">
                Notifications
              </Label>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="reminders" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="reminders">Reminders</TabsTrigger>
          <TabsTrigger value="checkin">Quick Check-In</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="reminders" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Your Reminders</h3>
            <Button onClick={() => setIsAddingReminder(true)} size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Reminder
            </Button>
          </div>

          {isAddingReminder && (
            <Card className="border-sage-200">
              <CardHeader>
                <CardTitle className="text-lg">Create New Reminder</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Reminder Name</Label>
                    <Input
                      id="name"
                      value={newReminder.name}
                      onChange={(e) => setNewReminder(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Morning Mood Check"
                    />
                  </div>

                  <div>
                    <Label htmlFor="time">Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={newReminder.time}
                      onChange={(e) => setNewReminder(prev => ({ ...prev, time: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="frequency">Frequency</Label>
                    <Select value={newReminder.frequency} onValueChange={(value: CheckInReminder["frequency"]) =>
                      setNewReminder(prev => ({ ...prev, frequency: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekdays">Weekdays Only</SelectItem>
                        <SelectItem value="weekends">Weekends Only</SelectItem>
                        <SelectItem value="custom">Custom Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="type">Check-In Type</Label>
                    <Select value={newReminder.type} onValueChange={(value: CheckInReminder["type"]) =>
                      setNewReminder(prev => ({ ...prev, type: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mood">Mood</SelectItem>
                        <SelectItem value="energy">Energy</SelectItem>
                        <SelectItem value="stress">Stress</SelectItem>
                        <SelectItem value="gratitude">Gratitude</SelectItem>
                        <SelectItem value="general">General</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {newReminder.frequency === "custom" && (
                  <div>
                    <Label>Select Days</Label>
                    <div className="flex gap-2 mt-2">
                      {[0, 1, 2, 3, 4, 5, 6].map(day => (
                        <Button
                          key={day}
                          variant={newReminder.days.includes(day) ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            setNewReminder(prev => ({
                              ...prev,
                              days: prev.days.includes(day)
                                ? prev.days.filter(d => d !== day)
                                : [...prev.days, day]
                            }));
                          }}
                        >
                          {getDayName(day).slice(0, 3)}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <Label htmlFor="message">Reminder Message</Label>
                  <Input
                    id="message"
                    value={newReminder.message}
                    onChange={(e) => setNewReminder(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="e.g., How are you feeling right now?"
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={addReminder} disabled={!newReminder.name || !newReminder.message}>
                    Create Reminder
                  </Button>
                  <Button onClick={() => setIsAddingReminder(false)} variant="outline">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-4">
            {reminders.map(reminder => (
              <Card key={reminder.id} className={reminder.isActive ? "border-sage-200" : "border-gray-200 opacity-60"}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold">{reminder.name}</h4>
                        <Badge variant="outline" className="text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          {reminder.time}
                        </Badge>
                        <Badge variant="secondary" className="text-xs capitalize">
                          {reminder.frequency}
                        </Badge>
                        <Badge variant="outline" className="text-xs capitalize">
                          {reminder.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{reminder.message}</p>
                      {reminder.frequency === "custom" && reminder.days && (
                        <div className="flex gap-1 mt-2">
                          {reminder.days.map(day => (
                            <Badge key={day} variant="outline" className="text-xs">
                              {getDayName(day).slice(0, 3)}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={reminder.isActive}
                        onCheckedChange={() => toggleReminder(reminder.id)}
                      />
                      <Button
                        onClick={() => deleteReminder(reminder.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="checkin" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-sage-600" />
                Quick Emotional Check-In
              </CardTitle>
              <p className="text-sm text-gray-600">
                Take a moment to check in with yourself right now.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium mb-3 block">How's your mood? {moodEmojis[quickMood - 1]}</Label>
                <div className="flex gap-2">
                  {moodEmojis.map((emoji, index) => (
                    <Button
                      key={index}
                      variant={quickMood === index + 1 ? "default" : "outline"}
                      size="sm"
                      onClick={() => setQuickMood(index + 1)}
                      className="text-lg"
                    >
                      {emoji}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-3 block">Energy Level: {energyLabels[quickEnergy - 1]}</Label>
                <div className="flex gap-2">
                  {energyLabels.map((label, index) => (
                    <Button
                      key={index}
                      variant={quickEnergy === index + 1 ? "default" : "outline"}
                      size="sm"
                      onClick={() => setQuickEnergy(index + 1)}
                      className="text-xs"
                    >
                      {index + 1}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-3 block">Stress Level: {stressLabels[quickStress - 1]}</Label>
                <div className="flex gap-2">
                  {stressLabels.map((label, index) => (
                    <Button
                      key={index}
                      variant={quickStress === index + 1 ? "default" : "outline"}
                      size="sm"
                      onClick={() => setQuickStress(index + 1)}
                      className="text-xs"
                    >
                      {index + 1}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="notes" className="text-sm font-medium mb-2 block">Notes (optional)</Label>
                <Input
                  id="notes"
                  value={quickNotes}
                  onChange={(e) => setQuickNotes(e.target.value)}
                  placeholder="Anything specific you want to note about how you're feeling?"
                />
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Three things you're grateful for today:</Label>
                <div className="space-y-2">
                  {quickGratitude.map((item, index) => (
                    <Input
                      key={index}
                      value={item}
                      onChange={(e) => {
                        const newGratitude = [...quickGratitude];
                        newGratitude[index] = e.target.value;
                        setQuickGratitude(newGratitude);
                      }}
                      placeholder={`Gratitude ${index + 1}...`}
                    />
                  ))}
                </div>
              </div>

              <Button onClick={submitQuickCheckIn} className="w-full bg-sage-600 hover:bg-sage-700">
                Submit Check-In
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-sage-600">{checkInEntries.length}</div>
                <div className="text-sm text-gray-600">Total Check-ins</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-sage-600">{getAverageMood().toFixed(1)}</div>
                <div className="text-sm text-gray-600">Average Mood (7 days)</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-sage-600">{getRecentEntries().length}</div>
                <div className="text-sm text-gray-600">Recent Entries</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-sage-600" />
                Recent Check-Ins
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-4">
                  {checkInEntries.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No check-ins yet. Start with a quick check-in!
                    </div>
                  ) : (
                    checkInEntries.map(entry => (
                      <div key={entry.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-500" />
                            <span className="text-sm font-medium">
                              {entry.date.toLocaleDateString()} at {entry.date.toLocaleTimeString()}
                            </span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {entry.type}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 mb-3">
                          <div className="text-center">
                            <div className="text-lg">{moodEmojis[entry.mood - 1]}</div>
                            <div className="text-xs text-gray-600">Mood</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium">{entry.energy}/5</div>
                            <div className="text-xs text-gray-600">Energy</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium">{entry.stress}/5</div>
                            <div className="text-xs text-gray-600">Stress</div>
                          </div>
                        </div>

                        {entry.notes && (
                          <p className="text-sm text-gray-700 mb-2">{entry.notes}</p>
                        )}

                        {entry.gratitude && entry.gratitude.length > 0 && (
                          <div>
                            <div className="text-xs text-gray-600 mb-1">Grateful for:</div>
                            <div className="flex gap-1 flex-wrap">
                              {entry.gratitude.map((item, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {item}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
