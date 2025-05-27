
import { useEffect, useRef } from "react";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export default function SimplePracticeContactWidget() {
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
        <Button variant="outline" className="border-[#1371C8] text-[#1371C8] hover:bg-[#f0f7ff] h-10 px-4 text-sm font-medium">
          <MessageCircle className="mr-2 h-4 w-4" />
          <span>Contact</span>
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
            padding: 6px 12px;
            color: #1371C8;
            background: #fff;
            border: 1px solid #1371C8;
            border-radius: 4px;
            font-size: 14px;
            font-weight: 600;
            text-decoration: none;
          }
          .spwidget-button:hover {
            background: #fff;
            color: #0F5AA0;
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
            data-spwidget-channel="embedded_widget" 
            data-spwidget-scope-global 
            data-spwidget-autobind 
            data-spwidget-contact
          >
            Contact
          </a>
        </div>
      </div>
    </ClientOnlyWithFallback>
  );
}
