import Layout from "@/components/layout/Layout";
import Head from "next/head";
import ClientIntakeForm from "@/components/forms/ClientIntakeForm";

export default function ClientIntakePage() {
  return (
    <Layout>
      <Head>
        <title>New Client Intake Form | A Healthier You Counseling Center</title>
        <meta name="description" content="Complete your new client intake form to prepare for your first therapy session at A Healthier You Counseling Center." />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-sage-900 mb-4">New Client Intake</h1>
            <p className="text-xl text-sage-700">
              Help us prepare for your first session by completing this confidential intake form.
            </p>
          </div>
          
          <ClientIntakeForm />
        </div>
      </main>
    </Layout>
  );
}