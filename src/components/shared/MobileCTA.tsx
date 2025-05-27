
import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";
import { useState } from "react";

export default function MobileCTA() {
  const [showOptions, setShowOptions] = useState(false);

  const handleScheduleClick = () => {
    if (typeof window !== "undefined") {
      window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank", "noopener,noreferrer");
    }
    setShowOptions(false);
  };

  const handlePhoneClick = () => {
    if (typeof window !== "undefined") {
      window.location.href = "tel:+18662272708";
    }
    setShowOptions(false);
  };

  return (
    <div className="md:hidden fixed bottom-6 right-6 z-30">
      {showOptions && (
        <div className="mb-4 space-y-3">
          <Button 
            className="bg-sage-600 hover:bg-sage-700 text-white shadow-lg rounded-full h-14 w-14 flex items-center justify-center transition-all duration-300 hover:shadow-xl"
            onClick={handleScheduleClick}
            aria-label="Schedule an appointment"
          >
            <Calendar className="h-6 w-6" />
          </Button>
          <Button 
            className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg rounded-full h-14 w-14 flex items-center justify-center transition-all duration-300 hover:shadow-xl"
            onClick={handlePhoneClick}
            aria-label="Call us now"
          >
            <Phone className="h-6 w-6" />
          </Button>
        </div>
      )}
      
      <Button 
        className="bg-sage-600 hover:bg-sage-700 text-white shadow-lg rounded-full h-16 w-16 flex items-center justify-center transition-all duration-300 hover:shadow-xl"
        onClick={() => setShowOptions(!showOptions)}
        aria-label={showOptions ? "Close options" : "Contact options"}
      >
        {showOptions ? (
          <span className="text-2xl font-light">×</span>
        ) : (
          <Phone className="h-7 w-7" />
        )}
      </Button>
    </div>
  );
}
