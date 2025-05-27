
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

interface VideoTestimonialGridProps {
  testimonials: VideoTestimonialProps[];
}

function VideoTestimonialGridContent({ testimonials }: VideoTestimonialGridProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  
  // Extract unique concerns to use as categories
  const concerns = ["all", ...new Set(testimonials.map(video => video.concern))];
  
  const filteredTestimonials = activeCategory === "all" 
    ? testimonials 
    : testimonials.filter(video => video.concern === activeCategory);
  
  return (
    <div className="space-y-8">
      {concerns.length > 1 && (
        <div className="flex justify-between items-center flex-wrap gap-4">
          <h2 className="text-2xl font-bold text-gray-900">My Client Success Stories</h2>
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList>
              {concerns.map((category) => (
                <TabsTrigger key={category} value={category} className="capitalize">
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTestimonials.map((video) => (
          <VideoTestimonial key={video.id} video={video} />
        ))}
      </div>
      
      {testimonials.length > 6 && (
        <div className="text-center">
          <Button variant="outline">
            Load More Stories
          </Button>
        </div>
      )}
    </div>
  );
}

// Wrap the component with ClientOnlyWithFallback to prevent hydration errors
export default function VideoTestimonialGrid(props: VideoTestimonialGridProps) {
  return (
    <ClientOnlyWithFallback
      fallback={
        <div className="space-y-8">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <h2 className="text-2xl font-bold text-gray-900">My Client Success Stories</h2>
            <div className="h-10 bg-gray-200 rounded w-64"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 bg-gray-200 rounded animate-pulse"></div>
            ))}
          </div>
        </div>
      }
    >
      <VideoTestimonialGridContent {...props} />
    </ClientOnlyWithFallback>
  );
}
