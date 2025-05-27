import Layout from "@/components/layout/Layout";
import Head from "next/head";
import MoodAssessmentTool from "@/components/assessments/MoodAssessmentTool";

export default function MoodAssessmentPage() {
  return (
    <Layout>
      <Head>
        <title>Mental Health Assessment | A Healthier You Counseling Center</title>
        <meta name="description" content="Take a confidential mental health assessment to better understand your wellbeing and get personalized recommendations." />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-sage-900 mb-4">Mental Health Assessment</h1>
            <p className="text-xl text-sage-700">
              Take a brief, confidential assessment to better understand your mental health and get personalized recommendations.
            </p>
          </div>
          
          <MoodAssessmentTool />
        </div>
      </main>
    </Layout>
  );
}