import Layout from "@/components/layout/Layout";
import Head from "next/head";
import SocialMediaIntegration from "@/components/social/SocialMediaIntegration";

export default function SocialConnectPage() {
  return (
    <Layout>
      <Head>
        <title>Connect With Us | A Healthier You Counseling Center</title>
        <meta name="description" content="Connect with A Healthier You Counseling Center on social media and professional platforms for mental health resources and updates." />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-sage-900 mb-4">Connect With Us</h1>
            <p className="text-xl text-sage-700">
              Follow us on social media and professional platforms for mental health tips, resources, and updates.
            </p>
          </div>
          
          <SocialMediaIntegration />
        </div>
      </main>
    </Layout>
  );
}