
// START: time-based-idle-nudges
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { X, Clock, ArrowDown } from "lucide-react";

interface IdleNudgeSystemProps {
  idleThreshold?: number; // seconds
  scrollThreshold?: number; // percentage
  enabled?: boolean;
}

export default function IdleNudgeSystem({ 
  idleThreshold = 15,
  scrollThreshold = 50,
  enabled = true 
}: IdleNudgeSystemProps) {
  const [showIdleNudge, setShowIdleNudge] = useState(false);
  const [showScrollNudge, setShowScrollNudge] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [scrollPercentage, setScrollPercentage] = useState(0);
  
  const idleTimerRef = useRef<NodeJS.Timeout>();
  const timeTrackerRef = useRef<NodeJS.Timeout>();
  const lastActivityRef = useRef<number>(Date.now());

  const nudgeMessages = useMemo(() => [
    {
      type: 'idle',
      title: "Still here?",
      message: "Take a moment to explore our mental health resources or schedule a consultation.",
      cta: "Explore Resources",
      action: () => {
        const resourcesSection = document.getElementById('resources');
        if (resourcesSection) {
          resourcesSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    {
      type: 'scroll',
      title: "Interested in learning more?",
      message: "Discover how our therapy approach can help you achieve your mental health goals.",
      cta: "Learn About Our Approach",
      action: () => {
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    {
      type: 'engagement',
      title: "Ready to take the next step?",
      message: "Schedule a free consultation to discuss your mental health journey.",
      cta: "Schedule Consultation",
      action: () => {
        window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank');
      }
    }
  ], []);

  const resetIdleTimer = useCallback(() => {
    lastActivityRef.current = Date.now();
    
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }
    
    idleTimerRef.current = setTimeout(() => {
      if (enabled && !showIdleNudge) {
        setShowIdleNudge(true);
        
        // Track idle nudge display
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'idle_nudge_shown', {
            event_category: 'engagement',
            event_label: 'user_idle',
            time_spent: timeSpent
          });
        }
      }
    }, idleThreshold * 1000);
  }, [enabled, showIdleNudge, idleThreshold, timeSpent]);

  const handleScroll = useCallback(() => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    setScrollPercentage(scrollPercent);
    
    if (scrollPercent >= scrollThreshold && !showScrollNudge && enabled) {
      setShowScrollNudge(true);
      
      // Track scroll nudge display
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'scroll_nudge_shown', {
          event_category: 'engagement',
          event_label: 'scroll_threshold_reached',
          scroll_percentage: scrollPercent
        });
      }
    }
    
    resetIdleTimer();
  }, [scrollThreshold, showScrollNudge, enabled, resetIdleTimer]);

  const handleActivity = useCallback(() => {
    resetIdleTimer();
  }, [resetIdleTimer]);

  useEffect(() => {
    if (!enabled) return;

    // Track time spent on page
    timeTrackerRef.current = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);

    // Set up activity listeners
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      if (event === 'scroll') {
        window.addEventListener(event, handleScroll, { passive: true });
      } else {
        window.addEventListener(event, handleActivity, { passive: true });
      }
    });

    // Initialize idle timer
    resetIdleTimer();

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (timeTrackerRef.current) clearInterval(timeTrackerRef.current);
      
      events.forEach(event => {
        if (event === 'scroll') {
          window.removeEventListener(event, handleScroll);
        } else {
          window.removeEventListener(event, handleActivity);
        }
      });
    };
  }, [enabled, idleThreshold, scrollThreshold, handleActivity, handleScroll, resetIdleTimer]);

  const dismissNudge = useCallback((type: 'idle' | 'scroll') => {
    if (type === 'idle') {
      setShowIdleNudge(false);
    } else {
      setShowScrollNudge(false);
    }
    
    // Track nudge dismissal
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'nudge_dismissed', {
        event_category: 'engagement',
        event_label: type,
        time_spent: timeSpent
      });
    }
  }, [timeSpent]);

  const handleNudgeAction = useCallback((nudge: typeof nudgeMessages[0]) => {
    nudge.action();
    
    // Track nudge action
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'nudge_action_taken', {
        event_category: 'engagement',
        event_label: nudge.type,
        cta_text: nudge.cta
      });
    }
    
    dismissNudge(nudge.type as 'idle' | 'scroll');
  }, [dismissNudge]);

  if (!enabled) return null;

  return (
    <>
      {/* Idle Nudge */}
      {showIdleNudge && (
        <div className="fixed bottom-4 right-4 z-50 bg-white border border-sage-200 rounded-lg shadow-xl p-4 max-w-sm animate-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-sage-600" />
              <h4 className="font-semibold text-sage-800">{nudgeMessages[0].title}</h4>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dismissNudge('idle')}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <p className="text-sm text-sage-600 mb-3">{nudgeMessages[0].message}</p>
          
          <Button
            onClick={() => handleNudgeAction(nudgeMessages[0])}
            size="sm"
            className="w-full bg-sage-600 hover:bg-sage-700 text-white"
          >
            {nudgeMessages[0].cta}
          </Button>
        </div>
      )}

      {/* Scroll Nudge */}
      {showScrollNudge && scrollPercentage >= scrollThreshold && (
        <div className="fixed top-1/2 right-4 z-50 bg-sage-50 border border-sage-200 rounded-lg shadow-lg p-4 max-w-xs animate-in slide-in-from-right-2 duration-300">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-2">
              <ArrowDown className="h-5 w-5 text-sage-600" />
              <h4 className="font-semibold text-sage-800">{nudgeMessages[1].title}</h4>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dismissNudge('scroll')}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <p className="text-sm text-sage-600 mb-3">{nudgeMessages[1].message}</p>
          
          <Button
            onClick={() => handleNudgeAction(nudgeMessages[1])}
            size="sm"
            className="w-full bg-sage-600 hover:bg-sage-700 text-white"
          >
            {nudgeMessages[1].cta}
          </Button>
        </div>
      )}

      {/* Time spent indicator (for development) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
          Time: {Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')} | Scroll: {Math.round(scrollPercentage)}%
        </div>
      )}
    </>
  );
}
