
// START: Predictive CTA/UI Highlighting
import { useState, useEffect, useCallback } from "react";

interface UserBehavior {
  scrollPatterns: Array<{
    timestamp: number;
    scrollY: number;
    direction: "up" | "down";
    speed: number;
  }>;
  hoverTimes: Record<string, number>;
  clickPatterns: Array<{
    timestamp: number;
    element: string;
    coordinates: { x: number; y: number };
  }>;
  dwellTimes: Record<string, number>;
}

interface PredictionState {
  likelyNextAction: string;
  confidence: number;
  suggestedElements: string[];
  highlightedCTAs: string[];
}

export default function PredictiveCTAHighlighting({ children }: { children: React.ReactNode }) {
  const [userBehavior, setUserBehavior] = useState<UserBehavior>({
    scrollPatterns: [],
    hoverTimes: {},
    clickPatterns: [],
    dwellTimes: {}
  });

  const [prediction, setPrediction] = useState<PredictionState>({
    likelyNextAction: "",
    confidence: 0,
    suggestedElements: [],
    highlightedCTAs: []
  });

  const trackScrollBehavior = useCallback((e: Event) => {
    const scrollY = window.scrollY;
    const timestamp = Date.now();
    
    setUserBehavior(prev => {
      const lastScroll = prev.scrollPatterns[prev.scrollPatterns.length - 1];
      const direction = lastScroll && scrollY > lastScroll.scrollY ? "down" : "up";
      const speed = lastScroll ? Math.abs(scrollY - lastScroll.scrollY) / (timestamp - lastScroll.timestamp) : 0;

      return {
        ...prev,
        scrollPatterns: [
          ...prev.scrollPatterns.slice(-20), // Keep last 20 scroll events
          { timestamp, scrollY, direction, speed }
        ]
      };
    });
  }, []);

  const trackHoverBehavior = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const elementId = target.id || target.className || target.tagName;
    const timestamp = Date.now();

    if (e.type === "mouseenter") {
      setUserBehavior(prev => ({
        ...prev,
        hoverTimes: {
          ...prev.hoverTimes,
          [elementId]: timestamp
        }
      }));
    } else if (e.type === "mouseleave") {
      setUserBehavior(prev => {
        const hoverStart = prev.hoverTimes[elementId];
        if (hoverStart) {
          const dwellTime = timestamp - hoverStart;
          return {
            ...prev,
            dwellTimes: {
              ...prev.dwellTimes,
              [elementId]: (prev.dwellTimes[elementId] || 0) + dwellTime
            }
          };
        }
        return prev;
      });
    }
  }, []);

  const trackClickBehavior = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const elementId = target.id || target.className || target.tagName;
    
    setUserBehavior(prev => ({
      ...prev,
      clickPatterns: [
        ...prev.clickPatterns.slice(-10), // Keep last 10 clicks
        {
          timestamp: Date.now(),
          element: elementId,
          coordinates: { x: e.clientX, y: e.clientY }
        }
      ]
    }));
  }, []);

  const predictNextAction = useCallback(() => {
    const { scrollPatterns, dwellTimes, clickPatterns } = userBehavior;
    
    // Analyze scroll behavior
    const recentScrolls = scrollPatterns.slice(-5);
    const isScrollingDown = recentScrolls.filter(s => s.direction === "down").length > 3;
    const isScrollingSlow = recentScrolls.every(s => s.speed < 2);
    
    // Analyze hover patterns
    const highDwellElements = Object.entries(dwellTimes)
      .filter(([_, time]) => time > 2000)
      .map(([element]) => element);
    
    // Analyze click patterns
    const recentClicks = clickPatterns.slice(-3);
    const clickedCTAs = recentClicks.filter(c => 
      c.element.includes("button") || 
      c.element.includes("cta") || 
      c.element.includes("appointment")
    );

    let likelyNextAction = "";
    let confidence = 0;
    let suggestedElements: string[] = [];

    // Prediction logic
    if (isScrollingDown && isScrollingSlow) {
      likelyNextAction = "reading_content";
      confidence = 0.7;
      suggestedElements = ["contact-cta", "appointment-button", "learn-more"];
    }

    if (highDwellElements.includes("services") || highDwellElements.includes("therapy")) {
      likelyNextAction = "interested_in_services";
      confidence = 0.8;
      suggestedElements = ["book-appointment", "contact-form", "services-cta"];
    }

    if (clickedCTAs.length > 0) {
      likelyNextAction = "ready_to_convert";
      confidence = 0.9;
      suggestedElements = ["appointment-button", "contact-form", "phone-number"];
    }

    if (dwellTimes["faq"] > 3000 || dwellTimes["pricing"] > 2000) {
      likelyNextAction = "has_questions";
      confidence = 0.75;
      suggestedElements = ["contact-form", "chatbot", "phone-number"];
    }

    setPrediction({
      likelyNextAction,
      confidence,
      suggestedElements,
      highlightedCTAs: suggestedElements
    });

    return { likelyNextAction, confidence, suggestedElements };
  }, [userBehavior]);

  const highlightPredictedCTAs = useCallback((elements: string[]) => {
    // Remove existing highlights
    document.querySelectorAll(".predictive-highlight").forEach(el => {
      el.classList.remove("predictive-highlight");
    });

    // Add highlights to predicted elements
    elements.forEach(elementId => {
      const element = document.getElementById(elementId) || 
                     document.querySelector(`[data-cta="${elementId}"]`) ||
                     document.querySelector(`.${elementId}`);
      
      if (element) {
        element.classList.add("predictive-highlight");
        
        // Add subtle animation
        element.style.animation = "predictive-pulse 2s ease-in-out infinite";
        
        // Add tooltip
        const tooltip = document.createElement("div");
        tooltip.className = "predictive-tooltip";
        tooltip.textContent = "Suggested next step";
        element.appendChild(tooltip);
        
        // Remove highlight after 10 seconds
        setTimeout(() => {
          element.classList.remove("predictive-highlight");
          element.style.animation = "";
          if (tooltip.parentNode) {
            tooltip.remove();
          }
        }, 10000);
      }
    });
  }, []);

  const showPredictiveHint = useCallback((action: string, confidence: number) => {
    if (confidence < 0.7) return;

    const hints: Record<string, string> = {
      "interested_in_services": "It looks like you're interested in our therapy services. Would you like to schedule a consultation?",
      "ready_to_convert": "Ready to take the next step? Book your appointment now!",
      "has_questions": "Have questions? We're here to help - contact us anytime!",
      "reading_content": "Finding this helpful? Connect with us to learn more about how we can support you."
    };

    const hint = hints[action];
    if (!hint) return;

    const hintElement = document.createElement("div");
    hintElement.className = "predictive-hint fixed bottom-20 right-4 bg-sage-600 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm";
    hintElement.innerHTML = `
      <div class="flex items-start space-x-3">
        <svg class="w-5 h-5 text-sage-200 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
        </svg>
        <div class="flex-1">
          <p class="text-sm">${hint}</p>
          <div class="mt-2 flex space-x-2">
            <button onclick="document.querySelector('[data-cta=\"appointment-button\"]')?.click(); this.closest('.predictive-hint').remove();" 
                    class="text-xs bg-white text-sage-600 px-2 py-1 rounded hover:bg-sage-50 transition-colors">
              Book Now
            </button>
            <button onclick="this.closest('.predictive-hint').remove();" 
                    class="text-xs text-sage-200 hover:text-white transition-colors">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(hintElement);

    // Auto-remove after 15 seconds
    setTimeout(() => {
      if (hintElement.parentNode) {
        hintElement.remove();
      }
    }, 15000);
  }, []);

  useEffect(() => {
    // Add event listeners
    window.addEventListener("scroll", trackScrollBehavior, { passive: true });
    document.addEventListener("mouseenter", trackHoverBehavior, true);
    document.addEventListener("mouseleave", trackHoverBehavior, true);
    document.addEventListener("click", trackClickBehavior, true);

    // Prediction timer
    const predictionTimer = setInterval(() => {
      const prediction = predictNextAction();
      if (prediction.confidence > 0.6) {
        highlightPredictedCTAs(prediction.suggestedElements);
      }
      if (prediction.confidence > 0.8) {
        showPredictiveHint(prediction.likelyNextAction, prediction.confidence);
      }
    }, 5000);

    // Add CSS for predictive highlighting
    const style = document.createElement("style");
    style.textContent = `
      @keyframes predictive-pulse {
        0%, 100% {
          box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4);
          transform: scale(1);
        }
        50% {
          box-shadow: 0 0 0 8px rgba(34, 197, 94, 0);
          transform: scale(1.02);
        }
      }
      
      .predictive-highlight {
        position: relative;
        border: 2px solid #22c55e !important;
        border-radius: 8px;
        transition: all 0.3s ease;
      }
      
      .predictive-tooltip {
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translateX(-50%);
        background: #1f2937;
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 12px;
        white-space: nowrap;
        z-index: 1000;
        opacity: 0;
        animation: tooltip-fade-in 0.3s ease-out 0.5s forwards;
      }
      
      .predictive-tooltip::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border: 4px solid transparent;
        border-top-color: #1f2937;
      }
      
      @keyframes tooltip-fade-in {
        to {
          opacity: 1;
        }
      }
      
      .predictive-hint {
        animation: slide-in-right 0.3s ease-out;
      }
      
      @keyframes slide-in-right {
        from {
          opacity: 0;
          transform: translateX(100%);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("scroll", trackScrollBehavior);
      document.removeEventListener("mouseenter", trackHoverBehavior, true);
      document.removeEventListener("mouseleave", trackHoverBehavior, true);
      document.removeEventListener("click", trackClickBehavior, true);
      clearInterval(predictionTimer);
      document.head.removeChild(style);
    };
  }, [trackScrollBehavior, trackHoverBehavior, trackClickBehavior, predictNextAction, highlightPredictedCTAs, showPredictiveHint]);

  return (
    <div data-prediction-state={JSON.stringify(prediction)}>
      {children}
      
      {/* Debug panel (only visible in development) */}
      {process.env.NODE_ENV === "development" && (
        <div className="fixed top-20 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg text-xs max-w-xs z-50 opacity-30 hover:opacity-100 transition-opacity">
          <h4 className="font-medium mb-2">Prediction Debug</h4>
          <div className="space-y-1">
            <div>Action: {prediction.likelyNextAction}</div>
            <div>Confidence: {Math.round(prediction.confidence * 100)}%</div>
            <div>Suggested: {prediction.suggestedElements.join(", ")}</div>
            <div>Scroll Events: {userBehavior.scrollPatterns.length}</div>
            <div>Click Events: {userBehavior.clickPatterns.length}</div>
          </div>
        </div>
      )}
    </div>
  );
}
// END: Predictive CTA/UI Highlighting
