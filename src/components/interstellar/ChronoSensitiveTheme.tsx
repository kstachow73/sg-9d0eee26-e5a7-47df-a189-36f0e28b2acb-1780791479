
// START: Chrono-Sensitive Theme (Time of Day / Day of Week)
import { useState, useEffect, useCallback } from "react";

interface ChronoTheme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  mood: string;
  messaging: {
    greeting: string;
    tone: string;
    urgency: string;
  };
}

interface TimeContext {
  hour: number;
  day: number;
  isWeekend: boolean;
  timeOfDay: "early-morning" | "morning" | "afternoon" | "evening" | "night" | "late-night";
  dayOfWeek: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
}

export default function ChronoSensitiveTheme({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<ChronoTheme | null>(null);
  const [timeContext, setTimeContext] = useState<TimeContext | null>(null);

  const getTimeContext = useCallback((): TimeContext => {
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();
    const isWeekend = day === 0 || day === 6;

    let timeOfDay: TimeContext["timeOfDay"] = "morning";
    if (hour >= 5 && hour < 8) timeOfDay = "early-morning";
    else if (hour >= 8 && hour < 12) timeOfDay = "morning";
    else if (hour >= 12 && hour < 17) timeOfDay = "afternoon";
    else if (hour >= 17 && hour < 21) timeOfDay = "evening";
    else if (hour >= 21 && hour < 24) timeOfDay = "night";
    else timeOfDay = "late-night";

    const dayNames = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const dayOfWeek = dayNames[day] as TimeContext["dayOfWeek"];

    return { hour, day, isWeekend, timeOfDay, dayOfWeek };
  }, []);

  const getChronoTheme = useCallback((context: TimeContext): ChronoTheme => {
    const themes: Record<string, ChronoTheme> = {
      "early-morning": {
        colors: {
          primary: "#fbbf24", // Warm amber
          secondary: "#f59e0b",
          background: "#fef3c7",
          text: "#92400e",
          accent: "#d97706"
        },
        mood: "gentle-awakening",
        messaging: {
          greeting: "Good morning! Start your day with intention",
          tone: "gentle",
          urgency: "low"
        }
      },
      "morning": {
        colors: {
          primary: "#10b981", // Fresh green
          secondary: "#059669",
          background: "#d1fae5",
          text: "#065f46",
          accent: "#047857"
        },
        mood: "energetic-optimistic",
        messaging: {
          greeting: "Good morning! Ready to take on the day?",
          tone: "encouraging",
          urgency: "medium"
        }
      },
      "afternoon": {
        colors: {
          primary: "#3b82f6", // Clear blue
          secondary: "#2563eb",
          background: "#dbeafe",
          text: "#1e40af",
          accent: "#1d4ed8"
        },
        mood: "focused-productive",
        messaging: {
          greeting: "Good afternoon! Let's make progress together",
          tone: "professional",
          urgency: "medium"
        }
      },
      "evening": {
        colors: {
          primary: "#8b5cf6", // Calming purple
          secondary: "#7c3aed",
          background: "#ede9fe",
          text: "#5b21b6",
          accent: "#6d28d9"
        },
        mood: "reflective-calm",
        messaging: {
          greeting: "Good evening! Time to unwind and reflect",
          tone: "soothing",
          urgency: "low"
        }
      },
      "night": {
        colors: {
          primary: "#6366f1", // Soft indigo
          secondary: "#4f46e5",
          background: "#e0e7ff",
          text: "#3730a3",
          accent: "#4338ca"
        },
        mood: "peaceful-restful",
        messaging: {
          greeting: "Good evening! Take time for yourself tonight",
          tone: "gentle",
          urgency: "very-low"
        }
      },
      "late-night": {
        colors: {
          primary: "#64748b", // Muted slate
          secondary: "#475569",
          background: "#f1f5f9",
          text: "#334155",
          accent: "#475569"
        },
        mood: "quiet-supportive",
        messaging: {
          greeting: "We're here if you need support",
          tone: "compassionate",
          urgency: "very-low"
        }
      }
    };

    // Day-specific modifications
    const dayModifications: Record<TimeContext["dayOfWeek"], Partial<ChronoTheme>> = {
      "monday": {
        messaging: {
          greeting: "Monday motivation! Let's start the week strong",
          tone: "encouraging",
          urgency: "medium"
        }
      },
      "tuesday": {
        messaging: {
          greeting: "Tuesday progress! Keep the momentum going",
          tone: "supportive",
          urgency: "medium"
        }
      },
      "wednesday": {
        messaging: {
          greeting: "Midweek check-in! You're doing great",
          tone: "reassuring",
          urgency: "medium"
        }
      },
      "thursday": {
        messaging: {
          greeting: "Thursday strength! Almost to the weekend",
          tone: "encouraging",
          urgency: "medium"
        }
      },
      "friday": {
        messaging: {
          greeting: "Friday feeling! Finish strong",
          tone: "upbeat",
          urgency: "medium"
        }
      },
      "saturday": {
        messaging: {
          greeting: "Saturday self-care! Take time for yourself",
          tone: "relaxed",
          urgency: "low"
        }
      },
      "sunday": {
        messaging: {
          greeting: "Sunday reflection! Prepare for the week ahead",
          tone: "contemplative",
          urgency: "low"
        }
      }
    };

    const baseTheme = themes[context.timeOfDay];
    const dayMod = dayModifications[context.dayOfWeek];

    return {
      ...baseTheme,
      messaging: {
        ...baseTheme.messaging,
        ...dayMod.messaging
      }
    };
  }, []);

  const applyChronoTheme = useCallback((theme: ChronoTheme) => {
    const root = document.documentElement;
    
    // Apply color variables
    root.style.setProperty("--chrono-primary", theme.colors.primary);
    root.style.setProperty("--chrono-secondary", theme.colors.secondary);
    root.style.setProperty("--chrono-background", theme.colors.background);
    root.style.setProperty("--chrono-text", theme.colors.text);
    root.style.setProperty("--chrono-accent", theme.colors.accent);
    
    // Apply mood class
    root.className = root.className.replace(/mood-\w+/g, "");
    root.classList.add(`mood-${theme.mood}`);
    
    // Update messaging elements
    const greetingElements = document.querySelectorAll("[data-chrono-greeting]");
    greetingElements.forEach(el => {
      (el as HTMLElement).textContent = theme.messaging.greeting;
    });
    
    // Update tone classes
    const toneElements = document.querySelectorAll("[data-chrono-tone]");
    toneElements.forEach(el => {
      el.className = el.className.replace(/tone-\w+/g, "");
      el.classList.add(`tone-${theme.messaging.tone}`);
    });
    
    // Update urgency indicators
    const urgencyElements = document.querySelectorAll("[data-chrono-urgency]");
    urgencyElements.forEach(el => {
      el.className = el.className.replace(/urgency-\w+/g, "");
      el.classList.add(`urgency-${theme.messaging.urgency}`);
    });
  }, []);

  const updateTheme = useCallback(() => {
    const context = getTimeContext();
    const theme = getChronoTheme(context);
    
    setTimeContext(context);
    setCurrentTheme(theme);
    applyChronoTheme(theme);
  }, [getTimeContext, getChronoTheme, applyChronoTheme]);

  useEffect(() => {
    // Initial theme application
    updateTheme();
    
    // Update theme every minute
    const themeTimer = setInterval(updateTheme, 60000);
    
    // Add CSS for chrono themes
    const style = document.createElement("style");
    style.textContent = `
      :root {
        --chrono-primary: #10b981;
        --chrono-secondary: #059669;
        --chrono-background: #d1fae5;
        --chrono-text: #065f46;
        --chrono-accent: #047857;
      }
      
      .chrono-themed {
        background-color: var(--chrono-background);
        color: var(--chrono-text);
        transition: all 0.5s ease;
      }
      
      .chrono-primary {
        color: var(--chrono-primary);
      }
      
      .chrono-bg-primary {
        background-color: var(--chrono-primary);
      }
      
      .chrono-border-primary {
        border-color: var(--chrono-primary);
      }
      
      /* Mood-based styles */
      .mood-gentle-awakening {
        filter: brightness(1.1) saturate(0.9);
      }
      
      .mood-energetic-optimistic {
        filter: brightness(1.05) saturate(1.1);
      }
      
      .mood-focused-productive {
        filter: brightness(1) saturate(1);
      }
      
      .mood-reflective-calm {
        filter: brightness(0.95) saturate(0.9);
      }
      
      .mood-peaceful-restful {
        filter: brightness(0.9) saturate(0.8);
      }
      
      .mood-quiet-supportive {
        filter: brightness(0.85) saturate(0.7);
      }
      
      /* Tone-based styles */
      .tone-gentle {
        font-weight: 300;
        letter-spacing: 0.025em;
      }
      
      .tone-encouraging {
        font-weight: 500;
        text-transform: capitalize;
      }
      
      .tone-professional {
        font-weight: 400;
        line-height: 1.6;
      }
      
      .tone-soothing {
        font-weight: 300;
        line-height: 1.8;
      }
      
      .tone-compassionate {
        font-weight: 300;
        font-style: italic;
      }
      
      .tone-upbeat {
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      
      .tone-relaxed {
        font-weight: 300;
        line-height: 1.7;
      }
      
      .tone-contemplative {
        font-weight: 400;
        font-style: italic;
        line-height: 1.7;
      }
      
      /* Urgency-based styles */
      .urgency-very-low {
        opacity: 0.8;
        animation: none;
      }
      
      .urgency-low {
        opacity: 0.9;
        animation: none;
      }
      
      .urgency-medium {
        opacity: 1;
        animation: subtle-pulse 3s ease-in-out infinite;
      }
      
      .urgency-high {
        opacity: 1;
        animation: attention-pulse 2s ease-in-out infinite;
      }
      
      @keyframes subtle-pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
      }
      
      @keyframes attention-pulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.05); opacity: 0.9; }
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      clearInterval(themeTimer);
      document.head.removeChild(style);
    };
  }, [updateTheme]);

  return (
    <div data-chrono-theme={currentTheme?.mood} data-time-context={JSON.stringify(timeContext)}>
      {children}
      
      {/* Chrono Theme Debug Panel */}
      {process.env.NODE_ENV === "development" && currentTheme && timeContext && (
        <div className="fixed bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg text-xs max-w-xs z-50 opacity-30 hover:opacity-100 transition-opacity">
          <h4 className="font-medium mb-2">Chrono Theme Debug</h4>
          <div className="space-y-1">
            <div>Time: {timeContext.timeOfDay}</div>
            <div>Day: {timeContext.dayOfWeek}</div>
            <div>Mood: {currentTheme.mood}</div>
            <div>Tone: {currentTheme.messaging.tone}</div>
            <div>Urgency: {currentTheme.messaging.urgency}</div>
            <div className="mt-2 p-2 rounded" style={{ backgroundColor: currentTheme.colors.primary, color: "white" }}>
              Theme Preview
            </div>
          </div>
        </div>
      )}
      
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.chronoTheme = ${JSON.stringify(currentTheme)};
            window.timeContext = ${JSON.stringify(timeContext)};
            
            // Global chrono theme functions
            window.getChronoGreeting = function() {
              return window.chronoTheme?.messaging?.greeting || "Welcome!";
            };
            
            window.getChronoMood = function() {
              return window.chronoTheme?.mood || "neutral";
            };
          `
        }}
      />
    </div>
  );
}
// END: Chrono-Sensitive Theme (Time of Day / Day of Week)
