
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Phone, ExternalLink, BookOpen, Heart, Shield, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import MetaTags from "@/components/seo/MetaTags";

export default function MichiganResources() {
  return (
    <Layout>
      <MetaTags
        title="Michigan Mental Health Resources | A Healthier You Counseling Center"
        description="Access Michigan-specific mental health resources, local support networks, and community services in Grand Blanc and surrounding areas."
        keywords="Michigan mental health resources, Grand Blanc therapy resources, Michigan support groups, Genesee County mental health, Michigan seasonal depression, Michigan therapist"
      />
      
      <section className="py-12 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Michigan Mental Health Resources</h1>
            <p className="text-xl text-gray-600">
              Access local support networks, Michigan-specific resources, and community services to support your mental health journey.
            </p>
          </div>
          
          <Tabs defaultValue="local" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="local" className="text-sm">Local Resources</TabsTrigger>
              <TabsTrigger value="state" className="text-sm">State Programs</TabsTrigger>
              <TabsTrigger value="seasonal" className="text-sm">Seasonal Support</TabsTrigger>
              <TabsTrigger value="crisis" className="text-sm">Crisis Services</TabsTrigger>
            </TabsList>
            
            {/* Local Resources Tab */}
            <TabsContent value="local" className="mt-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MapPin className="h-5 w-5 text-sage-600 mr-2" />
                      Grand Blanc Community Resources
                    </CardTitle>
                    <CardDescription>Support services in our local community</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-medium">Genesee Health System</h3>
                      <p className="text-sm text-gray-600">Comprehensive mental health services for Genesee County residents.</p>
                      <div className="flex items-center text-sm text-sage-700">
                        <Phone className="h-4 w-4 mr-1" />
                        <a href="tel:+18102574500" className="hover:underline">(810) 257-3705</a>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-medium">Grand Blanc Parks & Recreation</h3>
                      <p className="text-sm text-gray-600">Community activities that support physical and mental wellness.</p>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-medium">Grand Blanc Community Schools</h3>
                      <p className="text-sm text-gray-600">School-based counseling and support services for students and families.</p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="outline" className="w-full border-sage-200 text-sage-700 hover:bg-sage-50">
                      <Link href="/resources/community">
                        View All Local Resources
                        <ExternalLink className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Heart className="h-5 w-5 text-sage-600 mr-2" />
                      Support Groups
                    </CardTitle>
                    <CardDescription>Connect with others in the Grand Blanc area</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-medium">NAMI Genesee County</h3>
                      <p className="text-sm text-gray-600">Support groups for individuals and families affected by mental illness.</p>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-medium">Ascension Genesys Hospital Groups</h3>
                      <p className="text-sm text-gray-600">Various support groups hosted at Genesys Hospital in Grand Blanc.</p>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-medium">Recovery Community</h3>
                      <p className="text-sm text-gray-600">Substance use recovery support groups in Genesee County.</p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      onClick={() => window.open("https://www.namigenesee.org/support-groups", "_blank", "noopener,noreferrer")}
                      variant="outline" 
                      className="w-full border-sage-200 text-sage-700 hover:bg-sage-50"
                    >
                      Find a Support Group
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
            
            {/* State Programs Tab */}
            <TabsContent value="state" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 text-sage-600 mr-2" />
                    Michigan State Mental Health Programs
                  </CardTitle>
                  <CardDescription>State-funded resources and programs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="bg-sage-50 p-4 rounded-lg border border-sage-100">
                        <h3 className="font-medium mb-2">Michigan Department of Health and Human Services</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          Statewide mental health services, resources, and program information.
                        </p>
                        <Button 
                          onClick={() => window.open("https://www.michigan.gov/mdhhs/adult-child-serv/mentalhealth", "_blank", "noopener,noreferrer")}
                          variant="outline" 
                          size="sm"
                          className="w-full border-sage-200 text-sage-700 hover:bg-sage-50"
                        >
                          Visit Website
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                      
                      <div className="bg-sage-50 p-4 rounded-lg border border-sage-100">
                        <h3 className="font-medium mb-2">Community Mental Health Association of Michigan</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          Find your local Community Mental Health services and programs.
                        </p>
                        <Button 
                          onClick={() => window.open("https://cmham.org/", "_blank", "noopener,noreferrer")}
                          variant="outline" 
                          size="sm"
                          className="w-full border-sage-200 text-sage-700 hover:bg-sage-50"
                        >
                          Find Local CMH
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border border-gray-200">
                      <h3 className="font-medium mb-2">Michigan Insurance Resources</h3>
                      <p className="text-sm text-gray-600 mb-3">
                        Information about mental health coverage under Michigan insurance plans.
                      </p>
                      <ul className="text-sm space-y-2">
                        <li className="flex items-start">
                          <span className="text-sage-600 mr-2">•</span>
                          <span>Michigan's Mental Health Parity Law requires insurance plans to cover mental health services</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-sage-600 mr-2">•</span>
                          <span>Medicaid expansion in Michigan (Healthy Michigan Plan) includes mental health coverage</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-sage-600 mr-2">•</span>
                          <span>Michigan Medicare plans include mental health benefits</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Seasonal Support Tab */}
            <TabsContent value="seasonal" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Seasonal Affective Disorder (SAD) Resources</CardTitle>
                  <CardDescription>Support for Michigan's long winters</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="bg-blue-50 p-5 rounded-lg border border-blue-100">
                      <h3 className="font-medium text-blue-800 mb-3">Understanding Seasonal Depression in Michigan</h3>
                      <p className="text-sm text-blue-700 mb-4">
                        Michigan's northern location means less sunlight during winter months, which can contribute to Seasonal Affective Disorder (SAD). This is a type of depression that typically occurs during fall and winter.
                      </p>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <h4 className="text-sm font-medium text-blue-800 mb-2">Common Symptoms:</h4>
                          <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Low energy and fatigue</li>
                            <li>• Oversleeping</li>
                            <li>• Appetite changes, especially craving carbohydrates</li>
                            <li>• Weight gain</li>
                            <li>• Difficulty concentrating</li>
                            <li>• Feelings of hopelessness</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-blue-800 mb-2">Michigan-Specific Factors:</h4>
                          <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Shorter daylight hours (as few as 9 hours in December)</li>
                            <li>• Frequent cloud cover in winter months</li>
                            <li>• Limited outdoor activities due to cold</li>
                            <li>• Social isolation during winter storms</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-3">Evidence-Based Treatments for SAD</h3>
                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="bg-sage-50 p-4 rounded-lg border border-sage-100">
                          <h4 className="font-medium text-sage-800 mb-2">Light Therapy</h4>
                          <p className="text-sm text-gray-600 mb-3">
                            Using a light therapy box that mimics outdoor light can help regulate mood and improve symptoms.
                          </p>
                          <Button 
                            onClick={() => window.open("https://www.mayoclinic.org/tests-procedures/light-therapy/about/pac-20384604", "_blank", "noopener,noreferrer")}
                            variant="outline" 
                            size="sm"
                            className="w-full border-sage-200 text-sage-700 hover:bg-sage-50"
                          >
                            Learn More
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                        
                        <div className="bg-sage-50 p-4 rounded-lg border border-sage-100">
                          <h4 className="font-medium text-sage-800 mb-2">Vitamin D</h4>
                          <p className="text-sm text-gray-600 mb-3">
                            Supplementation may help, as Michigan winters can lead to vitamin D deficiency due to limited sun exposure.
                          </p>
                          <Button 
                            onClick={() => window.open("https://www.health.harvard.edu/blog/vitamin-d-and-depression-2022121323858", "_blank", "noopener,noreferrer")}
                            variant="outline" 
                            size="sm"
                            className="w-full border-sage-200 text-sage-700 hover:bg-sage-50"
                          >
                            Learn More
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                        
                        <div className="bg-sage-50 p-4 rounded-lg border border-sage-100">
                          <h4 className="font-medium text-sage-800 mb-2">Cognitive Behavioral Therapy</h4>
                          <p className="text-sm text-gray-600 mb-3">
                            CBT adapted for SAD can help change negative thoughts and behaviors related to winter.
                          </p>
                          <Button 
                            onClick={() => window.open("https://portal.monarchtherapy.com/", "_blank", "noopener,noreferrer")}
                            variant="outline" 
                            size="sm"
                            className="w-full border-sage-200 text-sage-700 hover:bg-sage-50"
                          >
                            Schedule Therapy
                            <Calendar className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full bg-sage-600 hover:bg-sage-700">
                    <Link href="/resources/seasonal-depression">
                      View Complete Michigan SAD Guide
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            {/* Crisis Services Tab */}
            <TabsContent value="crisis" className="mt-6">
              <Card className="border-red-200">
                <CardHeader className="bg-red-50 border-b border-red-100">
                  <CardTitle className="flex items-center text-red-800">
                    <Phone className="h-5 w-5 text-red-600 mr-2" />
                    Michigan Crisis Resources
                  </CardTitle>
                  <CardDescription className="text-red-700">
                    Immediate support for mental health emergencies
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                      <h3 className="font-medium text-red-800 mb-2">If you're experiencing a mental health emergency:</h3>
                      <ul className="space-y-3">
                        <li className="flex items-center">
                          <div className="bg-white p-2 rounded-full mr-3">
                            <Phone className="h-5 w-5 text-red-600" />
                          </div>
                          <div>
                            <p className="font-medium">Call 988</p>
                            <p className="text-sm text-red-700">Suicide & Crisis Lifeline (24/7)</p>
                          </div>
                        </li>
                        <li className="flex items-center">
                          <div className="bg-white p-2 rounded-full mr-3">
                            <Phone className="h-5 w-5 text-red-600" />
                          </div>
                          <div>
                            <p className="font-medium">Text HOME to 741741</p>
                            <p className="text-sm text-red-700">Crisis Text Line (24/7)</p>
                          </div>
                        </li>
                        <li className="flex items-center">
                          <div className="bg-white p-2 rounded-full mr-3">
                            <Phone className="h-5 w-5 text-red-600" />
                          </div>
                          <div>
                            <p className="font-medium">Call 911</p>
                            <p className="text-sm text-red-700">For immediate danger to yourself or others</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-3">Michigan-Specific Crisis Services</h3>
                      <div className="space-y-3">
                        <div className="p-4 border border-gray-200 rounded-lg">
                          <h4 className="font-medium mb-1">Genesee Health System Crisis Services</h4>
                          <p className="text-sm text-gray-600 mb-2">
                            24/7 crisis services for Genesee County residents.
                          </p>
                          <p className="text-sm font-medium">
                            Crisis Line: <a href="tel:+18102574500" className="text-sage-700 hover:underline">(810) 257-3740</a>
                          </p>
                        </div>
                        
                        <div className="p-4 border border-gray-200 rounded-lg">
                          <h4 className="font-medium mb-1">Michigan DHHS Warmline</h4>
                          <p className="text-sm text-gray-600 mb-2">
                            Peer support line for non-emergency emotional support.
                          </p>
                          <p className="text-sm font-medium">
                            Call: <a href="tel:+18887335500" className="text-sage-700 hover:underline">(888) 733-7753</a>
                          </p>
                          <p className="text-sm text-gray-500">
                            Hours: 10am-2am, 7 days a week
                          </p>
                        </div>
                        
                        <div className="p-4 border border-gray-200 rounded-lg">
                          <h4 className="font-medium mb-1">Michigan Crisis and Access Line (MiCAL)</h4>
                          <p className="text-sm text-gray-600 mb-2">
                            Statewide crisis and access line for Michigan residents.
                          </p>
                          <p className="text-sm font-medium">
                            Call: <a href="tel:+18449642244" className="text-sage-700 hover:underline">(844) 964-2244</a>
                          </p>
                          <p className="text-sm text-gray-500">
                            Available 24/7 in select counties, expanding statewide
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-gray-50 border-t border-gray-100">
                  <p className="text-sm text-gray-600 w-full text-center">
                    If you're a current client in crisis, please call our office at <a href="tel:+18662272708" className="font-medium text-sage-700 hover:underline">(866) 227-2708</a> during business hours.
                  </p>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Michigan Mental Health Statistics</h2>
              <p className="text-gray-600">
                Understanding the mental health landscape in our state can help reduce stigma and increase awareness.
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3 mb-10">
              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-sage-600 mb-2">1 in 5</p>
                    <p className="text-gray-700">Michigan adults experience a mental health condition each year</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-sage-600 mb-2">40%</p>
                    <p className="text-gray-700">Higher rates of depression during Michigan winters compared to summer</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-sage-600 mb-2">60%</p>
                    <p className="text-gray-700">Of Michigan adults with mental illness don't receive treatment</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="bg-sage-50 p-6 rounded-lg border border-sage-100">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="md:w-1/4">
                  <BookOpen className="h-16 w-16 text-sage-600 mx-auto" />
                </div>
                <div className="md:w-3/4 text-center md:text-left">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Download Our Michigan Mental Health Guide</h3>
                  <p className="text-gray-600 mb-4">
                    Our comprehensive guide includes local resources, insurance information, and self-help strategies specific to Michigan residents.
                  </p>
                  <Button className="bg-sage-600 hover:bg-sage-700">
                    Download Free Guide
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
