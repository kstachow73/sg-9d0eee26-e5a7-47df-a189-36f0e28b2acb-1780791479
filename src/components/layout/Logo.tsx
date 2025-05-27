
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
  withText?: boolean;
  textSize?: "sm" | "md" | "lg";
}

const LogoComponent = ({ 
  width = 50, 
  height = 50, 
  className = "",
  withText = false,
  textSize = "md"
}: LogoProps) => {
  // Text size classes
  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg"
  };

  return (
    <Link href="/" className={`flex items-center ${className}`}>
      <div className="relative" style={{ width: `${width}px`, height: `${height}px` }}>
        <Image
          src="/ahycc-transparent-logo-mar6gb1g.png" 
          alt="A Healthier You Counseling Center Logo"
          width={width}
          height={height}
          className="object-contain drop-shadow-sm"
          priority
        />
      </div>
      
      {withText && (
        <div className="ml-2">
          <span className={`font-semibold ${textSizeClasses[textSize]} block leading-tight`}>
            A Healthier You
          </span>
          <span className="text-xs text-muted-foreground block">
            Counseling Center
          </span>
        </div>
      )}
    </Link>
  );
};

// Export as a client-only component with SSR completely disabled
export default dynamic(() => Promise.resolve(LogoComponent), { ssr: false });
