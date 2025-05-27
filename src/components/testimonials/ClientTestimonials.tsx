
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";

interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  imageUrl?: string;
}

interface ClientTestimonialsProps {
  testimonials: Testimonial[];
  title?: string;
  description?: string;
  className?: string;
}

function ClientTestimonialsContent({
  testimonials,
  title = "Hear From My Clients",
  description = "Read about the experiences of individuals who have worked with me on their mental health journey.",
  className = "",
}: ClientTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayCount, setDisplayCount] = useState(3);
  
  // Update display count based on window width
  useEffect(() => {
    const handleResize = () => {
      setDisplayCount(window.innerWidth < 768 ? 1 : 3);
    };
    
    // Set initial value
    handleResize();
    
    // Add event listener
    window.addEventListener("resize", handleResize);
    
    // Clean up
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  // Calculate total number of pages
  const pageCount = Math.ceil(testimonials.length / displayCount);
  
  // Get current testimonials to display
  const currentTestimonials = testimonials.slice(
    activeIndex * displayCount,
    (activeIndex + 1) * displayCount
  );
  
  const nextTestimonials = () => {
    setActiveIndex((prev) => (prev + 1) % pageCount);
  };
  
  const prevTestimonials = () => {
    setActiveIndex((prev) => (prev - 1 + pageCount) % pageCount);
  };
  
  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };
  
  return (
    <section className={`py-16 bg-sage-50 ${className}`}>
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {description}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {currentTestimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-sage-200 hover:shadow-md transition-shadow duration-300 h-full">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="mb-4 flex justify-between items-start">
                  {renderStars(testimonial.rating)}
                  <Quote className="h-8 w-8 text-sage-300 flex-shrink-0 ml-2" />
                </div>
                
                <p className="text-gray-700 italic mb-6 flex-grow">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center mt-auto pt-4 border-t border-sage-100">
                  {testimonial.imageUrl ? (
                    <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                      <Image
                        src={testimonial.imageUrl}
                        alt={testimonial.name}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-sage-200 flex items-center justify-center mr-3">
                      <span className="text-sage-700 font-medium">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-gray-900">{testimonial.name}</p>
                    {testimonial.role && (
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {pageCount > 1 && (
          <div className="flex justify-center gap-4 mb-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonials}
              className="border-sage-300 text-sage-700 hover:bg-sage-50"
              disabled={activeIndex === 0}
            >
              Previous
            </Button>
            <div className="flex items-center gap-2">
              {[...Array(pageCount)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full ${
                    i === activeIndex ? "bg-sage-600" : "bg-sage-200"
                  }`}
                  aria-label={`Go to testimonial page ${i + 1}`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonials}
              className="border-sage-300 text-sage-700 hover:bg-sage-50"
              disabled={activeIndex === pageCount - 1}
            >
              Next
            </Button>
          </div>
        )}
        
        <div className="text-center">
          <Button
            asChild
            variant="outline"
            className="border-sage-400 text-sage-700 hover:bg-sage-50 group"
          >
            <Link href="/testimonials">
              View All Testimonials
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

// Wrap the component with ClientOnlyWithFallback to prevent hydration errors
export default function ClientTestimonials(props: ClientTestimonialsProps) {
  return (
    <ClientOnlyWithFallback
      fallback={
        <section className={`py-16 bg-sage-50 ${props.className}`}>
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{props.title || "Hear From My Clients"}</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {props.description || "Read about the experiences of individuals who have worked with me on their mental health journey."}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="border-sage-200 h-full animate-pulse">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
                    <div className="h-24 bg-gray-200 rounded mb-6"></div>
                    <div className="mt-auto pt-4 border-t border-sage-100 flex items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-200 mr-3"></div>
                      <div>
                        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-16"></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      }
    >
      <ClientTestimonialsContent {...props} />
    </ClientOnlyWithFallback>
  );
}
