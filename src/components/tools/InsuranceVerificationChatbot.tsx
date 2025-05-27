
import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Phone, Download, Mail, MessageCircle, Calendar, Shield, CheckCircle, AlertCircle } from "lucide-react";

interface InsuranceInfo {
  name: string;
  dateOfBirth: string;
  zipCode: string;
  insurancePlan: string;
  memberID?: string;
  groupNumber?: string;
}

interface InsuranceProvider {
  name: string;
  phone: string;
  website: string;
  commonPlans: string[];
  verificationTips: string[];
}

interface VerificationStep {
  step: number;
  title: string;
  description: string;
  completed: boolean;
}

export default function InsuranceVerificationChatbot() {
  const [currentStep, setCurrentStep] = useState(0);
  const [insuranceInfo, setInsuranceInfo] = useState<InsuranceInfo>({
    name: "",
    dateOfBirth: "",
    zipCode: "",
    insurancePlan: ""
  });
  const [selectedProvider, setSelectedProvider] = useState<InsuranceProvider | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [preferredContact, setPreferredContact] = useState<"call" | "email" | "chat" | null>(null);

  const insuranceProviders: InsuranceProvider[] = [
    {
      name: "Blue Cross Blue Shield",
      phone: "1-800-482-4045",
      website: "bcbsm.com",
      commonPlans: ["PPO", "HMO", "EPO", "Traditional"],
      verificationTips: [
        "Have your member ID card ready",
        "Ask about mental health benefits specifically",
        "Confirm if prior authorization is needed",
        "Check your annual deductible and out-of-pocket maximum"
      ]
    },
    {
      name: "Aetna",
      phone: "1-800-872-3862",
      website: "aetna.com",
      commonPlans: ["Better Health", "CVS Health", "Open Choice"],
      verificationTips: [
        "Verify in-network providers in your area",
        "Ask about copay vs. coinsurance for therapy",
        "Check if you need a referral from primary care",
        "Confirm session limits per year"
      ]
    },
    {
      name: "Priority Health",
      phone: "1-800-446-5674",
      website: "priorityhealth.com",
      commonPlans: ["HMO", "PPO", "Medicare Advantage"],
      verificationTips: [
        "Confirm coverage for outpatient mental health",
        "Ask about telehealth coverage",
        "Check if pre-authorization is required",
        "Verify your current deductible status"
      ]
    },
    {
      name: "Medicaid (Michigan)",
      phone: "1-800-642-3195",
      website: "michigan.gov/mdhhs",
      commonPlans: ["Healthy Michigan Plan", "Traditional Medicaid"],
      verificationTips: [
        "Confirm your current eligibility status",
        "Ask about covered mental health services",
        "Check if you need to choose a health plan",
        "Verify provider network in your area"
      ]
    },
    {
      name: "Other Insurance",
      phone: "",
      website: "",
      commonPlans: ["Contact your insurance directly"],
      verificationTips: [
        "Call the customer service number on your insurance card",
        "Ask specifically about mental health benefits",
        "Confirm if our practice is in-network",
        "Get details about copays and deductibles"
      ]
    }
  ];

  const verificationSteps: VerificationStep[] = [
    {
      step: 1,
      title: "Basic Information",
      description: "We'll collect your basic details to help verify coverage",
      completed: false
    },
    {
      step: 2,
      title: "Insurance Details",
      description: "Tell us about your insurance plan",
      completed: false
    },
    {
      step: 3,
      title: "Verification Resources",
      description: "Get personalized verification tools and contacts",
      completed: false
    },
    {
      step: 4,
      title: "Next Steps",
      description: "Choose how you'd like to proceed",
      completed: false
    }
  ];

  const handleInputChange = (field: keyof InsuranceInfo, value: string) => {
    setInsuranceInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (currentStep < verificationSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInsuranceSelect = (planName: string) => {
    const provider = insuranceProviders.find(p => 
      p.name.toLowerCase().includes(planName.toLowerCase()) ||
      p.commonPlans.some(plan => plan.toLowerCase().includes(planName.toLowerCase()))
    ) || insuranceProviders.find(p => p.name === "Other Insurance");

    setSelectedProvider(provider || null);
    handleInputChange("insurancePlan", planName);
  };

  const generateVerificationPDF = () => {
    const content = `
INSURANCE VERIFICATION GUIDE
Generated on: ${new Date().toLocaleDateString()}

PATIENT INFORMATION:
Name: ${insuranceInfo.name}
Date of Birth: ${insuranceInfo.dateOfBirth}
ZIP Code: ${insuranceInfo.zipCode}
Insurance Plan: ${insuranceInfo.insurancePlan}

VERIFICATION CHECKLIST:
□ Call your insurance company at: ${selectedProvider?.phone || "Number on your insurance card"}
□ Have your member ID card ready
□ Ask these specific questions:

QUESTIONS TO ASK YOUR INSURANCE:
1. "Is A Healthier You Counseling Center in my network?"
   - Provider: Kevin B. Stachowiak, LMSW
   - Address: 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439
   - Phone: (866) 227-2708

2. "What are my mental health benefits?"
   - Copay amount for therapy sessions
   - Annual deductible for mental health
   - Session limits per year
   - Coverage percentage after deductible

3. "Do I need a referral or prior authorization?"
   - For outpatient mental health services
   - For telehealth appointments

4. "What is my current deductible status?"
   - How much have I met this year?
   - What is my out-of-pocket maximum?

VERIFICATION TIPS:
${selectedProvider?.verificationTips.map(tip => `• ${tip}`).join('\n') || '• Contact your insurance directly for specific coverage details'}

NEXT STEPS:
□ Complete verification call
□ Schedule appointment: (866) 227-2708
□ Bring insurance card to first appointment
□ Ask about payment options if needed

CONTACT INFORMATION:
A Healthier You Counseling Center
Phone: (866) 227-2708
Email: help@ahycc.com
Address: 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439

Remember: We're here to help! If you have questions about insurance or need assistance with verification, don't hesitate to call our office.
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `insurance-verification-guide-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCallInsurance = () => {
    if (selectedProvider?.phone) {
      window.open(`tel:${selectedProvider.phone}`);
    }
  };

  const handleEmailOffice = () => {
    const subject = "Insurance Verification Assistance Request";
    const body = encodeURIComponent(`
Hello,

I would like assistance with verifying my insurance coverage for therapy services.

My Information:
- Name: ${insuranceInfo.name}
- Insurance Plan: ${insuranceInfo.insurancePlan}
- Preferred Contact Method: Email

Please contact me to help verify my benefits and schedule an appointment.

Thank you!
    `);
    
    window.open(`mailto:help@ahycc.com?subject=${subject}&body=${body}`);
  };

  const handleScheduleCallback = () => {
    const subject = "Request for Insurance Verification Callback";
    const body = encodeURIComponent(`
Hello,

I would like to schedule a callback to help verify my insurance coverage.

My Information:
- Name: ${insuranceInfo.name}
- Phone Number: [Please add your phone number]
- Insurance Plan: ${insuranceInfo.insurancePlan}
- Best Time to Call: [Please specify]

Please call me to help verify my benefits and answer any questions.

Thank you!
    `);
    
    window.open(`mailto:help@ahycc.com?subject=${subject}&body=${body}`);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={insuranceInfo.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Enter your full name as it appears on your insurance card"
                className="mt-2"
              />
            </div>
            
            <div>
              <Label htmlFor="dob">Date of Birth</Label>
              <Input
                id="dob"
                type="date"
                value={insuranceInfo.dateOfBirth}
                onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                className="mt-2"
              />
            </div>
            
            <div>
              <Label htmlFor="zip">ZIP Code</Label>
              <Input
                id="zip"
                value={insuranceInfo.zipCode}
                onChange={(e) => handleInputChange("zipCode", e.target.value)}
                placeholder="48439"
                maxLength={5}
                className="mt-2"
              />
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label>Insurance Plan</Label>
              <Select onValueChange={handleInsuranceSelect}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select your insurance plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="blue-cross">Blue Cross Blue Shield</SelectItem>
                  <SelectItem value="aetna">Aetna</SelectItem>
                  <SelectItem value="priority-health">Priority Health</SelectItem>
                  <SelectItem value="medicaid">Medicaid (Michigan)</SelectItem>
                  <SelectItem value="other">Other Insurance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="memberid">Member ID (Optional)</Label>
              <Input
                id="memberid"
                value={insuranceInfo.memberID || ""}
                onChange={(e) => handleInputChange("memberID", e.target.value)}
                placeholder="Found on your insurance card"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="groupnum">Group Number (Optional)</Label>
              <Input
                id="groupnum"
                value={insuranceInfo.groupNumber || ""}
                onChange={(e) => handleInputChange("groupNumber", e.target.value)}
                placeholder="Found on your insurance card"
                className="mt-2"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            {selectedProvider && (
              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-900 flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    {selectedProvider.name} Verification
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedProvider.phone && (
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                      <div>
                        <p className="font-medium">Call Your Insurance</p>
                        <p className="text-sm text-muted-foreground">{selectedProvider.phone}</p>
                      </div>
                      <Button onClick={handleCallInsurance} size="sm">
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </Button>
                    </div>
                  )}

                  <div className="space-y-2">
                    <h4 className="font-medium">Questions to Ask:</h4>
                    <ul className="space-y-1 text-sm">
                      {selectedProvider.verificationTips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button onClick={generateVerificationPDF} variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Verification Guide
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">How would you like to proceed?</h3>
              <p className="text-muted-foreground">Choose the option that works best for you</p>
            </div>

            <div className="grid gap-4">
              <Card className="cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setPreferredContact("call")}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <div>
                      <h4 className="font-medium">I'll call my insurance myself</h4>
                      <p className="text-sm text-muted-foreground">Use the verification guide to check your benefits</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setPreferredContact("email")}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-green-600" />
                    <div>
                      <h4 className="font-medium">Email the office for help</h4>
                      <p className="text-sm text-muted-foreground">We'll help verify your benefits via email</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setPreferredContact("chat")}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-purple-600" />
                    <div>
                      <h4 className="font-medium">Schedule a callback</h4>
                      <p className="text-sm text-muted-foreground">We'll call you to help with verification</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {preferredContact && (
              <Card className="bg-sage-50 border-sage-200">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {preferredContact === "call" && (
                      <>
                        <h4 className="font-medium text-sage-900">Perfect! Here's what to do next:</h4>
                        <ul className="space-y-1 text-sm text-sage-700">
                          <li>• Download your verification guide above</li>
                          <li>• Call your insurance using the provided number</li>
                          <li>• Ask the questions listed in your guide</li>
                          <li>• Call us at (866) 227-2708 to schedule once verified</li>
                        </ul>
                      </>
                    )}
                    
                    {preferredContact === "email" && (
                      <>
                        <h4 className="font-medium text-sage-900">We'll help you via email!</h4>
                        <p className="text-sm text-sage-700">Click below to send us your information and we'll help verify your benefits.</p>
                        <Button onClick={handleEmailOffice} className="mt-2">
                          <Mail className="h-4 w-4 mr-2" />
                          Email for Help
                        </Button>
                      </>
                    )}
                    
                    {preferredContact === "chat" && (
                      <>
                        <h4 className="font-medium text-sage-900">We'll call you back!</h4>
                        <p className="text-sm text-sage-700">Click below to request a callback and we'll help verify your insurance over the phone.</p>
                        <Button onClick={handleScheduleCallback} className="mt-2">
                          <Calendar className="h-4 w-4 mr-2" />
                          Request Callback
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return insuranceInfo.name && insuranceInfo.dateOfBirth && insuranceInfo.zipCode;
      case 1:
        return insuranceInfo.insurancePlan;
      case 2:
        return true;
      case 3:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            Insurance Verification Assistant
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Let's help you verify your insurance coverage for therapy services. This process takes about 3-5 minutes.
          </p>
        </CardHeader>
        <CardContent>
          {/* Progress Steps */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              {verificationSteps.map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    index <= currentStep ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    {index < currentStep ? <CheckCircle className="h-4 w-4" /> : index + 1}
                  </div>
                  {index < verificationSteps.length - 1 && (
                    <div className={`w-12 h-1 mx-2 ${
                      index < currentStep ? "bg-blue-600" : "bg-gray-200"
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="text-center">
              <h3 className="font-medium">{verificationSteps[currentStep]?.title}</h3>
              <p className="text-sm text-muted-foreground">{verificationSteps[currentStep]?.description}</p>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Step Content */}
          <div className="min-h-[300px]">
            {renderStep()}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            
            {currentStep < verificationSteps.length - 1 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Continue
              </Button>
            ) : (
              <div className="text-sm text-muted-foreground">
                Choose an option above to proceed
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Help Card */}
      <Card className="mt-6 bg-amber-50 border-amber-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-amber-900">Need Immediate Help?</h4>
              <p className="text-sm text-amber-700 mt-1">
                If you have questions or need assistance at any step, call our office at{" "}
                <a href="tel:8662272708" className="font-medium underline">(866) 227-2708</a>.
                We're here to help make the insurance process as easy as possible.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
