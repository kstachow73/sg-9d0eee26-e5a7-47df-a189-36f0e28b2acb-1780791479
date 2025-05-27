import Layout from "@/components/layout/Layout";
import Head from "next/head";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicyPage() {
  return (
    <Layout>
      <Head>
        <title>Privacy Policy | A Healthier You Counseling Center</title>
        <meta name="description" content="Privacy policy and HIPAA notice for A Healthier You Counseling Center." />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-sage-900 mb-8 text-center">Privacy Policy & HIPAA Notice</h1>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>HIPAA Notice of Privacy Practices</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                This notice describes how medical information about you may be used and disclosed 
                and how you can get access to this information. Please review it carefully.
              </p>
              <h3 className="font-semibold text-lg">Your Health Information Rights</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>You have the right to request restrictions on uses and disclosures</li>
                <li>You have the right to receive confidential communications</li>
                <li>You have the right to inspect and copy your health information</li>
                <li>You have the right to request amendments to your health information</li>
                <li>You have the right to receive an accounting of disclosures</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold">Treatment</h4>
                <p>We use your health information to provide mental health treatment and services.</p>
              </div>
              <div>
                <h4 className="font-semibold">Payment</h4>
                <p>We use your information to bill and collect payment for services provided.</p>
              </div>
              <div>
                <h4 className="font-semibold">Healthcare Operations</h4>
                <p>We use your information for quality assurance and practice improvement.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Website Privacy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">Information We Collect</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>Contact information when you submit forms</li>
                <li>Appointment requests and scheduling information</li>
                <li>Newsletter subscription preferences</li>
                <li>Website usage analytics (anonymized)</li>
              </ul>
              
              <h4 className="font-semibold">How We Protect Your Information</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>SSL encryption for all data transmission</li>
                <li>Secure, HIPAA-compliant hosting</li>
                <li>Limited access to authorized personnel only</li>
                <li>Regular security audits and updates</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Emergency Situations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                In emergency situations where there is imminent danger to yourself or others, 
                we may need to disclose information to appropriate authorities or emergency services.
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-800 mb-2">Crisis Resources</h4>
                <ul className="text-red-700 space-y-1">
                  <li><strong>National Suicide Prevention Lifeline:</strong> 988</li>
                  <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
                  <li><strong>Emergency Services:</strong> 911</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                If you have questions about this privacy policy or your rights, please contact:
              </p>
              <div className="mt-4">
                <p><strong>A Healthier You Counseling Center</strong></p>
                <p>10751 S. Saginaw Street, Suite L</p>
                <p>Grand Blanc, MI 48439</p>
                <p>Phone: (866) 227-2708</p>
                <p>Email: help@ahycc.com</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Updates to This Policy</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                We reserve the right to change this privacy policy. Any changes will be posted 
                on this page with an updated effective date. This policy was last updated on 
                {new Date().toLocaleDateString()}.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </Layout>
  );
}