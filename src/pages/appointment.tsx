
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AvailabilityCalendar from "@/components/scheduling/AvailabilityCalendar";
import EnhancedAppointmentForm from "@/components/scheduling/EnhancedAppointmentForm";
import Head from "next/head";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export default function AppointmentPage() {
  const [step, setStep] = useState(1);
  const [appointmentDate, setAppointmentDate] = useState<Date | null>(null);
  const [appointmentTime, setAppointmentTime] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const { toast } = useToast();

  const handleTimeSelected = (date: Date, time: string) => {
    setAppointmentDate(date);
    setAppointmentTime(time);
    setStep(2);
  };

  const handleFormSubmit = async (data: any) => {
    setFormData(data);
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsComplete(true);
      toast({
        title: "Appointment scheduled",
        description: "Your appointment has been scheduled successfully.",
      });
    } catch (error) {
      toast({
        title: "Scheduling failed",
        description: "There was an error scheduling your appointment. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  // Breadcrumb data
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Schedule Appointment", path: "/appointment" }
  ];

  return (
    <Layout>
      <Head>
        <title>Schedule an Appointment | A Healthier You Counseling Center</title>
        <meta name="description" content="Schedule a therapy appointment with A Healthier You Counseling Center in Grand Blanc, Michigan. Choose from available times and complete your intake information." />
        <meta property="og:title" content="Schedule an Appointment | A Healthier You Counseling Center" />
        <meta property="og:description" content="Schedule a therapy appointment with A Healthier You Counseling Center in Grand Blanc, Michigan. Choose from available times and complete your intake information." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ahycc.com/appointment" />
      </Head>
      
      <BreadcrumbSchema items={breadcrumbItems} />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Schedule Your Appointment</h1>
          <p className="text-lg text-gray-600">
            Take the first step toward a healthier you by scheduling your therapy appointment.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {!isComplete ? (
            <>
              <div className="mb-8">
                <div className="flex items-center justify-center">
                  <div className={`flex items-center ${step >= 1 ? "text-sage-600" : "text-gray-400"}`}>
                    <div className={`rounded-full h-8 w-8 flex items-center justify-center border-2 ${step >= 1 ? "border-sage-600 bg-sage-100" : "border-gray-300"}`}>
                      <Calendar className="h-4 w-4" />
                    </div>
                    <span className="ml-2 font-medium">Select Time</span>
                  </div>
                  <div className={`w-12 h-0.5 mx-2 ${step >= 2 ? "bg-sage-600" : "bg-gray-300"}`}></div>
                  <div className={`flex items-center ${step >= 2 ? "text-sage-600" : "text-gray-400"}`}>
                    <div className={`rounded-full h-8 w-8 flex items-center justify-center border-2 ${step >= 2 ? "border-sage-600 bg-sage-100" : "border-gray-300"}`}>
                      <span className="text-sm font-medium">2</span>
                    </div>
                    <span className="ml-2 font-medium">Your Information</span>
                  </div>
                  <div className={`w-12 h-0.5 mx-2 ${step >= 3 ? "bg-sage-600" : "bg-gray-300"}`}></div>
                  <div className={`flex items-center ${step >= 3 ? "text-sage-600" : "text-gray-400"}`}>
                    <div className={`rounded-full h-8 w-8 flex items-center justify-center border-2 ${step >= 3 ? "border-sage-600 bg-sage-100" : "border-gray-300"}`}>
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <span className="ml-2 font-medium">Confirmation</span>
                  </div>
                </div>
              </div>
              
              {step === 1 && (
                <AvailabilityCalendar onTimeSelected={handleTimeSelected} />
              )}
              
              {step === 2 && (
                <div>
                  <div className="mb-6">
                    <Button variant="outline" onClick={handleBack} className="flex items-center">
                      <ArrowLeft className="h-4 w-4 mr-2" /> Back to Calendar
                    </Button>
                  </div>
                  
                  <div className="mb-6 p-4 bg-sage-50 rounded-lg">
                    <h2 className="font-medium mb-2">Selected Appointment Time</h2>
                    <p className="text-sage-700">
                      {appointmentDate && formatDate(appointmentDate)} at {appointmentTime}
                    </p>
                  </div>
                  
                  <EnhancedAppointmentForm onSubmit={handleFormSubmit} />
                </div>
              )}
            </>
          ) : (
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-sage-100 rounded-full p-3 w-16 h-16 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-sage-600" />
                </div>
                <CardTitle className="text-2xl">Appointment Confirmed!</CardTitle>
                <CardDescription>
                  Your appointment has been scheduled successfully.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-sage-50 p-4 rounded-lg">
                  <h3 className="font-medium mb-2">Appointment Details</h3>
                  <p className="mb-1">
                    <span className="font-medium">Date:</span> {appointmentDate && formatDate(appointmentDate)}
                  </p>
                  <p className="mb-1">
                    <span className="font-medium">Time:</span> {appointmentTime}
                  </p>
                  <p>
                    <span className="font-medium">Location:</span> A Healthier You Counseling Center, 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">What to Expect</h3>
                  <p className="text-gray-600 mb-4">
                    You will receive a confirmation email with your appointment details. Please arrive 15 minutes early to complete any necessary paperwork.
                  </p>
                  <p className="text-gray-600">
                    If you need to reschedule or cancel your appointment, please contact me at least 24 hours in advance at (866) 227-2708.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button className="flex-1" onClick={() => window.location.href = "/"}>
                    Return to Home
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => window.location.href = "/patient-portal"}>
                    Go to Patient Portal
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
