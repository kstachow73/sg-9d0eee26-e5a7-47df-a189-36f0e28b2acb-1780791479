
// START: Ambient Adaptive UI
import { useState, useEffect, useCallback } from "react";

interface AdaptiveState {
  sessionDuration: number;
  scrollActivity: number;
  idleTime: number;
  brightness: number;
  animationIntensity: number;
  focusMode: boolean;
}

export default function AmbientAdaptiveUI({ children }: { children: React.ReactNode }) {
  const [adaptiveState, setAdaptiveState] = useState<AdaptiveState>({
    sessionDuration: 0,
    scrollActivity: 0,
    idleTime: 0,
    brightness: 100,
    animationIntensity: 100,
    focusMode: false
  });

  const [sessionStartTime] = useState(Date.now());
  const [lastActivity, setLastActivity] = useState(Date.now());

  const updateBrightness = useCallback((brightness: number) => {
    document.documentElement.style.setProperty("--adaptive-brightness", `${brightness}%`);
    document.documentElement.style.setProperty("--adaptive-opacity", `${brightness / 100}`);
  }, []);

  const updateAnimations = useCallback((intensity: number) => {
    const animationDuration = intensity === 0 ? "0s" : `${2 - (intensity / 100)}s`;
    document.documentElement.style.setProperty("--adaptive-animation-duration", animationDuration);
    document.documentElement.style.setProperty("--adaptive-animation-intensity", `${intensity}%`);
    
    if (intensity < 50) {
      document.documentElement.classList.add("reduced-motion");
    } else {
      document.documentElement.classList.remove("reduced-motion");
    }
  }, []);

  const enableFocusMode = useCallback(() => {
    document.documentElement.classList.add("focus-mode");
    setAdaptiveState(prev => ({ ...prev, focusMode: true }));
    
    // Reduce distractions
    const distractingElements = document.querySelectorAll(".chatbot, .newsletter-popup, .announcement-banner");
    distractingElements.forEach(el => {
      (el as HTMLElement).style.opacity = "0.3";
    });
  }, []);

  const disableFocusMode = useCallback(() => {
    document.documentElement.classList.remove("focus-mode");
    setAdaptiveState(prev => ({ ...prev, focusMode: false }));
    
    // Restore distracting elements
    const distractingElements = document.querySelectorAll(".chatbot, .newsletter-popup, .announcement-banner");
    distractingElements.forEach(el => {
      (el as HTMLElement).style.opacity = "1";
    });
  }, []);

  const showIdleReminder = useCallback(() => {
    const reminder = document.createElement("div");
    reminder.className = "fixed bottom-4 left-4 bg-sage-600/80 text-white p-3 rounded-lg shadow-lg z-50 animate-fade-in";
    reminder.innerHTML = `
      <div class="flex items-center space-x-2">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
        </svg>
        <p class="text-sm">Take a moment to breathe and relax</p>
        <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white/70 hover:text-white">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
          </svg>
        </button>
      </div>
    `;
    
    document.body.appendChild(reminder);
    
    setTimeout(() => {
      reminder.remove();
    }, 8000);
  }, []);

  const adaptToSessionLength = useCallback(() => {
    const duration = Date.now() - sessionStartTime;
    const minutes = duration / (1000 * 60);
    
    let newBrightness = 100;
    let newAnimationIntensity = 100;
    
    // Gradually reduce brightness after 10 minutes
    if (minutes > 10) {
      newBrightness = Math.max(70, 100 - ((minutes - 10) * 2));
    }
    
    // Reduce animations after 15 minutes
    if (minutes > 15) {
      newAnimationIntensity = Math.max(30, 100 - ((minutes - 15) * 5));
    }
    
    // Enable focus mode after 20 minutes
    if (minutes > 20 && !adaptiveState.focusMode) {
      enableFocusMode();
    }
    
    setAdaptiveState(prev => ({
      ...prev,
      sessionDuration: duration,
      brightness: newBrightness,
      animationIntensity: newAnimationIntensity
    }));
    
    updateBrightness(newBrightness);
    updateAnimations(newAnimationIntensity);
  }, [sessionStartTime, adaptiveState.focusMode, enableFocusMode, updateBrightness, updateAnimations]);

  const trackActivity = useCallback(() => {
    setLastActivity(Date.now());
    setAdaptiveState(prev => ({ ...prev, idleTime: 0 }));
  }, []);

  const checkIdleTime = useCallback(() => {
    const idleTime = Date.now() - lastActivity;
    const idleMinutes = idleTime / (1000 * 60);
    
    setAdaptiveState(prev => ({ ...prev, idleTime }));
    
    // Dim further when idle for 5+ minutes
    if (idleMinutes > 5) {
      const idleBrightness = Math.max(50, adaptiveState.brightness - (idleMinutes * 5));
      updateBrightness(idleBrightness);
    }
    
    // Show gentle reminder after 10 minutes of inactivity
    if (idleMinutes > 10) {
      showIdleReminder();
    }
  }, [lastActivity, adaptiveState.brightness, updateBrightness, showIdleReminder]);

  useEffect(() => {
    // Track user activity
    const activityEvents = ["mousedown", "mousemove", "keypress", "scroll", "touchstart"];
    activityEvents.forEach(event => {
      document.addEventListener(event, trackActivity);
    });

    // Session adaptation timer
    const sessionTimer = setInterval(adaptToSessionLength, 60000); // Check every minute

    // Idle time checker
    const idleTimer = setInterval(checkIdleTime, 30000); // Check every 30 seconds

    // Initial CSS setup
    const style = document.createElement("style");
    style.textContent = `
      :root {
        --adaptive-brightness: 100%;
        --adaptive-opacity: 1;
        --adaptive-animation-duration: 1s;
        --adaptive-animation-intensity: 100%;
      }
      
      .adaptive-brightness {
        filter: brightness(var(--adaptive-brightness));
      }
      
      .reduced-motion * {
        animation-duration: var(--adaptive-animation-duration) !important;
        transition-duration: 0.2s !important;
      }
      
      .focus-mode {
        --sage-50: #f8fafc;
        --sage-100: #f1f5f9;
      }
      
      .focus-mode .chatbot,
      .focus-mode .newsletter-popup,
      .focus-mode .announcement-banner {
        transition: opacity 0.5s ease;
      }
      
      @keyframes fade-in {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .animate-fade-in {
        animation: fade-in 0.3s ease-out;
      }
    `;
    document.head.appendChild(style);

    return () => {
      activityEvents.forEach(event => {
        document.removeEventListener(event, trackActivity);
      });
      clearInterval(sessionTimer);
      clearInterval(idleTimer);
      document.head.removeChild(style);
    };
  }, [trackActivity, adaptToSessionLength, checkIdleTime]);

  return (
    <div className="adaptive-brightness" data-adaptive-state={JSON.stringify(adaptiveState)}>
      {children}
      
      {/* Adaptive UI Controls */}
      <div className="fixed top-4 left-4 z-50 opacity-20 hover:opacity-100 transition-opacity">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => adaptiveState.focusMode ? disableFocusMode() : enableFocusMode()}
              className="text-xs px-2 py-1 rounded bg-sage-100 hover:bg-sage-200 transition-colors"
              title={adaptiveState.focusMode ? "Exit Focus Mode" : "Enter Focus Mode"}
            >
              {adaptiveState.focusMode ? "Exit Focus" : "Focus Mode"}
            </button>
            
            <div className="text-xs text-gray-600">
              Session: {Math.round(adaptiveState.sessionDuration / 60000)}m
            </div>
            
            <div className="text-xs text-gray-600">
              Brightness: {Math.round(adaptiveState.brightness)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// END: Ambient Adaptive UI
