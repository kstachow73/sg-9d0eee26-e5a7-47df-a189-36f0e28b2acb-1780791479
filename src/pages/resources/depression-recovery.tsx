
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download, ArrowRight, CheckCircle, BookOpen } from "lucide-react";
import Head from "next/head";
import { Card, CardContent } from "@/components/ui/card";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export default function DepressionRecoveryPage() {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: "Depression Recovery", path: "/resources/depression-recovery" }
  ];

  return (
    <Layout>
      <Head>
        <title>Depression Recovery Resources | A Healthier You Counseling Center</title>
        <meta 
          name="description" 
          content="Free depression recovery resources, tools, and techniques to help you manage symptoms and build resilience. Evidence-based strategies from A Healthier You Counseling Center."
        />
      </Head>

      <BreadcrumbSchema items={breadcrumbItems} />

      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Depression Recovery Resources
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Evidence-based tools and strategies to help you understand depression, manage symptoms, and build resilience on your path to recovery.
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

      {/* Understanding Depression Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Understanding Depression
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Depression is more than just feeling sad or going through a rough patch. It's a serious mental health condition that requires understanding and treatment. If left untreated, depression can be devastating for those who have it and their families.
            </p>
            
            <div className="bg-sage-50 p-6 rounded-lg border border-sage-100 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Common Symptoms of Depression</h3>
              <ul className="space-y-3">
                {[
                  "Persistent sad, anxious, or \"empty\" mood",
                  "Loss of interest or pleasure in hobbies and activities",
                  "Feelings of hopelessness or pessimism",
                  "Decreased energy, fatigue, feeling \"slowed down\"",
                  "Difficulty concentrating, remembering, or making decisions",
                  "Changes in appetite and/or weight",
                  "Sleep disturbances (insomnia, early-morning awakening, or oversleeping)",
                  "Thoughts of death or suicide, or suicide attempts"
                ].map((symptom, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-sage-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <p className="text-lg text-gray-700">
              Depression affects each person differently, and symptoms can vary in severity. The resources provided here can help you understand and manage symptoms, but professional support is recommended for effective treatment.
            </p>
          </div>
        </div>
      </section>

      {/* Depression Management Tools Section */}
      <section id="tools" className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Depression Recovery Tools
            </h2>
            <p className="text-xl text-gray-600">
              Practical resources to help you manage depression symptoms and support your recovery journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Mood Tracking Journal",
                description: "A printable journal to track your mood patterns, triggers, and progress over time.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Behavioral Activation Worksheet",
                description: "A guide to gradually increase meaningful activities that can improve your mood.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Cognitive Restructuring Guide",
                description: "Learn to identify and challenge negative thought patterns that contribute to depression.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Sleep Hygiene Checklist",
                description: "Practical tips to improve sleep quality, which can significantly impact depression symptoms.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Social Connection Planner",
                description: "Strategies to maintain and strengthen social connections even when you don't feel like socializing.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Self-Compassion Exercises",
                description: "Practices to develop a kinder relationship with yourself during difficult times.",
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

      {/* Daily Practices Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Daily Practices for Depression Recovery
            </h2>
            <p className="text-lg text-gray-700 mb-8 text-center">
              Small, consistent actions that can help manage depression symptoms and support recovery.
            </p>
            
            <div className="space-y-6">
              {[
                {
                  title: "Morning Sunlight Exposure",
                  description: "Spend 10-15 minutes in natural sunlight each morning to help regulate your circadian rhythm and boost mood. This can be as simple as having your morning coffee near a window or taking a short walk outside."
                },
                {
                  title: "Gentle Movement",
                  description: "Incorporate some form of physical movement daily, even if it's just a 5-minute stretch or a short walk. Exercise has been shown to be as effective as medication for mild to moderate depression in some studies."
                },
                {
                  title: "Gratitude Practice",
                  description: "Each evening, write down three things you're grateful for, no matter how small. This helps shift focus from negative to positive aspects of your life, even during difficult times."
                },
                {
                  title: "Connection Check-in",
                  description: "Reach out to one person each day, even with a brief text message. Social connection is crucial for mental health, especially when depression makes you want to isolate."
                }
              ].map((practice, index) => (
                <div key={index} className="bg-sage-50 p-6 rounded-lg border border-sage-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{practice.title}</h3>
                  <p className="text-gray-700">{practice.description}</p>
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
              While self-help resources can be valuable, depression often requires professional treatment. Consider reaching out if:
            </p>
            
            <ul className="text-left space-y-3 mb-8">
              {[
                "Your symptoms have lasted for more than two weeks",
                "Depression is interfering with your ability to function in daily life",
                "You're having thoughts of harming yourself or ending your life",
                "Self-help strategies aren't providing enough relief",
                "You're using alcohol or drugs to cope with your feelings"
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
                At A Healthier You Counseling Center, we specialize in evidence-based treatments for depression, including Cognitive Behavioral Therapy (CBT), Behavioral Activation, and other approaches tailored to your unique needs.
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

      {/* Crisis Resources Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <div className="bg-sage-50 p-8 rounded-lg border border-sage-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Crisis Resources
              </h2>
              <p className="text-lg text-gray-700 mb-6 text-center">
                If you're experiencing thoughts of suicide or need immediate support, please reach out to one of these resources:
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-sage-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">988 Suicide & Crisis Lifeline</p>
                    <p className="text-gray-700">Call or text 988 (available 24/7)</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-sage-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Crisis Text Line</p>
                    <p className="text-gray-700">Text HOME to 741741 (available 24/7)</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-sage-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">National Helpline</p>
                    <p className="text-gray-700">1-800-662-HELP (4357) for mental health and substance use treatment referrals</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-sage-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Emergency Services</p>
                    <p className="text-gray-700">Call 911 or go to your nearest emergency room if you're in immediate danger</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Resources Section */}
      <section className="py-16 bg-sage-50">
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
                  title: "National Institute of Mental Health",
                  description: "Research-based information on depression and treatment options.",
                  link: "https://www.nimh.nih.gov/health/topics/depression"
                },
                {
                  title: "Depression and Bipolar Support Alliance",
                  description: "Peer support, education, and advocacy for people with mood disorders.",
                  link: "https://www.dbsalliance.org"
                },
                {
                  title: "Mental Health America",
                  description: "Mental health screening tools and educational resources.",
                  link: "https://mhanational.org"
                },
                {
                  title: "National Alliance on Mental Illness",
                  description: "Support groups, education, and advocacy for individuals and families.",
                  link: "https://nami.org"
                }
              ].map((resource, index) => (
                <Card key={index} className="border-sage-200 bg-white">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h3>
                    <p className="text-gray-700 mb-4">{resource.description}</p>
                    <Button 
                      asChild 
                      variant="outline" 
                      size="sm" 
                      className="border-sage-300 text-sage-700 hover:bg-sage-50"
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
