
import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ExternalLink } from "lucide-react";

interface SchedulingOptionsProps {
  actionProvider: any;
}

const SchedulingOptions: React.FC<SchedulingOptionsProps> = ({ actionProvider }) => {
  const handleScheduleNow = () => {
    window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank");
    
    actionProvider.addMessageToState(
      actionProvider.createClientMessage("I'd like to schedule an appointment")
    );
    
    setTimeout(() => {
      actionProvider.addMessageToState(
        actionProvider.createChatBotMessage(
          "Great! I've opened our online scheduling portal in a new tab. You can select a date and time that works best for you. If you have any questions about the scheduling process, feel free to ask."
        )
      );
    }, 1000);
  };

  const handleAvailability = () => {
    actionProvider.addMessageToState(
      actionProvider.createClientMessage("What's your availability?")
    );
    
    setTimeout(() => {
      actionProvider.addMessageToState(
        actionProvider.createChatBotMessage(
          "I currently offer appointments Monday through Friday, with some evening slots available. The exact times vary week to week, but you can see all available slots in the online scheduling portal. Would you like me to open that for you?"
        )
      );
    }, 1000);
  };

  const handleSessionInfo = () => {
    actionProvider.addMessageToState(
      actionProvider.createClientMessage("Tell me about your sessions")
    );
    
    setTimeout(() => {
      actionProvider.addMessageToState(
        actionProvider.createChatBotMessage(
          "Initial consultations are 45 minutes, and regular therapy sessions are typically 50-55 minutes. Sessions are available both in-person at my Grand Blanc office and via secure telehealth video for clients throughout Michigan. Would you like to know more about what to expect in your first session?"
        )
      );
    }, 1000);
  };

  return (
    <div className="scheduling-options-container">
      <div className="scheduling-buttons-container flex flex-col gap-2 mt-2">
        <Button 
          onClick={handleScheduleNow}
          className="flex items-center justify-center gap-2 bg-sage-600 hover:bg-sage-700 text-white"
        >
          <Calendar size={16} />
          Schedule Now
          <ExternalLink size={14} className="ml-1" />
        </Button>
        
        <Button 
          onClick={handleAvailability}
          variant="outline"
          className="flex items-center justify-center gap-2 border-sage-300 text-sage-700 hover:bg-sage-50"
        >
          <Clock size={16} />
          Check Availability
        </Button>
        
        <Button 
          onClick={handleSessionInfo}
          variant="outline"
          className="flex items-center justify-center gap-2 border-sage-300 text-sage-700 hover:bg-sage-50"
        >
          <ExternalLink size={16} />
          Session Information
        </Button>
      </div>
    </div>
  );
};

export default SchedulingOptions;
