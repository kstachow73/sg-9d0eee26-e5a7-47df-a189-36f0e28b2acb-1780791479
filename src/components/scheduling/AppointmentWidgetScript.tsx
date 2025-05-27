
"use client";

import { useEffect } from "react";

export default function AppointmentWidgetScript() {
  useEffect(() => {
    // Load the SimplePractice script
    const script = document.createElement("script");
    script.src = "https://widget-cdn.simplepractice.com/assets/integration-1.0.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Clean up the script when the component unmounts
      document.body.removeChild(script);
    };
  }, []);

  return null;
}
