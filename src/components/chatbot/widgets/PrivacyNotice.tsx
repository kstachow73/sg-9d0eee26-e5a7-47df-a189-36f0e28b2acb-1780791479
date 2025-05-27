
import React from "react";
import { Lock } from "lucide-react";

interface PrivacyNoticeProps {
  setState: Function;
  actionProvider: any;
}

const PrivacyNotice: React.FC<PrivacyNoticeProps> = () => {
  return (
    <div className="privacy-notice-widget">
      <div className="bg-sage-50 border border-sage-200 rounded-md p-3 mt-2 mb-2">
        <div className="flex items-start">
          <Lock className="h-5 w-5 text-sage-500 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-sage-700 font-medium mb-1">
              Privacy Reminder
            </p>
            <p className="text-xs text-sage-600">
              Please do not share sensitive personal health information through this chat. For protected health information discussions, please call our office at (866) 227-2708 or use our secure client portal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyNotice;
