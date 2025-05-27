
// START: Client Memory + Return Visit State Restoration
import { useState, useEffect, useCallback } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface ClientMemory {
  quizResults: Record<string, any>;
  themePreference: string;
  lastVisitedService: string;
  formData: Record<string, any>;
  preferences: {
    notifications: boolean;
    language: string;
    accessibility: any;
  };
  sessionHistory: Array<{
    timestamp: string;
    page: string;
    duration: number;
    actions: string[];
  }>;
  bookmarks: string[];
  notes: string[];
}

export default function ClientMemorySystem({ children }: { children: React.ReactNode }) {
  const [memory, setMemory] = useLocalStorage<ClientMemory>("client_memory", {
    quizResults: {},
    themePreference: "default",
    lastVisitedService: "",
    formData: {},
    preferences: {
      notifications: true,
      language: "en",
      accessibility: {}
    },
    sessionHistory: [],
    bookmarks: [],
    notes: []
  });

  const [isReturningVisit, setIsReturningVisit] = useState(false);
  const [sessionStartTime] = useState(Date.now());

  const updateMemory = useCallback((key: keyof ClientMemory, value: any) => {
    setMemory(prev => ({
      ...prev,
      [key]: value
    }));
  }, [setMemory]);

  const showWelcomeBackMessage = useCallback(() => {
    const welcomeMessage = document.createElement("div");
    welcomeMessage.className = "fixed top-4 right-4 bg-sage-600 text-white p-4 rounded-lg shadow-lg z-50 animate-slide-in";
    welcomeMessage.innerHTML = `
      <div class="flex items-center space-x-2">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
        </svg>
        <div>
          <p class="font-medium">Welcome back!</p>
          <p class="text-sm opacity-90">Continue where you left off: ${memory.lastVisitedService}</p>
        </div>
        <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white/70 hover:text-white">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
          </svg>
        </button>
      </div>
    `;
    
    document.body.appendChild(welcomeMessage);
    
    setTimeout(() => {
      welcomeMessage.remove();
    }, 5000);
  }, [memory.lastVisitedService]);

  const restoreSession = useCallback(() => {
    // Restore theme preference
    if (memory.themePreference && memory.themePreference !== "default") {
      document.documentElement.setAttribute("data-theme", memory.themePreference);
    }

    // Restore form data
    Object.entries(memory.formData).forEach(([formId, data]) => {
      const form = document.getElementById(formId) as HTMLFormElement;
      if (form) {
        Object.entries(data as Record<string, any>).forEach(([fieldName, value]) => {
          const field = form.querySelector(`[name="${fieldName}"]`) as HTMLInputElement;
          if (field) {
            field.value = value;
          }
        });
      }
    });

    // Restore accessibility preferences
    if (memory.preferences.accessibility) {
      Object.entries(memory.preferences.accessibility).forEach(([key, value]) => {
        document.documentElement.style.setProperty(`--accessibility-${key}`, value as string);
      });
    }

    // Show returning user message
    if (isReturningVisit && memory.lastVisitedService) {
      showWelcomeBackMessage();
    }
  }, [memory.themePreference, memory.formData, memory.preferences.accessibility, isReturningVisit, memory.lastVisitedService, showWelcomeBackMessage]);

  const clearMemory = useCallback(() => {
    setMemory({
      quizResults: {},
      themePreference: "default",
      lastVisitedService: "",
      formData: {},
      preferences: {
        notifications: true,
        language: "en",
        accessibility: {}
      },
      sessionHistory: [],
      bookmarks: [],
      notes: []
    });
  }, [setMemory]);

  const trackSession = useCallback(() => {
    const currentSession = {
      timestamp: new Date().toISOString(),
      page: window.location.pathname,
      duration: Date.now() - sessionStartTime,
      actions: []
    };

    setMemory(prev => ({
      ...prev,
      sessionHistory: [...prev.sessionHistory.slice(-9), currentSession]
    }));
  }, [sessionStartTime, setMemory]);

  useEffect(() => {
    // Check if returning visit
    const hasExistingMemory = Object.keys(memory.quizResults).length > 0 || 
                             memory.sessionHistory.length > 0 ||
                             memory.lastVisitedService !== "";
    
    setIsReturningVisit(hasExistingMemory);

    // Restore session if returning
    if (hasExistingMemory) {
      restoreSession();
    }

    // Track current page as last visited service
    const currentPath = window.location.pathname;
    if (currentPath.includes("/services/")) {
      updateMemory("lastVisitedService", currentPath);
    }

    // Auto-save form data
    const saveFormData = (e: Event) => {
      const form = e.target as HTMLFormElement;
      if (form.tagName === "FORM" && form.id) {
        const formData = new FormData(form);
        const data: Record<string, any> = {};
        formData.forEach((value, key) => {
          data[key] = value;
        });
        
        updateMemory("formData", {
          ...memory.formData,
          [form.id]: data
        });
      }
    };

    // Track session on page unload
    const handleBeforeUnload = () => {
      trackSession();
    };

    document.addEventListener("change", saveFormData);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      document.removeEventListener("change", saveFormData);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [memory.quizResults, memory.sessionHistory.length, memory.lastVisitedService, restoreSession, trackSession, updateMemory, memory.formData]);

  return (
    <div data-returning-visit={isReturningVisit}>
      {children}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.clientMemory = ${JSON.stringify(memory)};
            window.isReturningVisit = ${isReturningVisit};
            
            // Global memory functions
            window.updateClientMemory = function(key, value) {
              const event = new CustomEvent('updateMemory', { detail: { key, value } });
              document.dispatchEvent(event);
            };
            
            window.getClientMemory = function(key) {
              return window.clientMemory[key];
            };
          `
        }}
      />
    </div>
  );
}
// END: Client Memory + Return Visit State Restoration
