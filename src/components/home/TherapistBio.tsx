
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Heart, Brain, Sparkles, GraduationCap, Award } from "lucide-react";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";
import Image from "next/image";

export default function TherapistBio() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Meet Your Therapist</h2>
          
          <ClientOnlyWithFallback
            fallback={
              <div className="bg-gray-50 p-6 rounded-lg min-h-[300px] flex items-center justify-center">
                <p className="text-gray-500">Loading therapist information...</p>
              </div>
            }
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-48 h-48 relative rounded-full overflow-hidden border-4 border-sage-100">
                <Image
                  src="/portrait-bottom-right-maspdqw7.png"
                  alt="Kevin B. Stachowiak, MSW, LMSW"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 192px, 192px"
                  priority
                />
              </div>
              
              <div className="flex-1 text-left">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-sage-100 text-sage-800">MSW</Badge>
                  <Badge className="bg-sage-100 text-sage-800">LMSW</Badge>
                  <Badge variant="outline">Licensed Therapist</Badge>
                  <Badge variant="outline">Gender-Affirming Care</Badge>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Kevin B. Stachowiak, MSW, LMSW</h3>
                <p className="text-gray-600 mb-4">
                  Dedicated to providing compassionate, evidence-based therapy helping clients navigate life's challenges and find their path to healing.
                </p>
              </div>
            </div>
          </ClientOnlyWithFallback>
        </div>
        
        <Tabs defaultValue="approach" className="max-w-4xl mx-auto">
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="approach">Approach</TabsTrigger>
            <TabsTrigger value="specialties">Specialties</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
          </TabsList>
          
          <TabsContent value="approach">
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-semibold mb-3">
                      <Heart className="h-5 w-5 text-sage-600" />
                      Compassionate Care
                    </h4>
                    <p className="text-gray-600">
                      Creating a warm, non-judgmental space where you can feel safe exploring your thoughts and feelings.
                    </p>
                  </div>
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-semibold mb-3">
                      <Brain className="h-5 w-5 text-sage-600" />
                      Evidence-Based Methods
                    </h4>
                    <p className="text-gray-600">
                      Using proven therapeutic techniques tailored to your unique needs and goals.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="specialties">
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-semibold mb-3">
                      <Sparkles className="h-5 w-5 text-sage-600" />
                      Areas of Focus
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Depression & Anxiety</li>
                      <li>• Gender-Affirming Care</li>
                      <li>• Life Transitions</li>
                      <li>• Trauma Recovery</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-semibold mb-3">
                      <Award className="h-5 w-5 text-sage-600" />
                      Additional Training
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• EMDR Therapy</li>
                      <li>• CBT Certification</li>
                      <li>• Mindfulness-Based Approaches</li>
                      <li>• Crisis Intervention</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="education">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-semibold mb-3">
                      <GraduationCap className="h-5 w-5 text-sage-600" />
                      Educational Background
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Master of Social Work (MSW) - University of Michigan</li>
                      <li>• Bachelor of Science in Psychology - University of Michigan</li>
                      <li>• Licensed Masters Social Worker (LMSW) - State of Michigan</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="experience">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="flex items-center gap-2 text-lg font-semibold mb-3">
                      <Award className="h-5 w-5 text-sage-600" />
                      Professional Experience
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Clinical Experience in Mental Health</li>
                      <li>• Private Practice Owner</li>
                      <li>• Former Crisis Counselor at Community Mental Health</li>
                      <li>• Mental Health Workshop Facilitator</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
