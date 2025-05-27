
import { useEffect, useRef } from "react";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

export default function SimplePracticeAppointmentWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;
    
    // Check if the script is already loaded
    const existingScript = document.querySelector('script[src="https://widget-cdn.simplepractice.com/assets/integration-1.0.js"]');
    
    if (!existingScript) {
      // Create and load the SimplePractice script
      const script = document.createElement("script");
      script.src = "https://widget-cdn.simplepractice.com/assets/integration-1.0.js";
      script.async = true;
      document.body.appendChild(script);
      
      return () => {
        // Clean up script when component unmounts
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      };
    }
  }, []);
  
  return (
    <ClientOnlyWithFallback
      fallback={
        <Button className="bg-[#de6a26] hover:bg-[#d15913] text-white h-12 px-6 text-base font-medium">
          <Calendar className="mr-2 h-5 w-5" />
          <span>Request Appointment</span>
        </Button>
      }
    >
      <div ref={containerRef}>
        <style jsx>{`
          .spwidget-button-wrapper {
            text-align: center;
          }
          .spwidget-button {
            display: inline-block;
            padding: 12px 24px;
            color: #fff !important;
            background: #de6a26;
            border: 0;
            border-radius: 4px;
            font-size: 16px;
            font-weight: 600;
            text-decoration: none;
          }
          .spwidget-button:hover {
            background: #d15913;
          }
          .spwidget-button:active {
            color: rgba(255, 255, 255, .75) !important;
            box-shadow: 0 1px 3px rgba(0, 0, 0, .15) inset;
          }
        `}</style>
        <div className="spwidget-button-wrapper">
          <a 
            href="https://ahealthieryoucounselingcenter.clientsecure.me" 
            className="spwidget-button" 
            data-spwidget-scope-id="9bb985bb-a08c-43be-b5a4-a41178fea910" 
            data-spwidget-scope-uri="ahealthieryoucounselingcenter" 
            data-spwidget-application-id="7c72cb9f9a9b913654bb89d6c7b4e71a77911b30192051da35384b4d0c6d505b" 
            data-spwidget-scope-global 
            data-spwidget-autobind
          >
            Request Appointment
          </a>
        </div>
      </div>
    </ClientOnlyWithFallback>
  );
}
