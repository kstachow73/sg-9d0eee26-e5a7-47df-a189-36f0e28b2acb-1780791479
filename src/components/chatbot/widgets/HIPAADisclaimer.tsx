
import React from "react";
import { Shield, AlertCircle } from "lucide-react";

const HIPAADisclaimer: React.FC = () => {
  return (
    <div className="hipaa-disclaimer mt-4 mb-2">
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <div className="flex items-start mb-3">
          <Shield className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-blue-900">HIPAA Privacy Notice</h4>
            <p className="text-sm text-blue-700">
              This is an automated assistant designed to provide general information and scheduling assistance only.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-start">
            <AlertCircle className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-700">
              Do not share sensitive personal health information through this chat.
            </p>
          </div>
          <div className="flex items-start">
            <AlertCircle className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-700">
              This conversation is not protected under HIPAA privacy rules.
            </p>
          </div>
          <div className="flex items-start">
            <AlertCircle className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-700">
              For confidential discussions about your health, please schedule an appointment.
            </p>
          </div>
        </div>

        <p className="text-xs text-blue-700 mt-4">
          By continuing, you acknowledge that this chat is for general inquiries only and 
          should not be used to discuss private health matters.
        </p>
      </div>
    </div>
  );
};

export default HIPAADisclaimer;
