
import React from "react";
import { User } from "lucide-react";

interface BotAvatarProps {
  className?: string;
}

const BotAvatar: React.FC<BotAvatarProps> = ({ className }) => {
  return (
    <div className={`flex items-center justify-center bg-sage-600 text-white rounded-full w-8 h-8 ${className}`}>
      <User size={16} />
    </div>
  );
};

export default BotAvatar;
