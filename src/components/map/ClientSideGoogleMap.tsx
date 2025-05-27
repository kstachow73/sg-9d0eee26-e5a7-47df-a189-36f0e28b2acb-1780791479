
import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import GoogleMap from './GoogleMap';

interface ClientSideGoogleMapProps {
  apiKey?: string;
  center?: { lat: number; lng: number };
  zoom?: number;
  height?: string;
  className?: string;
  showInfoWindow?: boolean;
  businessInfo?: {
    name: string;
    address: string;
    phone: string;
    hours: string;
    website?: string;
  };
}

// This component ensures Google Maps only loads on the client side
export default function ClientSideGoogleMap(props: ClientSideGoogleMapProps) {
  const [isMounted, setIsMounted] = useState(false);
  
  // Only render the map on the client side to prevent hydration errors
  useEffect(() => {
    setIsMounted(true);
    
    // Define the global initMap function that Google Maps will call
    window.initMap = function() {
      // This function is intentionally left empty as the actual initialization
      // is handled by the GoogleMap component when it mounts
      console.log('Google Maps API loaded successfully');
    };
    
    return () => {
      // Clean up the global function when component unmounts
      if (window.initMap) {
        // @ts-ignore - We're intentionally removing the property
        window.initMap = undefined;
      }
    };
  }, []);
  
  if (!isMounted) {
    return (
      <div 
        style={{ height: props.height || '400px' }}
        className={`flex items-center justify-center bg-gray-100 rounded-lg border ${props.className || ''}`}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sage-600 mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Loading map...</p>
        </div>
      </div>
    );
  }
  
  return <GoogleMap {...props} />;
}
