
// START: AI-Like Personalization Engine
import { useState, useEffect, useCallback, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface UserBehavior {
  pageViews: Record<string, number>;
  timeSpent: Record<string, number>;
  interactions: Record<string, number>;
  preferences: {
    theme: string;
    language: string;
    contentType: string[];
  };
  lastVisit: string;
  sessionCount: number;
}

interface PersonalizationConfig {
  headlines: Record<string, string[]>;
  ctas: Record<string, string[]>;
  themes: Record<string, any>;
  articles: any[];
}

export default function AIPersonalizationEngine({ children }: { children: React.ReactNode }) {
  const [userBehavior, setUserBehavior] = useLocalStorage<UserBehavior>("user_behavior", {
    pageViews: {},
    timeSpent: {},
    interactions: {},
    preferences: {
      theme: "default",
      language: "en",
      contentType: []
    },
    lastVisit: new Date().toISOString(),
    sessionCount: 0
  });

  const [personalizedContent, setPersonalizedContent] = useState<any>({});
  const [isReturningUser, setIsReturningUser] = useState(false);

  const config: PersonalizationConfig = useMemo(() => ({
    headlines: {
      new_user: [
        "Welcome to Your Mental Health Journey",
        "Take the First Step Toward Wellness",
        "Professional Therapy Services in Grand Blanc"
      ],
      returning_user: [
        "Welcome Back - Continue Your Progress",
        "Ready for Your Next Session?",
        "Your Wellness Journey Continues"
      ],
      frequent_visitor: [
        "Great to See You Again",
        "Your Dedicated Mental Health Partner",
        "Building on Your Success"
      ]
    },
    ctas: {
      new_user: [
        "Start Your Journey",
        "Book Free Consultation",
        "Learn About Our Services"
      ],
      returning_user: [
        "Schedule Next Session",
        "Continue Progress",
        "Access Your Resources"
      ],
      frequent_visitor: [
        "Book Appointment",
        "View Progress",
        "Explore New Resources"
      ]
    },
    themes: {
      morning: { primary: "#4ade80", secondary: "#fbbf24" },
      afternoon: { primary: "#3b82f6", secondary: "#8b5cf6" },
      evening: { primary: "#6366f1", secondary: "#ec4899" },
      night: { primary: "#1e293b", secondary: "#475569" }
    },
    articles: []
  }), []);

  const trackBehavior = useCallback((action: string, page: string, duration?: number) => {
    setUserBehavior(prev => ({
      ...prev,
      pageViews: {
        ...prev.pageViews,
        [page]: (prev.pageViews[page] || 0) + 1
      },
      timeSpent: duration ? {
        ...prev.timeSpent,
        [page]: (prev.timeSpent[page] || 0) + duration
      } : prev.timeSpent,
      interactions: {
        ...prev.interactions,
        [action]: (prev.interactions[action] || 0) + 1
      },
      lastVisit: new Date().toISOString()
    }));
  }, [setUserBehavior]);

  const getUserSegment = useCallback(() => {
    const totalSessions = userBehavior.sessionCount;
    const totalInteractions = Object.values(userBehavior.interactions).reduce((a, b) => a + b, 0);
    
    if (totalSessions === 0) return "new_user";
    if (totalSessions < 3) return "returning_user";
    if (totalInteractions > 10) return "frequent_visitor";
    return "returning_user";
  }, [userBehavior.sessionCount, userBehavior.interactions]);

  const getContentRecommendations = useCallback(() => {
    const mostViewedPages = Object.entries(userBehavior.pageViews)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([page]) => page);

    const recommendations = [];
    
    if (mostViewedPages.includes("/services")) {
      recommendations.push({
        title: "Book Your First Session",
        description: "Ready to take the next step? Schedule your appointment today.",
        link: "/appointment",
        priority: 1
      });
    }

    if (mostViewedPages.includes("/resources")) {
      recommendations.push({
        title: "Mental Health Assessment",
        description: "Take our quick assessment to better understand your needs.",
        link: "/mental-health-assessments",
        priority: 2
      });
    }

    if (userBehavior.sessionCount > 2) {
      recommendations.push({
        title: "Client Portal Access",
        description: "Access your secure client portal for resources and scheduling.",
        link: "/client-portal",
        priority: 3
      });
    }

    return recommendations.sort((a, b) => a.priority - b.priority);
  }, [userBehavior.pageViews, userBehavior.sessionCount]);

  const getPersonalizedContent = useCallback(() => {
    const segment = getUserSegment();
    const timeOfDay = new Date().getHours();
    
    let timeSegment = "morning";
    if (timeOfDay >= 12 && timeOfDay < 17) timeSegment = "afternoon";
    else if (timeOfDay >= 17 && timeOfDay < 21) timeSegment = "evening";
    else if (timeOfDay >= 21 || timeOfDay < 6) timeSegment = "night";

    const headlines = config.headlines[segment] || config.headlines.new_user;
    const ctas = config.ctas[segment] || config.ctas.new_user;
    const theme = config.themes[timeSegment];

    return {
      headline: headlines[Math.floor(Math.random() * headlines.length)],
      cta: ctas[Math.floor(Math.random() * ctas.length)],
      theme,
      segment,
      timeSegment,
      recommendations: getContentRecommendations()
    };
  }, [getUserSegment, config.headlines, config.ctas, config.themes, getContentRecommendations]);

  useEffect(() => {
    const lastVisit = new Date(userBehavior.lastVisit);
    const now = new Date();
    const daysSinceLastVisit = (now.getTime() - lastVisit.getTime()) / (1000 * 3600 * 24);
    
    setIsReturningUser(daysSinceLastVisit < 30 && userBehavior.sessionCount > 0);
    
    setUserBehavior(prev => ({
      ...prev,
      sessionCount: prev.sessionCount + 1
    }));

    const content = getPersonalizedContent();
    setPersonalizedContent(content);

    // Apply dynamic theme
    if (content.theme) {
      document.documentElement.style.setProperty("--personalized-primary", content.theme.primary);
      document.documentElement.style.setProperty("--personalized-secondary", content.theme.secondary);
    }
  }, [getPersonalizedContent, setUserBehavior, userBehavior.lastVisit, userBehavior.sessionCount]);

  useEffect(() => {
    const handlePageView = () => {
      trackBehavior("page_view", window.location.pathname);
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "BUTTON" || target.tagName === "A") {
        trackBehavior("click", target.textContent || "unknown");
      }
    };

    const handleScroll = () => {
      trackBehavior("scroll", window.location.pathname);
    };

    window.addEventListener("beforeunload", handlePageView);
    document.addEventListener("click", handleClick);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("beforeunload", handlePageView);
      document.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [trackBehavior]);

  return (
    <div data-personalization-segment={personalizedContent.segment}>
      {children}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.personalizedContent = ${JSON.stringify(personalizedContent)};
            window.isReturningUser = ${isReturningUser};
          `
        }}
      />
    </div>
  );
}
// END: AI-Like Personalization Engine
