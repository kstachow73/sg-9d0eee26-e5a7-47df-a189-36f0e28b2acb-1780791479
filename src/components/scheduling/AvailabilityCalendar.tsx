
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { CalendarDays, Clock, ArrowRight } from "lucide-react";

interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

interface AvailabilityCalendarProps {
  onTimeSelected: (date: Date, time: string) => void;
  className?: string;
}

export default function AvailabilityCalendar({ onTimeSelected, className }: AvailabilityCalendarProps) {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | undefined>(undefined);
  const [serviceType, setServiceType] = useState<string>("individual");
  
  // Mock data - in a real app, this would come from an API
  const availableTimeSlots: Record<string, TimeSlot[]> = {
    individual: [
      { id: "1", time: "9:00 AM", available: true },
      { id: "2", time: "10:00 AM", available: true },
      { id: "3", time: "11:00 AM", available: false },
      { id: "4", time: "1:00 PM", available: true },
      { id: "5", time: "2:00 PM", available: true },
      { id: "6", time: "3:00 PM", available: false },
      { id: "7", time: "4:00 PM", available: true }
    ],
    couples: [
      { id: "1", time: "9:00 AM", available: false },
      { id: "2", time: "10:00 AM", available: true },
      { id: "3", time: "11:00 AM", available: true },
      { id: "4", time: "1:00 PM", available: false },
      { id: "5", time: "2:00 PM", available: true },
      { id: "6", time: "3:00 PM", available: true },
      { id: "7", time: "4:00 PM", available: false }
    ],
    telehealth: [
      { id: "1", time: "9:00 AM", available: true },
      { id: "2", time: "10:00 AM", available: false },
      { id: "3", time: "11:00 AM", available: true },
      { id: "4", time: "1:00 PM", available: true },
      { id: "5", time: "2:00 PM", available: false },
      { id: "6", time: "3:00 PM", available: true },
      { id: "7", time: "4:00 PM", available: true }
    ]
  };
  
  // Function to determine if a date should be disabled
  // In a real app, this would check against available dates from the API
  const isDateDisabled = (date: Date) => {
    const day = date.getDay();
    // Disable weekends (0 = Sunday, 6 = Saturday)
    return day === 0 || day === 6;
  };
  
  const handleContinue = () => {
    if (date && selectedTime) {
      onTimeSelected(date, selectedTime);
    }
  };
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5" /> Select Appointment Time
        </CardTitle>
        <CardDescription>
          Choose a date and time for your therapy session
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="service-type">Service Type</Label>
          <Select 
            value={serviceType} 
            onValueChange={setServiceType}
          >
            <SelectTrigger id="service-type">
              <SelectValue placeholder="Select service type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="individual">Individual Therapy</SelectItem>
              <SelectItem value="couples">Couples Therapy</SelectItem>
              <SelectItem value="telehealth">Telehealth Session</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
          <div className="flex-1 border rounded-md p-3">
            <h3 className="font-medium mb-2">Select Date</h3>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={isDateDisabled}
              className="rounded-md border"
            />
          </div>
          
          <div className="flex-1 border rounded-md p-3">
            <h3 className="font-medium mb-2 flex items-center">
              <Clock className="h-4 w-4 mr-2" /> Available Times
            </h3>
            {date ? (
              <div className="grid grid-cols-2 gap-2">
                {availableTimeSlots[serviceType].map((slot) => (
                  <Button
                    key={slot.id}
                    variant={selectedTime === slot.time ? "default" : "outline"}
                    disabled={!slot.available}
                    onClick={() => setSelectedTime(slot.time)}
                    className="justify-start"
                  >
                    {slot.time}
                  </Button>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                Please select a date to see available times
              </p>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          disabled={!date || !selectedTime}
          onClick={handleContinue}
        >
          Continue <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
