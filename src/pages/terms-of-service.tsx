import Layout from "@/components/layout/Layout";
import Head from "next/head";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsOfServicePage() {
  return (
    <Layout>
      <Head>
        <title>Terms of Service | A Healthier You Counseling Center</title>
        <meta name="description" content="Terms of service for A Healthier You Counseling Center." />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-sage-900 mb-8 text-center">Terms of Service</h1>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Agreement to Terms</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                By accessing and using the services of A Healthier You Counseling Center, you agree to be bound by these Terms of Service. 
                These terms apply to all visitors, users, and others who access or use our services.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Professional Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>A Healthier You Counseling Center provides professional mental health services including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Individual psychotherapy and counseling</li>
                <li>LGBTQ+ affirming therapy</li>
                <li>Depression and anxiety treatment</li>
                <li>Telehealth therapy services</li>
                <li>Crisis intervention and safety planning</li>
              </ul>
              <p>All services are provided by licensed mental health professionals in accordance with Michigan state regulations.</p>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Appointment Policies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">Scheduling and Attendance</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>Appointments must be scheduled in advance through our secure scheduling system</li>
                <li>Sessions are typically 50 minutes unless otherwise specified</li>
                <li>Please arrive on time for your scheduled appointment</li>
                <li>Late arrivals may result in shortened sessions</li>
              </ul>
              
              <h4 className="font-semibold">Cancellation Policy</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>24-hour advance notice required for cancellations</li>
                <li>Cancellations with less than 24 hours notice may incur fees</li>
                <li>No-shows will be charged the full session fee</li>
                <li>Emergency situations will be considered on a case-by-case basis</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Payment Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">Payment Policies</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>Payment is due at the time of service unless other arrangements have been made</li>
                <li>We accept cash, check, and major credit cards</li>
                <li>Insurance claims will be processed when applicable</li>
                <li>Self-pay rates are available upon request</li>
                <li>Payment plans may be available for qualifying clients</li>
              </ul>
              
              <h4 className="font-semibold">Insurance</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>We will verify your insurance benefits prior to your first appointment</li>
                <li>You are responsible for understanding your insurance coverage</li>
                <li>Copays and deductibles are due at the time of service</li>
                <li>We will provide necessary documentation for insurance claims</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Confidentiality and Privacy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Your privacy is protected by state and federal laws, including HIPAA. All information shared 
                in therapy sessions is confidential, with limited exceptions as required by law.
              </p>
              <h4 className="font-semibold">Exceptions to Confidentiality</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>Imminent danger to self or others</li>
                <li>Suspected child or elder abuse</li>
                <li>Court-ordered disclosures</li>
                <li>Insurance claims processing</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Telehealth Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Telehealth services are provided through secure, HIPAA-compliant platforms. By participating 
                in telehealth sessions, you acknowledge:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>You have a private, secure location for sessions</li>
                <li>You have reliable internet and appropriate technology</li>
                <li>You understand the limitations of telehealth services</li>
                <li>You have access to emergency services in your location</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Emergency Procedures</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-800 mb-2">Mental Health Emergency</h4>
                <p className="text-red-700 mb-2">
                  If you are experiencing a mental health emergency, do not wait for your next appointment. 
                  Contact emergency services immediately:
                </p>
                <ul className="text-red-700 space-y-1">
                  <li><strong>Emergency Services:</strong> 911</li>
                  <li><strong>National Suicide Prevention Lifeline:</strong> 988</li>
                  <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Website Use and Limitations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">Acceptable Use</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the website for lawful purposes only</li>
                <li>Do not attempt to gain unauthorized access to any part of the website</li>
                <li>Do not transmit harmful or malicious content</li>
                <li>Respect the intellectual property rights of the website content</li>
              </ul>
              
              <h4 className="font-semibold">Limitations of Liability</h4>
              <p>
                This website is for informational purposes only and does not constitute medical advice. 
                Always consult with a qualified healthcare provider for medical concerns.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Termination of Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Either party may terminate the therapeutic relationship with appropriate notice:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Clients may discontinue services at any time</li>
                <li>Therapists may terminate services with appropriate referrals</li>
                <li>Termination may occur due to non-payment or violation of policies</li>
                <li>Records will be maintained according to state requirements</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Questions about these terms? Contact us:
              </p>
              <div className="space-y-2">
                <p><strong>A Healthier You Counseling Center</strong></p>
                <p>10751 S. Saginaw Street, Suite L</p>
                <p>Grand Blanc, MI 48439</p>
                <p>Phone: (866) 227-2708</p>
                <p>Email: help@ahycc.com</p>
              </div>
              <div className="mt-4 p-4 bg-sage-50 rounded-lg">
                <p className="text-sm text-sage-700">
                  <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
                  <br />
                  These terms may be updated periodically. Continued use of our services constitutes acceptance of any changes.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </Layout>
  );
}