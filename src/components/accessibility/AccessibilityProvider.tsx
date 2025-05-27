
import { createContext, useContext, useState, useEffect } from "react";

interface AccessibilityContextType {
  fontSize: string;
  contrast: string;
  reducedMotion: boolean;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  resetFontSize: () => void;
  toggleHighContrast: () => void;
  toggleReducedMotion: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType>({
  fontSize: "normal",
  contrast: "normal",
  reducedMotion: false,
  increaseFontSize: () => {},
  decreaseFontSize: () => {},
  resetFontSize: () => {},
  toggleHighContrast: () => {},
  toggleReducedMotion: () => {},
});

export function useAccessibility() {
  return useContext(AccessibilityContext);
}

export default function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSize] = useState("normal");
  const [contrast, setContrast] = useState("normal");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Load saved preferences from localStorage
    const savedFontSize = localStorage.getItem("a11y-fontSize");
    const savedContrast = localStorage.getItem("a11y-contrast");
    const savedReducedMotion = localStorage.getItem("a11y-reducedMotion");

    if (savedFontSize) setFontSize(savedFontSize);
    if (savedContrast) setContrast(savedContrast);
    if (savedReducedMotion) setReducedMotion(savedReducedMotion === "true");

    // Check for system preference for reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion && !savedReducedMotion) {
      setReducedMotion(true);
    }
  }, []);

  useEffect(() => {
    // Apply font size
    document.documentElement.dataset.fontSize = fontSize;
    localStorage.setItem("a11y-fontSize", fontSize);

    // Apply contrast
    document.documentElement.dataset.contrast = contrast;
    localStorage.setItem("a11y-contrast", contrast);

    // Apply reduced motion
    document.documentElement.dataset.reducedMotion = reducedMotion.toString();
    localStorage.setItem("a11y-reducedMotion", reducedMotion.toString());
  }, [fontSize, contrast, reducedMotion]);

  const increaseFontSize = () => {
    setFontSize((prev) => {
      if (prev === "normal") return "large";
      if (prev === "large") return "x-large";
      return prev;
    });
  };

  const decreaseFontSize = () => {
    setFontSize((prev) => {
      if (prev === "x-large") return "large";
      if (prev === "large") return "normal";
      return prev;
    });
  };

  const resetFontSize = () => {
    setFontSize("normal");
  };

  const toggleHighContrast = () => {
    setContrast((prev) => (prev === "normal" ? "high" : "normal"));
  };

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => !prev);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        fontSize,
        contrast,
        reducedMotion,
        increaseFontSize,
        decreaseFontSize,
        resetFontSize,
        toggleHighContrast,
        toggleReducedMotion,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}
