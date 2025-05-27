
import { useEffect } from 'react';

interface MapInitializerProps {
  apiKey?: string;
}

export default function MapInitializer({ apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY }: MapInitializerProps) {
  useEffect(() => {
    // Define the global initMap function that Google Maps will call
    window.initMap = function() {
      // This function is intentionally left empty as the actual initialization
      // is handled by individual map components when they mount
      console.log('Google Maps API loaded successfully');
    };
    
    // Only load the script if it hasn't been loaded already
    if (!document.querySelector('script[src*="maps.googleapis.com/maps/api/js"]')) {
      const script = document.createElement('script');
      script.async = true;
      script.defer = true;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap&libraries=places`;
      script.onerror = () => {
        console.error('Failed to load Google Maps API');
      };
      document.head.appendChild(script);
    }
    
    return () => {
      // Clean up the global function when component unmounts
      if (window.initMap) {
        // @ts-ignore - We're intentionally removing the property
        window.initMap = undefined;
      }
    };
  }, [apiKey]);
  
  // This component doesn't render anything visible
  return null;
}
