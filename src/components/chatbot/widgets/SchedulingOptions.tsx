
import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Video, Phone, Mail } from "lucide-react";
import Link from "next/link";

interface SchedulingOptionsProps {
  setState: (state: any) => void;
  actionProvider: any;
}

const SchedulingOptions: React.FC<SchedulingOptionsProps> = ({ 
  setState, 
  actionProvider 
}) => {
  const handleOptionClick = (option: string) => {
    // Add user message to the chat
    const userMessage = {
      message: `I'd like to ${option} an appointment`,
      type: "user",
      id: Math.random(),
    };

    setState((prev: any) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
    }));

    // Handle the option
    setTimeout(() => {
      if (option === "schedule online") {
        actionProvider.handleScheduleNow();
      } else {
        actionProvider.handleContactInfo();
      }
    }, 300);
  };

  return (
    <div className="scheduling-options mt-2 mb-4">
      <div className="grid grid-cols-1 gap-3">
        <div className="bg-sage-50 p-4 rounded-lg border border-sage-100">
          <div className="flex items-center mb-2">
            <Calendar className="h-5 w-5 text-sage-600 mr-2" />
            <h4 className="font-medium text-gray-900">Online Scheduling</h4>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Schedule directly through our secure client portal. Choose your preferred date and time.
          </p>
          <Button 
            asChild
            className="w-full bg-sage-600 hover:bg-sage-700 text-white"
          >
            <Link 
              href="https://ahealthieryoucounselingcenter.clientsecure.me" 
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleOptionClick("schedule online")}
            >
              Schedule Online
            </Link>
          </Button>
        </div>

        <div className="bg-sage-50 p-4 rounded-lg border border-sage-100">
          <div className="flex items-center mb-2">
            <Phone className="h-5 w-5 text-sage-600 mr-2" />
            <h4 className="font-medium text-gray-900">Call Our Office</h4>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Speak directly with our staff to schedule your appointment.
          </p>
          <Button 
            asChild
            variant="outline"
            className="w-full border-sage-300 text-sage-700 hover:bg-sage-50"
          >
            <a href="tel:+18662272708">
              Call (866) 227-2708
            </a>
          </Button>
        </div>

        <div className="bg-sage-50 p-4 rounded-lg border border-sage-100">
          <div className="flex items-center mb-2">
            <Mail className="h-5 w-5 text-sage-600 mr-2" />
            <h4 className="font-medium text-gray-900">Request Contact</h4>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Provide your information and we'll reach out to schedule your appointment.
          </p>
          <Button 
            className="w-full border-sage-300 bg-white text-sage-700 hover:bg-sage-50"
            onClick={() => handleOptionClick("request")}
          >
            Request Contact
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SchedulingOptions;
