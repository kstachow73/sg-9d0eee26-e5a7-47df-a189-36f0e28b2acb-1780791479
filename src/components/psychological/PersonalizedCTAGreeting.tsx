// START: personalized-cta-greeting-logic
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface PersonalizedCTAGreetingProps {
  defaultMessage?: string;
  ctaText?: string;
  onCTAClick?: () => void;
}

export default function PersonalizedCTAGreeting({ 
  defaultMessage = "Take the first step toward better mental health",
  ctaText = "Schedule Your Consultation",
  onCTAClick 
}: PersonalizedCTAGreetingProps) {
  const [personalizedMessage, setPersonalizedMessage] = useState(defaultMessage);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    // Check URL query parameters for name
    const urlParams = new URLSearchParams(window.location.search);
    const nameFromURL = urlParams.get('name') || urlParams.get('firstName');
    
    // Check localStorage for stored name
    const nameFromStorage = localStorage.getItem('userName') || localStorage.getItem('clientName');
    
    const detectedName = nameFromURL || nameFromStorage;
    
    if (detectedName) {
      setUserName(detectedName);
      
      // Personalized messages based on name presence
      const personalizedMessages = [
        `Hi ${detectedName}, ready to start your healing journey?`,
        `Welcome back, ${detectedName}. Let's continue your progress.`,
        `${detectedName}, take the next step in your mental health journey.`,
        `Hello ${detectedName}, your path to wellness starts here.`
      ];
      
      // Select message based on time of day or random
      const hour = new Date().getHours();
      let messageIndex = 0;
      
      if (hour < 12) messageIndex = 0; // Morning
      else if (hour < 17) messageIndex = 1; // Afternoon  
      else messageIndex = 2; // Evening
      
      setPersonalizedMessage(personalizedMessages[messageIndex]);
      
      // Store name in localStorage if it came from URL
      if (nameFromURL && !nameFromStorage) {
        localStorage.setItem('userName', nameFromURL);
      }
    }
  }, []);

  const handleCTAClick = () => {
    // Track personalized CTA click
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'personalized_cta_click', {
        event_category: 'engagement',
        event_label: userName ? 'personalized' : 'generic',
        user_name: userName || 'anonymous'
      });
    }
    
    if (onCTAClick) {
      onCTAClick();
    } else {
      // Default action - scroll to contact or open scheduling
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="text-center space-y-4">
      <h2 className="text-2xl md:text-3xl font-bold text-sage-800 leading-tight">
        {personalizedMessage}
      </h2>
      
      {userName && (
        <p className="text-sage-600 text-lg">
          We're here to support you every step of the way.
        </p>
      )}
      
      <Button 
        onClick={handleCTAClick}
        size="lg"
        className="bg-sage-600 hover:bg-sage-700 text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      >
        {userName ? `${ctaText}, ${userName}` : ctaText}
      </Button>
      
      {!userName && (
        <div className="mt-4">
          <input
            type="text"
            placeholder="Enter your first name (optional)"
            className="px-4 py-2 border border-sage-300 rounded-lg mr-2 focus:outline-none focus:ring-2 focus:ring-sage-500"
            onBlur={(e) => {
              if (e.target.value.trim()) {
                localStorage.setItem('userName', e.target.value.trim());
                setUserName(e.target.value.trim());
                setPersonalizedMessage(`Hi ${e.target.value.trim()}, ready to start your healing journey?`);
              }
            }}
          />
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              const input = document.querySelector('input[placeholder*="first name"]') as HTMLInputElement;
              if (input && input.value.trim()) {
                localStorage.setItem('userName', input.value.trim());
                setUserName(input.value.trim());
                setPersonalizedMessage(`Hi ${input.value.trim()}, ready to start your healing journey?`);
              }
            }}
          >
            Personalize
          </Button>
        </div>
      )}
    </div>
  );
}
