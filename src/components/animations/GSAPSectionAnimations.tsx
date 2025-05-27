
import { useEffect, useRef, ReactNode } from "react";

interface GSAPSectionAnimationsProps {
  children: ReactNode;
}

declare global {
  interface Window {
    ScrollTrigger?: any;
  }
}

export default function GSAPSectionAnimations({ children }: GSAPSectionAnimationsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGSAP = async () => {
      try {
        const { gsap } = await import("gsap");
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        
        if (gsap && ScrollTrigger) {
          gsap.registerPlugin(ScrollTrigger);

          if (containerRef.current) {
            const sections = containerRef.current.querySelectorAll('.animate-section');
            
            sections.forEach((section, index) => {
              gsap.fromTo(section, 
                {
                  opacity: 0,
                  y: 50
                },
                {
                  opacity: 1,
                  y: 0,
                  duration: 1,
                  delay: index * 0.1,
                  scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                  }
                }
              );
            });

            const cards = containerRef.current.querySelectorAll('.animate-card');
            cards.forEach((card, index) => {
              gsap.fromTo(card,
                {
                  scale: 0.9,
                  opacity: 0
                },
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.6,
                  delay: index * 0.1,
                  scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                  }
                }
              );
            });

            const fadeElements = containerRef.current.querySelectorAll('.animate-fade');
            fadeElements.forEach((element) => {
              gsap.fromTo(element,
                {
                  opacity: 0
                },
                {
                  opacity: 1,
                  duration: 1.5,
                  scrollTrigger: {
                    trigger: element,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                  }
                }
              );
            });
          }
        }
      } catch (error) {
        console.warn("GSAP not available, animations disabled:", error);
      }
    };

    loadGSAP();

    return () => {
      if (typeof window !== "undefined" && window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="gsap-container">
      {children}
    </div>
  );
}
