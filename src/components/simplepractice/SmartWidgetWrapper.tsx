
"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, User, Settings, AlertCircle } from "lucide-react";

interface WidgetConfig {
  id: string;
  name: string;
  type: "scheduling" | "intake" | "payment" | "telehealth";
  embedCode: string;
  isActive: boolean;
  settings: Record<string, any>;
}

interface ServiceOption {
  id: string;
  name: string;
  duration: number;
  price?: number;
  description: string;
  category: string;
}

interface SmartWidgetWrapperProps {
  practiceId?: string;
  defaultService?: string;
  onServiceSelect: (serviceId: string, config: WidgetConfig) => void;
  onWidgetLoad: (widgetId: string) => void;
  onError: (error: string) => void;
}

export default function SmartWidgetWrapper({ 
  practiceId = "demo",
  defaultService = "individual-therapy",
  onServiceSelect,
  onWidgetLoad,
  onError 
}: SmartWidgetWrapperProps) {
  const [selectedService, setSelectedService] = useState<string>(defaultService);
  const [activeWidget, setActiveWidget] = useState<WidgetConfig | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [widgetError, setWidgetError] = useState<string | null>(null);

  const serviceOptions = useMemo(() => [
    {
      id: "initial-consultation",
      name: "Initial Consultation",
      duration: 60,
      price: 150,
      description: "First-time consultation and assessment",
      category: "Assessment"
    },
    {
      id: "individual-therapy",
      name: "Individual Therapy",
      duration: 50,
      price: 120,
      description: "One-on-one therapy session",
      category: "Therapy"
    },
    {
      id: "couples-therapy",
      name: "Couples Therapy",
      duration: 60,
      price: 140,
      description: "Therapy session for couples",
      category: "Therapy"
    },
    {
      id: "family-therapy",
      name: "Family Therapy",
      duration: 60,
      price: 130,
      description: "Family counseling session",
      category: "Therapy"
    },
    {
      id: "group-therapy",
      name: "Group Therapy",
      duration: 90,
      price: 80,
      description: "Group therapy session",
      category: "Therapy"
    },
    {
      id: "telehealth-session",
      name: "Telehealth Session",
      duration: 50,
      price: 120,
      description: "Online therapy session",
      category: "Telehealth"
    }
  ], []);

  const widgetConfigs = useMemo(() => [
    {
      id: "scheduling-widget",
      name: "Appointment Scheduling",
      type: "scheduling" as const,
      embedCode: `<iframe src="https://ahealthieryoucounselingcenter.clientsecure.me/schedule?service=${selectedService}&practice=${practiceId}" width="100%" height="600" frameborder="0"></iframe>`,
      isActive: true,
      settings: {
        allowRescheduling: true,
        showAvailability: true,
        requirePayment: false,
        sendReminders: true
      }
    },
    {
      id: "intake-widget",
      name: "Client Intake Form",
      type: "intake" as const,
      embedCode: `<iframe src="https://ahealthieryoucounselingcenter.clientsecure.me/intake?service=${selectedService}&practice=${practiceId}" width="100%" height="800" frameborder="0"></iframe>`,
      isActive: true,
      settings: {
        requireInsurance: true,
        collectEmergencyContact: true,
        hipaaConsent: true
      }
    },
    {
      id: "payment-widget",
      name: "Payment Processing",
      type: "payment" as const,
      embedCode: `<iframe src="https://ahealthieryoucounselingcenter.clientsecure.me/payment?service=${selectedService}&practice=${practiceId}" width="100%" height="500" frameborder="0"></iframe>`,
      isActive: true,
      settings: {
        acceptCards: true,
        acceptACH: true,
        savePaymentMethods: true
      }
    },
    {
      id: "telehealth-widget",
      name: "Telehealth Portal",
      type: "telehealth" as const,
      embedCode: `<iframe src="https://ahealthieryoucounselingcenter.clientsecure.me/telehealth?service=${selectedService}&practice=${practiceId}" width="100%" height="700" frameborder="0"></iframe>`,
      isActive: selectedService === "telehealth-session",
      settings: {
        requireCamera: true,
        requireMicrophone: true,
        recordSessions: false
      }
    }
  ], [selectedService, practiceId]);

  const handleServiceSelection = useCallback((serviceId: string) => {
    setSelectedService(serviceId);
    setWidgetError(null);
    
    // Find the appropriate widget for the selected service
    const service = serviceOptions.find(s => s.id === serviceId);
    if (!service) {
      onError("Invalid service selected");
      return;
    }

    // Determine which widget to use based on service
    let widgetType: WidgetConfig["type"] = "scheduling";
    if (serviceId === "telehealth-session") {
      widgetType = "telehealth";
    }

    const widget = widgetConfigs.find(w => w.type === widgetType);
    if (widget) {
      setActiveWidget(widget);
      onServiceSelect(serviceId, widget);
    }
  }, [serviceOptions, widgetConfigs, onServiceSelect, onError]);

  const loadWidget = useCallback(async (widget: WidgetConfig) => {
    setIsLoading(true);
    setWidgetError(null);

    try {
      // Simulate widget loading
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real implementation, this would load the actual SimplePractice widget
      setActiveWidget(widget);
      onWidgetLoad(widget.id);
      
    } catch (error) {
      const errorMessage = "Failed to load SimplePractice widget";
      setWidgetError(errorMessage);
      onError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [onWidgetLoad, onError]);

  useEffect(() => {
    handleServiceSelection(selectedService);
  }, [selectedService, handleServiceSelection]);

  const getServicesByCategory = () => {
    const categories = serviceOptions.reduce((acc, service) => {
      if (!acc[service.category]) {
        acc[service.category] = [];
      }
      acc[service.category].push(service);
      return acc;
    }, {} as Record<string, ServiceOption[]>);
    
    return categories;
  };

  const selectedServiceData = serviceOptions.find(s => s.id === selectedService);

  return (
    <div className="space-y-6">
      {/* Service Selection */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <User className="h-5 w-5" />
            Service Selection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label htmlFor="service-select" className="block text-sm font-medium text-sage-700 mb-2">
                Choose a service:
              </label>
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(getServicesByCategory()).map(([category, services]) => (
                    <div key={category}>
                      <div className="px-2 py-1 text-xs font-semibold text-gray-500 uppercase">
                        {category}
                      </div>
                      {services.map((service) => (
                        <SelectItem key={service.id} value={service.id}>
                          <div className="flex items-center justify-between w-full">
                            <span>{service.name}</span>
                            <span className="text-xs text-gray-500 ml-2">
                              {service.duration}min • ${service.price}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </div>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedServiceData && (
              <div className="p-3 bg-sage-50 border border-sage-200 rounded-md">
                <h4 className="font-medium text-sage-800 mb-1">{selectedServiceData.name}</h4>
                <p className="text-sm text-sage-600 mb-2">{selectedServiceData.description}</p>
                <div className="flex items-center gap-4 text-xs text-sage-500">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {selectedServiceData.duration} minutes
                  </div>
                  {selectedServiceData.price && (
                    <div>${selectedServiceData.price}</div>
                  )}
                  <Badge variant="outline" className="text-xs">
                    {selectedServiceData.category}
                  </Badge>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Widget Display */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-sage-800">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              SimplePractice Widget
            </div>
            {activeWidget && (
              <Badge className="bg-sage-100 text-sage-800">
                {activeWidget.name}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sage-600 mx-auto mb-4"></div>
              <p className="text-sage-600">Loading SimplePractice widget...</p>
            </div>
          ) : widgetError ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <p className="text-red-600 mb-4">{widgetError}</p>
              <Button
                onClick={() => activeWidget && loadWidget(activeWidget)}
                className="bg-sage-600 hover:bg-sage-700"
              >
                Retry Loading Widget
              </Button>
            </div>
          ) : activeWidget ? (
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-md">
                <h4 className="font-medium text-gray-800 mb-2">Widget Preview</h4>
                <p className="text-sm text-gray-600 mb-3">
                  This is where the SimplePractice {activeWidget.name.toLowerCase()} would be embedded.
                </p>
                
                {/* Mock widget content */}
                <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-sage-100 rounded-full mx-auto flex items-center justify-center">
                      <Calendar className="h-8 w-8 text-sage-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {activeWidget.name}
                    </h3>
                    <p className="text-gray-600">
                      Service: {selectedServiceData?.name}
                    </p>
                    <Button className="bg-sage-600 hover:bg-sage-700">
                      {activeWidget.type === "scheduling" && "Schedule Appointment"}
                      {activeWidget.type === "intake" && "Complete Intake Form"}
                      {activeWidget.type === "payment" && "Process Payment"}
                      {activeWidget.type === "telehealth" && "Join Session"}
                    </Button>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                  <h5 className="font-medium text-blue-800 mb-1">Embed Code:</h5>
                  <code className="text-xs text-blue-700 break-all">
                    {activeWidget.embedCode}
                  </code>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>Select a service to load the appropriate SimplePractice widget</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Widget Settings */}
      {activeWidget && (
        <Card className="border-sage-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sage-800">
              <Settings className="h-5 w-5" />
              Widget Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <span className="text-sage-600">Widget Type:</span>
                <span className="text-sage-800 ml-2 capitalize">{activeWidget.type}</span>
              </div>
              <div>
                <span className="text-sage-600">Practice ID:</span>
                <span className="text-sage-800 ml-2 font-mono text-sm">{practiceId}</span>
              </div>
              <div>
                <span className="text-sage-600">Selected Service:</span>
                <span className="text-sage-800 ml-2">{selectedServiceData?.name}</span>
              </div>
              <div>
                <span className="text-sage-600">Widget Settings:</span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {Object.entries(activeWidget.settings).map(([key, value]) => (
                    <Badge key={key} variant="outline" className="text-xs">
                      {key}: {value.toString()}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Integration Status */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <AlertCircle className="h-5 w-5" />
            SimplePractice Integration Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-blue-800 space-y-2">
            <p>
              This component dynamically loads SimplePractice widgets based on the selected service.
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Widgets are automatically configured for each service type</li>
              <li>Embed codes are generated with proper parameters</li>
              <li>Service-specific settings are applied automatically</li>
              <li>Error handling and fallbacks are included</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
