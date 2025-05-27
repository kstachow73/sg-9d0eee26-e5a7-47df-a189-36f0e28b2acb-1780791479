
import { Button } from "@/components/ui/button";
import Link from "next/link";
import dynamic from "next/dynamic";

const PatientJourneyVisualization = dynamic(
  () => import("@/components/interactive/PatientJourneyVisualization"),
  { ssr: false }
);

export default function ClientJourney() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Your Therapy Journey</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Understanding what to expect can help ease anxiety about starting therapy. 
            Here's how the process typically unfolds when working with me.
          </p>
        </div>
        
        {/* Interactive Patient Journey Visualization */}
        <PatientJourneyVisualization />
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Ready to begin your journey toward better mental health? 
            Schedule your first appointment today and take that important first step.
          </p>
          
          <Button 
            asChild 
            size="lg" 
            className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-8 text-base font-medium"
          >
            <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">
              Schedule Your First Appointment
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
