
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Play } from "lucide-react";
import { useState } from "react";
import dynamic from "next/dynamic";

// Export as a client-only component with SSR completely disabled
export default dynamic(() => Promise.resolve(() => {
  const [videoPlaying, setVideoPlaying] = useState(false);

  return (
    <section className="py-16 bg-sage-50/50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Meet Kevin B. Stachowiak, MSW, LMSW</h2>
            <p className="text-xl text-gray-700 mb-6">
              Hello, I'm Kevin. I specialize in helping <span className="italic">you</span> navigate mental health challenges through evidence-based, compassionate care.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              In this video, I share my approach to therapy and how we'll work together to create lasting positive change. I believe in meeting you where you are and collaborating to develop practical strategies for your healing and growth.
            </p>
            <div className="bg-white p-6 rounded-lg border border-sage-100 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Why clients choose to work with me:</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-sage-600 mr-2 text-xl">✓</span>
                  <span>Expertise in depression, anxiety, and stress management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-sage-600 mr-2 text-xl">✓</span>
                  <span>Compassionate, non-judgmental approach focused on your needs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-sage-600 mr-2 text-xl">✓</span>
                  <span>Practical, evidence-based strategies you can use right away</span>
                </li>
                <li className="flex items-start">
                  <span className="text-sage-600 mr-2 text-xl">✓</span>
                  <span>Flexible in-person and telehealth options to fit your life</span>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <Card className="overflow-hidden border-sage-200 shadow-lg">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100 relative">
                {videoPlaying ? (
                  <iframe 
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                    title="Therapist Introduction"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-sage-100/50 cursor-pointer" onClick={() => setVideoPlaying(true)}>
                    <div className="text-center p-8">
                      <div className="w-20 h-20 bg-sage-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg hover:bg-sage-700 transition-colors">
                        <Play className="h-10 w-10 text-white ml-1" />
                      </div>
                      <h3 className="text-xl font-medium text-gray-900 mb-2">Watch My Introduction</h3>
                      <p className="text-gray-700 mb-4">
                        Learn about my approach to therapy and how I can help you on your journey to better mental health.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
            <p className="text-sm text-gray-600 mt-4 text-center">
              "Seeing and hearing your therapist before the first session helps reduce anxiety and builds trust from the start."
            </p>
            <div className="mt-6 text-center">
              <Button asChild variant="outline" className="border-sage-300 text-sage-700 hover:bg-sage-50 h-11 min-w-[180px]">
                <a href="https://ahealthieryoucounselingcenter.clientsecure.me/" target="_blank" rel="noopener noreferrer">
                  Schedule Your Consultation
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}), { ssr: false });
