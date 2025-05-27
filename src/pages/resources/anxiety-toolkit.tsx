
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download, ArrowRight, CheckCircle, BookOpen } from "lucide-react";
import Head from "next/head";
import { Card, CardContent } from "@/components/ui/card";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export default function AnxietyToolkitPage() {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: "Anxiety Toolkit", path: "/resources/anxiety-toolkit" }
  ];

  return (
    <Layout>
      <Head>
        <title>Anxiety Management Toolkit | A Healthier You Counseling Center</title>
        <meta 
          name="description" 
          content="Free anxiety management resources, tools, and techniques to help you cope with anxiety symptoms. Practical strategies from A Healthier You Counseling Center."
        />
      </Head>

      <BreadcrumbSchema items={breadcrumbItems} />

      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Anxiety Management Toolkit
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Free resources and practical techniques to help you understand, manage, and reduce anxiety symptoms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-6 text-base font-medium shadow-md"
              >
                <a href="#tools">
                  <Download className="mr-2 h-5 w-5" />
                  Access Free Resources
                </a>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="border-sage-400 text-sage-700 hover:bg-sage-50 h-12 px-6 text-base font-medium"
              >
                <Link href="/contact">
                  Get Professional Support
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Understanding Anxiety Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Understanding Anxiety
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Anxiety is more than just feeling stressed or worried. It's a common mental health condition that affects millions of people. When anxiety becomes overwhelming or persistent, it can interfere with daily activities and quality of life.
            </p>
            
            <div className="bg-sage-50 p-6 rounded-lg border border-sage-100 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Common Symptoms of Anxiety</h3>
              <ul className="space-y-3">
                {[
                  "Persistent worry or fear",
                  "Racing thoughts or difficulty concentrating",
                  "Restlessness or feeling on edge",
                  "Muscle tension or physical discomfort",
                  "Sleep disturbances",
                  "Increased heart rate or breathing",
                  "Avoidance of anxiety-triggering situations"
                ].map((symptom, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-sage-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <p className="text-lg text-gray-700">
              Remember that anxiety exists on a spectrum, and everyone's experience is unique. The tools and resources provided here can help you develop coping strategies, but professional support is recommended for persistent or severe anxiety.
            </p>
          </div>
        </div>
      </section>

      {/* Anxiety Management Tools Section */}
      <section id="tools" className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Anxiety Management Tools
            </h2>
            <p className="text-xl text-gray-600">
              Practical resources to help you manage anxiety symptoms and build resilience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Breathing Techniques Guide",
                description: "Learn effective breathing exercises to calm your nervous system during moments of anxiety.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Anxiety Thought Record",
                description: "A printable worksheet to help you identify and challenge anxious thoughts.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Progressive Muscle Relaxation Script",
                description: "Step-by-step instructions for this powerful relaxation technique.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Grounding Techniques Card",
                description: "Pocket-sized reference for quick grounding exercises to use during anxiety.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Anxiety Trigger Tracker",
                description: "Identify patterns and triggers to better manage your anxiety responses.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Self-Care Planning Worksheet",
                description: "Create a personalized self-care plan to build resilience against anxiety.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              }
            ].map((tool, index) => (
              <Card key={index} className="border-sage-200 bg-white hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.title}</h3>
                  <p className="text-gray-600 mb-4">{tool.description}</p>
                  <Button 
                    asChild 
                    variant="outline" 
                    className="w-full border-sage-300 text-sage-700 hover:bg-sage-50"
                  >
                    <a href={tool.link} className="flex items-center justify-center">
                      {tool.icon}
                      <span className="ml-2">Download PDF</span>
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">
              Note: These resources are for educational purposes and not a substitute for professional mental health treatment.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Anxiety Relief Techniques */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Quick Anxiety Relief Techniques
            </h2>
            <p className="text-lg text-gray-700 mb-8 text-center">
              Try these evidence-based techniques when you need immediate anxiety relief.
            </p>
            
            <div className="space-y-6">
              {[
                {
                  title: "5-4-3-2-1 Grounding Technique",
                  description: "Engage your senses to ground yourself in the present moment. Identify 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste."
                },
                {
                  title: "Box Breathing",
                  description: "Breathe in for 4 counts, hold for 4 counts, breathe out for 4 counts, hold for 4 counts. Repeat for 2-3 minutes to calm your nervous system."
                },
                {
                  title: "Body Scan",
                  description: "Starting from your toes and moving up to your head, notice any tension in each part of your body and consciously release it."
                },
                {
                  title: "Cognitive Defusion",
                  description: "Create distance from anxious thoughts by saying 'I notice I'm having the thought that...' before the thought itself."
                }
              ].map((technique, index) => (
                <div key={index} className="bg-sage-50 p-6 rounded-lg border border-sage-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{technique.title}</h3>
                  <p className="text-gray-700">{technique.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Support Section */}
      <section className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              When to Seek Professional Support
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              While self-help tools can be valuable, professional therapy provides personalized support and evidence-based treatments for anxiety. Consider reaching out if:
            </p>
            
            <ul className="text-left space-y-3 mb-8">
              {[
                "Your anxiety interferes with daily activities or relationships",
                "Self-help strategies aren't providing enough relief",
                "You're experiencing panic attacks or intense physical symptoms",
                "Anxiety is accompanied by depression or other mental health concerns",
                "You're using substances to cope with anxiety"
              ].map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-sage-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
            
            <div className="bg-white p-8 rounded-lg border border-sage-100 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Ready to Take the Next Step?</h3>
              <p className="text-gray-700 mb-6">
                At A Healthier You Counseling Center, we specialize in evidence-based treatments for anxiety, including Cognitive Behavioral Therapy (CBT), mindfulness-based approaches, and more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  asChild 
                  className="bg-sage-600 hover:bg-sage-700 text-white"
                >
                  <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">
                    Schedule a Consultation
                  </Link>
                </Button>
                <Button 
                  asChild 
                  variant="outline" 
                  className="border-sage-400 text-sage-700 hover:bg-sage-50"
                >
                  <Link href="/services">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Learn About Our Services
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Resources Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Additional Resources
            </h2>
            <p className="text-lg text-gray-700 mb-8 text-center">
              Explore these trusted resources for more information and support.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Anxiety and Depression Association of America",
                  description: "Evidence-based information and resources for anxiety disorders.",
                  link: "https://adaa.org"
                },
                {
                  title: "National Alliance on Mental Illness (NAMI)",
                  description: "Support groups, education, and advocacy for mental health.",
                  link: "https://nami.org"
                },
                {
                  title: "Mental Health America",
                  description: "Mental health screening tools and educational resources.",
                  link: "https://mhanational.org"
                },
                {
                  title: "Crisis Text Line",
                  description: "Text HOME to 741741 for free 24/7 crisis support.",
                  link: "https://www.crisistextline.org"
                }
              ].map((resource, index) => (
                <Card key={index} className="border-sage-200 bg-sage-50/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h3>
                    <p className="text-gray-700 mb-4">{resource.description}</p>
                    <Button 
                      asChild 
                      variant="outline" 
                      size="sm" 
                      className="border-sage-300 text-sage-700 hover:bg-white"
                    >
                      <a href={resource.link} target="_blank" rel="noopener noreferrer" className="flex items-center">
                        Visit Website
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
