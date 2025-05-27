
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Phone, Mail, ArrowRight, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ClientIntakeData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  zipCode: string;
  preferredService: string;
  symptoms: string[];
  urgency: "low" | "medium" | "high";
  previousTherapy: boolean;
  insuranceProvider?: string;
  preferredDays: string[];
  preferredTimes: string[];
  additionalNotes: string;
}

interface ChatbotSPBridgeProps {
  initialData?: Partial<ClientIntakeData>;
  onComplete?: (data: ClientIntakeData) => void;
  onScheduleRedirect?: (data: ClientIntakeData) => void;
}

const symptomOptions = [
  "Anxiety", "Depression", "Panic Attacks", "Worry", "Sadness",
  "Stress", "Relationship Issues", "Identity Questions", "Trauma",
  "Sleep Problems", "Concentration Issues", "Mood Swings"
];

const serviceOptions = [
  { value: "anxiety", label: "Anxiety Treatment" },
  { value: "depression", label: "Depression Therapy" },
  { value: "lgbtq", label: "LGBTQ+ Affirming Care" },
  { value: "general", label: "General Mental Health" },
  { value: "couples", label: "Couples Therapy" }
];

const insuranceProviders = [
  "Blue Cross Blue Shield", "Aetna", "Cigna", "UnitedHealth",
  "Humana", "Medicaid", "Medicare", "Self-Pay", "Other"
];

export default function ChatbotSPBridge({ 
  initialData, 
  onComplete, 
  onScheduleRedirect 
}: ChatbotSPBridgeProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<ClientIntakeData>>({
    symptoms: [],
    preferredDays: [],
    preferredTimes: [],
    urgency: "medium",
    previousTherapy: false,
    zipCode: "48439",
    ...initialData
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const totalSteps = 5;

  const updateFormData = (field: keyof ClientIntakeData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: "symptoms" | "preferredDays" | "preferredTimes", item: string) => {
    const currentArray = formData[field] || [];
    const newArray = currentArray.includes(item)
      ? currentArray.filter(i => i !== item)
      : [...currentArray, item];
    updateFormData(field, newArray);
  };

  const saveToLocalStorage = () => {
    localStorage.setItem("sp_intake_data", JSON.stringify(formData));
    localStorage.setItem("sp_intake_timestamp", new Date().toISOString());
  };

  const handleNext = () => {
    saveToLocalStorage();
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const completeData = formData as ClientIntakeData;
      
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...completeData,
          source: "chatbot_bridge",
          timestamp: new Date().toISOString()
        }),
      });

      if (response.ok) {
        setIsComplete(true);
        saveToLocalStorage();
        
        if (onComplete) {
          onComplete(completeData);
        }

        setTimeout(() => {
          if (onScheduleRedirect) {
            onScheduleRedirect(completeData);
          }
        }, 2000);
      }
    } catch (error) {
      console.error("Error submitting intake:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.firstName && formData.lastName && formData.email;
      case 2:
        return formData.phone && formData.dateOfBirth && formData.zipCode;
      case 3:
        return formData.preferredService && formData.symptoms && formData.symptoms.length > 0;
      case 4:
        return formData.preferredDays && formData.preferredDays.length > 0;
      case 5:
        return true;
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName || ""}
                  onChange={(e) => updateFormData("firstName", e.target.value)}
                  placeholder="Enter your first name"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName || ""}
                  onChange={(e) => updateFormData("lastName", e.target.value)}
                  placeholder="Enter your last name"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email || ""}
                onChange={(e) => updateFormData("email", e.target.value)}
                placeholder="your.email@example.com"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone || ""}
                onChange={(e) => updateFormData("phone", e.target.value)}
                placeholder="(555) 123-4567"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth || ""}
                  onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="zipCode">Zip Code *</Label>
                <Input
                  id="zipCode"
                  value={formData.zipCode || ""}
                  onChange={(e) => updateFormData("zipCode", e.target.value)}
                  placeholder="48439"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <Label>Preferred Service Type *</Label>
              <Select
                value={formData.preferredService || ""}
                onValueChange={(value) => updateFormData("preferredService", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a service type" />
                </SelectTrigger>
                <SelectContent>
                  {serviceOptions.map((service) => (
                    <SelectItem key={service.value} value={service.value}>
                      {service.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>What brings you to therapy? (Select all that apply) *</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {symptomOptions.map((symptom) => (
                  <div key={symptom} className="flex items-center space-x-2">
                    <Checkbox
                      id={symptom}
                      checked={formData.symptoms?.includes(symptom) || false}
                      onCheckedChange={() => toggleArrayItem("symptoms", symptom)}
                    />
                    <Label htmlFor={symptom} className="text-sm">
                      {symptom}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label>How urgent is your need for therapy?</Label>
              <Select
                value={formData.urgency || "medium"}
                onValueChange={(value: "low" | "medium" | "high") => updateFormData("urgency", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - I can wait a few weeks</SelectItem>
                  <SelectItem value="medium">Medium - Within the next week</SelectItem>
                  <SelectItem value="high">High - As soon as possible</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <Label>Preferred Days (Select all that work) *</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => (
                  <div key={day} className="flex items-center space-x-2">
                    <Checkbox
                      id={day}
                      checked={formData.preferredDays?.includes(day) || false}
                      onCheckedChange={() => toggleArrayItem("preferredDays", day)}
                    />
                    <Label htmlFor={day} className="text-sm">{day}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label>Preferred Times</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {["Morning (9-12)", "Afternoon (12-5)", "Evening (5-8)"].map((time) => (
                  <div key={time} className="flex items-center space-x-2">
                    <Checkbox
                      id={time}
                      checked={formData.preferredTimes?.includes(time) || false}
                      onCheckedChange={() => toggleArrayItem("preferredTimes", time)}
                    />
                    <Label htmlFor={time} className="text-sm">{time}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label>Insurance Provider</Label>
              <Select
                value={formData.insuranceProvider || ""}
                onValueChange={(value) => updateFormData("insuranceProvider", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your insurance" />
                </SelectTrigger>
                <SelectContent>
                  {insuranceProviders.map((provider) => (
                    <SelectItem key={provider} value={provider}>
                      {provider}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <Label>Additional Notes or Questions</Label>
              <Textarea
                value={formData.additionalNotes || ""}
                onChange={(e) => updateFormData("additionalNotes", e.target.value)}
                placeholder="Anything else you'd like Kevin to know before your first session?"
                rows={4}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="previousTherapy"
                checked={formData.previousTherapy || false}
                onCheckedChange={(checked) => updateFormData("previousTherapy", checked)}
              />
              <Label htmlFor="previousTherapy" className="text-sm">
                I have been in therapy before
              </Label>
            </div>

            <div className="bg-sage-50 p-4 rounded-lg">
              <h4 className="font-medium text-sage-900 mb-2">Review Your Information</h4>
              <div className="space-y-2 text-sm text-sage-700">
                <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                <p><strong>Service:</strong> {serviceOptions.find(s => s.value === formData.preferredService)?.label}</p>
                <p><strong>Concerns:</strong> {formData.symptoms?.join(", ")}</p>
                <p><strong>Urgency:</strong> {formData.urgency}</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-green-900 mb-2">
            Information Submitted Successfully!
          </h3>
          <p className="text-green-700 mb-4">
            Your intake information has been securely saved. You'll now be redirected to schedule your appointment with Kevin.
          </p>
          <div className="animate-pulse">
            <p className="text-sm text-green-600">Redirecting to scheduler...</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Schedule Your Appointment</CardTitle>
          <Badge variant="outline">
            Step {currentStep} of {totalSteps}
          </Badge>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-sage-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </CardHeader>

      <CardContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            Previous
          </Button>

          {currentStep < totalSteps ? (
            <Button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="bg-sage-600 hover:bg-sage-700"
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!isStepValid() || isSubmitting}
              className="bg-sage-600 hover:bg-sage-700"
            >
              {isSubmitting ? "Submitting..." : "Complete & Schedule"}
              <Calendar className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
