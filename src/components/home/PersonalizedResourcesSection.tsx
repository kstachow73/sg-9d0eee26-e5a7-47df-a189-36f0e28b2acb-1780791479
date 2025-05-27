
import { Button } from "@/components/ui/button";
import Link from "next/link";
import dynamic from "next/dynamic";
import ClientOnly from "@/components/ClientOnly";

const ContentPersonalizer = dynamic(() => import("@/components/personalization/ContentPersonalizer"), { ssr: false });

export default function PersonalizedResourcesSection() {
  return (
    <section className="py-20 bg-sage-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Resources Tailored For You</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Content based on your interests and needs to support your mental health journey.
          </p>
        </div>
        
        <div className="bg-white p-8 rounded-xl shadow-sm border border-sage-100">
          <ClientOnly>
            <ContentPersonalizer 
              title=""
              description=""
              maxItems={3}
            />
          </ClientOnly>
        </div>
        
        <div className="mt-10 text-center">
          <Button 
            asChild 
            variant="outline" 
            className="bg-white border-sage-300 text-sage-700 hover:bg-sage-50 h-12 px-8 text-base font-medium"
          >
            <Link href="/resources">
              View All Resources
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
