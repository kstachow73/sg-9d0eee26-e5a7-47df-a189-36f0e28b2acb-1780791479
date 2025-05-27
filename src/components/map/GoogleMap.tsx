
import { useEffect, useRef, useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';

interface GoogleMapProps {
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

declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

export default function GoogleMap({
  apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  center = { lat: 42.927563, lng: -83.628977 }, // Grand Blanc, MI
  zoom = 15,
  height = '400px',
  className = '',
  showInfoWindow = true,
  businessInfo = {
    name: 'A Healthier You Counseling Center',
    address: '10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439',
    phone: '(866) 227-2708',
    hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
    website: 'https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work'
  }
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const infoWindowRef = useRef<any>(null);

  const initializeMap = useCallback(() => {
    if (!window.google || !mapRef.current) return;

    try {
      // Create map
      const map = new window.google.maps.Map(mapRef.current, {
        center,
        zoom,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
          },
          {
            featureType: 'transit',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
          }
        ],
        mapTypeControl: false,
        streetViewControl: true,
        fullscreenControl: true,
        zoomControl: true
      });

      mapInstanceRef.current = map;

      // Create marker
      const marker = new window.google.maps.Marker({
        position: center,
        map,
        title: businessInfo.name,
        icon: {
          url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2C11.6 2 8 5.6 8 10C8 16 16 30 16 30S24 16 24 10C24 5.6 20.4 2 16 2ZM16 13C14.3 13 13 11.7 13 10S14.3 7 16 7S19 8.3 19 10S17.7 13 16 13Z" fill="#059669"/>
            </svg>
          `),
          scaledSize: new window.google.maps.Size(32, 32),
          anchor: new window.google.maps.Point(16, 32)
        }
      });

      markerRef.current = marker;

      // Create info window if enabled
      if (showInfoWindow) {
        const infoWindowContent = `
          <div style="max-width: 300px; padding: 12px; font-family: system-ui, -apple-system, sans-serif;">
            <h3 style="margin: 0 0 8px 0; color: #1f2937; font-size: 16px; font-weight: 600;">
              ${businessInfo.name}
            </h3>
            <div style="display: flex; align-items: flex-start; margin-bottom: 8px; color: #4b5563; font-size: 14px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 8px; margin-top: 2px; flex-shrink: 0;">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span>${businessInfo.address}</span>
            </div>
            <div style="display: flex; align-items: center; margin-bottom: 8px; color: #4b5563; font-size: 14px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 8px; flex-shrink: 0;">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <a href="tel:${businessInfo.phone}" style="color: #059669; text-decoration: none;">
                ${businessInfo.phone}
              </a>
            </div>
            <div style="display: flex; align-items: center; margin-bottom: 12px; color: #4b5563; font-size: 14px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 8px; flex-shrink: 0;">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
                <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
              <span>${businessInfo.hours}</span>
            </div>
            <div style="display: flex; gap: 8px;">
              <a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessInfo.address)}" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 style="display: inline-flex; align-items: center; padding: 6px 12px; background: #059669; color: white; text-decoration: none; border-radius: 6px; font-size: 12px; font-weight: 500;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 4px;">
                  <path d="M21.71 11.29l-9-9c-.39-.39-1.02-.39-1.41 0l-9 9c-.39.39-.39 1.02 0 1.41l9 9c.39.39 1.02.39 1.41 0l9-9c.39-.38.39-1.01 0-1.41zM14 14.5V12h-4v3H8v-4c0-.55.45-1 1-1h5V7.5l3.5 3.5-3.5 3.5z"/>
                </svg>
                Directions
              </a>
              ${businessInfo.website ? `
                <a href="${businessInfo.website}" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   style="display: inline-flex; align-items: center; padding: 6px 12px; background: #f3f4f6; color: #374151; text-decoration: none; border-radius: 6px; font-size: 12px; font-weight: 500;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 4px;">
                    <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
                  </svg>
                  Website
                </a>
              ` : ''}
            </div>
          </div>
        `;

        const infoWindow = new window.google.maps.InfoWindow({
          content: infoWindowContent,
          maxWidth: 320
        });

        infoWindowRef.current = infoWindow;

        // Show info window on marker click
        marker.addListener('click', () => {
          infoWindow.open(map, marker);
        });

        // Auto-open info window
        setTimeout(() => {
          infoWindow.open(map, marker);
        }, 1000);
      }

      setIsLoaded(true);
      setError(null);
    } catch (err) {
      console.error('Error initializing Google Map:', err);
      setError('Failed to initialize map');
    }
  }, [center, zoom, showInfoWindow, businessInfo]);

  const loadGoogleMapsScript = useCallback(() => {
    if (window.google) {
      initializeMap();
      return;
    }

    if (!apiKey) {
      setError('Google Maps API key is required');
      return;
    }

    // Set up global callback
    window.initMap = initializeMap;

    const script = document.createElement('script');
    script.async = true;
    script.defer = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap&libraries=places`;
    script.onerror = () => {
      setError('Failed to load Google Maps API');
    };

    document.head.appendChild(script);
  }, [apiKey, initializeMap]);

  useEffect(() => {
    loadGoogleMapsScript();

    return () => {
      // Cleanup
      if (infoWindowRef.current) {
        infoWindowRef.current.close();
      }
    };
  }, [loadGoogleMapsScript]);

  if (error) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <MapPin className="h-5 w-5" />
            Map Error
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-red-600 mb-4">{error}</p>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center justify-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{businessInfo.address}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Phone className="h-4 w-4" />
                <a href={`tel:${businessInfo.phone}`} className="text-sage-600 hover:underline">
                  {businessInfo.phone}
                </a>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{businessInfo.hours}</span>
              </div>
              <div className="pt-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessInfo.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sage-600 hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={className}>
      <div
        ref={mapRef}
        style={{ height, width: '100%' }}
        className="rounded-lg overflow-hidden shadow-sm border"
      />
      {!isLoaded && (
        <div 
          style={{ height }}
          className="flex items-center justify-center bg-gray-100 rounded-lg border"
        >
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sage-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  );
}
