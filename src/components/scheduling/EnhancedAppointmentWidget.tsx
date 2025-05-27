
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Clock, Phone, Mail, ArrowRight } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface EnhancedAppointmentWidgetProps {
  onSubmit?: (data: AppointmentFormData) => void;
  services?: string[];
  className?: string;
}

export interface AppointmentFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: Date | undefined;
  time: string;
  message: string;
  newPatient: boolean;
}

export default function EnhancedAppointmentWidget({ 
  onSubmit, 
  services = [
    "Depression & Anxiety Therapy",
    "LGBTQ+ Affirming Care",
    "Telehealth Sessions",
    "Initial Consultation"
  ],
  className
}: EnhancedAppointmentWidgetProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: undefined,
    time: '',
    message: '',
    newPatient: true
  });
  
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);

  // Generate available times based on selected date
  useEffect(() => {
    if (formData.date) {
      const day = formData.date.getDay();
      // Weekend has fewer slots
      const isWeekend = day === 0 || day === 6;
      
      const times = [];
      const startHour = 9; // 9 AM
      const endHour = isWeekend ? 13 : 16; // 1 PM or 4 PM
      
      for (let hour = startHour; hour <= endHour; hour++) {
        times.push(`${hour}:00`);
        if (hour !== endHour) times.push(`${hour}:30`);
      }
      
      setAvailableTimes(times);
    } else {
      setAvailableTimes([]);
    }
  }, [formData.date]);

  const handleChange = useCallback((field: keyof AppointmentFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);
    
    try {
      // Track the appointment request
      trackEvent('appointment_request', { service: formData.service });
      
      // Submit the form data
      onSubmit?.(formData);
      
      // Show success state
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting appointment request:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, onSubmit]);

  const nextStep = useCallback(() => {
    setStep(prev => prev + 1);
  }, []);

  const prevStep = useCallback(() => {
    setStep(prev => prev - 1);
  }, []);

  const isStepValid = useCallback(() => {
    switch (step) {
      case 1:
        return !!formData.service;
      case 2:
        return !!formData.date && !!formData.time;
      case 3:
        return !!formData.name && !!formData.email && !!formData.phone;
      default:
        return true;
    }
  }, [step, formData]);

  if (submitted) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="text-center">Appointment Request Received</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p>Thank you for your appointment request. We'll contact you shortly to confirm your appointment.</p>
          <div className="pt-4">
            <Button onClick={() => {
              setFormData({
                name: '',
                email: '',
                phone: '',
                service: '',
                date: undefined,
                time: '',
                message: '',
                newPatient: true
              });
              setStep(1);
              setSubmitted(false);
            }}>
              Request Another Appointment
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-center">Schedule an Appointment</CardTitle>
      </CardHeader>
      <CardContent>
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Select Service</label>
              <Select
                value={formData.service}
                onValueChange={(value) => handleChange('service', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Are you a new patient?</label>
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant={formData.newPatient ? "default" : "outline"}
                  onClick={() => handleChange('newPatient', true)}
                >
                  Yes
                </Button>
                <Button
                  type="button"
                  variant={!formData.newPatient ? "default" : "outline"}
                  onClick={() => handleChange('newPatient', false)}
                >
                  No
                </Button>
              </div>
            </div>
            
            <div className="pt-4">
              <Button 
                onClick={nextStep} 
                disabled={!isStepValid()}
                className="w-full"
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Select Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.date ? format(formData.date, 'PPP') : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => handleChange('date', date)}
                    initialFocus
                    disabled={(date) => {
                      // Disable past dates and Sundays
                      const now = new Date();
                      now.setHours(0, 0, 0, 0);
                      return date < now || date.getDay() === 0;
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            {formData.date && (
              <div>
                <label className="block text-sm font-medium mb-1">Select Time</label>
                <Select
                  value={formData.time}
                  onValueChange={(value) => handleChange('time', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a time">
                      {formData.time ? (
                        <div className="flex items-center">
                          <Clock className="mr-2 h-4 w-4" />
                          {formData.time}
                        </div>
                      ) : (
                        "Choose a time"
                      )}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {availableTimes.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            
            <div className="pt-4 flex justify-between">
              <Button 
                variant="outline" 
                onClick={prevStep}
              >
                Back
              </Button>
              <Button 
                onClick={nextStep} 
                disabled={!isStepValid()}
              >
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Your Name</label>
              <Input
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Full Name"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="your@email.com"
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="(123) 456-7890"
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Additional Information (Optional)</label>
              <Textarea
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Please share any specific concerns or questions you have"
                rows={3}
              />
            </div>
            
            <div className="pt-4 flex justify-between">
              <Button 
                variant="outline" 
                onClick={prevStep}
              >
                Back
              </Button>
              <Button 
                onClick={handleSubmit} 
                disabled={!isStepValid() || isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Request Appointment"}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
