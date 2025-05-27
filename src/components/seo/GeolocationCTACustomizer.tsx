
"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Phone, Calendar } from "lucide-react";

interface LocationData {
  city: string;
  state: string;
  zipCode: string;
  distance: number;
  isServiceArea: boolean;
}

interface CTAConditions {
  maxDistance?: number;
  serviceArea?: boolean;
  timeOfDay?: string[];
  dayOfWeek?: string[];
}

interface CTAVariation {
  id: string;
  text: string;
  action: string;
  priority: number;
  conditions: CTAConditions;
}

interface GeolocationCTACustomizerProps {
  onLocationDetected: (location: LocationData) => void;
  onCTAClick: (ctaId: string, location: LocationData) => void;
}

export default function GeolocationCTACustomizer({ onLocationDetected, onCTAClick }: GeolocationCTACustomizerProps) {
  const [userLocation, setUserLocation] = useState<LocationData | null>(null);
  const [activeCTA, setActiveCTA] = useState<CTAVariation | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<"granted" | "denied" | "prompt" | "unknown">("unknown");

  const ctaVariations = useMemo(() => [
    {
      id: "local-primary",
      text: "Schedule Your Appointment Today",
      action: "schedule",
      priority: 1,
      conditions: {
        maxDistance: 25,
        serviceArea: true,
        timeOfDay: ["09:00", "17:00"],
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
      }
    },
    {
      id: "local-urgent",
      text: "Same-Day Appointments Available",
      action: "urgent-schedule",
      priority: 2,
      conditions: {
        maxDistance: 15,
        serviceArea: true,
        timeOfDay: ["09:00", "15:00"],
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
      }
    },
    {
      id: "telehealth-nearby",
      text: "Virtual Therapy Sessions Available",
      action: "telehealth",
      priority: 3,
      conditions: {
        maxDistance: 50,
        serviceArea: true,
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
      }
    },
    {
      id: "telehealth-distant",
      text: "Online Therapy - Serving All of Michigan",
      action: "telehealth",
      priority: 4,
      conditions: {
        serviceArea: false,
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
      }
    },
    {
      id: "after-hours",
      text: "Request a Call Back Tomorrow",
      action: "callback",
      priority: 5,
      conditions: {
        timeOfDay: ["17:01", "08:59"],
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
      }
    }
  ], []);

  const serviceAreas = useMemo(() => [
    { city: "Grand Blanc", zipCodes: ["48439", "48480"] },
    { city: "Flint", zipCodes: ["48501", "48502", "48503", "48504", "48505", "48506", "48507", "48508", "48509"] },
    { city: "Burton", zipCodes: ["48509", "48519", "48529"] },
    { city: "Davison", zipCodes: ["48423"] },
    { city: "Fenton", zipCodes: ["48430"] },
    { city: "Holly", zipCodes: ["48442"] },
    { city: "Linden", zipCodes: ["48451"] },
    { city: "Swartz Creek", zipCodes: ["48473"] }
  ], []);

  useEffect(() => {
    checkGeolocationPermission();
  }, []);

  const selectBestCTA = useCallback((location: LocationData): CTAVariation => {
    const currentTime = new Date();
    const currentHour = currentTime.getHours();
    const currentDay = currentTime.getDay();
    const timeString = `${currentHour.toString().padStart(2, '0')}:00`;
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const currentDayName = dayNames[currentDay];

    const eligibleCTAs = ctaVariations.filter(cta => {
      if (cta.conditions.maxDistance && location.distance > cta.conditions.maxDistance) {
        return false;
      }
      
      if (cta.conditions.serviceArea !== undefined && cta.conditions.serviceArea !== location.isServiceArea) {
        return false;
      }
      
      if (cta.conditions.timeOfDay) {
        const [startTime, endTime] = cta.conditions.timeOfDay;
        if (timeString < startTime || timeString > endTime) {
          return false;
        }
      }
      
      if (cta.conditions.dayOfWeek && !cta.conditions.dayOfWeek.includes(currentDayName)) {
        return false;
      }
      
      return true;
    });

    return eligibleCTAs.sort((a, b) => a.priority - b.priority)[0] || ctaVariations[0];
  }, [ctaVariations]);

  useEffect(() => {
    if (userLocation) {
      const bestCTA = selectBestCTA(userLocation);
      setActiveCTA(bestCTA);
      onLocationDetected(userLocation);
    }
  }, [userLocation, onLocationDetected, selectBestCTA]);

  const checkGeolocationPermission = async () => {
    if ("permissions" in navigator) {
      try {
        const permission = await navigator.permissions.query({ name: "geolocation" });
        setPermissionStatus(permission.state);
        
        permission.addEventListener("change", () => {
          setPermissionStatus(permission.state);
        });
      } catch (error) {
        setPermissionStatus("unknown");
      }
    }
  };

  const reverseGeocode = useCallback(async (lat: number, lng: number): Promise<LocationData> => {
    const grandBlancLat = 42.927563;
    const grandBlancLng = -83.628977;
    
    const distance = calculateDistance(lat, lng, grandBlancLat, grandBlancLng);
    
    try {
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`
      );
      const data = await response.json();
      
      const city = data.city || data.locality || "Unknown";
      const state = data.principalSubdivision || "MI";
      const zipCode = data.postcode || "00000";
      
      const isServiceArea = serviceAreas.some(area => 
        area.city.toLowerCase() === city.toLowerCase() || 
        area.zipCodes.includes(zipCode)
      );

      return {
        city,
        state,
        zipCode,
        distance,
        isServiceArea
      };
    } catch (error) {
      return {
        city: "Unknown",
        state: "MI",
        zipCode: "00000",
        distance,
        isServiceArea: distance <= 25
      };
    }
  }, [serviceAreas]);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported");
      return;
    }

    setIsDetecting(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const locationData = await reverseGeocode(latitude, longitude);
          setUserLocation(locationData);
        } catch (error) {
          console.error("Error getting location data:", error);
          setUserLocation({
            city: "Unknown",
            state: "MI",
            zipCode: "00000",
            distance: 999,
            isServiceArea: false
          });
        } finally {
          setIsDetecting(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        setIsDetecting(false);
        setPermissionStatus("denied");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    );
  }, [reverseGeocode]);

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 3959;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleCTAClick = () => {
    if (activeCTA && userLocation) {
      onCTAClick(activeCTA.id, userLocation);
    }
  };

  const getLocationIcon = () => {
    if (userLocation?.isServiceArea) {
      return <MapPin className="h-4 w-4 text-green-600" />;
    }
    return <Navigation className="h-4 w-4 text-sage-600" />;
  };

  const getDistanceText = () => {
    if (!userLocation) return "";
    
    if (userLocation.distance < 1) {
      return "Less than 1 mile away";
    } else if (userLocation.distance < 25) {
      return `${Math.round(userLocation.distance)} miles away`;
    } else {
      return "Outside immediate service area";
    }
  };

  return (
    <div className="space-y-4">
      {/* Location Detection */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <MapPin className="h-5 w-5" />
            Location-Based Services
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!userLocation ? (
            <div className="text-center space-y-4">
              <p className="text-sage-600">
                Allow location access to see personalized appointment options and directions.
              </p>
              <Button
                onClick={detectLocation}
                disabled={isDetecting || permissionStatus === "denied"}
                className="bg-sage-600 hover:bg-sage-700"
              >
                {isDetecting ? (
                  <>
                    <Navigation className="h-4 w-4 mr-2 animate-spin" />
                    Detecting Location...
                  </>
                ) : (
                  <>
                    <MapPin className="h-4 w-4 mr-2" />
                    Enable Location Services
                  </>
                )}
              </Button>
              {permissionStatus === "denied" && (
                <p className="text-sm text-red-600">
                  Location access denied. Please enable in your browser settings.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                {getLocationIcon()}
                <span className="font-medium text-sage-800">
                  {userLocation.city}, {userLocation.state}
                </span>
                <Badge variant={userLocation.isServiceArea ? "default" : "secondary"}>
                  {userLocation.isServiceArea ? "Service Area" : "Telehealth Available"}
                </Badge>
              </div>
              
              <p className="text-sm text-sage-600">{getDistanceText()}</p>
              
              {userLocation.isServiceArea && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                  <p className="text-sm text-green-800">
                    ✓ You're in our service area! In-person appointments available.
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dynamic CTA */}
      {activeCTA && userLocation && (
        <Card className="border-sage-200 bg-gradient-to-r from-sage-50 to-sage-100">
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold text-sage-800">
                {activeCTA.text}
              </h3>
              
              <div className="flex justify-center gap-4">
                {activeCTA.action === "schedule" && (
                  <Button
                    onClick={handleCTAClick}
                    size="lg"
                    className="bg-sage-600 hover:bg-sage-700"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Appointment
                  </Button>
                )}
                
                {activeCTA.action === "urgent-schedule" && (
                  <Button
                    onClick={handleCTAClick}
                    size="lg"
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    <Phone className="h-5 w-5 mr-2" />
                    Call Now
                  </Button>
                )}
                
                {activeCTA.action === "telehealth" && (
                  <Button
                    onClick={handleCTAClick}
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    Start Virtual Session
                  </Button>
                )}
                
                {activeCTA.action === "callback" && (
                  <Button
                    onClick={handleCTAClick}
                    size="lg"
                    variant="outline"
                    className="border-sage-300"
                  >
                    <Phone className="h-5 w-5 mr-2" />
                    Request Callback
                  </Button>
                )}
              </div>
              
              <p className="text-sm text-sage-600">
                Personalized for your location in {userLocation.city}, {userLocation.state}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Service Areas */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="text-sage-800">Service Areas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {serviceAreas.map((area, index) => (
              <div
                key={index}
                className={`p-2 rounded-md text-sm text-center ${
                  userLocation?.city.toLowerCase() === area.city.toLowerCase()
                    ? "bg-sage-100 text-sage-800 font-medium"
                    : "bg-gray-50 text-gray-600"
                }`}
              >
                {area.city}
              </div>
            ))}
          </div>
          <p className="text-xs text-sage-500 mt-3">
            Telehealth services available throughout Michigan
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
