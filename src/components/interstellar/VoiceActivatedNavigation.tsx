
// START: Voice-Activated Navigation / Search
import { useState, useEffect, useCallback, useMemo } from "react";

interface VoiceCommand {
  command: string;
  action: () => void;
  description: string;
  category: "navigation" | "search" | "action" | "accessibility";
}

interface VoiceState {
  isListening: boolean;
  isSupported: boolean;
  transcript: string;
  confidence: number;
  lastCommand: string;
  commandHistory: string[];
}

export default function VoiceActivatedNavigation({ children }: { children: React.ReactNode }) {
  const [voiceState, setVoiceState] = useState<VoiceState>({
    isListening: false,
    isSupported: false,
    transcript: "",
    confidence: 0,
    lastCommand: "",
    commandHistory: []
  });

  const [recognition, setRecognition] = useState<any>(null);
  const [showVoiceUI, setShowVoiceUI] = useState(false);

  const announceAction = useCallback((message: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 0.7;
      speechSynthesis.speak(utterance);
    }
  }, []);

  const commands: VoiceCommand[] = useMemo(() => [
    // Navigation Commands
    {
      command: "go home",
      action: () => window.location.href = "/",
      description: "Navigate to homepage",
      category: "navigation"
    },
    {
      command: "go to services",
      action: () => window.location.href = "/services",
      description: "Navigate to services page",
      category: "navigation"
    },
    {
      command: "go to about",
      action: () => window.location.href = "/about",
      description: "Navigate to about page",
      category: "navigation"
    },
    {
      command: "go to contact",
      action: () => window.location.href = "/contact",
      description: "Navigate to contact page",
      category: "navigation"
    },
    {
      command: "go to resources",
      action: () => window.location.href = "/resources",
      description: "Navigate to resources page",
      category: "navigation"
    },
    {
      command: "go to blog",
      action: () => window.location.href = "/blog",
      description: "Navigate to blog page",
      category: "navigation"
    },
    {
      command: "book appointment",
      action: () => {
        const appointmentBtn = document.querySelector('[data-cta="appointment-button"]') as HTMLElement;
        if (appointmentBtn) appointmentBtn.click();
      },
      description: "Book an appointment",
      category: "action"
    },
    {
      command: "schedule session",
      action: () => {
        const appointmentBtn = document.querySelector('[data-cta="appointment-button"]') as HTMLElement;
        if (appointmentBtn) appointmentBtn.click();
      },
      description: "Schedule a therapy session",
      category: "action"
    },
    {
      command: "call therapist",
      action: () => window.location.href = "tel:+18662272708",
      description: "Call the therapist",
      category: "action"
    },
    {
      command: "emergency help",
      action: () => {
        const offlineResources = document.getElementById("offline-resources");
        if (offlineResources) {
          offlineResources.style.display = "flex";
        } else {
          window.location.href = "tel:988";
        }
      },
      description: "Access emergency resources",
      category: "action"
    },
    {
      command: "crisis support",
      action: () => window.location.href = "tel:988",
      description: "Call crisis support",
      category: "action"
    },
    {
      command: "open chat",
      action: () => {
        const chatbot = document.querySelector('.chatbot-toggle') as HTMLElement;
        if (chatbot) chatbot.click();
      },
      description: "Open chatbot",
      category: "action"
    },
    {
      command: "take assessment",
      action: () => window.location.href = "/mental-health-assessments",
      description: "Take mental health assessment",
      category: "action"
    },
    {
      command: "increase text size",
      action: () => {
        document.documentElement.style.fontSize = "120%";
        announceAction("Text size increased");
      },
      description: "Increase text size",
      category: "accessibility"
    },
    {
      command: "decrease text size",
      action: () => {
        document.documentElement.style.fontSize = "100%";
        announceAction("Text size reset");
      },
      description: "Reset text size",
      category: "accessibility"
    },
    {
      command: "high contrast",
      action: () => {
        document.documentElement.classList.toggle("high-contrast");
        announceAction("High contrast mode toggled");
      },
      description: "Toggle high contrast mode",
      category: "accessibility"
    },
    {
      command: "scroll to top",
      action: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        announceAction("Scrolled to top");
      },
      description: "Scroll to top of page",
      category: "navigation"
    },
    {
      command: "scroll down",
      action: () => {
        window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" });
        announceAction("Scrolled down");
      },
      description: "Scroll down the page",
      category: "navigation"
    },
    {
      command: "help",
      action: () => setShowVoiceUI(true),
      description: "Show voice commands help",
      category: "accessibility"
    }
  ], [announceAction]);

  const performVoiceSearch = useCallback((searchTerm: string) => {
    // Search through page content
    const searchableElements = document.querySelectorAll("h1, h2, h3, p, a, button");
    const results: HTMLElement[] = [];

    searchableElements.forEach(element => {
      const text = (element as HTMLElement).textContent?.toLowerCase() || "";
      if (text.includes(searchTerm.toLowerCase())) {
        results.push(element as HTMLElement);
      }
    });

    if (results.length > 0) {
      // Highlight first result and scroll to it
      const firstResult = results[0];
      firstResult.scrollIntoView({ behavior: "smooth", block: "center" });
      
      // Add temporary highlight
      firstResult.style.backgroundColor = "#fbbf24";
      firstResult.style.transition = "background-color 0.3s ease";
      
      setTimeout(() => {
        firstResult.style.backgroundColor = "";
      }, 3000);

      announceAction(`Found ${results.length} results for ${searchTerm}`);
    } else {
      announceAction(`No results found for ${searchTerm}`);
    }
  }, [announceAction]);

  const processVoiceCommand = useCallback((transcript: string) => {
    const normalizedTranscript = transcript.toLowerCase().trim();
    
    // Direct command matching
    const directMatch = commands.find(cmd => 
      normalizedTranscript.includes(cmd.command.toLowerCase())
    );

    if (directMatch) {
      directMatch.action();
      announceAction(`Executing: ${directMatch.description}`);
      setVoiceState(prev => ({
        ...prev,
        lastCommand: directMatch.command,
        commandHistory: [...prev.commandHistory.slice(-9), directMatch.command]
      }));
      return;
    }

    // Search functionality
    if (normalizedTranscript.includes("search for") || normalizedTranscript.includes("find")) {
      const searchTerm = normalizedTranscript
        .replace(/search for|find/g, "")
        .trim();
      
      if (searchTerm) {
        performVoiceSearch(searchTerm);
        announceAction(`Searching for ${searchTerm}`);
      }
      return;
    }

    // Fuzzy matching for similar commands
    const fuzzyMatch = commands.find(cmd => {
      const cmdWords = cmd.command.toLowerCase().split(" ");
      const transcriptWords = normalizedTranscript.split(" ");
      
      const matchCount = cmdWords.filter(word => 
        transcriptWords.some(tWord => tWord.includes(word) || word.includes(tWord))
      ).length;
      
      return matchCount >= Math.ceil(cmdWords.length * 0.6);
    });

    if (fuzzyMatch) {
      fuzzyMatch.action();
      announceAction(`Did you mean: ${fuzzyMatch.description}?`);
      setVoiceState(prev => ({
        ...prev,
        lastCommand: fuzzyMatch.command,
        commandHistory: [...prev.commandHistory.slice(-9), fuzzyMatch.command]
      }));
      return;
    }

    // No match found
    announceAction("Command not recognized. Say 'help' to see available commands.");
  }, [commands, announceAction, performVoiceSearch]);

  const startListening = useCallback(() => {
    if (!recognition) return;

    setVoiceState(prev => ({ ...prev, isListening: true, transcript: "" }));
    
    recognition.start();
    announceAction("Listening for commands");
  }, [recognition, announceAction]);

  const stopListening = useCallback(() => {
    if (!recognition) return;

    recognition.stop();
    setVoiceState(prev => ({ ...prev, isListening: false }));
  }, [recognition]);

  const initializeVoiceRecognition = useCallback(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setVoiceState(prev => ({ ...prev, isSupported: false }));
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognitionInstance = new SpeechRecognition();

    recognitionInstance.continuous = false;
    recognitionInstance.interimResults = true;
    recognitionInstance.lang = 'en-US';

    recognitionInstance.onstart = () => {
      setVoiceState(prev => ({ ...prev, isListening: true }));
    };

    recognitionInstance.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      const confidence = event.results[0][0].confidence;

      setVoiceState(prev => ({
        ...prev,
        transcript,
        confidence
      }));

      if (event.results[0].isFinal) {
        processVoiceCommand(transcript);
      }
    };

    recognitionInstance.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setVoiceState(prev => ({ ...prev, isListening: false }));
      
      if (event.error === 'not-allowed') {
        announceAction("Microphone access denied. Please enable microphone permissions.");
      }
    };

    recognitionInstance.onend = () => {
      setVoiceState(prev => ({ ...prev, isListening: false }));
    };

    setRecognition(recognitionInstance);
    setVoiceState(prev => ({ ...prev, isSupported: true }));
  }, [processVoiceCommand, announceAction]);

  const createVoiceCommandsUI = useCallback(() => {
    if (!showVoiceUI) return null;

    const commandsByCategory = commands.reduce((acc, cmd) => {
      if (!acc[cmd.category]) acc[cmd.category] = [];
      acc[cmd.category].push(cmd);
      return acc;
    }, {} as Record<string, VoiceCommand[]>);

    const panel = document.createElement("div");
    panel.id = "voice-commands-ui";
    panel.className = "fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4";
    
    panel.innerHTML = `
      <div class="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-900">Voice Commands</h2>
            <button onclick="this.closest('#voice-commands-ui').remove(); window.setShowVoiceUI(false);" 
                    class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
              </svg>
            </button>
          </div>
          
          <div class="grid md:grid-cols-2 gap-6">
            ${Object.entries(commandsByCategory).map(([category, cmds]) => `
              <div>
                <h3 class="text-lg font-semibold text-gray-800 mb-3 capitalize">${category} Commands</h3>
                <div class="space-y-2">
                  ${cmds.map(cmd => `
                    <div class="p-3 bg-gray-50 rounded-lg">
                      <div class="font-medium text-gray-900">"${cmd.command}"</div>
                      <div class="text-sm text-gray-600">${cmd.description}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
          
          <div class="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 class="font-medium text-blue-900 mb-2">How to Use Voice Commands</h4>
            <ul class="text-sm text-blue-700 space-y-1">
              <li>• Click the microphone button or press Ctrl+Shift+V to start listening</li>
              <li>• Speak clearly and wait for the command to be processed</li>
              <li>• You can also search by saying "search for [term]" or "find [term]"</li>
              <li>• Say "help" anytime to see this guide</li>
            </ul>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(panel);
  }, [showVoiceUI, commands]);

  useEffect(() => {
    initializeVoiceRecognition();

    // Keyboard shortcut for voice activation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'V') {
        e.preventDefault();
        if (voiceState.isListening) {
          stopListening();
        } else {
          startListening();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Global functions for UI interaction
    (window as any).setShowVoiceUI = setShowVoiceUI;

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (recognition) {
        recognition.abort();
      }
    };
  }, [initializeVoiceRecognition, voiceState.isListening, startListening, stopListening, recognition]);

  useEffect(() => {
    if (showVoiceUI) {
      createVoiceCommandsUI();
    } else {
      const existingUI = document.getElementById("voice-commands-ui");
      if (existingUI) {
        existingUI.remove();
      }
    }
  }, [showVoiceUI, createVoiceCommandsUI]);

  if (!voiceState.isSupported) {
    return <>{children}</>;
  }

  return (
    <div data-voice-navigation={JSON.stringify(voiceState)}>
      {children}
      
      {/* Voice Control Button */}
      <div className="fixed bottom-20 right-4 z-50">
        <div className="flex flex-col space-y-2">
          <button
            onClick={voiceState.isListening ? stopListening : startListening}
            className={`p-3 rounded-full shadow-lg transition-all duration-200 ${
              voiceState.isListening 
                ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                : 'bg-sage-600 hover:bg-sage-700'
            } text-white`}
            title={voiceState.isListening ? "Stop listening" : "Start voice commands (Ctrl+Shift+V)"}
          >
            {voiceState.isListening ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a2 2 0 114 0v4a2 2 0 11-4 0V7z" clipRule="evenodd"/>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd"/>
              </svg>
            )}
          </button>
          
          <button
            onClick={() => setShowVoiceUI(true)}
            className="p-2 bg-gray-600 hover:bg-gray-700 text-white rounded-full shadow-lg transition-colors"
            title="Show voice commands help"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Voice Feedback Display */}
      {voiceState.isListening && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg z-50 max-w-md">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <div>
              <div className="font-medium text-gray-900">Listening...</div>
              {voiceState.transcript && (
                <div className="text-sm text-gray-600 mt-1">"{voiceState.transcript}"</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Command History (Development only) */}
      {process.env.NODE_ENV === "development" && voiceState.commandHistory.length > 0 && (
        <div className="fixed top-40 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg text-xs max-w-xs z-50 opacity-30 hover:opacity-100 transition-opacity">
          <h4 className="font-medium mb-2">Voice Command History</h4>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {voiceState.commandHistory.slice(-5).map((cmd, index) => (
              <div key={index} className="text-gray-600">"{cmd}"</div>
            ))}
          </div>
        </div>
      )}
      
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.voiceNavigation = ${JSON.stringify(voiceState)};
            
            // Global voice functions
            window.startVoiceListening = function() {
              const event = new CustomEvent('startVoiceListening');
              document.dispatchEvent(event);
            };
            
            window.stopVoiceListening = function() {
              const event = new CustomEvent('stopVoiceListening');
              document.dispatchEvent(event);
            };
            
            window.showVoiceHelp = function() {
              window.setShowVoiceUI(true);
            };
          `
        }}
      />
    </div>
  );
}
// END: Voice-Activated Navigation / Search
