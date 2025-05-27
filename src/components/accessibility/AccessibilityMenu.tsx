
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  Eye, 
  Type, 
  Moon, 
  PanelLeftClose, 
  Glasses, 
  X,
  ChevronDown,
  ChevronUp,
  Volume2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AccessibilityMenuProps {
  initialOpen?: boolean;
}

export default function AccessibilityMenu({ initialOpen = false }: AccessibilityMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [textSize, setTextSize] = useState<"normal" | "large" | "x-large">("normal");
  const [contrast, setContrast] = useState<"normal" | "high">("normal");
  const [fontFamily, setFontFamily] = useState<"default" | "dyslexic">("default");
  const [focusMode, setFocusMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Mount after initial render to prevent hydration issues
  useEffect(() => {
    setMounted(true);
    setIsOpen(initialOpen);
  }, [initialOpen]);

  // Apply accessibility settings
  useEffect(() => {
    if (!mounted) return;

    // Get document root element
    const htmlElement = document.documentElement;
    
    // Apply text size
    htmlElement.classList.remove("text-size-normal", "text-size-large", "text-size-x-large");
    htmlElement.classList.add(`text-size-${textSize}`);
    
    // Apply contrast
    htmlElement.classList.toggle("high-contrast", contrast === "high");
    
    // Apply dyslexic font
    htmlElement.classList.toggle("font-dyslexic", fontFamily === "dyslexic");
    
    // Apply focus mode
    htmlElement.classList.toggle("focus-mode", focusMode);
    
    // Save settings to localStorage
    localStorage.setItem("accessibility-settings", JSON.stringify({
      textSize,
      contrast,
      fontFamily,
      focusMode
    }));
  }, [textSize, contrast, fontFamily, focusMode, mounted]);

  // Load saved settings on mount
  useEffect(() => {
    if (!mounted) return;
    
    try {
      const savedSettings = localStorage.getItem("accessibility-settings");
      if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        setTextSize(settings.textSize || "normal");
        setContrast(settings.contrast || "normal");
        setFontFamily(settings.fontFamily || "default");
        setFocusMode(settings.focusMode || false);
      }
    } catch (error) {
      console.error("Error loading accessibility settings:", error);
    }
  }, [mounted]);

  // Add necessary styles to document head
  useEffect(() => {
    if (!mounted) return;
    
    const styleElement = document.createElement("style");
    styleElement.id = "accessibility-styles";
    styleElement.innerHTML = `
      /* Text size styles */
      .text-size-normal {
        font-size: 16px;
      }
      .text-size-large {
        font-size: 20px;
      }
      .text-size-x-large {
        font-size: 24px;
      }
      
      /* High contrast styles */
      .high-contrast {
        filter: contrast(1.5);
      }
      
      /* Dyslexic font */
      .font-dyslexic {
        font-family: 'Open Dyslexic', 'Comic Sans MS', sans-serif !important;
        letter-spacing: 0.05em;
        word-spacing: 0.1em;
        line-height: 1.5;
      }
      
      /* Focus mode */
      .focus-mode p, .focus-mode li {
        max-width: 60ch;
        line-height: 1.8;
      }
      
      .focus-mode .reading-guide {
        display: block;
      }
      
      /* Reading guide */
      .reading-guide {
        position: fixed;
        left: 0;
        right: 0;
        height: 30px;
        background-color: rgba(125, 145, 116, 0.1);
        border-top: 1px solid rgba(125, 145, 116, 0.3);
        border-bottom: 1px solid rgba(125, 145, 116, 0.3);
        pointer-events: none;
        z-index: 9999;
        display: none;
      }
    `;
    
    document.head.appendChild(styleElement);
    
    // Create reading guide element
    const readingGuide = document.createElement("div");
    readingGuide.className = "reading-guide";
    document.body.appendChild(readingGuide);
    
    // Move reading guide with mouse
    const handleMouseMove = (e: MouseEvent) => {
      if (focusMode) {
        const guide = document.querySelector(".reading-guide") as HTMLElement;
        if (guide) {
          guide.style.top = `${e.clientY - 15}px`;
        }
      }
    };
    
    document.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      // Clean up
      document.removeEventListener("mousemove", handleMouseMove);
      const style = document.getElementById("accessibility-styles");
      if (style) {
        document.head.removeChild(style);
      }
      const guide = document.querySelector(".reading-guide");
      if (guide) {
        document.body.removeChild(guide);
      }
    };
  }, [focusMode, mounted]);

  // Text-to-speech functionality
  const speakSelectedText = () => {
    if (!mounted || !window.speechSynthesis) return;
    
    const selectedText = window.getSelection()?.toString();
    if (!selectedText) {
      alert("Please select text to read aloud.");
      return;
    }
    
    const utterance = new SpeechSynthesisUtterance(selectedText);
    window.speechSynthesis.speak(utterance);
  };

  if (!mounted) return null;

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40">
      {/* Toggle Button */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="h-10 w-10 rounded-full bg-white shadow-md border-sage-200 text-sage-700 hover:bg-sage-50"
        aria-label="Accessibility options"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Glasses className="h-5 w-5" />}
      </Button>

      {/* Accessibility Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20, width: 0 }}
            animate={{ opacity: 1, x: 0, width: "auto" }}
            exit={{ opacity: 0, x: 20, width: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute top-0 right-12 bg-white rounded-lg shadow-lg border border-gray-200 w-64 overflow-hidden"
          >
            <div className="p-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-900">Accessibility Options</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="h-6 w-6 text-gray-500 hover:text-gray-700"
                  aria-label={isExpanded ? "Show less options" : "Show more options"}
                >
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Text Size */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <Type className="h-4 w-4 mr-2" />
                  Text Size
                </label>
                <div className="flex space-x-2">
                  <Button
                    variant={textSize === "normal" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTextSize("normal")}
                    className={textSize === "normal" ? "bg-sage-600 hover:bg-sage-700" : ""}
                  >
                    A
                  </Button>
                  <Button
                    variant={textSize === "large" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTextSize("large")}
                    className={textSize === "large" ? "bg-sage-600 hover:bg-sage-700" : ""}
                  >
                    A+
                  </Button>
                  <Button
                    variant={textSize === "x-large" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTextSize("x-large")}
                    className={textSize === "x-large" ? "bg-sage-600 hover:bg-sage-700" : ""}
                  >
                    A++
                  </Button>
                </div>
              </div>

              {/* Contrast */}
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <Eye className="h-4 w-4 mr-2" />
                  Contrast
                </label>
                <div className="flex space-x-2">
                  <Button
                    variant={contrast === "normal" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setContrast("normal")}
                    className={contrast === "normal" ? "bg-sage-600 hover:bg-sage-700" : ""}
                  >
                    Normal
                  </Button>
                  <Button
                    variant={contrast === "high" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setContrast("high")}
                    className={contrast === "high" ? "bg-sage-600 hover:bg-sage-700" : ""}
                  >
                    High Contrast
                  </Button>
                </div>
              </div>

              {/* Expanded Options */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    {/* Dyslexia Font */}
                    <div>
                      <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                        <Glasses className="h-4 w-4 mr-2" />
                        Reading Font
                      </label>
                      <div className="flex space-x-2">
                        <Button
                          variant={fontFamily === "default" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setFontFamily("default")}
                          className={fontFamily === "default" ? "bg-sage-600 hover:bg-sage-700" : ""}
                        >
                          Default
                        </Button>
                        <Button
                          variant={fontFamily === "dyslexic" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setFontFamily("dyslexic")}
                          className={fontFamily === "dyslexic" ? "bg-sage-600 hover:bg-sage-700" : ""}
                        >
                          Dyslexia-friendly
                        </Button>
                      </div>
                    </div>

                    {/* Focus Mode */}
                    <div>
                      <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                        <PanelLeftClose className="h-4 w-4 mr-2" />
                        Reading Guide
                      </label>
                      <div className="flex space-x-2">
                        <Button
                          variant={!focusMode ? "default" : "outline"}
                          size="sm"
                          onClick={() => setFocusMode(false)}
                          className={!focusMode ? "bg-sage-600 hover:bg-sage-700" : ""}
                        >
                          Off
                        </Button>
                        <Button
                          variant={focusMode ? "default" : "outline"}
                          size="sm"
                          onClick={() => setFocusMode(true)}
                          className={focusMode ? "bg-sage-600 hover:bg-sage-700" : ""}
                        >
                          On
                        </Button>
                      </div>
                    </div>

                    {/* Text to Speech */}
                    <div>
                      <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                        <Volume2 className="h-4 w-4 mr-2" />
                        Text to Speech
                      </label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={speakSelectedText}
                        className="w-full border-sage-300 text-sage-700"
                      >
                        Read Selected Text
                      </Button>
                      <p className="text-xs text-gray-500 mt-1">
                        Select text on the page first
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                Your settings will be saved for future visits
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
