// START: geolocation-based-messaging-cta
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Calendar } from "lucide-react";

interface GeolocationMessagingProps {
  enabled?: boolean;
  fallbackState?: string;
}

interface LocationData {
  state: string;
  city: string;
  region: string;
  country: string;
  timezone: string;
}

export default function GeolocationMessaging({ 
  enabled = true,
  fallbackState = "Michigan" 
}: GeolocationMessagingProps) {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const locationSpecificContent = {
    Michigan: {
      greeting: "Serving Grand Blanc and surrounding Michigan communities",
      message: "As a Michigan-based practice, we understand the unique mental health challenges facing our local community.",
      cta: "Find Local Support",
      resources: [
        "Michigan Crisis Text Line: Text HOME to 741741",
        "Michigan Mental Health Resources",
        "Local Grand Blanc Support Groups"
      ],
      phoneMessage: "Call our Grand Blanc office",
      schedulingMessage: "Book in-person or telehealth appointments"
    },
    default: {
      greeting: "Professional mental health support available nationwide",
      message: "Through secure telehealth services, we can provide quality mental health care regardless of your location.",
      cta: "Explore Telehealth Options",
      resources: [
        "National Suicide Prevention Lifeline: 988",
        "Crisis Text Line: Text HOME to 741741",
        "National Mental Health Resources"
      ],
      phoneMessage: "Call for telehealth consultation",
      schedulingMessage: "Schedule secure online sessions"
    }
  };

  const detectLocation = async () => {
    try {
      setIsLoading(true);
      
      // Try IP-based geolocation first (more reliable)
      const response = await fetch('https://ipapi.co/json/');
      if (response.ok) {
        const data = await response.json();
        setLocation({
          state: data.region,
          city: data.city,
          region: data.region_code,
          country: data.country_name,
          timezone: data.timezone
        });
        setIsLoading(false);
        return;
      }
      
      // Fallback to browser geolocation
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const { latitude, longitude } = position.coords;
              const geocodeResponse = await fetch(
                `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
              );
              
              if (geocodeResponse.ok) {
                const geocodeData = await geocodeResponse.json();
                setLocation({
                  state: geocodeData.principalSubdivision,
                  city: geocodeData.city,
                  region: geocodeData.principalSubdivisionCode,
                  country: geocodeData.countryName,
                  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
                });
              }
            } catch (err) {
              console.warn('Geocoding failed:', err);
              setError('Location detection failed');
            } finally {
              setIsLoading(false);
            }
          },
          (err) => {
            console.warn('Geolocation failed:', err);
            setError('Location access denied');
            setIsLoading(false);
          },
          { timeout: 10000, enableHighAccuracy: false }
        );
      } else {
        setError('Geolocation not supported');
        setIsLoading(false);
      }
    } catch (err) {
      console.warn('Location detection failed:', err);
      setError('Location detection failed');
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (enabled) {
      detectLocation();
    } else {
      setIsLoading(false);
    }
  }, [enabled]);

  const getLocationContent = () => {
    if (!location || error) {
      return locationSpecificContent.default;
    }
    
    // Check if user is in Michigan
    if (location.state?.toLowerCase().includes('michigan') || 
        location.region?.toLowerCase() === 'mi') {
      return locationSpecificContent.Michigan;
    }
    
    return locationSpecificContent.default;
  };

  const content = getLocationContent();
  const isMichigan = location?.state?.toLowerCase().includes('michigan') || 
                   location?.region?.toLowerCase() === 'mi';

  const handleLocationAction = (actionType: string) => {
    // Track location-based action
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'location_based_action', {
        event_category: 'engagement',
        event_label: actionType,
        user_state: location?.state || 'unknown',
        is_michigan: isMichigan
      });
    }

    switch (actionType) {
      case 'schedule':
        window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank');
        break;
      case 'call':
        window.location.href = 'tel:+18662272708';
        break;
      case 'resources':
        const resourcesSection = document.getElementById('resources');
        if (resourcesSection) {
          resourcesSection.scrollIntoView({ behavior: 'smooth' });
        }
        break;
      case 'telehealth':
        window.location.href = '/telehealth';
        break;
    }
  };

  if (!enabled || isLoading) {
    return (
      <div className="bg-sage-50 border border-sage-200 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <MapPin className="h-5 w-5 text-sage-600" />
          <span className="text-sage-700">Professional mental health support available</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-sage-50 to-sage-100 border border-sage-200 rounded-lg p-6 space-y-4">
      {/* Location Header */}
      <div className="flex items-center space-x-2">
        <MapPin className="h-5 w-5 text-sage-600" />
        <h3 className="font-semibold text-sage-800">{content.greeting}</h3>
      </div>
      
      {/* Location-specific message */}
      <p className="text-sage-700 leading-relaxed">{content.message}</p>
      
      {/* Location details */}
      {location && !error && (
        <div className="text-sm text-sage-600">
          {isMichigan ? (
            <span>📍 Detected location: {location.city}, {location.state}</span>
          ) : (
            <span>📍 Telehealth available in your area: {location.state}</span>
          )}
        </div>
      )}
      
      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={() => handleLocationAction('schedule')}
          className="bg-sage-600 hover:bg-sage-700 text-white flex items-center space-x-2"
        >
          <Calendar className="h-4 w-4" />
          <span>{content.schedulingMessage}</span>
        </Button>
        
        <Button
          onClick={() => handleLocationAction('call')}
          variant="outline"
          className="border-sage-300 text-sage-700 hover:bg-sage-50 flex items-center space-x-2"
        >
          <Phone className="h-4 w-4" />
          <span>{content.phoneMessage}</span>
        </Button>
        
        <Button
          onClick={() => handleLocationAction(isMichigan ? 'resources' : 'telehealth')}
          variant="ghost"
          className="text-sage-600 hover:text-sage-800 hover:bg-sage-50"
        >
          {content.cta}
        </Button>
      </div>
      
      {/* Emergency resources */}
      <div className="border-t border-sage-200 pt-4">
        <h4 className="font-medium text-sage-800 mb-2">Crisis Resources:</h4>
        <ul className="text-sm text-sage-600 space-y-1">
          {content.resources.map((resource, index) => (
            <li key={index}>• {resource}</li>
          ))}
        </ul>
      </div>
      
      {/* Privacy notice */}
      <div className="text-xs text-sage-500 border-t border-sage-200 pt-2">
        Location detected to provide relevant local resources. We do not store your location data.
      </div>
    </div>
  );
}
