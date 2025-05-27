
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface CallToActionProps {
  message: string;
  onReset: () => void;
}

export default function CallToAction({ message, onReset }: CallToActionProps) {
  return (
    <div 
      className="bg-sage-50 p-6 rounded-lg border border-sage-200 text-center"
      role="region"
      aria-label="Call to action"
    >
      <h4 className="text-xl font-bold text-gray-900 mb-2">Ready for personalized support?</h4>
      <p className="text-gray-600 mb-4">
        {message}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button 
          asChild
          className="bg-sage-600 hover:bg-sage-700 text-white focus:ring-2 focus:ring-sage-500 focus:ring-offset-2"
        >
          <Link 
            href="https://ahealthieryoucounselingcenter.clientsecure.me"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Schedule a consultation - opens in a new tab"
          >
            Schedule Consultation
          </Link>
        </Button>
        <Button 
          variant="outline" 
          className="border-sage-400 text-sage-700 hover:bg-sage-50 focus:ring-2 focus:ring-sage-500 focus:ring-opacity-50"
          onClick={onReset}
          aria-label="Retake the assessment"
        >
          Retake Assessment
        </Button>
      </div>
    </div>
  );
}
