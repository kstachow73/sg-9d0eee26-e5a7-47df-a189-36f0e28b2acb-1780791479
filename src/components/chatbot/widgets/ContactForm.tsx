
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle } from "lucide-react";

interface ContactFormProps {
  setState: (state: any) => void;
  actionProvider: any;
}

const ContactForm: React.FC<ContactFormProps> = ({ setState, actionProvider }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    preferredContact: "email",
    consent: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData(prev => ({ ...prev, consent: checked }));
    
    if (errors.consent) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.consent;
        return newErrors;
      });
    }
  };

  const handleRadioChange = (value: string) => {
    setFormData(prev => ({ ...prev, preferredContact: value }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    
    if (formData.preferredContact === "phone" && !formData.phone.trim()) {
      newErrors.phone = "Phone number is required for phone contact";
    }
    
    if (!formData.consent) {
      newErrors.consent = "You must consent to be contacted";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      // Store contact info in localStorage for later use
      if (typeof window !== "undefined") {
        localStorage.setItem("chatbot_contact", JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          preferredContact: formData.preferredContact
        }));
      }
      
      // Update chatbot state with user info
      setState((prev: any) => ({
        ...prev,
        userInfo: {
          ...prev.userInfo,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          contactMethod: formData.preferredContact
        }
      }));
      
      // Add user message to chat
      const userMessage = {
        message: `I'd like to be contacted. My name is ${formData.name} and you can reach me at ${formData.preferredContact === "email" ? formData.email : formData.phone}.`,
        type: "user",
        id: Math.random(),
      };
      
      setState((prev: any) => ({
        ...prev,
        messages: [...prev.messages, userMessage],
      }));
      
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Let the bot respond
      setTimeout(() => {
        actionProvider.handleFollowUp();
      }, 600);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="p-4 bg-green-50 rounded-lg border border-green-200 text-center">
        <div className="flex justify-center mb-2">
          <div className="rounded-full bg-green-100 p-2">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
        </div>
        <h4 className="font-medium text-green-800 mb-1">Thank You!</h4>
        <p className="text-sm text-green-700">
          Your information has been submitted. We'll be in touch with you shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="contact-form mt-2 mb-2">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-sm font-medium">
            Your Name
          </Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`mt-1 ${errors.name ? 'border-red-300' : ''}`}
            placeholder="Full Name"
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1 flex items-center">
              <AlertCircle className="h-3 w-3 mr-1" />
              {errors.name}
            </p>
          )}
        </div>
        
        <div>
          <Label htmlFor="email" className="text-sm font-medium">
            Email Address
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className={`mt-1 ${errors.email ? 'border-red-300' : ''}`}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1 flex items-center">
              <AlertCircle className="h-3 w-3 mr-1" />
              {errors.email}
            </p>
          )}
        </div>
        
        <div>
          <Label htmlFor="phone" className="text-sm font-medium">
            Phone Number (Optional)
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className={`mt-1 ${errors.phone ? 'border-red-300' : ''}`}
            placeholder="(123) 456-7890"
          />
          {errors.phone && (
            <p className="text-xs text-red-500 mt-1 flex items-center">
              <AlertCircle className="h-3 w-3 mr-1" />
              {errors.phone}
            </p>
          )}
        </div>
        
        <div>
          <Label htmlFor="message" className="text-sm font-medium">
            Message (Optional)
          </Label>
          <Textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="mt-1"
            placeholder="Tell us briefly about your concerns..."
            rows={3}
          />
        </div>
        
        <div>
          <p className="text-sm font-medium mb-2">Preferred Contact Method</p>
          <div className="flex space-x-4">
            <div className="flex items-center">
              <input
                type="radio"
                id="email-contact"
                name="preferredContact"
                value="email"
                checked={formData.preferredContact === "email"}
                onChange={() => handleRadioChange("email")}
                className="h-4 w-4 text-sage-600 focus:ring-sage-500"
              />
              <Label htmlFor="email-contact" className="ml-2 text-sm">
                Email
              </Label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                id="phone-contact"
                name="preferredContact"
                value="phone"
                checked={formData.preferredContact === "phone"}
                onChange={() => handleRadioChange("phone")}
                className="h-4 w-4 text-sage-600 focus:ring-sage-500"
              />
              <Label htmlFor="phone-contact" className="ml-2 text-sm">
                Phone
              </Label>
            </div>
          </div>
        </div>
        
        <div className="flex items-start space-x-2">
          <Checkbox
            id="consent"
            checked={formData.consent}
            onCheckedChange={handleCheckboxChange}
            className={errors.consent ? 'border-red-300' : ''}
          />
          <div className="grid gap-1.5 leading-none">
            <Label
              htmlFor="consent"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              I consent to being contacted about my inquiry
            </Label>
            <p className="text-xs text-muted-foreground">
              Your information is protected by our privacy policy.
            </p>
            {errors.consent && (
              <p className="text-xs text-red-500 flex items-center">
                <AlertCircle className="h-3 w-3 mr-1" />
                {errors.consent}
              </p>
            )}
          </div>
        </div>
        
        <Button
          type="submit"
          className="w-full bg-sage-600 hover:bg-sage-700 text-white"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Contact Request"}
        </Button>
        
        <p className="text-xs text-center text-gray-500">
          This form is for general inquiries only. For immediate assistance, please call (866) 227-2708.
        </p>
      </form>
    </div>
  );
};

export default ContactForm;
