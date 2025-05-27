
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Link from "next/link";

interface JourneyStep {
  id: string;
  title: string;
  description: string;
  metrics?: {
    before: string;
    after: string;
    label: string;
  }[];
  quote?: string;
}

interface TestimonialJourneyProps {
  journeys: {
    id: string;
    clientName: string;
    age: number;
    concern: string;
    duration: string;
    outcome: string;
    steps: JourneyStep[];
  }[];
}

export default function TestimonialJourney({ journeys }: TestimonialJourneyProps) {
  const [activeJourney, setActiveJourney] = useState(journeys[0].id);
  const [activeStep, setActiveStep] = useState(0);
  
  const currentJourney = journeys.find(journey => journey.id === activeJourney) || journeys[0];
  const currentStep = currentJourney.steps[activeStep];
  
  const handleNextStep = () => {
    if (activeStep < currentJourney.steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };
  
  const handlePrevStep = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };
  
  return (
    <div className="w-full">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Client Transformation Journeys</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Real stories of growth and healing from our clients, showing the progress made through therapy.
        </p>
      </div>
      
      <Tabs value={activeJourney} onValueChange={(value) => { setActiveJourney(value); setActiveStep(0); }}>
        <TabsList className="grid grid-cols-3 mb-8">
          {journeys.map((journey) => (
            <TabsTrigger key={journey.id} value={journey.id} className="text-center py-3">
              <div>
                <div className="font-medium">{journey.clientName}</div>
                <div className="text-sm text-gray-500">{journey.concern}</div>
              </div>
            </TabsTrigger>
          ))}
        </TabsList>
        
        {journeys.map((journey) => (
          <TabsContent key={journey.id} value={journey.id} className="space-y-8">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <Badge className="mb-2 bg-sage-100 text-sage-800 hover:bg-sage-200">
                      {journey.concern}
                    </Badge>
                    <CardTitle className="text-2xl">{journey.clientName}'s Journey</CardTitle>
                    <CardDescription>
                      {journey.age} years old • {journey.duration} of therapy
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500 mb-1">Outcome</div>
                    <div className="font-medium text-green-600">{journey.outcome}</div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={handlePrevStep}
                      disabled={activeStep === 0}
                      className="h-8 w-8"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <div className="text-center">
                      <span className="text-sm font-medium">
                        Step {activeStep + 1} of {journey.steps.length}
                      </span>
                    </div>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={handleNextStep}
                      disabled={activeStep === journey.steps.length - 1}
                      className="h-8 w-8"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="relative mb-6">
                    <div className="absolute top-0 left-0 w-full">
                      <div className="flex">
                        {journey.steps.map((step, index) => (
                          <div 
                            key={step.id} 
                            className="flex-1 h-1 bg-gray-200 first:rounded-l-full last:rounded-r-full"
                          >
                            <div 
                              className={`h-full rounded-full ${index <= activeStep ? 'bg-sage-500' : 'bg-gray-200'}`}
                            />
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex justify-between mt-2">
                        {journey.steps.map((step, index) => (
                          <Button 
                            key={step.id}
                            variant="ghost"
                            size="sm"
                            onClick={() => setActiveStep(index)}
                            className={`h-6 px-2 text-xs ${index === activeStep ? 'text-sage-700 font-medium' : 'text-gray-500'}`}
                          >
                            {index + 1}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-12">
                    <h3 className="text-xl font-medium mb-3">{currentStep.title}</h3>
                    <p className="text-gray-600 mb-6">{currentStep.description}</p>
                    
                    {currentStep.metrics && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        {currentStep.metrics.map((metric, index) => (
                          <Card key={index} className="bg-gray-50 border-gray-200">
                            <CardContent className="p-4">
                              <div className="text-sm text-gray-500 mb-2">{metric.label}</div>
                              <div className="flex items-center space-x-3">
                                <div className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                                  {metric.before}
                                </div>
                                <ArrowRight className="h-4 w-4 text-gray-400" />
                                <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                                  {metric.after}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                    
                    {currentStep.quote && (
                      <div className="bg-sage-50 p-4 rounded-lg border border-sage-100 relative">
                        <Quote className="h-8 w-8 text-sage-300 absolute -top-4 -left-2" />
                        <p className="text-gray-700 italic pl-6">"{currentStep.quote}"</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="flex justify-between border-t pt-6">
                <div>
                  <p className="text-sm text-gray-500">
                    Note: Client details have been changed to protect privacy while preserving the essence of their journey.
                  </p>
                </div>
                <Button asChild>
                  <Link href="/schedule">
                    Start Your Journey
                  </Link>
                </Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Success Metrics</CardTitle>
                <CardDescription>
                  Measurable improvements throughout {journey.clientName}'s therapy journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {journey.concern === "Depression & Anxiety" && (
                    <>
                      <div className="space-y-2">
                        <h3 className="font-medium">Depression Symptoms (PHQ-9 Score)</h3>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="flex h-full">
                            <div className="bg-red-500 h-full w-[80%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Initial: 18 (Moderately Severe)</span>
                            </div>
                          </div>
                        </div>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden mt-2">
                          <div className="flex h-full">
                            <div className="bg-green-500 h-full w-[30%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Current: 6 (Mild)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="space-y-2">
                        <h3 className="font-medium">Anxiety Symptoms (GAD-7 Score)</h3>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="flex h-full">
                            <div className="bg-red-500 h-full w-[70%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Initial: 16 (Severe)</span>
                            </div>
                          </div>
                        </div>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden mt-2">
                          <div className="flex h-full">
                            <div className="bg-green-500 h-full w-[25%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Current: 5 (Mild)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="space-y-2">
                        <h3 className="font-medium">Sleep Quality (Hours per Night)</h3>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="flex h-full">
                            <div className="bg-red-500 h-full w-[40%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Initial: 4-5 hours</span>
                            </div>
                          </div>
                        </div>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden mt-2">
                          <div className="flex h-full">
                            <div className="bg-green-500 h-full w-[70%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Current: 7-8 hours</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {journey.concern === "Gender Identity" && (
                    <>
                      <div className="space-y-2">
                        <h3 className="font-medium">Gender Congruence (Self-Reported Scale 1-10)</h3>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="flex h-full">
                            <div className="bg-red-500 h-full w-[30%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Initial: 3/10</span>
                            </div>
                          </div>
                        </div>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden mt-2">
                          <div className="flex h-full">
                            <div className="bg-green-500 h-full w-[80%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Current: 8/10</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="space-y-2">
                        <h3 className="font-medium">Social Comfort (Self-Reported Scale 1-10)</h3>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="flex h-full">
                            <div className="bg-red-500 h-full w-[20%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Initial: 2/10</span>
                            </div>
                          </div>
                        </div>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden mt-2">
                          <div className="flex h-full">
                            <div className="bg-green-500 h-full w-[70%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Current: 7/10</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="space-y-2">
                        <h3 className="font-medium">Depression Symptoms (PHQ-9 Score)</h3>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="flex h-full">
                            <div className="bg-red-500 h-full w-[75%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Initial: 17 (Moderately Severe)</span>
                            </div>
                          </div>
                        </div>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden mt-2">
                          <div className="flex h-full">
                            <div className="bg-green-500 h-full w-[35%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Current: 7 (Mild)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {journey.concern === "Life Transition" && (
                    <>
                      <div className="space-y-2">
                        <h3 className="font-medium">Stress Level (Perceived Stress Scale)</h3>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="flex h-full">
                            <div className="bg-red-500 h-full w-[85%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Initial: 28 (High)</span>
                            </div>
                          </div>
                        </div>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden mt-2">
                          <div className="flex h-full">
                            <div className="bg-green-500 h-full w-[40%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Current: 12 (Low)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="space-y-2">
                        <h3 className="font-medium">Confidence in Decision-Making (Self-Reported Scale 1-10)</h3>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="flex h-full">
                            <div className="bg-red-500 h-full w-[30%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Initial: 3/10</span>
                            </div>
                          </div>
                        </div>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden mt-2">
                          <div className="flex h-full">
                            <div className="bg-green-500 h-full w-[80%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Current: 8/10</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="space-y-2">
                        <h3 className="font-medium">Sense of Purpose (Self-Reported Scale 1-10)</h3>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className="flex h-full">
                            <div className="bg-red-500 h-full w-[40%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Initial: 4/10</span>
                            </div>
                          </div>
                        </div>
                        <div className="h-8 w-full bg-gray-100 rounded-full overflow-hidden mt-2">
                          <div className="flex h-full">
                            <div className="bg-green-500 h-full w-[90%] flex items-center justify-end px-3">
                              <span className="text-white text-sm font-medium">Current: 9/10</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
