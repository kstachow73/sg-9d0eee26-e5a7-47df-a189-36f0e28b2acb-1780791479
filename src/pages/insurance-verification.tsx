import Layout from "@/components/layout/Layout";
import Head from "next/head";
import InsuranceVerificationTool from "@/components/tools/InsuranceVerificationTool";

export default function InsuranceVerificationPage() {
  return (
    <Layout>
      <Head>
        <title>Insurance Verification | A Healthier You Counseling Center</title>
        <meta name="description" content="Check if your insurance is accepted and get an estimate of your therapy costs at A Healthier You Counseling Center." />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-sage-900 mb-4">Insurance Verification</h1>
            <p className="text-xl text-sage-700">
              Check your insurance coverage and get cost estimates for therapy services.
            </p>
          </div>
          
          <InsuranceVerificationTool />
        </div>
      </main>
    </Layout>
  );
}