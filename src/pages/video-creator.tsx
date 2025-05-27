
import Layout from "@/components/layout/Layout";
import MetaTags from "@/components/seo/MetaTags";
import { Suspense } from "react";
import dynamic from "next/dynamic";

// Dynamically import the VideoCreatorContent component with SSR disabled
const VideoCreatorContent = dynamic(() => import("@/components/video-creator/VideoCreatorContent"), {
  ssr: false,
  loading: () => (
    <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
      <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg h-[400px]">
        <p className="text-gray-500">Loading video creator...</p>
      </div>
    </div>
  )
});

export default function VideoCreator() {
  return (
    <Layout>
      <MetaTags 
        title="Talking Head Video Creator | A Healthier You Counseling Center"
        description="Create a personalized video where your headshot appears to speak your recorded message. Perfect for introducing yourself to potential clients."
      />
      <Suspense fallback={
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] py-12">
          <div className="flex items-center justify-center p-12 bg-gray-50 rounded-lg h-[400px]">
            <p className="text-gray-500">Loading video creator...</p>
          </div>
        </div>
      }>
        <VideoCreatorContent />
      </Suspense>
    </Layout>
  );
}
