
import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import dynamic from "next/dynamic";

// Export as a client-only component
const TestimonialCarouselComponent = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const isMounted = useRef(false);

  const testimonials = [
    {
      quote: "Working with Kevin at A Healthier You has been truly transformative. His compassionate approach and practical guidance helped me manage my anxiety in ways I never thought possible. I'm now equipped with tools that help me navigate daily challenges with confidence.",
      author: "Michael R.",
      rating: 5
    },
    {
      quote: "After struggling with depression for years, I finally found the support I needed with Kevin. His approach was understanding yet direct, helping me develop practical strategies for managing my symptoms. I'm forever grateful for his expertise and guidance on my healing journey.",
      author: "Jennifer S.",
      rating: 5
    },
    {
      quote: "Kevin's holistic approach made all the difference for me. He helped me understand how my anxiety was affecting different areas of my life, and worked with me to develop practical strategies for each. His telehealth option made it possible for me to get consistent help despite my busy schedule.",
      author: "David T.",
      rating: 5
    },
    {
      quote: "I was hesitant to try therapy, but Kevin made me feel comfortable from our first session. He listens without judgment and offers practical advice that has helped me improve my relationships and manage stress more effectively.",
      author: "Sarah M.",
      rating: 5
    },
    {
      quote: "As a member of the LGBTQ+ community, finding an affirming therapist was important to me. Kevin created a safe space where I could be my authentic self while working through my anxiety. His respectful approach and understanding of LGBTQ+ issues made all the difference in my therapy experience.",
      author: "Alex J.",
      rating: 5
    },
    {
      quote: "The tools and techniques Kevin taught me have been life-changing. I've learned to recognize negative thought patterns and replace them with healthier perspectives. My family has noticed a positive change in how I handle difficult situations.",
      author: "Robert K.",
      rating: 5
    }
  ];

  useEffect(() => {
    isMounted.current = true;
    
    let interval: NodeJS.Timeout;
    
    if (autoplay) {
      interval = setInterval(() => {
        if (isMounted.current) {
          setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
        }
      }, 8000);
    }
    
    return () => {
      isMounted.current = false;
      clearInterval(interval);
    };
  }, [autoplay, testimonials.length]);

  const handlePrev = () => {
    setAutoplay(false);
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setAutoplay(false);
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handleDotClick = (index: number) => {
    setAutoplay(false);
    setActiveIndex(index);
  };

  return (
    <div className="relative">
      <Card className="border-sage-200 bg-sage-50 overflow-hidden">
        <CardContent className="p-8 relative">
          <div className="absolute top-6 left-6 text-sage-300">
            <Quote size={48} />
          </div>
          
          <div className="relative z-10">
            <div className="min-h-[200px] flex items-center justify-center">
              <div className="text-center max-w-3xl mx-auto">
                <p className="text-lg md:text-xl text-gray-700 italic mb-6 relative z-10">
                  "{testimonials[activeIndex].quote}"
                </p>
                <div className="flex flex-col items-center">
                  <p className="font-semibold text-gray-900">— {testimonials[activeIndex].author}</p>
                  <div className="flex mt-2">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-sage-500 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-center mt-4 space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              index === activeIndex ? "bg-sage-600" : "bg-sage-200"
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
      
      <Button
        variant="outline"
        size="icon"
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/80 border-sage-200 text-sage-700 hover:bg-sage-50 rounded-full hidden md:flex"
        onClick={handlePrev}
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      
      <Button
        variant="outline"
        size="icon"
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/80 border-sage-200 text-sage-700 hover:bg-sage-50 rounded-full hidden md:flex"
        onClick={handleNext}
        aria-label="Next testimonial"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
};

// Export as a client-only component with SSR completely disabled
export default dynamic(() => Promise.resolve(TestimonialCarouselComponent), { ssr: false });
