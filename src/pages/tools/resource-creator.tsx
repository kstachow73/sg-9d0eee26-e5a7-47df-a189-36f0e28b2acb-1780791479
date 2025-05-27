
import Layout from "@/components/layout/Layout";
import SmartResourceCreator from "@/components/tools/SmartResourceCreator";
import Head from "next/head";

export default function ResourceCreatorPage() {
  return (
    <Layout>
      <Head>
        <title>Smart Resource Creator | A Healthier You Counseling Center</title>
        <meta name="description" content="Create personalized mental health resources, affirmations, and coping strategies based on your current struggles. AI-powered support tools for your mental health journey." />
        <meta name="keywords" content="mental health resources, personalized affirmations, coping strategies, self-help tools, therapy resources, mental health support" />
      </Head>
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Smart Resource Creator
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get personalized mental health resources, affirmations, and coping strategies 
              tailored to your specific situation. Share what you're going through, and 
              receive customized support materials you can save, print, or email to yourself.
            </p>
          </div>
          
          <SmartResourceCreator />
        </div>
      </div>
    </Layout>
  );
}
