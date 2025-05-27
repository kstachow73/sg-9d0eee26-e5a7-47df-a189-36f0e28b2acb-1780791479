
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Check, X, Navigation } from "lucide-react";

interface ServiceArea {
  zipCode: string;
  city: string;
  county: string;
  inPersonAvailable: boolean;
  telehealthAvailable: boolean;
  distance: number;
  estimatedTravelTime: string;
}

interface ZipCodeCheckerProps {
  onZipCodeCheck: (zipCode: string, serviceData: ServiceArea) => void;
}

export default function ZipCodeChecker({ onZipCodeCheck }: ZipCodeCheckerProps) {
  const [zipCode, setZipCode] = useState("");
  const [serviceArea, setServiceArea] = useState<ServiceArea | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [error, setError] = useState("");

  const serviceAreas: Record<string, ServiceArea> = {
    "48439": {
      zipCode: "48439",
      city: "Grand Blanc",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 0,
      estimatedTravelTime: "0 minutes"
    },
    "48480": {
      zipCode: "48480",
      city: "Grand Blanc",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 2,
      estimatedTravelTime: "5 minutes"
    },
    "48501": {
      zipCode: "48501",
      city: "Flint",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 8,
      estimatedTravelTime: "15 minutes"
    },
    "48502": {
      zipCode: "48502",
      city: "Flint",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 10,
      estimatedTravelTime: "18 minutes"
    },
    "48503": {
      zipCode: "48503",
      city: "Flint",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 12,
      estimatedTravelTime: "20 minutes"
    },
    "48509": {
      zipCode: "48509",
      city: "Burton",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 6,
      estimatedTravelTime: "12 minutes"
    },
    "48519": {
      zipCode: "48519",
      city: "Burton",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 8,
      estimatedTravelTime: "15 minutes"
    },
    "48423": {
      zipCode: "48423",
      city: "Davison",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 12,
      estimatedTravelTime: "18 minutes"
    },
    "48430": {
      zipCode: "48430",
      city: "Fenton",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 15,
      estimatedTravelTime: "22 minutes"
    },
    "48442": {
      zipCode: "48442",
      city: "Holly",
      county: "Oakland",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 18,
      estimatedTravelTime: "25 minutes"
    },
    "48451": {
      zipCode: "48451",
      city: "Linden",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 20,
      estimatedTravelTime: "28 minutes"
    },
    "48473": {
      zipCode: "48473",
      city: "Swartz Creek",
      county: "Genesee",
      inPersonAvailable: true,
      telehealthAvailable: true,
      distance: 10,
      estimatedTravelTime: "16 minutes"
    }
  };

  const checkZipCode = async () => {
    if (!zipCode || zipCode.length !== 5) {
      setError("Please enter a valid 5-digit ZIP code");
      return;
    }

    setIsChecking(true);
    setError("");

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const serviceData = serviceAreas[zipCode];
      
      if (serviceData) {
        setServiceArea(serviceData);
        onZipCodeCheck(zipCode, serviceData);
      } else {
        const michiganZipPattern = /^4[0-9]{4}$/;
        if (michiganZipPattern.test(zipCode)) {
          const estimatedServiceArea: ServiceArea = {
            zipCode,
            city: "Michigan",
            county: "Unknown",
            inPersonAvailable: false,
            telehealthAvailable: true,
            distance: 50,
            estimatedTravelTime: "45+ minutes"
          };
          setServiceArea(estimatedServiceArea);
          onZipCodeCheck(zipCode, estimatedServiceArea);
        } else {
          setServiceArea({
            zipCode,
            city: "Outside Michigan",
            county: "Unknown",
            inPersonAvailable: false,
            telehealthAvailable: false,
            distance: 999,
            estimatedTravelTime: "N/A"
          });
          setError("We currently only serve Michigan residents");
        }
      }
    } catch (err) {
      setError("Error checking ZIP code. Please try again.");
    } finally {
      setIsChecking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    checkZipCode();
  };

  const getServiceBadge = (area: ServiceArea) => {
    if (area.inPersonAvailable && area.telehealthAvailable) {
      return <Badge className="bg-green-100 text-green-800">Full Service</Badge>;
    } else if (area.telehealthAvailable) {
      return <Badge className="bg-blue-100 text-blue-800">Telehealth Only</Badge>;
    } else {
      return <Badge className="bg-red-100 text-red-800">Not Served</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* ZIP Code Input */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <MapPin className="h-5 w-5" />
            Check Service Availability
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-sage-700 mb-2 block">
                Enter Your ZIP Code
              </label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                  placeholder="48439"
                  className="flex-1"
                  maxLength={5}
                />
                <Button
                  type="submit"
                  disabled={isChecking || zipCode.length !== 5}
                  className="bg-sage-600 hover:bg-sage-700"
                >
                  {isChecking ? "Checking..." : "Check"}
                </Button>
              </div>
              {error && (
                <p className="text-sm text-red-600 mt-2">{error}</p>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Service Area Results */}
      {serviceArea && (
        <Card className="border-sage-200">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-sage-800">
              <span>Service Information for {serviceArea.zipCode}</span>
              {getServiceBadge(serviceArea)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sage-700 mb-2">Location Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-sage-600">City:</span>
                      <span className="text-sage-800">{serviceArea.city}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sage-600">County:</span>
                      <span className="text-sage-800">{serviceArea.county}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sage-600">Distance:</span>
                      <span className="text-sage-800">
                        {serviceArea.distance === 0 ? "Our location" : `${serviceArea.distance} miles`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sage-600">Travel Time:</span>
                      <span className="text-sage-800">{serviceArea.estimatedTravelTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sage-700 mb-2">Available Services</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {serviceArea.inPersonAvailable ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <X className="h-4 w-4 text-red-600" />
                      )}
                      <span className="text-sm text-sage-700">In-Person Therapy</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {serviceArea.telehealthAvailable ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <X className="h-4 w-4 text-red-600" />
                      )}
                      <span className="text-sm text-sage-700">Telehealth Sessions</span>
                    </div>
                  </div>
                </div>

                {serviceArea.inPersonAvailable && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                    <p className="text-sm text-green-800">
                      ✓ Great news! We provide in-person therapy services in your area.
                    </p>
                  </div>
                )}

                {!serviceArea.inPersonAvailable && serviceArea.telehealthAvailable && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                    <p className="text-sm text-blue-800">
                      Virtual therapy sessions are available for your location.
                    </p>
                  </div>
                )}

                {!serviceArea.telehealthAvailable && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-sm text-red-800">
                      We currently don't serve this area. Please contact us for referrals.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {serviceArea.inPersonAvailable && (
              <div className="mt-6 pt-4 border-t border-sage-200">
                <div className="flex gap-3">
                  <Button className="bg-sage-600 hover:bg-sage-700">
                    Schedule In-Person Appointment
                  </Button>
                  <Button variant="outline" className="border-sage-300">
                    <Navigation className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>
                </div>
              </div>
            )}

            {!serviceArea.inPersonAvailable && serviceArea.telehealthAvailable && (
              <div className="mt-6 pt-4 border-t border-sage-200">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Schedule Virtual Session
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Service Area Map */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="text-sage-800">Primary Service Areas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {Object.values(serviceAreas)
              .filter(area => area.inPersonAvailable)
              .sort((a, b) => a.distance - b.distance)
              .map((area) => (
                <div
                  key={area.zipCode}
                  className={`p-3 rounded-md border text-center cursor-pointer transition-colors ${
                    serviceArea?.zipCode === area.zipCode
                      ? "bg-sage-100 border-sage-300"
                      : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                  }`}
                  onClick={() => {
                    setZipCode(area.zipCode);
                    setServiceArea(area);
                    onZipCodeCheck(area.zipCode, area);
                  }}
                >
                  <div className="font-medium text-sage-800">{area.city}</div>
                  <div className="text-sm text-sage-600">{area.zipCode}</div>
                  <div className="text-xs text-sage-500">{area.estimatedTravelTime}</div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
