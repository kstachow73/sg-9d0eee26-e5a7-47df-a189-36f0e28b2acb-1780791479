
import Layout from "@/components/layout/Layout";
import InsuranceVerificationChatbot from "@/components/tools/InsuranceVerificationChatbot";
import Head from "next/head";

export default function InsuranceVerificationPage() {
  return (
    <Layout>
      <Head>
        <title>Insurance Verification Tool | A Healthier You Counseling Center</title>
        <meta name="description" content="Verify your insurance coverage for therapy services with our step-by-step verification assistant. Get help understanding your mental health benefits." />
        <meta name="keywords" content="insurance verification, therapy coverage, mental health benefits, insurance help, therapy costs, coverage verification" />
      </Head>
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Insurance Verification Assistant
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Not sure about your insurance coverage for therapy? Our step-by-step verification 
              assistant will help you understand your benefits, get the right contact information, 
              and know exactly what questions to ask your insurance company.
            </p>
          </div>
          
          <InsuranceVerificationChatbot />
        </div>
      </div>
    </Layout>
  );
}
