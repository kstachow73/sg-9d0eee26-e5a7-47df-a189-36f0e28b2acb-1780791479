
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle, CheckCircle, FileText, Users, UserPlus, ClipboardList } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import ClientOnly from "@/components/ClientOnly";

interface ReferralHubProps {
  isAuthenticated?: boolean;
  onLogin?: (email: string, password: string) => Promise<boolean>;
  onSubmitReferral?: (referralData: any) => Promise<boolean>;
}

export default function ReferralHub({
  isAuthenticated = false,
  onLogin,
  onSubmitReferral
}: ReferralHubProps) {
  const [activeTab, setActiveTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [referralSubmitted, setReferralSubmitted] = useState(false);
  const [referralError, setReferralError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Referral form state
  const [referralForm, setReferralForm] = useState({
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    reasonForReferral: "",
    urgency: "routine",
    diagnosis: "",
    notes: "",
    hasInsurance: false,
    insuranceProvider: "",
    insuranceId: "",
    patientConsent: false,
    hipaaCompliant: false
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);
    
    try {
      if (onLogin) {
        const success = await onLogin(email, password);
        if (success) {
          setActiveTab("referral-form");
        } else {
          setLoginError("Invalid credentials. Please try again.");
        }
      } else {
        // Mock login for demo purposes
        setTimeout(() => {
          if (email === "provider@example.com" && password === "password") {
            setActiveTab("referral-form");
          } else {
            setLoginError("Invalid credentials. Please try again.");
          }
          setIsLoggingIn(false);
        }, 1000);
      }
    } catch (error) {
      setLoginError("An error occurred. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleReferralChange = (field: string, value: any) => {
    setReferralForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleReferralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReferralError("");
    setIsSubmitting(true);
    
    try {
      if (onSubmitReferral) {
        const success = await onSubmitReferral(referralForm);
        if (success) {
          setReferralSubmitted(true);
        } else {
          setReferralError("Failed to submit referral. Please try again.");
        }
      } else {
        // Mock submission for demo purposes
        setTimeout(() => {
          setReferralSubmitted(true);
          setIsSubmitting(false);
        }, 1500);
      }
    } catch (error) {
      setReferralError("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetReferralForm = () => {
    setReferralForm({
      patientName: "",
      patientEmail: "",
      patientPhone: "",
      reasonForReferral: "",
      urgency: "routine",
      diagnosis: "",
      notes: "",
      hasInsurance: false,
      insuranceProvider: "",
      insuranceId: "",
      patientConsent: false,
      hipaaCompliant: false
    });
    setReferralSubmitted(false);
  };

  return (
    <ClientOnly>
      <div className="max-w-4xl mx-auto">
        <Card className="border-sage-200">
          <CardHeader className="bg-sage-50 border-b border-sage-100">
            <CardTitle className="text-2xl text-gray-800">Professional Referral Hub</CardTitle>
            <CardDescription>
              A secure portal for healthcare providers to refer patients for mental health services
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none p-0 h-auto">
                <TabsTrigger 
                  value="login" 
                  className="data-[state=active]:bg-sage-50 data-[state=active]:border-b-2 data-[state=active]:border-sage-500 rounded-none py-3 px-6"
                >
                  Provider Login
                </TabsTrigger>
                <TabsTrigger 
                  value="referral-form" 
                  className="data-[state=active]:bg-sage-50 data-[state=active]:border-b-2 data-[state=active]:border-sage-500 rounded-none py-3 px-6"
                  disabled={!isAuthenticated && activeTab !== "referral-form"}
                >
                  Referral Form
                </TabsTrigger>
                <TabsTrigger 
                  value="resources" 
                  className="data-[state=active]:bg-sage-50 data-[state=active]:border-b-2 data-[state=active]:border-sage-500 rounded-none py-3 px-6"
                >
                  Provider Resources
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" className="p-6">
                {!isAuthenticated && (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="provider@example.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input 
                        id="password" 
                        type="password" 
                        placeholder="••••••••" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    
                    {loginError && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{loginError}</AlertDescription>
                      </Alert>
                    )}
                    
                    <div className="pt-2">
                      <Button 
                        type="submit" 
                        className="w-full bg-sage-500 hover:bg-sage-600"
                        disabled={isLoggingIn}
                      >
                        {isLoggingIn ? "Logging in..." : "Login"}
                      </Button>
                    </div>
                    
                    <div className="text-center text-sm text-gray-500 pt-2">
                      <p>For demo purposes, use:</p>
                      <p>Email: provider@example.com</p>
                      <p>Password: password</p>
                    </div>
                  </form>
                )}
                
                {isAuthenticated && (
                  <div className="text-center py-4">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-gray-800 mb-2">You are logged in</h3>
                    <p className="text-gray-600 mb-4">You can now access the referral form and provider resources.</p>
                    <Button 
                      onClick={() => setActiveTab("referral-form")}
                      className="bg-sage-500 hover:bg-sage-600"
                    >
                      Go to Referral Form
                    </Button>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="referral-form" className="p-6">
                {!referralSubmitted ? (
                  <form onSubmit={handleReferralSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-800 flex items-center">
                          <UserPlus className="h-5 w-5 mr-2 text-sage-500" />
                          Patient Information
                        </h3>
                        
                        <div className="space-y-2">
                          <Label htmlFor="patientName">Patient Name</Label>
                          <Input 
                            id="patientName" 
                            value={referralForm.patientName}
                            onChange={(e) => handleReferralChange("patientName", e.target.value)}
                            required
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="patientEmail">Patient Email</Label>
                          <Input 
                            id="patientEmail" 
                            type="email"
                            value={referralForm.patientEmail}
                            onChange={(e) => handleReferralChange("patientEmail", e.target.value)}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="patientPhone">Patient Phone</Label>
                          <Input 
                            id="patientPhone" 
                            type="tel"
                            value={referralForm.patientPhone}
                            onChange={(e) => handleReferralChange("patientPhone", e.target.value)}
                            required
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Switch 
                              id="hasInsurance"
                              checked={referralForm.hasInsurance}
                              onCheckedChange={(checked) => handleReferralChange("hasInsurance", checked)}
                            />
                            <Label htmlFor="hasInsurance">Patient has insurance</Label>
                          </div>
                        </div>
                        
                        {referralForm.hasInsurance && (
                          <>
                            <div className="space-y-2">
                              <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                              <Select 
                                value={referralForm.insuranceProvider}
                                onValueChange={(value) => handleReferralChange("insuranceProvider", value)}
                              >
                                <SelectTrigger id="insuranceProvider">
                                  <SelectValue placeholder="Select provider" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="bcbs">Blue Cross Blue Shield</SelectItem>
                                  <SelectItem value="aetna">Aetna</SelectItem>
                                  <SelectItem value="cigna">Cigna</SelectItem>
                                  <SelectItem value="united">United Healthcare</SelectItem>
                                  <SelectItem value="medicare">Medicare</SelectItem>
                                  <SelectItem value="medicaid">Medicaid</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="insuranceId">Insurance ID</Label>
                              <Input 
                                id="insuranceId" 
                                value={referralForm.insuranceId}
                                onChange={(e) => handleReferralChange("insuranceId", e.target.value)}
                              />
                            </div>
                          </>
                        )}
                      </div>
                      
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-800 flex items-center">
                          <ClipboardList className="h-5 w-5 mr-2 text-sage-500" />
                          Referral Details
                        </h3>
                        
                        <div className="space-y-2">
                          <Label htmlFor="reasonForReferral">Reason for Referral</Label>
                          <Textarea 
                            id="reasonForReferral" 
                            value={referralForm.reasonForReferral}
                            onChange={(e) => handleReferralChange("reasonForReferral", e.target.value)}
                            required
                            className="min-h-[100px]"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="urgency">Urgency</Label>
                          <Select 
                            value={referralForm.urgency}
                            onValueChange={(value) => handleReferralChange("urgency", value)}
                          >
                            <SelectTrigger id="urgency">
                              <SelectValue placeholder="Select urgency" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="urgent">Urgent (1-2 days)</SelectItem>
                              <SelectItem value="soon">Soon (3-7 days)</SelectItem>
                              <SelectItem value="routine">Routine (1-2 weeks)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="diagnosis">Diagnosis (if applicable)</Label>
                          <Input 
                            id="diagnosis" 
                            value={referralForm.diagnosis}
                            onChange={(e) => handleReferralChange("diagnosis", e.target.value)}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="notes">Additional Notes</Label>
                          <Textarea 
                            id="notes" 
                            value={referralForm.notes}
                            onChange={(e) => handleReferralChange("notes", e.target.value)}
                            className="min-h-[80px]"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="border-t border-gray-200 pt-4 space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="patientConsent"
                          checked={referralForm.patientConsent}
                          onCheckedChange={(checked) => handleReferralChange("patientConsent", checked === true)}
                          required
                        />
                        <Label htmlFor="patientConsent" className="text-sm">
                          I confirm that the patient has consented to this referral and sharing of their information
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="hipaaCompliant"
                          checked={referralForm.hipaaCompliant}
                          onCheckedChange={(checked) => handleReferralChange("hipaaCompliant", checked === true)}
                          required
                        />
                        <Label htmlFor="hipaaCompliant" className="text-sm">
                          I understand that this referral complies with HIPAA regulations
                        </Label>
                      </div>
                    </div>
                    
                    {referralError && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{referralError}</AlertDescription>
                      </Alert>
                    )}
                    
                    <div className="pt-2">
                      <Button 
                        type="submit" 
                        className="w-full bg-sage-500 hover:bg-sage-600"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Submitting..." : "Submit Referral"}
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-medium text-gray-800 mb-2">Referral Submitted Successfully</h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      Thank you for your referral. Our team will review it and contact the patient within the timeframe specified.
                    </p>
                    <div className="space-x-4">
                      <Button 
                        variant="outline"
                        onClick={resetReferralForm}
                        className="border-sage-300 text-sage-700"
                      >
                        Submit Another Referral
                      </Button>
                      <Button 
                        onClick={() => setActiveTab("resources")}
                        className="bg-sage-500 hover:bg-sage-600"
                      >
                        View Provider Resources
                      </Button>
                    </div>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="resources" className="p-6">
                <div className="space-y-6">
                  <h3 className="text-xl font-medium text-gray-800 flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-sage-500" />
                    Provider Resources
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        title: "Referral Guidelines",
                        description: "Learn about our referral process and criteria for accepting patients",
                        icon: <ClipboardList className="h-5 w-5 text-sage-500" />
                      },
                      {
                        title: "Insurance Information",
                        description: "Details about accepted insurance plans and coverage verification",
                        icon: <FileText className="h-5 w-5 text-sage-500" />
                      },
                      {
                        title: "Treatment Approaches",
                        description: "Overview of our therapeutic approaches and specialties",
                        icon: <Users className="h-5 w-5 text-sage-500" />
                      },
                      {
                        title: "Provider Directory",
                        description: "Connect with our network of mental health professionals",
                        icon: <Users className="h-5 w-5 text-sage-500" />
                      }
                    ].map((resource, index) => (
                      <Card key={index} className="border-sage-100">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg flex items-center">
                            {resource.icon}
                            <span className="ml-2">{resource.title}</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600">{resource.description}</p>
                        </CardContent>
                        <CardFooter>
                          <Button variant="outline" className="w-full border-sage-300 text-sage-700">
                            View Resource
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                  
                  <div className="bg-sage-50 p-4 rounded-lg border border-sage-100 mt-6">
                    <h4 className="font-medium text-gray-800 mb-2">Need assistance?</h4>
                    <p className="text-gray-600 mb-4">
                      If you have questions about referrals or need to discuss a patient case, please contact our provider liaison.
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <Button variant="outline" className="border-sage-300 text-sage-700">
                        Schedule a Consultation
                      </Button>
                      <span className="text-gray-500">or call (866) 227-2708</span>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </ClientOnly>
  );
}
