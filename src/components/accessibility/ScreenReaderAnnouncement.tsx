
import React, { useEffect, useState } from "react";

interface ScreenReaderAnnouncementProps {
  message: string;
  politeness?: "polite" | "assertive";
  clearAfter?: number;
}

/**
 * A component that announces messages to screen readers
 * 
 * @param message - Message to announce
 * @param politeness - ARIA live region politeness setting
 * @param clearAfter - Time in milliseconds after which to clear the message
 */
export default function ScreenReaderAnnouncement({
  message,
  politeness = "polite",
  clearAfter = 5000
}: ScreenReaderAnnouncementProps) {
  const [currentMessage, setCurrentMessage] = useState(message);
  
  useEffect(() => {
    setCurrentMessage(message);
    
    if (clearAfter > 0) {
      const timer = setTimeout(() => {
        setCurrentMessage("");
      }, clearAfter);
      
      return () => clearTimeout(timer);
    }
  }, [message, clearAfter]);
  
  return (
    <div
      aria-live={politeness}
      className="sr-only"
      role={politeness === "assertive" ? "alert" : "status"}
      data-testid="screen-reader-announcement"
    >
      {currentMessage}
    </div>
  );
}

/**
 * Utility function to announce messages to screen readers
 * 
 * @param message - Message to announce
 * @param politeness - ARIA live region politeness setting
 */
export function announce(message: string, politeness: "polite" | "assertive" = "polite"): void {
  // Create or get the live region element
  let liveRegion = document.getElementById(`sr-live-region-${politeness}`);
  
  if (!liveRegion) {
    liveRegion = document.createElement("div");
    liveRegion.id = `sr-live-region-${politeness}`;
    liveRegion.setAttribute("aria-live", politeness);
    liveRegion.setAttribute("class", "sr-only");
    liveRegion.setAttribute("role", politeness === "assertive" ? "alert" : "status");
    document.body.appendChild(liveRegion);
  }
  
  // Clear the region first (for some screen readers)
  liveRegion.textContent = "";
  
  // Set the message after a small delay
  setTimeout(() => {
    liveRegion!.textContent = message;
  }, 50);
  
  // Clear the message after 5 seconds
  setTimeout(() => {
    liveRegion!.textContent = "";
  }, 5000);
}
