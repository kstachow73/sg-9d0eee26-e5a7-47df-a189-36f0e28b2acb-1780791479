import Layout from "@/components/layout/Layout";
import Head from "next/head";
import ProgressTracker from "@/components/interactive/ProgressTracker";

export default function ProgressTrackerPage() {
  return (
    <Layout>
      <Head>
        <title>Progress Tracker | A Healthier You Counseling Center</title>
        <meta name="description" content="Track your therapy progress, set goals, and celebrate your mental health achievements." />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-sage-900 mb-4">Progress Tracker</h1>
            <p className="text-xl text-sage-700">
              Track your therapy goals, monitor your progress, and celebrate your achievements.
            </p>
          </div>
          
          <ProgressTracker />
        </div>
      </main>
    </Layout>
  );
}