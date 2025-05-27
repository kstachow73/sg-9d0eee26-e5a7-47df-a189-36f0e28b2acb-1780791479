
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, Clock, AlertCircle } from "lucide-react";

interface AppointmentFormProps {
  onSubmit: (data: any) => void;
  className?: string;
}

export default function EnhancedAppointmentForm({ onSubmit, className }: AppointmentFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredContact: "email",
    appointmentType: "initial",
    concerns: "",
    previousTherapy: false,
    medications: "",
    emergencyContact: "",
    insuranceProvider: "",
    policyNumber: "",
    reminders: ["email", "text"],
    preferredDays: [],
    preferredTimes: []
  });
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleNext = () => {
    setStep(prev => prev + 1);
  };
  
  const handleBack = () => {
    setStep(prev => prev - 1);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Schedule Your Appointment</CardTitle>
        <CardDescription>
          Please provide some information to help us better serve you
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div>
                <Label>Preferred Contact Method</Label>
                <RadioGroup
                  value={formData.preferredContact}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, preferredContact: value }))}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="email" id="contact-email" />
                    <Label htmlFor="contact-email">Email</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="phone" id="contact-phone" />
                    <Label htmlFor="contact-phone">Phone</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="text" id="contact-text" />
                    <Label htmlFor="contact-text">Text Message</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}
          
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="appointmentType">Type of Appointment</Label>
                <RadioGroup
                  value={formData.appointmentType}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, appointmentType: value }))}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="initial" id="type-initial" />
                    <Label htmlFor="type-initial">Initial Consultation</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="followup" id="type-followup" />
                    <Label htmlFor="type-followup">Follow-up Session</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div>
                <Label htmlFor="concerns">Primary Concerns</Label>
                <Textarea
                  id="concerns"
                  name="concerns"
                  value={formData.concerns}
                  onChange={handleInputChange}
                  placeholder="Please briefly describe what brings you to therapy..."
                  className="h-32"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="previousTherapy"
                  checked={formData.previousTherapy}
                  onCheckedChange={(checked) => 
                    setFormData(prev => ({ ...prev, previousTherapy: checked as boolean }))
                  }
                />
                <Label htmlFor="previousTherapy">
                  I have previously attended therapy
                </Label>
              </div>
            </div>
          )}
          
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                <Input
                  id="insuranceProvider"
                  name="insuranceProvider"
                  value={formData.insuranceProvider}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <Label htmlFor="policyNumber">Policy Number</Label>
                <Input
                  id="policyNumber"
                  name="policyNumber"
                  value={formData.policyNumber}
                  onChange={handleInputChange}
                />
              </div>
              
              <Separator />
              
              <div>
                <Label>Appointment Reminders</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="reminder-email"
                      checked={formData.reminders.includes("email")}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setFormData(prev => ({
                            ...prev,
                            reminders: [...prev.reminders, "email"]
                          }));
                        } else {
                          setFormData(prev => ({
                            ...prev,
                            reminders: prev.reminders.filter(r => r !== "email")
                          }));
                        }
                      }}
                    />
                    <Label htmlFor="reminder-email">Email reminders</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="reminder-text"
                      checked={formData.reminders.includes("text")}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setFormData(prev => ({
                            ...prev,
                            reminders: [...prev.reminders, "text"]
                          }));
                        } else {
                          setFormData(prev => ({
                            ...prev,
                            reminders: prev.reminders.filter(r => r !== "text")
                          }));
                        }
                      }}
                    />
                    <Label htmlFor="reminder-text">Text message reminders</Label>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div className="flex justify-between pt-4 border-t">
            {step > 1 && (
              <Button type="button" variant="outline" onClick={handleBack}>
                Back
              </Button>
            )}
            {step < 3 ? (
              <Button type="button" onClick={handleNext}>
                Next
              </Button>
            ) : (
              <Button type="submit">
                Submit
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
