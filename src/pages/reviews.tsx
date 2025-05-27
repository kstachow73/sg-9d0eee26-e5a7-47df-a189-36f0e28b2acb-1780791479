import Layout from "@/components/layout/Layout";
import Head from "next/head";
import ReviewManagementSystem from "@/components/reviews/ReviewManagementSystem";

export default function ReviewsPage() {
  return (
    <Layout>
      <Head>
        <title>Client Reviews & Testimonials | A Healthier You Counseling Center</title>
        <meta name="description" content="Read client reviews and testimonials, and share your own experience with A Healthier You Counseling Center." />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-sage-50 to-sage-100 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-sage-900 mb-4">Client Reviews & Testimonials</h1>
            <p className="text-xl text-sage-700">
              Read what our clients say about their therapy experience and share your own story.
            </p>
          </div>
          
          <ReviewManagementSystem />
        </div>
      </main>
    </Layout>
  );
}