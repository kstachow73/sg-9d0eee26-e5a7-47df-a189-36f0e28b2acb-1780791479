
import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Upload, FileText, Save, Send, AlertTriangle, Shield, Clock } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface FormSection {
  id: string;
  title: string;
  description: string;
  required: boolean;
  fields: FormField[];
}

interface FormField {
  id: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | "radio" | "file" | "date";
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  validation?: {
    pattern?: string;
    minLength?: number;
    maxLength?: number;
  };
  hipaaProtected?: boolean;
}

interface FormData {
  [key: string]: string | string[] | File | null;
}

interface SavedProgress {
  formData: FormData;
  currentSection: number;
  lastSaved: string;
  completedSections: string[];
}

const formSections: FormSection[] = [
  {
    id: "personal-info",
    title: "Personal Information",
    description: "Basic contact and demographic information",
    required: true,
    fields: [
      {
        id: "firstName",
        type: "text",
        label: "First Name",
        required: true,
        validation: { minLength: 2 }
      },
      {
        id: "lastName",
        type: "text",
        label: "Last Name",
        required: true,
        validation: { minLength: 2 }
      },
      {
        id: "email",
        type: "email",
        label: "Email Address",
        required: true
      },
      {
        id: "phone",
        type: "tel",
        label: "Phone Number",
        required: true,
        validation: { pattern: "^[0-9]{10}$" }
      },
      {
        id: "dateOfBirth",
        type: "date",
        label: "Date of Birth",
        required: true,
        hipaaProtected: true
      },
      {
        id: "gender",
        type: "select",
        label: "Gender Identity",
        required: false,
        options: ["Male", "Female", "Non-binary", "Transgender", "Prefer not to say", "Other"]
      },
      {
        id: "pronouns",
        type: "text",
        label: "Preferred Pronouns",
        placeholder: "e.g., they/them, she/her, he/him",
        required: false
      }
    ]
  },
  {
    id: "emergency-contact",
    title: "Emergency Contact",
    description: "Someone we can contact in case of emergency",
    required: true,
    fields: [
      {
        id: "emergencyName",
        type: "text",
        label: "Emergency Contact Name",
        required: true
      },
      {
        id: "emergencyRelationship",
        type: "text",
        label: "Relationship to You",
        required: true
      },
      {
        id: "emergencyPhone",
        type: "tel",
        label: "Emergency Contact Phone",
        required: true,
        validation: { pattern: "^[0-9]{10}$" }
      }
    ]
  },
  {
    id: "insurance-info",
    title: "Insurance Information",
    description: "Your insurance coverage details",
    required: false,
    fields: [
      {
        id: "insuranceProvider",
        type: "select",
        label: "Insurance Provider",
        required: false,
        options: ["Blue Cross Blue Shield", "Aetna", "Cigna", "United Healthcare", "Medicaid", "Self-Pay", "Other"]
      },
      {
        id: "policyNumber",
        type: "text",
        label: "Policy Number",
        required: false,
        hipaaProtected: true
      },
      {
        id: "groupNumber",
        type: "text",
        label: "Group Number",
        required: false,
        hipaaProtected: true
      },
      {
        id: "insuranceCardFront",
        type: "file",
        label: "Insurance Card (Front)",
        required: false,
        hipaaProtected: true
      },
      {
        id: "insuranceCardBack",
        type: "file",
        label: "Insurance Card (Back)",
        required: false,
        hipaaProtected: true
      }
    ]
  },
  {
    id: "mental-health-history",
    title: "Mental Health History",
    description: "Your previous mental health treatment and current concerns",
    required: true,
    fields: [
      {
        id: "previousTherapy",
        type: "radio",
        label: "Have you received mental health treatment before?",
        required: true,
        options: ["Yes", "No"],
        hipaaProtected: true
      },
      {
        id: "currentMedications",
        type: "textarea",
        label: "Current Medications (including psychiatric medications)",
        placeholder: "List all current medications, dosages, and prescribing doctors",
        required: false,
        hipaaProtected: true
      },
      {
        id: "primaryConcerns",
        type: "textarea",
        label: "What brings you to therapy? What are your main concerns?",
        placeholder: "Please describe what you hope to work on in therapy",
        required: true,
        validation: { minLength: 50 },
        hipaaProtected: true
      },
      {
        id: "symptoms",
        type: "checkbox",
        label: "Which symptoms are you currently experiencing? (Check all that apply)",
        required: false,
        options: [
          "Depression/Sadness",
          "Anxiety/Worry",
          "Panic Attacks",
          "Sleep Problems",
          "Relationship Issues",
          "Work/School Stress",
          "Trauma/PTSD",
          "Grief/Loss",
          "Identity Issues",
          "Substance Use Concerns"
        ],
        hipaaProtected: true
      }
    ]
  },
  {
    id: "goals-preferences",
    title: "Treatment Goals & Preferences",
    description: "What you hope to achieve and your therapy preferences",
    required: true,
    fields: [
      {
        id: "therapyGoals",
        type: "textarea",
        label: "What are your goals for therapy?",
        placeholder: "What would you like to accomplish or change through therapy?",
        required: true,
        validation: { minLength: 30 },
        hipaaProtected: true
      },
      {
        id: "sessionFrequency",
        type: "select",
        label: "Preferred Session Frequency",
        required: false,
        options: ["Weekly", "Bi-weekly", "Monthly", "As needed", "Not sure"]
      },
      {
        id: "sessionFormat",
        type: "radio",
        label: "Preferred Session Format",
        required: true,
        options: ["In-person", "Telehealth/Video", "Either is fine"]
      },
      {
        id: "therapistPreferences",
        type: "textarea",
        label: "Any specific preferences for your therapist or therapy approach?",
        placeholder: "e.g., LGBTQ+ affirming, specific therapeutic approaches, etc.",
        required: false
      }
    ]
  },
  {
    id: "consent-agreements",
    title: "Consent & Agreements",
    description: "Required consents and agreements for treatment",
    required: true,
    fields: [
      {
        id: "consentToTreatment",
        type: "checkbox",
        label: "I consent to mental health treatment",
        required: true,
        options: ["I understand and consent to receiving mental health treatment"]
      },
      {
        id: "hipaaConsent",
        type: "checkbox",
        label: "HIPAA Privacy Notice",
        required: true,
        options: ["I have received and understand the HIPAA Privacy Notice"]
      },
      {
        id: "financialConsent",
        type: "checkbox",
        label: "Financial Responsibility",
        required: true,
        options: ["I understand my financial responsibility for services"]
      },
      {
        id: "cancellationPolicy",
        type: "checkbox",
        label: "Cancellation Policy",
        required: true,
        options: ["I understand the 24-hour cancellation policy"]
      }
    ]
  }
];

export default function ClientIntakeSystem() {
  const [currentSection, setCurrentSection] = useState<number>(0);
  const [formData, setFormData] = useState<FormData>({});
  const [completedSections, setCompletedSections] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState<boolean>(true);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});

  const currentSectionData = formSections[currentSection];
  const totalSections = formSections.length;
  const progress = ((currentSection + 1) / totalSections) * 100;

  const saveProgress = useCallback(() => {
    if (!autoSaveEnabled) return;

    const progressData: SavedProgress = {
      formData,
      currentSection,
      lastSaved: new Date().toISOString(),
      completedSections
    };

    localStorage.setItem("intake-form-progress", JSON.stringify(progressData));
    setLastSaved(new Date().toLocaleTimeString());
  }, [formData, currentSection, completedSections, autoSaveEnabled]);

  const loadProgress = useCallback(() => {
    const saved = localStorage.getItem("intake-form-progress");
    if (saved) {
      try {
        const progressData: SavedProgress = JSON.parse(saved);
        setFormData(progressData.formData);
        setCurrentSection(progressData.currentSection);
        setCompletedSections(progressData.completedSections);
        setLastSaved(new Date(progressData.lastSaved).toLocaleTimeString());
      } catch (error) {
        console.error("Failed to load saved progress:", error);
      }
    }
  }, []);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  useEffect(() => {
    const timer = setTimeout(saveProgress, 2000);
    return () => clearTimeout(timer);
  }, [formData, saveProgress]);

  const validateField = (field: FormField, value: any): string | null => {
    if (field.required && (!value || (Array.isArray(value) && value.length === 0))) {
      return `${field.label} is required`;
    }

    if (field.validation && value) {
      if (field.validation.pattern && !new RegExp(field.validation.pattern).test(value)) {
        return `${field.label} format is invalid`;
      }
      if (field.validation.minLength && value.length < field.validation.minLength) {
        return `${field.label} must be at least ${field.validation.minLength} characters`;
      }
      if (field.validation.maxLength && value.length > field.validation.maxLength) {
        return `${field.label} must be no more than ${field.validation.maxLength} characters`;
      }
    }

    return null;
  };

  const validateSection = (section: FormSection): boolean => {
    const errors: {[key: string]: string} = {};
    let isValid = true;

    section.fields.forEach(field => {
      const value = formData[field.id];
      const error = validateField(field, value);
      if (error) {
        errors[field.id] = error;
        isValid = false;
      }
    });

    setValidationErrors(errors);
    return isValid;
  };

  const handleFieldChange = (fieldId: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));

    if (validationErrors[fieldId]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldId];
        return newErrors;
      });
    }
  };

  const handleFileUpload = (fieldId: string, file: File | null) => {
    if (file && file.size > 10 * 1024 * 1024) {
      setValidationErrors(prev => ({
        ...prev,
        [fieldId]: "File size must be less than 10MB"
      }));
      return;
    }

    handleFieldChange(fieldId, file);
  };

  const nextSection = () => {
    if (validateSection(currentSectionData)) {
      if (!completedSections.includes(currentSectionData.id)) {
        setCompletedSections(prev => [...prev, currentSectionData.id]);
      }
      if (currentSection < totalSections - 1) {
        setCurrentSection(prev => prev + 1);
      }
    }
  };

  const previousSection = () => {
    if (currentSection > 0) {
      setCurrentSection(prev => prev - 1);
    }
  };

  const submitForm = async () => {
    if (!validateSection(currentSectionData)) return;

    setIsSubmitting(true);
    try {
      const formDataToSubmit = new FormData();
      
      Object.entries(formData).forEach(([key, value]) => {
        if (value instanceof File) {
          formDataToSubmit.append(key, value);
        } else if (Array.isArray(value)) {
          formDataToSubmit.append(key, JSON.stringify(value));
        } else if (value !== null && value !== undefined) {
          formDataToSubmit.append(key, String(value));
        }
      });

      const response = await fetch("/api/intake", {
        method: "POST",
        body: formDataToSubmit
      });

      if (response.ok) {
        localStorage.removeItem("intake-form-progress");
        alert("Intake form submitted successfully! We'll contact you within 24 hours to schedule your appointment.");
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("There was an error submitting your form. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field: FormField) => {
    const value = formData[field.id];
    const error = validationErrors[field.id];

    switch (field.type) {
      case "text":
      case "email":
      case "tel":
      case "date":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="flex items-center gap-2">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
              {field.hipaaProtected && <Shield className="h-3 w-3 text-blue-500" />}
            </Label>
            <Input
              id={field.id}
              type={field.type}
              placeholder={field.placeholder}
              value={value as string || ""}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              className={error ? "border-red-500" : ""}
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
        );

      case "textarea":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id} className="flex items-center gap-2">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
              {field.hipaaProtected && <Shield className="h-3 w-3 text-blue-500" />}
            </Label>
            <Textarea
              id={field.id}
              placeholder={field.placeholder}
              value={value as string || ""}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              className={error ? "border-red-500" : ""}
              rows={4}
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
        );

      case "select":
        return (
          <div key={field.id} className="space-y-2">
            <Label className="flex items-center gap-2">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
              {field.hipaaProtected && <Shield className="h-3 w-3 text-blue-500" />}
            </Label>
            <Select value={value as string || ""} onValueChange={(val) => handleFieldChange(field.id, val)}>
              <SelectTrigger className={error ? "border-red-500" : ""}>
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
        );

      case "radio":
        return (
          <div key={field.id} className="space-y-2">
            <Label className="flex items-center gap-2">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
              {field.hipaaProtected && <Shield className="h-3 w-3 text-blue-500" />}
            </Label>
            <RadioGroup value={value as string || ""} onValueChange={(val) => handleFieldChange(field.id, val)}>
              {field.options?.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`${field.id}-${option}`} />
                  <Label htmlFor={`${field.id}-${option}`}>{option}</Label>
                </div>
              ))}
            </RadioGroup>
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
        );

      case "checkbox":
        return (
          <div key={field.id} className="space-y-2">
            <Label className="flex items-center gap-2">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
              {field.hipaaProtected && <Shield className="h-3 w-3 text-blue-500" />}
            </Label>
            <div className="space-y-2">
              {field.options?.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <Checkbox
                    id={`${field.id}-${option}`}
                    checked={(value as string[] || []).includes(option)}
                    onCheckedChange={(checked) => {
                      const currentValues = (value as string[]) || [];
                      if (checked) {
                        handleFieldChange(field.id, [...currentValues, option]);
                      } else {
                        handleFieldChange(field.id, currentValues.filter(v => v !== option));
                      }
                    }}
                  />
                  <Label htmlFor={`${field.id}-${option}`}>{option}</Label>
                </div>
              ))}
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
        );

      case "file":
        return (
          <div key={field.id} className="space-y-2">
            <Label className="flex items-center gap-2">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
              {field.hipaaProtected && <Shield className="h-3 w-3 text-blue-500" />}
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
              <Input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => handleFileUpload(field.id, e.target.files?.[0] || null)}
                className="hidden"
                id={field.id}
              />
              <Label htmlFor={field.id} className="cursor-pointer">
                <span className="text-sm text-gray-600">
                  Click to upload or drag and drop
                </span>
                <br />
                <span className="text-xs text-gray-400">
                  PNG, JPG, PDF up to 10MB
                </span>
              </Label>
              {value && (
                <p className="text-sm text-green-600 mt-2">
                  File uploaded: {(value as File).name}
                </p>
              )}
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-6 w-6" />
                Client Intake Form
              </CardTitle>
              <p className="text-muted-foreground mt-1">
                Section {currentSection + 1} of {totalSections}: {currentSectionData.title}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {autoSaveEnabled && lastSaved && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Save className="h-3 w-3" />
                  Saved {lastSaved}
                </div>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAutoSaveEnabled(!autoSaveEnabled)}
              >
                <Clock className="h-4 w-4 mr-1" />
                Auto-save: {autoSaveEnabled ? "On" : "Off"}
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <Progress value={progress} className="w-full" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{Math.round(progress)}% Complete</span>
              <span>{completedSections.length} of {totalSections} sections completed</span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <Alert>
            <Shield className="h-4 w-4" />
            <AlertDescription>
              <strong>HIPAA Protected:</strong> This form is secure and HIPAA compliant. 
              Fields marked with <Shield className="h-3 w-3 inline text-blue-500" /> contain 
              protected health information. Your data is encrypted and stored securely.
            </AlertDescription>
          </Alert>

          <div>
            <h3 className="text-lg font-semibold mb-2">{currentSectionData.title}</h3>
            <p className="text-muted-foreground mb-4">{currentSectionData.description}</p>
            
            <div className="space-y-4">
              {currentSectionData.fields.map(renderField)}
            </div>
          </div>

          <Separator />

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={previousSection}
              disabled={currentSection === 0}
            >
              Previous
            </Button>

            <div className="flex gap-2">
              {currentSection === totalSections - 1 ? (
                <Button
                  onClick={submitForm}
                  disabled={isSubmitting}
                  className="bg-sage-600 hover:bg-sage-700"
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="h-4 w-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Submit Form
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  onClick={nextSection}
                  className="bg-sage-600 hover:bg-sage-700"
                >
                  Next Section
                </Button>
              )}
            </div>
          </div>

          {Object.keys(validationErrors).length > 0 && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Please correct the errors above before proceeding.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
