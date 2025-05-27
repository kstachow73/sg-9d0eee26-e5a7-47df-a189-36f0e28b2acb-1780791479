
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import ClientOnly from "@/components/ClientOnly";

interface CalendlyEmbedProps {
  url: string;
  text?: string;
  buttonText?: string;
  prefill?: {
    name?: string;
    email?: string;
    customAnswers?: Record<string, string>;
  };
  utm?: {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
  };
  hideEventTypeDetails?: boolean;
  hideGdprBanner?: boolean;
  primaryColor?: string;
  textColor?: string;
  backgroundColor?: string;
  className?: string;
  buttonVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  buttonClassName?: string;
  height?: string;
}

// Add type definition for Calendly
declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: any;
        utm?: any;
        hideEventTypeDetails?: boolean;
        hideGdprBanner?: boolean;
        backgroundColor?: string;
        textColor?: string;
        primaryColor?: string;
      }) => void;
    };
  }
}

export default function CalendlyEmbed({
  url,
  text,
  buttonText = "Schedule Appointment",
  prefill,
  utm,
  hideEventTypeDetails = false,
  hideGdprBanner = false,
  primaryColor = "#65A30D",
  textColor = "#4B5563",
  backgroundColor = "#FFFFFF",
  className = "",
  buttonVariant = "default",
  buttonClassName = "",
  height = "630px"
}: CalendlyEmbedProps) {
  const embedRef = useRef<HTMLDivElement>(null);
  const [showEmbed, setShowEmbed] = useState(false);

  useEffect(() => {
    if (!showEmbed) return;

    // Load Calendly script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    // Initialize Calendly when script is loaded
    script.onload = () => {
      if (window.Calendly && embedRef.current) {
        window.Calendly.initInlineWidget({
          url,
          parentElement: embedRef.current,
          prefill,
          utm,
          hideEventTypeDetails,
          hideGdprBanner,
          backgroundColor,
          textColor,
          primaryColor
        });
      }
    };

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [
    url, 
    showEmbed, 
    prefill, 
    utm, 
    hideEventTypeDetails, 
    hideGdprBanner, 
    backgroundColor, 
    textColor, 
    primaryColor
  ]);

  return (
    <ClientOnly>
      <div className={className}>
        {text && <p className="mb-4 text-gray-600">{text}</p>}
        
        {!showEmbed ? (
          <Button 
            variant={buttonVariant}
            className={`${buttonClassName} ${buttonVariant === "default" ? "bg-sage-500 hover:bg-sage-600" : ""} min-h-[44px] min-w-[44px]`}
            onClick={() => setShowEmbed(true)}
            aria-label={`Open ${buttonText} calendar`}
          >
            {buttonText}
          </Button>
        ) : (
          <div 
            ref={embedRef} 
            className="calendly-inline-widget rounded-md overflow-hidden" 
            style={{ minWidth: "320px", height }}
            aria-label="Calendly scheduling widget"
          />
        )}
      </div>
    </ClientOnly>
  );
}
