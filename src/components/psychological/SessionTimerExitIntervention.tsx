
// START: session-timer-exit-intervention
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Heart, Clock, Phone, MessageCircle } from "lucide-react";

interface SessionTimerExitInterventionProps {
  sessionThreshold?: number; // minutes
  enabled?: boolean;
}

export default function SessionTimerExitIntervention({ 
  sessionThreshold = 5,
  enabled = true 
}: SessionTimerExitInterventionProps) {
  const [sessionTime, setSessionTime] = useState(0);
  const [showExitModal, setShowExitModal] = useState(false);
  const [exitAttempts, setExitAttempts] = useState(0);
  const [hasShownIntervention, setHasShownIntervention] = useState(false);
  
  const sessionStartRef = useRef<number>(Date.now());
  const timerRef = useRef<NodeJS.Timeout>();
  const exitIntentListenerRef = useRef<boolean>(false);

  const interventionMessages = useMemo(() => [
    {
      title: "Before you go...",
      message: "It looks like you're interested in mental health support. Would you like to take a quick step forward?",
      actions: [
        {
          label: "Schedule Free Consultation",
          action: () => window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank'),
          primary: true
        },
        {
          label: "Get Mental Health Resources",
          action: () => {
            const resourcesSection = document.getElementById('resources');
            if (resourcesSection) {
              resourcesSection.scrollIntoView({ behavior: 'smooth' });
              setShowExitModal(false);
            }
          },
          primary: false
        }
      ]
    },
    {
      title: "We're here to help",
      message: "Taking the first step toward mental health support can feel overwhelming. You don't have to do it alone.",
      actions: [
        {
          label: "Call Now: (866) 227-2708",
          action: () => window.location.href = 'tel:+18662272708',
          primary: true
        },
        {
          label: "Learn About Our Approach",
          action: () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: 'smooth' });
              setShowExitModal(false);
            }
          },
          primary: false
        }
      ]
    },
    {
      title: "Your mental health matters",
      message: "We understand that reaching out for help takes courage. We're here to support you every step of the way.",
      actions: [
        {
          label: "Start with a Quick Assessment",
          action: () => {
            const assessmentSection = document.getElementById('assessment');
            if (assessmentSection) {
              assessmentSection.scrollIntoView({ behavior: 'smooth' });
              setShowExitModal(false);
            }
          },
          primary: true
        },
        {
          label: "Read Success Stories",
          action: () => {
            const testimonialsSection = document.getElementById('testimonials');
            if (testimonialsSection) {
              testimonialsSection.scrollIntoView({ behavior: 'smooth' });
              setShowExitModal(false);
            }
          },
          primary: false
        }
      ]
    }
  ], []);

  const handleExitIntent = useCallback((e: MouseEvent) => {
    // Detect mouse leaving viewport at top
    if (e.clientY <= 0 && !hasShownIntervention && sessionTime >= sessionThreshold * 60) {
      setExitAttempts(prev => prev + 1);
      setShowExitModal(true);
      setHasShownIntervention(true);
      
      // Track exit intent
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'exit_intent_detected', {
          event_category: 'engagement',
          event_label: 'mouse_exit',
          session_time: sessionTime,
          exit_attempts: exitAttempts + 1
        });
      }
    }
  }, [hasShownIntervention, sessionTime, sessionThreshold, exitAttempts]);

  const handleBeforeUnload = useCallback((e: BeforeUnloadEvent) => {
    if (sessionTime >= sessionThreshold * 60 && !hasShownIntervention) {
      const message = "Are you sure you want to leave? We're here to help with your mental health journey.";
      e.preventDefault();
      e.returnValue = message;
      
      // Track page unload attempt
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'page_unload_attempt', {
          event_category: 'engagement',
          event_label: 'beforeunload',
          session_time: sessionTime
        });
      }
      
      return message;
    }
  }, [sessionTime, sessionThreshold, hasShownIntervention]);

  const handleVisibilityChange = useCallback(() => {
    if (document.hidden && sessionTime >= sessionThreshold * 60 && !hasShownIntervention) {
      // Track tab switch/minimize
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'tab_switch_detected', {
          event_category: 'engagement',
          event_label: 'visibility_hidden',
          session_time: sessionTime
        });
      }
    }
  }, [sessionTime, sessionThreshold, hasShownIntervention]);

  useEffect(() => {
    if (!enabled) return;

    // Start session timer
    timerRef.current = setInterval(() => {
      const currentTime = Math.floor((Date.now() - sessionStartRef.current) / 1000);
      setSessionTime(currentTime);
    }, 1000);

    // Add exit intent listeners
    if (!exitIntentListenerRef.current) {
      document.addEventListener('mouseleave', handleExitIntent);
      window.addEventListener('beforeunload', handleBeforeUnload);
      document.addEventListener('visibilitychange', handleVisibilityChange);
      exitIntentListenerRef.current = true;
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      
      document.removeEventListener('mouseleave', handleExitIntent);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      exitIntentListenerRef.current = false;
    };
  }, [enabled, sessionThreshold, sessionTime, hasShownIntervention, exitAttempts, handleExitIntent, handleBeforeUnload, handleVisibilityChange]);

  const handleModalAction = useCallback((action: () => void, label: string) => {
    // Track intervention action
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'exit_intervention_action', {
        event_category: 'engagement',
        event_label: label,
        session_time: sessionTime
      });
    }
    
    action();
  }, [sessionTime]);

  const handleModalDismiss = useCallback(() => {
    setShowExitModal(false);
    
    // Track intervention dismissal
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'exit_intervention_dismissed', {
        event_category: 'engagement',
        event_label: 'modal_closed',
        session_time: sessionTime
      });
    }
  }, [sessionTime]);

  // Select intervention message based on exit attempts
  const currentMessage = interventionMessages[Math.min(exitAttempts, interventionMessages.length - 1)];

  if (!enabled) return null;

  return (
    <>
      {/* Session time indicator (development only) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 left-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
          Session: {Math.floor(sessionTime / 60)}:{(sessionTime % 60).toString().padStart(2, '0')}
          {sessionTime >= sessionThreshold * 60 && ' (Intervention Ready)'}
        </div>
      )}

      {/* Exit Intervention Modal */}
      <Dialog open={showExitModal} onOpenChange={setShowExitModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center space-x-2 mb-2">
              <Heart className="h-6 w-6 text-sage-600" />
              <DialogTitle className="text-xl font-semibold text-sage-800">
                {currentMessage.title}
              </DialogTitle>
            </div>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-sage-600 leading-relaxed">
              {currentMessage.message}
            </p>
            
            <div className="flex items-center space-x-2 text-sm text-sage-500">
              <Clock className="h-4 w-4" />
              <span>You've been exploring for {Math.floor(sessionTime / 60)} minutes</span>
            </div>
            
            <div className="space-y-2">
              {currentMessage.actions.map((action, index) => (
                <Button
                  key={index}
                  onClick={() => handleModalAction(action.action, action.label)}
                  variant={action.primary ? "default" : "outline"}
                  className={`w-full ${action.primary ? 'bg-sage-600 hover:bg-sage-700 text-white' : 'border-sage-300 text-sage-700 hover:bg-sage-50'}`}
                  size="lg"
                >
                  {action.label.includes('Call') && <Phone className="h-4 w-4 mr-2" />}
                  {action.label.includes('Assessment') && <MessageCircle className="h-4 w-4 mr-2" />}
                  {action.label}
                </Button>
              ))}
            </div>
            
            <div className="text-center">
              <Button
                variant="ghost"
                onClick={handleModalDismiss}
                className="text-sage-500 hover:text-sage-700"
              >
                Continue browsing
              </Button>
            </div>
            
            <div className="text-xs text-sage-400 text-center">
              We respect your privacy. This is just a helpful reminder that we're here for you.
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
