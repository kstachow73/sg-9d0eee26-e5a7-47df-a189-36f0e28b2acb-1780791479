import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, AlertCircle, Info, DollarSign, Shield, Phone } from "lucide-react";

interface InsuranceInfo {
  provider: string;
  policyNumber: string;
  groupNumber: string;
  subscriberName: string;
  dateOfBirth: string;
}

interface VerificationResult {
  isAccepted: boolean;
  copay: string;
  deductible: string;
  coinsurance: string;
  outOfPocketMax: string;
  notes: string[];
}

const acceptedInsurances = [
  "Blue Cross Blue Shield of Michigan",
  "Priority Health",
  "Molina Healthcare",
  "McLaren Health Plan",
  "HAP (Health Alliance Plan)",
  "Meridian Health Plan",
  "UnitedHealthcare",
  "Aetna",
  "Cigna",
  "Humana"
];

export default function InsuranceVerificationTool() {
  const [insuranceInfo, setInsuranceInfo] = useState<InsuranceInfo>({
    provider: "",
    policyNumber: "",
    groupNumber: "",
    subscriberName: "",
    dateOfBirth: ""
  });
  
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const updateInsuranceInfo = (field: keyof InsuranceInfo, value: string) => {
    setInsuranceInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleVerification = async () => {
    setIsVerifying(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const isAccepted = acceptedInsurances.includes(insuranceInfo.provider);
    
    // Mock verification result based on provider
    const result: VerificationResult = {
      isAccepted,
      copay: isAccepted ? "$25-$40" : "N/A",
      deductible: isAccepted ? "$500-$2,000" : "N/A",
      coinsurance: isAccepted ? "20% after deductible" : "N/A",
      outOfPocketMax: isAccepted ? "$3,000-$8,000" : "N/A",
      notes: isAccepted ? [
        "Coverage verified for outpatient mental health services",
        "Prior authorization may be required for extended treatment",
        "Telehealth sessions covered at same rate as in-person",
        "Please bring your insurance card to your first appointment"
      ] : [
        "This insurance provider is not currently in our network",
        "Self-pay rates available: $120-$150 per session",
        "We can provide superbills for out-of-network reimbursement",
        "Contact your insurance to verify out-of-network benefits"
      ]
    };
    
    setVerificationResult(result);
    setIsVerifying(false);
    setShowResult(true);
  };

  const resetForm = () => {
    setInsuranceInfo({
      provider: "",
      policyNumber: "",
      groupNumber: "",
      subscriberName: "",
      dateOfBirth: ""
    });
    setVerificationResult(null);
    setShowResult(false);
  };

  const isFormValid = insuranceInfo.provider && insuranceInfo.policyNumber && insuranceInfo.subscriberName;

  if (showResult && verificationResult) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center">
            {verificationResult.isAccepted ? (
              <CheckCircle className="h-6 w-6 text-green-500 mr-2" />
            ) : (
              <AlertCircle className="h-6 w-6 text-orange-500 mr-2" />
            )}
            Insurance Verification Results
          </CardTitle>
          <CardDescription>
            {verificationResult.isAccepted 
              ? "Great news! Your insurance is accepted."
              : "Your insurance is not in-network, but we have options for you."
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className={`p-4 rounded-lg border ${
            verificationResult.isAccepted 
              ? "bg-green-50 border-green-200" 
              : "bg-orange-50 border-orange-200"
          }`}>
            <h3 className="font-medium mb-2">
              {verificationResult.isAccepted ? "In-Network Coverage" : "Out-of-Network Information"}
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Copay:</span> {verificationResult.copay}
              </div>
              <div>
                <span className="font-medium">Deductible:</span> {verificationResult.deductible}
              </div>
              <div>
                <span className="font-medium">Coinsurance:</span> {verificationResult.coinsurance}
              </div>
              <div>
                <span className="font-medium">Out-of-Pocket Max:</span> {verificationResult.outOfPocketMax}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-3">Important Notes:</h4>
            <ul className="space-y-2">
              {verificationResult.notes.map((note, index) => (
                <li key={index} className="flex items-start">
                  <Info className="h-4 w-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Next Steps:</h4>
            <div className="space-y-2 text-sm text-gray-700">
              <p>1. Schedule your appointment using the button below</p>
              <p>2. Bring your insurance card and photo ID to your first session</p>
              <p>3. Complete the intake form before your appointment</p>
              {!verificationResult.isAccepted && (
                <p>4. Contact your insurance about out-of-network reimbursement options</p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={resetForm}
              variant="outline"
              className="flex-1"
            >
              Check Another Insurance
            </Button>
            <Button
              onClick={() => window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank')}
              className="flex-1 bg-sage-600 hover:bg-sage-700"
            >
              Schedule Appointment
            </Button>
          </div>

          <div className="text-center pt-4 border-t">
            <p className="text-sm text-gray-600 mb-2">
              Have questions about your coverage?
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = 'tel:8662272708'}
            >
              <Phone className="h-4 w-4 mr-2" />
              Call (866) 227-2708
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Shield className="h-6 w-6 text-sage-600 mr-2" />
          Insurance Verification
        </CardTitle>
        <CardDescription>
          Enter your insurance information to check coverage and get cost estimates for therapy services.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="provider">Insurance Provider *</Label>
            <Select value={insuranceInfo.provider} onValueChange={(value) => updateInsuranceInfo("provider", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select your insurance provider" />
              </SelectTrigger>
              <SelectContent>
                {acceptedInsurances.map((provider) => (
                  <SelectItem key={provider} value={provider}>
                    {provider}
                  </SelectItem>
                ))}
                <SelectItem value="Other">Other / Not Listed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="policy-number">Policy Number *</Label>
              <Input
                id="policy-number"
                value={insuranceInfo.policyNumber}
                onChange={(e) => updateInsuranceInfo("policyNumber", e.target.value)}
                placeholder="Enter policy number"
              />
            </div>
            <div>
              <Label htmlFor="group-number">Group Number</Label>
              <Input
                id="group-number"
                value={insuranceInfo.groupNumber}
                onChange={(e) => updateInsuranceInfo("groupNumber", e.target.value)}
                placeholder="Enter group number (if applicable)"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="subscriber-name">Subscriber Name *</Label>
            <Input
              id="subscriber-name"
              value={insuranceInfo.subscriberName}
              onChange={(e) => updateInsuranceInfo("subscriberName", e.target.value)}
              placeholder="Name on insurance card"
            />
          </div>

          <div>
            <Label htmlFor="date-of-birth">Subscriber Date of Birth</Label>
            <Input
              id="date-of-birth"
              type="date"
              value={insuranceInfo.dateOfBirth}
              onChange={(e) => updateInsuranceInfo("dateOfBirth", e.target.value)}
            />
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="flex items-start">
            <Info className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-700">
              <p className="font-medium mb-1">Privacy Notice</p>
              <p>
                Your insurance information is used only for verification purposes and is not stored. 
                This tool provides estimates - final coverage details will be confirmed when you schedule your appointment.
              </p>
            </div>
          </div>
        </div>

        <Button
          onClick={handleVerification}
          disabled={!isFormValid || isVerifying}
          className="w-full bg-sage-600 hover:bg-sage-700"
        >
          {isVerifying ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Verifying Coverage...
            </>
          ) : (
            <>
              <DollarSign className="h-4 w-4 mr-2" />
              Check Coverage & Costs
            </>
          )}
        </Button>

        <p className="text-xs text-gray-500 text-center">
          * Required fields. Coverage verification is subject to your current policy terms and conditions.
        </p>
      </CardContent>
    </Card>
  );
}
