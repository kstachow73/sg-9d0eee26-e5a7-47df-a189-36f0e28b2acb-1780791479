import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

interface MobileUXOptimizerProps {
  children: React.ReactNode;
}

export default function MobileUXOptimizer({ children }: MobileUXOptimizerProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileCTA, setShowMobileCTA] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    const handleScroll = () => {
      if (isMobile && window.scrollY > 300) {
        setShowMobileCTA(true);
      } else {
        setShowMobileCTA(false);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMobile]);

  return (
    <>
      {children}
      
      {/* Mobile Sticky CTA */}
      {isMobile && showMobileCTA && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-sage-200 p-4 z-50 shadow-lg">
          <div className="flex gap-3 max-w-sm mx-auto">
            <Button 
              asChild 
              className="flex-1 bg-sage-600 hover:bg-sage-700 min-h-[48px] text-white"
              aria-label="Call Kevin B. Stachowiak"
            >
              <a href="tel:+18662272708">
                <Phone className="h-5 w-5 mr-2" />
                Call Now
              </a>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              className="flex-1 min-h-[48px] border-sage-600 text-sage-600 hover:bg-sage-50"
              aria-label="Schedule appointment"
            >
              <a href="https://ahealthieryoucounselingcenter.clientsecure.me" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5 mr-2" />
                Schedule
              </a>
            </Button>
          </div>
        </div>
      )}

      {/* Mobile-specific styles */}
      <style jsx global>{`
        @media (max-width: 768px) {
          /* Ensure tap targets are at least 44px */
          button, a, input, select, textarea {
            min-height: 44px;
            min-width: 44px;
          }
          
          /* Improve text readability */
          body {
            font-size: 16px;
            line-height: 1.6;
          }
          
          /* Optimize form inputs for mobile */
          input, textarea, select {
            font-size: 16px; /* Prevents zoom on iOS */
            padding: 12px;
          }
          
          /* Improve spacing for mobile */
          .container {
            padding-left: 16px;
            padding-right: 16px;
          }
          
          /* Optimize images for mobile */
          img {
            max-width: 100%;
            height: auto;
          }
          
          /* Improve button spacing */
          .space-y-4 > * + * {
            margin-top: 16px;
          }
          
          /* Optimize cards for mobile */
          .grid {
            gap: 16px;
          }
          
          /* Ensure proper touch scrolling */
          * {
            -webkit-overflow-scrolling: touch;
          }
        }
      `}</style>
    </>
  );
}