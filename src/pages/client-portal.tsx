
import Layout from "@/components/layout/Layout";
import ClientPortal from "@/components/portal/ClientPortal";
import Head from "next/head";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Shield, Lock, MessageCircle } from "lucide-react";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import SimplePracticeContactWidget from "@/components/contact/SimplePracticeContactWidget";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ClientPortalPage() {
  // Breadcrumb data
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Client Portal", path: "/client-portal" }
  ];

  return (
    <Layout>
      <Head>
        <title>Client Portal | A Healthier You Counseling Center</title>
        <meta name="description" content="Access your therapy documents, appointments, and secure messages through my HIPAA-compliant client portal." />
        <meta property="og:title" content="Client Portal | A Healthier You Counseling Center" />
        <meta property="og:description" content="Access your therapy documents, appointments, and secure messages through my HIPAA-compliant client portal." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ahycc.com/client-portal" />
      </Head>
      
      <BreadcrumbSchema items={breadcrumbItems} />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Client Portal</h1>
          <p className="text-lg text-gray-600">
            Securely access your therapy documents, manage appointments, and communicate with me directly.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto mb-8">
          <Alert className="bg-sage-50 border-sage-200">
            <Shield className="h-5 w-5 text-sage-500" />
            <AlertTitle>HIPAA Compliant & Secure</AlertTitle>
            <AlertDescription>
              My client portal uses advanced encryption and security measures to protect your personal health information.
            </AlertDescription>
          </Alert>
        </div>
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <ClientPortal />
          </div>
          
          <div className="space-y-6">
            <div className="bg-sage-50 rounded-lg p-6">
              <h3 className="text-lg font-medium mb-3 flex items-center">
                <Lock className="h-5 w-5 mr-2 text-sage-500" /> Portal Features
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="bg-sage-200 text-sage-700 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">1</span>
                  <span>Complete and sign therapy documents electronically</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-200 text-sage-700 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">2</span>
                  <span>View and schedule upcoming appointments</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-200 text-sage-700 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">3</span>
                  <span>Send and receive secure messages</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-200 text-sage-700 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">4</span>
                  <span>Access therapy resources and homework</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-200 text-sage-700 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">5</span>
                  <span>Review billing information and statements</span>
                </li>
              </ul>
            </div>
            
            <Card className="border-sage-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <MessageCircle className="h-5 w-5 mr-2 text-sage-500" /> Contact Me
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Have questions about the portal or need assistance? Use the secure contact form below to reach me directly.
                </p>
                <div className="flex justify-center">
                  <SimplePracticeContactWidget />
                </div>
              </CardContent>
            </Card>
            
            <div className="bg-sage-50 rounded-lg p-6">
              <h3 className="text-lg font-medium mb-3">Need Help?</h3>
              <p className="mb-4 text-sm">
                If you're having trouble accessing your portal account, please contact me directly for assistance.
              </p>
              <div className="text-sm">
                <p className="font-medium">Phone:</p>
                <p className="mb-2">(866) 227-2708</p>
                <p className="font-medium">Email:</p>
                <p>help@ahycc.com</p>
              </div>
            </div>
            
            <div className="bg-sage-50 rounded-lg p-6">
              <h3 className="text-lg font-medium mb-3">First Time Users</h3>
              <p className="text-sm">
                New clients will receive portal login information after your first appointment. 
                If you haven't received your login details, please contact me directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
