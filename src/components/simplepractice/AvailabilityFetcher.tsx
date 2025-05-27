
"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, AlertCircle } from "lucide-react";

interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  available: boolean;
  provider: string;
  appointmentType: string;
}

interface AvailabilityData {
  date: string;
  slots: TimeSlot[];
  totalSlots: number;
  availableSlots: number;
}

interface AvailabilityFetcherProps {
  practiceId?: string;
  providerId?: string;
  onAvailabilityUpdate: (availability: AvailabilityData[]) => void;
  onError: (error: string) => void;
}

export default function AvailabilityFetcher({ 
  practiceId = "demo", 
  providerId = "kevin-stachowiak",
  onAvailabilityUpdate,
  onError 
}: AvailabilityFetcherProps) {
  const [availability, setAvailability] = useState<AvailabilityData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastFetch, setLastFetch] = useState<string | null>(null);
  const [fetchInterval, setFetchInterval] = useState<NodeJS.Timeout | null>(null);

  const appointmentTypes = useMemo(() => [
    "Initial Consultation",
    "Individual Therapy",
    "Couples Therapy",
    "Group Therapy",
    "Telehealth Session"
  ], []);

  const generateMockAvailability = useCallback((daysAhead: number = 7): AvailabilityData[] => {
    const mockData: AvailabilityData[] = [];
    const today = new Date();

    for (let i = 1; i <= daysAhead; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Skip weekends for this demo
      if (date.getDay() === 0 || date.getDay() === 6) continue;

      const slots: TimeSlot[] = [];
      const startHour = 9;
      const endHour = 17;
      
      for (let hour = startHour; hour < endHour; hour++) {
        const slotId = `${date.toISOString().split('T')[0]}-${hour}`;
        const startTime = `${hour.toString().padStart(2, '0')}:00`;
        const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;
        
        // Randomly make some slots unavailable
        const available = Math.random() > 0.3;
        const appointmentType = appointmentTypes[Math.floor(Math.random() * appointmentTypes.length)];

        slots.push({
          id: slotId,
          startTime,
          endTime,
          available,
          provider: providerId,
          appointmentType
        });
      }

      const availableSlots = slots.filter(slot => slot.available).length;

      mockData.push({
        date: date.toISOString().split('T')[0],
        slots,
        totalSlots: slots.length,
        availableSlots
      });
    }

    return mockData;
  }, [appointmentTypes, providerId]);

  const fetchAvailability = useCallback(async () => {
    setIsLoading(true);
    
    try {
      // In a real implementation, this would call the SimplePractice API
      // For now, we'll simulate the API call with mock data
      
      const response = await fetch(`/api/simplepractice/availability?practiceId=${practiceId}&providerId=${providerId}`);
      
      if (!response.ok) {
        // If API fails, use mock data
        console.warn("SimplePractice API unavailable, using mock data");
        const mockData = generateMockAvailability();
        setAvailability(mockData);
        onAvailabilityUpdate(mockData);
        setLastFetch(new Date().toISOString());
        return;
      }

      const data = await response.json();
      setAvailability(data.availability || []);
      onAvailabilityUpdate(data.availability || []);
      setLastFetch(new Date().toISOString());
      
    } catch (error) {
      console.error("Error fetching availability:", error);
      
      // Fallback to mock data
      const mockData = generateMockAvailability();
      setAvailability(mockData);
      onAvailabilityUpdate(mockData);
      onError("Using demo availability data. Connect to SimplePractice for real-time scheduling.");
      setLastFetch(new Date().toISOString());
    } finally {
      setIsLoading(false);
    }
  }, [practiceId, providerId, onAvailabilityUpdate, onError, generateMockAvailability]);

  const startAutoRefresh = useCallback(() => {
    // Refresh availability every 5 minutes
    const interval = setInterval(() => {
      fetchAvailability();
    }, 5 * 60 * 1000);
    
    setFetchInterval(interval);
    return interval;
  }, [fetchAvailability]);

  const stopAutoRefresh = useCallback(() => {
    if (fetchInterval) {
      clearInterval(fetchInterval);
      setFetchInterval(null);
    }
  }, [fetchInterval]);

  useEffect(() => {
    // Initial fetch
    fetchAvailability();
    
    // Start auto-refresh
    const interval = startAutoRefresh();
    
    return () => {
      clearInterval(interval);
    };
  }, [fetchAvailability, startAutoRefresh]);

  const getAvailabilityStatus = (data: AvailabilityData) => {
    const percentage = (data.availableSlots / data.totalSlots) * 100;
    
    if (percentage >= 70) return { status: "high", color: "bg-green-100 text-green-800", label: "High Availability" };
    if (percentage >= 30) return { status: "medium", color: "bg-yellow-100 text-yellow-800", label: "Limited Availability" };
    return { status: "low", color: "bg-red-100 text-red-800", label: "Low Availability" };
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getTotalAvailableSlots = () => {
    return availability.reduce((total, day) => total + day.availableSlots, 0);
  };

  return (
    <div className="space-y-6">
      {/* Availability Overview */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-sage-800">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Availability Overview
            </div>
            <Button 
              onClick={fetchAvailability} 
              disabled={isLoading}
              size="sm"
              variant="outline"
            >
              {isLoading ? "Refreshing..." : "Refresh"}
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-sage-800">
                {getTotalAvailableSlots()}
              </div>
              <div className="text-sm text-sage-600">Available Slots</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sage-800">
                {availability.length}
              </div>
              <div className="text-sm text-sage-600">Days Loaded</div>
            </div>
            <div className="text-center">
              <Badge className="bg-sage-100 text-sage-800">
                {fetchInterval ? "Auto-Refresh On" : "Manual Refresh"}
              </Badge>
              <div className="text-sm text-sage-600 mt-1">Update Status</div>
            </div>
          </div>
          
          {lastFetch && (
            <p className="text-xs text-sage-500 text-center">
              Last updated: {new Date(lastFetch).toLocaleTimeString()}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Daily Availability */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="text-sage-800">Daily Availability</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sage-600 mx-auto mb-2"></div>
              <p className="text-sage-600">Loading availability...</p>
            </div>
          ) : availability.length === 0 ? (
            <div className="text-center py-8">
              <AlertCircle className="h-12 w-12 text-sage-400 mx-auto mb-2" />
              <p className="text-sage-600">No availability data found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {availability.map((day) => {
                const status = getAvailabilityStatus(day);
                return (
                  <div key={day.date} className="p-4 border border-sage-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-sage-800">
                        {formatDate(day.date)}
                      </h4>
                      <Badge className={status.color}>
                        {status.label}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-sage-600">Available:</span>
                        <span className="text-sage-800 ml-2 font-medium">
                          {day.availableSlots} slots
                        </span>
                      </div>
                      <div>
                        <span className="text-sage-600">Total:</span>
                        <span className="text-sage-800 ml-2">
                          {day.totalSlots} slots
                        </span>
                      </div>
                    </div>
                    
                    {/* Available Time Slots */}
                    <div className="flex flex-wrap gap-2">
                      {day.slots
                        .filter(slot => slot.available)
                        .slice(0, 6) // Show first 6 available slots
                        .map((slot) => (
                          <div
                            key={slot.id}
                            className="px-2 py-1 bg-sage-50 border border-sage-200 rounded text-xs"
                          >
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {slot.startTime}
                            </div>
                          </div>
                        ))}
                      {day.availableSlots > 6 && (
                        <div className="px-2 py-1 bg-gray-50 border border-gray-200 rounded text-xs text-gray-600">
                          +{day.availableSlots - 6} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Provider Information */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <User className="h-5 w-5" />
            Provider Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <span className="text-sage-600">Provider ID:</span>
              <span className="text-sage-800 ml-2 font-mono text-sm">{providerId}</span>
            </div>
            <div>
              <span className="text-sage-600">Practice ID:</span>
              <span className="text-sage-800 ml-2 font-mono text-sm">{practiceId}</span>
            </div>
            <div>
              <span className="text-sage-600">Available Services:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {appointmentTypes.map((type, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {type}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Auto-Refresh Controls */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <AlertCircle className="h-5 w-5" />
            SimplePractice Integration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-blue-800 space-y-2">
            <p>
              This component fetches real-time availability from SimplePractice when properly configured.
            </p>
            <div className="flex gap-2">
              <Button
                onClick={fetchInterval ? stopAutoRefresh : startAutoRefresh}
                size="sm"
                variant="outline"
                className="border-blue-300"
              >
                {fetchInterval ? "Stop Auto-Refresh" : "Start Auto-Refresh"}
              </Button>
              <Button
                onClick={fetchAvailability}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Manual Refresh
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
