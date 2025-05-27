import Layout from "@/components/layout/Layout";
import Head from "next/head";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ServiceData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { Monitor, Shield, Clock, Users, CheckCircle, AlertTriangle, Wifi, Camera } from "lucide-react";

export default function TelehealthPage() {
  // Schema data for SEO
  const serviceSchema: ServiceData = {
    "@type": "Service",
    name: "Telehealth Therapy Services",
    provider: {
      "@type": "Person",
      name: "Kevin B. Stachowiak"
    },
    description: "Secure, HIPAA-compliant telehealth therapy services for clients throughout Michigan. Providing the same quality care as in-person sessions with the convenience of attending from your home.",
    audience: "Adults seeking therapy in Michigan",
    serviceType: "Mental Health Therapy",
    areaServed: "Michigan"
  };

  return (
    <Layout>
      <Head>
        <title>Telehealth Therapy Services | A Healthier You Counseling Center</title>
        <meta name="description" content="Secure, HIPAA-compliant telehealth therapy services throughout Michigan. Same quality care from the comfort of your home." />
      </Head>
      
      <SchemaMarkup type="Service" data={serviceSchema} />
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-sage-900 mb-4">Telehealth Therapy Services</h1>
            <p className="text-xl text-sage-700 mb-6">
              Professional mental health therapy from the comfort and privacy of your home
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              <Badge variant="secondary" className="bg-sage-100 text-sage-800">HIPAA Compliant</Badge>
              <Badge variant="secondary" className="bg-sage-100 text-sage-800">Michigan Licensed</Badge>
              <Badge variant="secondary" className="bg-sage-100 text-sage-800">Secure Platform</Badge>
            </div>
            <Button 
              size="lg" 
              className="bg-sage-600 hover:bg-sage-700 text-white"
              onClick={() => window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank')}
            >
              Schedule Telehealth Session
            </Button>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-6 w-6 text-sage-600" />
                What is Telehealth Therapy?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Telehealth therapy, also known as online therapy or teletherapy, allows you to receive 
                professional mental health services through secure video conferencing technology. You can 
                attend sessions from anywhere in Michigan while receiving the same quality care as in-person therapy.
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Same Quality Care</h4>
                    <p className="text-sm text-sage-600">Evidence-based therapy with the same effectiveness as in-person sessions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Convenience & Flexibility</h4>
                    <p className="text-sm text-sage-600">No travel time, attend from your comfortable space</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Privacy & Security</h4>
                    <p className="text-sm text-sage-600">HIPAA-compliant platform with end-to-end encryption</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Accessibility</h4>
                    <p className="text-sm text-sage-600">Ideal for those with mobility issues or busy schedules</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-sage-600" />
                Security & Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Your privacy and security are our top priorities. We use industry-leading technology 
                to ensure your sessions remain confidential and secure.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Technical Security</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sage-700">
                    <li>End-to-end encryption</li>
                    <li>HIPAA-compliant video platform</li>
                    <li>Secure data transmission</li>
                    <li>No session recordings stored</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Privacy Measures</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sage-700">
                    <li>Private, secure virtual rooms</li>
                    <li>Waiting room functionality</li>
                    <li>Protected health information compliance</li>
                    <li>Regular security audits</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-6 w-6 text-sage-600" />
                Technology Requirements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                To ensure the best telehealth experience, please make sure you have the following:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-sage-50 rounded-lg">
                  <Wifi className="h-8 w-8 text-sage-600 mx-auto mb-2" />
                  <h4 className="font-semibold">Stable Internet</h4>
                  <p className="text-sm text-sage-600">High-speed broadband connection recommended</p>
                </div>
                <div className="text-center p-4 bg-sage-50 rounded-lg">
                  <Camera className="h-8 w-8 text-sage-600 mx-auto mb-2" />
                  <h4 className="font-semibold">Camera & Microphone</h4>
                  <p className="text-sm text-sage-600">Built-in or external webcam and microphone</p>
                </div>
                <div className="text-center p-4 bg-sage-50 rounded-lg">
                  <Monitor className="h-8 w-8 text-sage-600 mx-auto mb-2" />
                  <h4 className="font-semibold">Device</h4>
                  <p className="text-sm text-sage-600">Computer, tablet, or smartphone</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-6 w-6 text-sage-600" />
                How Telehealth Sessions Work
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-sage-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold">1</div>
                  <div>
                    <h4 className="font-semibold">Schedule Your Session</h4>
                    <p className="text-sage-700">Book your appointment through our secure online scheduling system</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-sage-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold">2</div>
                  <div>
                    <h4 className="font-semibold">Receive Session Link</h4>
                    <p className="text-sage-700">You'll receive a secure link via email 24 hours before your session</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-sage-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold">3</div>
                  <div>
                    <h4 className="font-semibold">Join the Session</h4>
                    <p className="text-sage-700">Click the link at your appointment time to enter the secure virtual room</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-sage-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold">4</div>
                  <div>
                    <h4 className="font-semibold">Begin Therapy</h4>
                    <p className="text-sage-700">Engage in your therapy session just as you would in person</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6 text-sage-600" />
                Who Can Benefit from Telehealth?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Ideal Candidates</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sage-700">
                    <li>Busy professionals with limited time</li>
                    <li>Parents with childcare responsibilities</li>
                    <li>Individuals with mobility challenges</li>
                    <li>Those in rural or remote areas</li>
                    <li>People with transportation difficulties</li>
                    <li>Anyone preferring home comfort</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Conditions We Treat</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sage-700">
                    <li>Depression and anxiety</li>
                    <li>LGBTQ+ identity concerns</li>
                    <li>Relationship issues</li>
                    <li>Life transitions</li>
                    <li>Stress management</li>
                    <li>Trauma and PTSD</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
                Important Considerations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <h4 className="font-semibold text-amber-800 mb-2">Emergency Situations</h4>
                <p className="text-amber-700 mb-2">
                  Telehealth is not appropriate for mental health emergencies. If you are experiencing 
                  a crisis, please contact:
                </p>
                <ul className="text-amber-700 space-y-1">
                  <li><strong>Emergency Services:</strong> 911</li>
                  <li><strong>National Suicide Prevention Lifeline:</strong> 988</li>
                  <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ready to Get Started?</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="mb-6">
                Take the first step towards better mental health from the comfort of your home.
              </p>
              <Button 
                size="lg" 
                className="bg-sage-600 hover:bg-sage-700 text-white"
                onClick={() => window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank')}
              >
                Schedule Your Telehealth Session
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </Layout>
  );
}