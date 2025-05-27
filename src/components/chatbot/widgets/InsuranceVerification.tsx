
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface InsuranceVerificationProps {
  setState: (state: any) => void;
  actionProvider: any;
}

const InsuranceVerification: React.FC<InsuranceVerificationProps> = ({ 
  setState, 
  actionProvider 
}) => {
  const [selectedInsurance, setSelectedInsurance] = useState<string>("");
  
  const insuranceProviders = [
    "Blue Cross Blue Shield",
    "Blue Care Network",
    "Aetna",
    "Cigna",
    "United Healthcare",
    "Medicare",
    "Meridian",
    "Optum",
    "Beacon Health Options",
    "McLaren Health Plan",
    "Other/Not Listed",
    "I don't have insurance"
  ];

  const handleInsuranceSelect = (insurance: string) => {
    setSelectedInsurance(insurance);
  };

  const handleSubmit = () => {
    if (!selectedInsurance) return;
    
    // Add user message to the chat
    const userMessage = {
      message: `My insurance is ${selectedInsurance}`,
      type: "user",
      id: Math.random(),
    };

    setState((prev: any) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      userInfo: {
        ...prev.userInfo,
        insuranceProvider: selectedInsurance
      }
    }));

    // Handle the insurance selection
    setTimeout(() => {
      actionProvider.handleInsuranceSelected(selectedInsurance);
    }, 300);
  };

  return (
    <div className="insurance-verification mt-2 mb-2">
      <div className="bg-sage-50 p-3 rounded-lg border border-sage-100 mb-3">
        <p className="text-sm text-gray-700 mb-2">
          Please select your insurance provider:
        </p>
        
        <RadioGroup 
          value={selectedInsurance} 
          className="space-y-2 max-h-[150px] overflow-y-auto pr-1"
        >
          {insuranceProviders.map((provider) => (
            <div 
              key={provider}
              className="flex items-center space-x-2 p-2 rounded-md hover:bg-sage-100/50 cursor-pointer"
              onClick={() => handleInsuranceSelect(provider)}
            >
              <RadioGroupItem 
                value={provider} 
                id={`insurance-${provider.replace(/\s+/g, '-').toLowerCase()}`} 
                checked={selectedInsurance === provider}
              />
              <Label 
                htmlFor={`insurance-${provider.replace(/\s+/g, '-').toLowerCase()}`}
                className="cursor-pointer"
              >
                {provider}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      
      <Button
        onClick={handleSubmit}
        disabled={!selectedInsurance}
        className="w-full bg-sage-600 hover:bg-sage-700 text-white disabled:opacity-50"
      >
        Verify Coverage
      </Button>
    </div>
  );
};

export default InsuranceVerification;
