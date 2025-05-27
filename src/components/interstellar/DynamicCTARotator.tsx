
// START: Dynamic CTA / Copy Rotator
import { useState, useEffect, useCallback, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface CTAVariant {
  id: string;
  text: string;
  style: string;
  tone: "urgent" | "gentle" | "encouraging" | "professional" | "friendly";
  context: string[];
  performance: {
    views: number;
    clicks: number;
    conversions: number;
  };
}

interface RotatorConfig {
  ctas: Record<string, CTAVariant[]>;
  headlines: Record<string, CTAVariant[]>;
  affirmations: Record<string, CTAVariant[]>;
  banners: Record<string, CTAVariant[]>;
}

export default function DynamicCTARotator({ children }: { children: React.ReactNode }) {
  const [activeVariants, setActiveVariants] = useLocalStorage<Record<string, string>>("active_variants", {});
  const [performanceData, setPerformanceData] = useLocalStorage<Record<string, any>>("cta_performance", {});
  const [testingActive, setTestingActive] = useState(true);

  const config: RotatorConfig = useMemo(() => ({
    ctas: {
      "appointment-button": [
        {
          id: "cta-1",
          text: "Book Your Session",
          style: "bg-sage-600 hover:bg-sage-700 text-white",
          tone: "professional",
          context: ["services", "about"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "cta-2",
          text: "Start Your Journey",
          style: "bg-emerald-600 hover:bg-emerald-700 text-white",
          tone: "encouraging",
          context: ["home", "resources"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "cta-3",
          text: "Schedule Now",
          style: "bg-blue-600 hover:bg-blue-700 text-white",
          tone: "urgent",
          context: ["contact", "faq"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "cta-4",
          text: "Take the First Step",
          style: "bg-purple-600 hover:bg-purple-700 text-white",
          tone: "gentle",
          context: ["assessment", "blog"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "cta-5",
          text: "Get Support Today",
          style: "bg-teal-600 hover:bg-teal-700 text-white",
          tone: "friendly",
          context: ["crisis", "resources"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        }
      ],
      "contact-cta": [
        {
          id: "contact-1",
          text: "Get in Touch",
          style: "border-2 border-sage-600 text-sage-600 hover:bg-sage-600 hover:text-white",
          tone: "professional",
          context: ["services", "about"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "contact-2",
          text: "Let's Connect",
          style: "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white",
          tone: "friendly",
          context: ["home", "blog"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "contact-3",
          text: "Reach Out Now",
          style: "border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white",
          tone: "urgent",
          context: ["crisis", "emergency"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        }
      ]
    },
    headlines: {
      "hero-headline": [
        {
          id: "headline-1",
          text: "Your Mental Health Journey Starts Here",
          style: "text-4xl font-bold text-gray-900",
          tone: "professional",
          context: ["new-visitor"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "headline-2",
          text: "Compassionate Therapy for Real Change",
          style: "text-4xl font-bold text-gray-900",
          tone: "gentle",
          context: ["returning-visitor"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "headline-3",
          text: "Transform Your Life with Professional Support",
          style: "text-4xl font-bold text-gray-900",
          tone: "encouraging",
          context: ["motivated"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        }
      ]
    },
    affirmations: {
      "daily-affirmation": [
        {
          id: "affirmation-1",
          text: "You are worthy of healing and happiness",
          style: "text-lg italic text-sage-700",
          tone: "gentle",
          context: ["morning", "evening"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "affirmation-2",
          text: "Every step forward is progress worth celebrating",
          style: "text-lg italic text-emerald-700",
          tone: "encouraging",
          context: ["afternoon", "progress"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "affirmation-3",
          text: "Your mental health matters and so do you",
          style: "text-lg italic text-blue-700",
          tone: "professional",
          context: ["crisis", "support"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        }
      ]
    },
    banners: {
      "welcome-banner": [
        {
          id: "banner-1",
          text: "Welcome! We're here to support your mental health journey",
          style: "bg-sage-50 border-l-4 border-sage-400 text-sage-700",
          tone: "friendly",
          context: ["first-visit"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        },
        {
          id: "banner-2",
          text: "Taking care of your mental health is a sign of strength",
          style: "bg-emerald-50 border-l-4 border-emerald-400 text-emerald-700",
          tone: "encouraging",
          context: ["hesitant"],
          performance: { views: 0, clicks: 0, conversions: 0 }
        }
      ]
    }
  }), []);

  const selectVariant = useCallback((elementType: string, context: string[] = []) => {
    const variants = config[elementType as keyof RotatorConfig]?.[elementType];
    if (!variants) return null;

    // Filter variants by context if provided
    const contextualVariants = context.length > 0 
      ? variants.filter(v => v.context.some(c => context.includes(c)))
      : variants;

    const availableVariants = contextualVariants.length > 0 ? contextualVariants : variants;

    // A/B testing logic - weighted selection based on performance
    const totalViews = availableVariants.reduce((sum, v) => sum + (performanceData[v.id]?.views || 0), 0);
    
    if (totalViews === 0) {
      // No data yet, random selection
      return availableVariants[Math.floor(Math.random() * availableVariants.length)];
    }

    // Weighted selection favoring better performing variants
    const weights = availableVariants.map(v => {
      const data = performanceData[v.id] || { views: 0, clicks: 0, conversions: 0 };
      const ctr = data.views > 0 ? data.clicks / data.views : 0;
      const conversionRate = data.clicks > 0 ? data.conversions / data.clicks : 0;
      return (ctr * 0.7) + (conversionRate * 0.3) + 0.1; // Base weight to ensure all variants get some traffic
    });

    const totalWeight = weights.reduce((sum, w) => sum + w, 0);
    let random = Math.random() * totalWeight;

    for (let i = 0; i < availableVariants.length; i++) {
      random -= weights[i];
      if (random <= 0) {
        return availableVariants[i];
      }
    }

    return availableVariants[0];
  }, [config, performanceData]);

  const trackView = useCallback((variantId: string) => {
    setPerformanceData(prev => ({
      ...prev,
      [variantId]: {
        ...prev[variantId],
        views: (prev[variantId]?.views || 0) + 1
      }
    }));
  }, [setPerformanceData]);

  const trackClick = useCallback((variantId: string) => {
    setPerformanceData(prev => ({
      ...prev,
      [variantId]: {
        ...prev[variantId],
        clicks: (prev[variantId]?.clicks || 0) + 1
      }
    }));
  }, [setPerformanceData]);

  const trackConversion = useCallback((variantId: string) => {
    setPerformanceData(prev => ({
      ...prev,
      [variantId]: {
        ...prev[variantId],
        conversions: (prev[variantId]?.conversions || 0) + 1
      }
    }));
  }, [setPerformanceData]);

  const applyVariants = useCallback(() => {
    if (!testingActive) return;

    // Get current page context
    const path = window.location.pathname;
    const context = [];
    
    if (path === "/") context.push("home", "new-visitor");
    if (path.includes("/services")) context.push("services");
    if (path.includes("/about")) context.push("about");
    if (path.includes("/contact")) context.push("contact");
    if (path.includes("/resources")) context.push("resources");
    if (path.includes("/crisis")) context.push("crisis");

    // Apply variants to elements
    Object.keys(config).forEach(category => {
      Object.keys(config[category as keyof RotatorConfig]).forEach(elementType => {
        const elements = document.querySelectorAll(`[data-cta-type="${elementType}"]`);
        
        elements.forEach(element => {
          const variant = selectVariant(elementType, context);
          if (!variant) return;

          // Update element content and style
          (element as HTMLElement).textContent = variant.text;
          (element as HTMLElement).className = `${variant.style} px-4 py-2 rounded-md transition-colors duration-200`;
          (element as HTMLElement).setAttribute("data-variant-id", variant.id);
          (element as HTMLElement).setAttribute("data-tone", variant.tone);

          // Track view
          trackView(variant.id);

          // Add click tracking
          const handleClick = () => {
            trackClick(variant.id);
            
            // Track conversion if it's a primary CTA
            if (elementType.includes("appointment") || elementType.includes("contact")) {
              setTimeout(() => trackConversion(variant.id), 1000);
            }
          };

          element.removeEventListener("click", handleClick);
          element.addEventListener("click", handleClick);

          // Store active variant
          setActiveVariants(prev => ({
            ...prev,
            [elementType]: variant.id
          }));
        });
      });
    });
  }, [config, selectVariant, trackView, trackClick, trackConversion, testingActive, setActiveVariants]);

  const rotateVariants = useCallback(() => {
    if (Math.random() < 0.3) { // 30% chance to rotate on each interval
      applyVariants();
    }
  }, [applyVariants]);

  useEffect(() => {
    // Initial application
    applyVariants();

    // Rotate variants periodically
    const rotationTimer = setInterval(rotateVariants, 30000); // Every 30 seconds

    // Re-apply on page navigation
    const handleNavigation = () => {
      setTimeout(applyVariants, 100);
    };

    window.addEventListener("popstate", handleNavigation);

    return () => {
      clearInterval(rotationTimer);
      window.removeEventListener("popstate", handleNavigation);
    };
  }, [applyVariants, rotateVariants]);

  return (
    <div data-cta-testing={testingActive}>
      {children}
      
      {/* CTA Testing Controls */}
      <div className="fixed top-16 left-4 z-50 opacity-20 hover:opacity-100 transition-opacity">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => setTestingActive(!testingActive)}
              className="text-xs px-2 py-1 rounded bg-sage-100 hover:bg-sage-200 transition-colors"
              title={testingActive ? "Disable A/B Testing" : "Enable A/B Testing"}
            >
              {testingActive ? "Testing ON" : "Testing OFF"}
            </button>
            
            <button
              onClick={applyVariants}
              className="text-xs px-2 py-1 rounded bg-blue-100 hover:bg-blue-200 transition-colors"
              title="Force Rotation"
            >
              Rotate Now
            </button>
            
            <div className="text-xs text-gray-600">
              Active: {Object.keys(activeVariants).length}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Debug Panel */}
      {process.env.NODE_ENV === "development" && (
        <div className="fixed bottom-16 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg text-xs max-w-xs z-50 opacity-30 hover:opacity-100 transition-opacity">
          <h4 className="font-medium mb-2">CTA Performance</h4>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {Object.entries(performanceData).map(([id, data]) => (
              <div key={id} className="flex justify-between">
                <span className="truncate">{id}</span>
                <span>{data.views}v {data.clicks}c {data.conversions}conv</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.ctaRotator = {
              activeVariants: ${JSON.stringify(activeVariants)},
              performanceData: ${JSON.stringify(performanceData)},
              testingActive: ${testingActive}
            };
            
            // Global CTA functions
            window.trackCTAClick = function(variantId) {
              const event = new CustomEvent('ctaClick', { detail: { variantId } });
              document.dispatchEvent(event);
            };
            
            window.trackCTAConversion = function(variantId) {
              const event = new CustomEvent('ctaConversion', { detail: { variantId } });
              document.dispatchEvent(event);
            };
          `
        }}
      />
    </div>
  );
}
// END: Dynamic CTA / Copy Rotator
