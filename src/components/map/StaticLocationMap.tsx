
import { MapPin, Phone, Mail, ExternalLink, AlertTriangle } from "lucide-react";
import Link from "next/link";

interface StaticLocationMapProps {
  address: string;
  className?: string;
  errorMessage?: string | null;
}

export default function StaticLocationMap({ 
  address, 
  className = "h-48",
  errorMessage = null
}: StaticLocationMapProps) {
  // Encode the address for use in a Google Maps URL
  const encodedAddress = encodeURIComponent(address);
  const googleMapsUrl = `https://maps.google.com/?q=${encodedAddress}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
  
  return (
    <div className={`bg-white rounded-lg overflow-hidden shadow-md border border-sage-200 hover:shadow-lg transition-shadow duration-300 ${className}`}>
      <Link 
        href={googleMapsUrl}
        target="_blank" 
        rel="noopener noreferrer"
        className="block h-full w-full relative"
      >
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-sage-50 to-white">
          <div className="text-center p-6 max-w-xs">
            {errorMessage && (
              <div className="mb-4 p-2 bg-amber-50 border border-amber-200 rounded-md text-amber-700 text-xs flex items-center">
                <AlertTriangle className="h-4 w-4 mr-1.5 flex-shrink-0" />
                <span>Interactive map unavailable: {errorMessage}</span>
              </div>
            )}
            
            <div className="bg-sage-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-sm">
              <MapPin className="h-8 w-8 text-sage-600" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">A Healthier You Counseling Center</h3>
            <p className="text-gray-700 mb-3 text-sm">{address}</p>
            
            <div className="flex items-center justify-center text-sm text-gray-600 mb-2">
              <Phone className="h-4 w-4 mr-1.5 text-sage-500" />
              <span>(866) 227-2708</span>
            </div>
            
            <div className="flex items-center justify-center text-sm text-gray-600 mb-4">
              <Mail className="h-4 w-4 mr-1.5 text-sage-500" />
              <span>help@ahycc.com</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <div className="inline-flex items-center px-4 py-2 rounded-md bg-sage-600 text-white text-sm font-medium hover:bg-sage-700 transition-colors shadow-sm">
                View on Google Maps <ExternalLink className="ml-1 h-3 w-3" />
              </div>
              <a 
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
              >
                Get Directions <ExternalLink className="ml-1 h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
