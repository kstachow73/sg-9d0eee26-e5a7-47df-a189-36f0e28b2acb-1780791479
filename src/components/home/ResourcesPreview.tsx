
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, FileText, Download, MapPin, Brain, HeartPulse, BookOpenCheck } from "lucide-react";
import Link from "next/link";

export default function ResourcesPreview() {
  const resources = [
    {
      id: "michigan-resources",
      icon: <MapPin className="h-10 w-10 text-sage-600" />,
      title: "Michigan Mental Health Resources",
      description: "Access local support networks, Michigan-specific insurance information, and regional mental health services in Grand Blanc and surrounding areas.",
      link: "/resources/michigan"
    },
    {
      id: "seasonal-depression",
      icon: <Brain className="h-10 w-10 text-sage-600" />,
      title: "Seasonal Affective Disorder in Michigan",
      description: "Learn about coping strategies for Michigan's long winters and how to manage seasonal depression with evidence-based approaches.",
      link: "/resources/seasonal-depression"
    },
    {
      id: "anxiety-workbook",
      icon: <Download className="h-10 w-10 text-sage-600" />,
      title: "Anxiety Management Toolkit",
      description: "Download my comprehensive workbook with practical exercises, journaling prompts, and mindfulness techniques for managing anxiety.",
      link: "/resources/anxiety-toolkit"
    },
    {
      id: "community-support",
      icon: <HeartPulse className="h-10 w-10 text-sage-600" />,
      title: "Grand Blanc Community Support",
      description: "Discover local support groups, community resources, and partnerships with Grand Blanc schools and organizations.",
      link: "/resources/community"
    }
  ];

  // Educational resources with standardized structure for perfect alignment
  const educationalResources = [
    {
      title: "Understanding Anxiety: Causes and Management",
      description: "Learn about the root causes of anxiety and effective strategies to manage symptoms.",
      link: "/resources/anxiety-management"
    },
    {
      title: "Self-Care Strategies for Mental Wellness",
      description: "Practical self-care approaches to maintain and improve your mental health.",
      link: "/resources/self-care"
    },
    {
      title: "Depression Recovery Roadmap",
      description: "A step-by-step guide to understanding and recovering from depression.",
      link: "/resources/depression-recovery"
    }
  ];

  return (
    <section id="resources" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mental Health Resources</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access my library of evidence-based resources to support your mental health journey, including Michigan-specific guides and downloadable tools.
          </p>
        </div>

        {/* Educational Resources - Fixed alignment with flexbox */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {educationalResources.map((resource, index) => (
            <Card key={index} className="border-sage-200 hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
              <CardContent className="p-6 flex flex-col h-full">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{resource.title}</h3>
                <p className="text-gray-600 mb-auto">{resource.description}</p>
                <div className="mt-6 pt-4 border-t border-sage-100">
                  <Button 
                    asChild 
                    variant="outline" 
                    className="w-full border-sage-400 text-sage-700 hover:bg-sage-50 h-10"
                  >
                    <Link href={resource.link}>
                      Learn More
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Regional Resources */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {resources.map((resource) => (
            <Card key={resource.id} className="border-sage-200 hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="bg-sage-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  {resource.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{resource.title}</h3>
                <p className="text-gray-600 mb-auto">{resource.description}</p>
                <div className="mt-6 pt-4 border-t border-sage-100">
                  <Button 
                    asChild 
                    variant="outline" 
                    className="w-full border-sage-400 text-sage-700 hover:bg-sage-50 h-10"
                  >
                    <Link href={resource.link}>
                      Access Resource
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-10">
          <div className="bg-sage-50 p-8 rounded-lg border border-sage-200 flex-1">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="bg-white p-4 rounded-full">
                <BookOpen className="h-12 w-12 text-sage-600" />
              </div>
              <div className="flex-grow text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Comprehensive Resource Library</h3>
                <p className="text-gray-600 mb-4">
                  My extensive library includes Michigan-specific resources, self-help workbooks, and evidence-based guides organized by condition, life stage, and treatment approach.
                </p>
                <Button asChild size="lg" className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-8 text-base font-medium">
                  <Link href="/resources">
                    Explore Full Resource Library
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          
          <div className="bg-sage-50 p-8 rounded-lg border border-sage-200 flex-1">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="bg-white p-4 rounded-full">
                <BookOpenCheck className="h-12 w-12 text-sage-600" />
              </div>
              <div className="flex-grow text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Mental Health Blog</h3>
                <p className="text-gray-600 mb-4">
                  Explore my regularly updated blog with evidence-based articles, practical mental health tips, and insights from my experience as a therapist.
                </p>
                <Button asChild size="lg" className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-8 text-base font-medium">
                  <Link href="/blog">
                    Read My Latest Articles
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
