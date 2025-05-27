import Layout from "@/components/layout/Layout";
import Head from "next/head";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TherapistProfileData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import Image from "next/image";

export default function CredentialsPage() {
  // Schema data for SEO
  const therapistSchema: TherapistProfileData = {
    "@type": "Person",
    name: "Kevin B. Stachowiak",
    description: "Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
    image: "/portrait-bottom-right-maspdqw7.png",
    jobTitle: "Licensed Masters Social Worker (LMSW)",
    worksFor: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      url: "https://ahycc.com"
    },
    knowsAbout: [
      "Depression Therapy",
      "Anxiety Treatment",
      "LGBTQ+ Affirming Care",
      "Mental Health Counseling"
    ],
    hasCredential: [
      "MSW - Master of Social Work",
      "LMSW - Licensed Masters Social Worker"
    ],
    url: "https://ahycc.com/about",
    telephone: "(866) 227-2708",
    email: "help@ahycc.com"
  };

  return (
    <Layout>
      <Head>
        <title>Professional Credentials | Kevin B. Stachowiak, LMSW</title>
        <meta name="description" content="Professional credentials, education, and experience of Kevin B. Stachowiak, Licensed Masters Social Worker at A Healthier You Counseling Center." />
      </Head>
      
      <SchemaMarkup type="Person" data={therapistSchema} />
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden">
              <Image
                src="/portrait-bottom-right-maspdqw7.png"
                alt="Kevin B. Stachowiak, LMSW"
                fill
                className="object-cover"
              />
            </div>
            <h1 className="text-4xl font-bold text-sage-900 mb-4">Kevin B. Stachowiak, LMSW</h1>
            <p className="text-xl text-sage-700">Licensed Masters Social Worker</p>
            <p className="text-lg text-sage-600">A Healthier You Counseling Center</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Professional Licenses & Certifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary" className="bg-sage-100 text-sage-800">LMSW</Badge>
                <Badge variant="secondary" className="bg-sage-100 text-sage-800">MSW</Badge>
                <Badge variant="secondary" className="bg-sage-100 text-sage-800">LGBTQ+ Affirming</Badge>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Licensed Masters Social Worker (LMSW)</h4>
                <p className="text-sage-700">State of Michigan License</p>
                <p className="text-sm text-sage-600">Licensed to provide clinical social work services including psychotherapy and mental health counseling</p>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-lg">Master of Social Work (MSW)</h4>
                <p className="text-sage-700">Clinical Social Work Concentration</p>
                <p className="text-sm text-sage-600">Advanced training in clinical assessment, diagnosis, and evidence-based treatment modalities</p>
              </div>
              <div>
                <h4 className="font-semibold text-lg">Bachelor's Degree</h4>
                <p className="text-sage-700">Foundation in Social Work Practice</p>
                <p className="text-sm text-sage-600">Comprehensive understanding of human behavior, social systems, and therapeutic interventions</p>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Areas of Specialization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Mental Health Conditions</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sage-700">
                    <li>Depression and Mood Disorders</li>
                    <li>Anxiety Disorders</li>
                    <li>Trauma and PTSD</li>
                    <li>Adjustment Disorders</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Specialized Populations</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sage-700">
                    <li>LGBTQ+ Individuals</li>
                    <li>Transgender and Gender-Diverse Clients</li>
                    <li>Young Adults</li>
                    <li>Adults in Transition</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Treatment Approaches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Evidence-Based Therapies</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sage-700">
                    <li>Cognitive Behavioral Therapy (CBT)</li>
                    <li>Dialectical Behavior Therapy (DBT)</li>
                    <li>Mindfulness-Based Interventions</li>
                    <li>Solution-Focused Brief Therapy</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Therapeutic Modalities</h4>
                  <ul className="list-disc pl-6 space-y-1 text-sage-700">
                    <li>Person-Centered Therapy</li>
                    <li>Strengths-Based Approach</li>
                    <li>Trauma-Informed Care</li>
                    <li>Culturally Responsive Practice</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Professional Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-lg">Clinical Mental Health Experience</h4>
                <p className="text-sage-700 mb-2">Providing individual therapy and counseling services</p>
                <ul className="list-disc pl-6 space-y-1 text-sage-600">
                  <li>Individual psychotherapy for adults</li>
                  <li>Crisis intervention and safety planning</li>
                  <li>Treatment planning and progress monitoring</li>
                  <li>Collaboration with healthcare providers</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-lg">LGBTQ+ Affirming Care</h4>
                <p className="text-sage-700 mb-2">Specialized training and experience in gender-affirming therapy</p>
                <ul className="list-disc pl-6 space-y-1 text-sage-600">
                  <li>Gender identity exploration and support</li>
                  <li>Transition-related counseling</li>
                  <li>Family and relationship therapy</li>
                  <li>Advocacy and resource connection</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p><strong>A Healthier You Counseling Center</strong></p>
                <p>10751 S. Saginaw Street, Suite L</p>
                <p>Grand Blanc, MI 48439</p>
                <p>Phone: (866) 227-2708</p>
                <p>Email: help@ahycc.com</p>
              </div>
              <div className="mt-4 p-4 bg-sage-50 rounded-lg">
                <p className="text-sm text-sage-700">
                  <strong>Note:</strong> All services are provided in accordance with Michigan state licensing requirements 
                  and professional ethical standards. Telehealth services available throughout Michigan.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </Layout>
  );
}