
import { Button } from "@/components/ui/button";
import Link from "next/link";
import VideoTestimonial from "./VideoTestimonial";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";

interface VideoTestimonialProps {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  patientName: string;
  patientAge?: number;
  concern: string;
}

interface VideoTestimonialSectionProps {
  testimonials: VideoTestimonialProps[];
  title?: string;
  description?: string;
  className?: string;
}

function VideoTestimonialSectionContent({
  testimonials,
  title = "Hear From My Clients",
  description = "Watch video testimonials from clients who have experienced positive changes through therapy.",
  className = "",
}: VideoTestimonialSectionProps) {
  return (
    <section className={`py-16 bg-white ${className}`}>
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {description}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {testimonials.map((video) => (
            <VideoTestimonial key={video.id} video={video} />
          ))}
        </div>
        
        <div className="text-center">
          <Button 
            asChild 
            variant="outline" 
            className="border-sage-400 text-sage-700 hover:bg-sage-50"
          >
            <Link href="/testimonials">
              View All Video Testimonials
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

// Wrap the component with ClientOnlyWithFallback to prevent hydration errors
export default function VideoTestimonialSection(props: VideoTestimonialSectionProps) {
  return (
    <ClientOnlyWithFallback
      fallback={
        <section className={`py-16 bg-white ${props.className}`}>
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{props.title || "Hear From My Clients"}</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {props.description || "Watch video testimonials from clients who have experienced positive changes through therapy."}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 bg-gray-200 rounded animate-pulse"></div>
              ))}
            </div>
            
            <div className="text-center">
              <div className="inline-block h-10 w-48 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </section>
      }
    >
      <VideoTestimonialSectionContent {...props} />
    </ClientOnlyWithFallback>
  );
}
