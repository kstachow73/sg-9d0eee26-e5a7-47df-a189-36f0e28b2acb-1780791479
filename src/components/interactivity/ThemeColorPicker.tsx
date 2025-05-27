
import { useState, useEffect, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Palette, Check } from "lucide-react";

interface ThemeOption {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  cssVars: Record<string, string>;
}

export default function ThemeColorPicker() {
  const [selectedTheme, setSelectedTheme] = useState("sage");
  const [isOpen, setIsOpen] = useState(false);

  const themes: ThemeOption[] = useMemo(() => [
    {
      id: "sage",
      name: "Sage Green",
      description: "Calming and grounding, promotes balance and tranquility",
      colors: {
        primary: "#059669",
        secondary: "#10b981",
        accent: "#34d399",
        background: "#f0fdf4"
      },
      cssVars: {
        "--color-primary": "5 150 105",
        "--color-secondary": "16 185 129",
        "--color-accent": "52 211 153",
        "--color-background": "240 253 244"
      }
    },
    {
      id: "lavender",
      name: "Lavender",
      description: "Soothing and peaceful, reduces anxiety and promotes relaxation",
      colors: {
        primary: "#8b5cf6",
        secondary: "#a78bfa",
        accent: "#c4b5fd",
        background: "#faf5ff"
      },
      cssVars: {
        "--color-primary": "139 92 246",
        "--color-secondary": "167 139 250",
        "--color-accent": "196 181 253",
        "--color-background": "250 245 255"
      }
    },
    {
      id: "ocean",
      name: "Ocean Blue",
      description: "Serene and trustworthy, evokes feelings of calm and stability",
      colors: {
        primary: "#0ea5e9",
        secondary: "#38bdf8",
        accent: "#7dd3fc",
        background: "#f0f9ff"
      },
      cssVars: {
        "--color-primary": "14 165 233",
        "--color-secondary": "56 189 248",
        "--color-accent": "125 211 252",
        "--color-background": "240 249 255"
      }
    },
    {
      id: "warm-earth",
      name: "Warm Earth",
      description: "Grounding and nurturing, creates a sense of safety and comfort",
      colors: {
        primary: "#d97706",
        secondary: "#f59e0b",
        accent: "#fbbf24",
        background: "#fffbeb"
      },
      cssVars: {
        "--color-primary": "217 119 6",
        "--color-secondary": "245 158 11",
        "--color-accent": "251 191 36",
        "--color-background": "255 251 235"
      }
    },
    {
      id: "soft-rose",
      name: "Soft Rose",
      description: "Gentle and compassionate, promotes self-love and emotional healing",
      colors: {
        primary: "#e11d48",
        secondary: "#f43f5e",
        accent: "#fb7185",
        background: "#fff1f2"
      },
      cssVars: {
        "--color-primary": "225 29 72",
        "--color-secondary": "244 63 94",
        "--color-accent": "251 113 133",
        "--color-background": "255 241 242"
      }
    }
  ], []);

  const applyTheme = useCallback((themeId: string) => {
    const theme = themes.find(t => t.id === themeId);
    if (!theme) return;

    // Apply CSS custom properties
    const root = document.documentElement;
    Object.entries(theme.cssVars).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });

    // Save to localStorage
    localStorage.setItem('selectedTheme', themeId);
    
    // Track theme change
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'theme_changed', {
        event_category: 'customization',
        event_label: theme.name,
        theme_id: themeId
      });
    }

    setSelectedTheme(themeId);
  }, [themes]);

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme && themes.find(t => t.id === savedTheme)) {
      setSelectedTheme(savedTheme);
      applyTheme(savedTheme);
    }
  }, [themes, applyTheme]);

  const currentTheme = themes.find(t => t.id === selectedTheme);

  return (
    <div className="relative">
      {/* Theme Picker Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="sm"
        className="fixed top-20 right-4 z-40 bg-white/90 backdrop-blur-sm border-sage-300 hover:bg-sage-50"
      >
        <Palette className="h-4 w-4 mr-2" />
        <span className="hidden sm:inline">Theme</span>
      </Button>

      {/* Theme Picker Panel */}
      {isOpen && (
        <div className="fixed top-16 right-4 z-50 w-80 max-h-96 overflow-y-auto">
          <Card className="border-sage-200 shadow-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-sage-800 flex items-center">
                <Palette className="h-5 w-5 mr-2" />
                Choose Your Theme
              </CardTitle>
              <p className="text-sm text-sage-600">
                Select a color palette that feels most calming to you
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {themes.map((theme) => (
                <div
                  key={theme.id}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                    selectedTheme === theme.id
                      ? 'border-sage-600 bg-sage-50'
                      : 'border-sage-200 hover:border-sage-300 hover:bg-sage-25'
                  }`}
                  onClick={() => applyTheme(theme.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-sage-800">{theme.name}</h4>
                    {selectedTheme === theme.id && (
                      <Check className="h-4 w-4 text-sage-600" />
                    )}
                  </div>
                  
                  <p className="text-xs text-sage-600 mb-3">{theme.description}</p>
                  
                  {/* Color Preview */}
                  <div className="flex space-x-2">
                    {Object.entries(theme.colors).map(([key, color]) => (
                      <div
                        key={key}
                        className="w-6 h-6 rounded-full border border-gray-200"
                        style={{ backgroundColor: color }}
                        title={key}
                      />
                    ))}
                  </div>
                </div>
              ))}
              
              <div className="pt-3 border-t border-sage-200">
                <p className="text-xs text-sage-500 text-center">
                  Your theme preference is saved automatically
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Overlay to close panel */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}

// Hook for theme management
export function useTheme() {
  const [currentTheme, setCurrentTheme] = useState("sage");

  useEffect(() => {
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  const changeTheme = useCallback((themeId: string) => {
    setCurrentTheme(themeId);
    localStorage.setItem('selectedTheme', themeId);
  }, []);

  return { currentTheme, changeTheme };
}
