
import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calculator, DollarSign, Calendar, Clock, Info, Download, Share2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface InsuranceProvider {
  id: string;
  name: string;
  copayRange: [number, number];
  deductibleRange: [number, number];
  coinsuranceRate: number;
  outOfNetworkCoverage: boolean;
}

interface ServiceType {
  id: string;
  name: string;
  duration: number;
  baseRate: number;
  description: string;
  cptCode?: string;
}

interface FeeEstimate {
  sessionCost: number;
  insuranceCoverage: number;
  patientResponsibility: number;
  deductibleApplied: number;
  totalEstimatedCost: number;
  savingsWithInsurance: number;
}

const insuranceProviders: InsuranceProvider[] = [
  {
    id: "bcbs",
    name: "Blue Cross Blue Shield",
    copayRange: [20, 40],
    deductibleRange: [500, 3000],
    coinsuranceRate: 0.2,
    outOfNetworkCoverage: true
  },
  {
    id: "aetna",
    name: "Aetna",
    copayRange: [25, 45],
    deductibleRange: [750, 2500],
    coinsuranceRate: 0.25,
    outOfNetworkCoverage: true
  },
  {
    id: "cigna",
    name: "Cigna",
    copayRange: [30, 50],
    deductibleRange: [1000, 4000],
    coinsuranceRate: 0.2,
    outOfNetworkCoverage: false
  },
  {
    id: "uhc",
    name: "United Healthcare",
    copayRange: [20, 35],
    deductibleRange: [500, 2000],
    coinsuranceRate: 0.15,
    outOfNetworkCoverage: true
  },
  {
    id: "medicaid",
    name: "Medicaid",
    copayRange: [0, 5],
    deductibleRange: [0, 0],
    coinsuranceRate: 0,
    outOfNetworkCoverage: false
  },
  {
    id: "self-pay",
    name: "Self-Pay (No Insurance)",
    copayRange: [0, 0],
    deductibleRange: [0, 0],
    coinsuranceRate: 0,
    outOfNetworkCoverage: false
  }
];

const serviceTypes: ServiceType[] = [
  {
    id: "individual-therapy",
    name: "Individual Therapy (50 min)",
    duration: 50,
    baseRate: 150,
    description: "One-on-one therapy session",
    cptCode: "90834"
  },
  {
    id: "couples-therapy",
    name: "Couples Therapy (50 min)",
    duration: 50,
    baseRate: 175,
    description: "Therapy session for couples",
    cptCode: "90834"
  },
  {
    id: "group-therapy",
    name: "Group Therapy (90 min)",
    duration: 90,
    baseRate: 75,
    description: "Group therapy session",
    cptCode: "90853"
  },
  {
    id: "intake-assessment",
    name: "Initial Assessment (90 min)",
    duration: 90,
    baseRate: 200,
    description: "Comprehensive initial evaluation",
    cptCode: "90791"
  },
  {
    id: "telehealth",
    name: "Telehealth Session (50 min)",
    duration: 50,
    baseRate: 140,
    description: "Virtual therapy session",
    cptCode: "90834"
  }
];

export default function FeeEstimatorTool() {
  const [selectedInsurance, setSelectedInsurance] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string>("individual-therapy");
  const [sessionsPerMonth, setSessionsPerMonth] = useState<number[]>([4]);
  const [deductibleMet, setDeductibleMet] = useState<number[]>([0]);
  const [customCopay, setCustomCopay] = useState<string>("");
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [estimate, setEstimate] = useState<FeeEstimate | null>(null);

  const selectedInsuranceData = useMemo(() => 
    insuranceProviders.find(p => p.id === selectedInsurance),
    [selectedInsurance]
  );

  const selectedServiceData = useMemo(() => 
    serviceTypes.find(s => s.id === selectedService),
    [selectedService]
  );

  const calculateEstimate = useMemo((): FeeEstimate | null => {
    if (!selectedInsuranceData || !selectedServiceData) return null;

    const sessionCost = selectedServiceData.baseRate;
    const sessions = sessionsPerMonth[0];
    const deductibleProgress = deductibleMet[0] / 100;

    let patientResponsibility = 0;
    let insuranceCoverage = 0;
    let deductibleApplied = 0;

    if (selectedInsurance === "self-pay") {
      patientResponsibility = sessionCost;
      insuranceCoverage = 0;
    } else {
      const copay = customCopay ? parseFloat(customCopay) : 
        (selectedInsuranceData.copayRange[0] + selectedInsuranceData.copayRange[1]) / 2;
      
      if (deductibleProgress < 1) {
        const remainingDeductible = selectedInsuranceData.deductibleRange[1] * (1 - deductibleProgress);
        deductibleApplied = Math.min(sessionCost, remainingDeductible);
        const afterDeductible = sessionCost - deductibleApplied;
        const coinsuranceAmount = afterDeductible * selectedInsuranceData.coinsuranceRate;
        patientResponsibility = deductibleApplied + coinsuranceAmount + copay;
        insuranceCoverage = sessionCost - patientResponsibility;
      } else {
        const coinsuranceAmount = sessionCost * selectedInsuranceData.coinsuranceRate;
        patientResponsibility = coinsuranceAmount + copay;
        insuranceCoverage = sessionCost - patientResponsibility;
      }
    }

    const totalEstimatedCost = patientResponsibility * sessions;
    const savingsWithInsurance = selectedInsurance === "self-pay" ? 0 : 
      (sessionCost * sessions) - totalEstimatedCost;

    return {
      sessionCost,
      insuranceCoverage,
      patientResponsibility: Math.max(0, patientResponsibility),
      deductibleApplied,
      totalEstimatedCost,
      savingsWithInsurance
    };
  }, [selectedInsuranceData, selectedServiceData, sessionsPerMonth, deductibleMet, customCopay, selectedInsurance]);

  useEffect(() => {
    setEstimate(calculateEstimate);
  }, [calculateEstimate]);

  const exportEstimate = () => {
    if (!estimate || !selectedServiceData || !selectedInsuranceData) return;

    const data = {
      service: selectedServiceData.name,
      insurance: selectedInsuranceData.name,
      sessionsPerMonth: sessionsPerMonth[0],
      estimate: estimate,
      generatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `therapy-fee-estimate-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareEstimate = async () => {
    if (!estimate || !selectedServiceData) return;

    const shareText = `Therapy Fee Estimate:
Service: ${selectedServiceData.name}
Sessions per month: ${sessionsPerMonth[0]}
Estimated monthly cost: $${estimate.totalEstimatedCost.toFixed(2)}
Generated at A Healthier You Counseling Center`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Therapy Fee Estimate",
          text: shareText
        });
      } catch (error) {
        console.log("Share failed:", error);
      }
    } else {
      navigator.clipboard.writeText(shareText);
      alert("Estimate copied to clipboard!");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Calculator className="h-6 w-6 text-sage-600" />
            <CardTitle className="text-2xl">Therapy Fee Estimator</CardTitle>
          </div>
          <p className="text-muted-foreground">
            Get an estimate of your therapy costs based on your insurance and treatment needs
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              This is an estimate only. Actual costs may vary based on your specific insurance plan, 
              deductible status, and treatment requirements. Please contact us for a personalized quote.
            </AlertDescription>
          </Alert>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="service-type">Service Type</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceTypes.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        <div className="flex flex-col">
                          <span>{service.name}</span>
                          <span className="text-sm text-muted-foreground">
                            ${service.baseRate} • {service.cptCode}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedServiceData && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedServiceData.description}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="insurance">Insurance Provider</Label>
                <Select value={selectedInsurance} onValueChange={setSelectedInsurance}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your insurance" />
                  </SelectTrigger>
                  <SelectContent>
                    {insuranceProviders.map((provider) => (
                      <SelectItem key={provider.id} value={provider.id}>
                        {provider.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Sessions per Month: {sessionsPerMonth[0]}</Label>
                <Slider
                  value={sessionsPerMonth}
                  onValueChange={setSessionsPerMonth}
                  max={16}
                  min={1}
                  step={1}
                  className="mt-2"
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-1">
                  <span>1 session</span>
                  <span>16 sessions</span>
                </div>
              </div>

              {selectedInsuranceData && selectedInsurance !== "self-pay" && (
                <div>
                  <Label>Deductible Met: {deductibleMet[0]}%</Label>
                  <Slider
                    value={deductibleMet}
                    onValueChange={setDeductibleMet}
                    max={100}
                    min={0}
                    step={5}
                    className="mt-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>0% met</span>
                    <span>100% met</span>
                  </div>
                </div>
              )}

              <Button
                variant="outline"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="w-full"
              >
                {showAdvanced ? "Hide" : "Show"} Advanced Options
              </Button>

              {showAdvanced && selectedInsuranceData && selectedInsurance !== "self-pay" && (
                <div>
                  <Label htmlFor="custom-copay">Custom Copay (optional)</Label>
                  <Input
                    id="custom-copay"
                    type="number"
                    placeholder={`Default: $${(selectedInsuranceData.copayRange[0] + selectedInsuranceData.copayRange[1]) / 2}`}
                    value={customCopay}
                    onChange={(e) => setCustomCopay(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="space-y-4">
              {estimate && selectedServiceData && selectedInsuranceData && (
                <Card className="bg-sage-50 border-sage-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <DollarSign className="h-5 w-5" />
                      Cost Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Session Rate:</span>
                        <span className="font-medium">${estimate.sessionCost}</span>
                      </div>
                      
                      {selectedInsurance !== "self-pay" && (
                        <>
                          <div className="flex justify-between">
                            <span>Insurance Coverage:</span>
                            <span className="font-medium text-green-600">
                              ${estimate.insuranceCoverage.toFixed(2)}
                            </span>
                          </div>
                          
                          {estimate.deductibleApplied > 0 && (
                            <div className="flex justify-between">
                              <span>Deductible Applied:</span>
                              <span className="font-medium text-orange-600">
                                ${estimate.deductibleApplied.toFixed(2)}
                              </span>
                            </div>
                          )}
                        </>
                      )}
                      
                      <div className="flex justify-between">
                        <span>Your Cost per Session:</span>
                        <span className="font-medium">${estimate.patientResponsibility.toFixed(2)}</span>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Monthly Cost ({sessionsPerMonth[0]} sessions):
                        </span>
                        <Badge variant="secondary" className="text-lg px-3 py-1">
                          ${estimate.totalEstimatedCost.toFixed(2)}
                        </Badge>
                      </div>

                      {estimate.savingsWithInsurance > 0 && (
                        <div className="flex justify-between">
                          <span className="text-green-600">Monthly Savings:</span>
                          <span className="font-medium text-green-600">
                            ${estimate.savingsWithInsurance.toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 space-y-2">
                      <Button onClick={exportEstimate} variant="outline" className="w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Export Estimate
                      </Button>
                      <Button onClick={shareEstimate} variant="outline" className="w-full">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Estimate
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {selectedInsuranceData && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Insurance Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Typical Copay Range:</span>
                      <span>${selectedInsuranceData.copayRange[0]} - ${selectedInsuranceData.copayRange[1]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Deductible Range:</span>
                      <span>${selectedInsuranceData.deductibleRange[0]} - ${selectedInsuranceData.deductibleRange[1]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Coinsurance Rate:</span>
                      <span>{(selectedInsuranceData.coinsuranceRate * 100).toFixed(0)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Out-of-Network:</span>
                      <span>{selectedInsuranceData.outOfNetworkCoverage ? "Covered" : "Not Covered"}</span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          <Alert>
            <Clock className="h-4 w-4" />
            <AlertDescription>
              <strong>Next Steps:</strong> Contact our office at (866) 227-2708 to verify your specific 
              benefits and schedule your appointment. We'll help you understand your exact coverage 
              and payment options.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}
