
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download, ArrowRight, CheckCircle, BookOpen } from "lucide-react";
import Head from "next/head";
import { Card, CardContent } from "@/components/ui/card";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export default function SelfCarePage() {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: "Self-Care Strategies", path: "/resources/self-care" }
  ];

  return (
    <Layout>
      <Head>
        <title>Self-Care Strategies | A Healthier You Counseling Center</title>
        <meta 
          name="description" 
          content="Practical self-care strategies and resources to support your mental health and wellbeing. Evidence-based approaches from A Healthier You Counseling Center."
        />
      </Head>

      <BreadcrumbSchema items={breadcrumbItems} />

      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Self-Care Strategies
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Practical tools and resources to help you prioritize your mental health and build resilience through intentional self-care.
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

      {/* Understanding Self-Care Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Understanding Self-Care
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Self-care is more than just bubble baths and spa days. It's about intentionally taking care of your physical, emotional, and mental health. Effective self-care involves identifying your needs and taking steps to meet them in a way that supports your overall wellbeing.
            </p>
            
            <div className="bg-sage-50 p-6 rounded-lg border border-sage-100 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">The Five Dimensions of Self-Care</h3>
              <ul className="space-y-3">
                {[
                  "Physical: Activities that improve your physical health, such as exercise, nutrition, and sleep",
                  "Emotional: Practices that help you connect with, process, and express your feelings",
                  "Mental: Activities that stimulate your mind and help you stay present",
                  "Social: Nurturing relationships and setting healthy boundaries",
                  "Spiritual: Connecting with your values and what gives your life meaning"
                ].map((dimension, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-sage-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{dimension}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <p className="text-lg text-gray-700">
              Effective self-care is personalized to your unique needs and circumstances. What works for someone else might not work for you. The resources provided here can help you develop a self-care practice that fits your life and supports your mental health.
            </p>
          </div>
        </div>
      </section>

      {/* Self-Care Tools Section */}
      <section id="tools" className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Self-Care Tools & Resources
            </h2>
            <p className="text-xl text-gray-600">
              Practical resources to help you develop and maintain a sustainable self-care practice.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Self-Care Assessment",
                description: "Evaluate your current self-care practices and identify areas for improvement.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Personalized Self-Care Plan Template",
                description: "Create a customized self-care plan that addresses your unique needs and fits your lifestyle.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Stress Management Techniques",
                description: "A collection of evidence-based strategies to help you manage stress effectively.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Mindfulness Practice Guide",
                description: "Simple mindfulness exercises you can incorporate into your daily routine.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Healthy Boundaries Worksheet",
                description: "Learn to set and maintain boundaries that protect your mental health and energy.",
                icon: <Download className="h-5 w-5 text-sage-600" />,
                link: "#"
              },
              {
                title: "Self-Compassion Exercises",
                description: "Practices to help you develop a kinder relationship with yourself.",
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

      {/* Quick Self-Care Practices */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Quick Self-Care Practices
            </h2>
            <p className="text-lg text-gray-700 mb-8 text-center">
              Simple self-care activities you can incorporate into your daily routine, even when you're short on time.
            </p>
            
            <div className="space-y-6">
              {[
                {
                  title: "Five-Minute Mindful Breathing",
                  description: "Take five minutes to focus on your breath. Breathe in for a count of four, hold for a count of two, and exhale for a count of six. This simple practice can help reduce stress and bring you back to the present moment."
                },
                {
                  title: "Gratitude Check-In",
                  description: "Take a moment to identify three things you're grateful for right now. They can be as simple as a warm cup of coffee or a text from a friend. Practicing gratitude can shift your focus from what's lacking to what's present in your life."
                },
                {
                  title: "Physical Reset",
                  description: "Stand up, stretch, and take a short walk, even if it's just around your home or office. Physical movement can help clear your mind and reduce tension in your body."
                },
                {
                  title: "Digital Detox",
                  description: "Set aside 30 minutes to disconnect from all screens. Use this time to read a book, go outside, or engage in an activity that doesn't involve technology. This can help reduce mental fatigue and improve focus."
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

      {/* Self-Care for Different Needs */}
      <section className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Self-Care for Different Needs
            </h2>
            <p className="text-lg text-gray-700 mb-8 text-center">
              Tailored self-care approaches for specific situations and challenges.
            </p>
            
            <div className="space-y-6">
              {[
                {
                  title: "Self-Care During Stressful Times",
                  description: "During periods of high stress, focus on basic needs like sleep, nutrition, and movement. Simplify your routine and give yourself permission to say no to non-essential commitments. Reach out for support from trusted friends, family, or a mental health professional."
                },
                {
                  title: "Self-Care for Caregivers",
                  description: "If you're caring for others, remember that your wellbeing matters too. Schedule regular breaks, even if they're brief. Connect with other caregivers who understand your experience. Accept help when it's offered, and be specific about what you need."
                },
                {
                  title: "Self-Care at Work",
                  description: "Take short breaks throughout the day to reset. Set boundaries around work hours and email checking. Personalize your workspace with items that bring you joy. Practice saying no to tasks that aren't part of your core responsibilities when possible."
                },
                {
                  title: "Self-Care on a Budget",
                  description: "Self-care doesn't have to be expensive. Explore free resources like library books, nature walks, or meditation apps with free content. Connect with friends for cost-free social support. Practice mindfulness during everyday activities like washing dishes or walking."
                }
              ].map((category, index) => (
                <div key={index} className="bg-white p-6 rounded-lg border border-sage-100 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-gray-700">{category.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Support Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              When to Seek Professional Support
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              While self-care is important, sometimes professional support is needed. Consider reaching out if:
            </p>
            
            <ul className="text-left space-y-3 mb-8">
              {[
                "Your self-care efforts aren't providing enough relief",
                "You're experiencing persistent feelings of sadness, anxiety, or emptiness",
                "You're having difficulty functioning in daily life",
                "You're using substances to cope with stress or emotions",
                "You're experiencing thoughts of harming yourself or others"
              ].map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-sage-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
            
            <div className="bg-sage-50 p-8 rounded-lg border border-sage-100 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Ready to Take the Next Step?</h3>
              <p className="text-gray-700 mb-6">
                At A Healthier You Counseling Center, we can help you develop a personalized self-care plan as part of your overall mental health treatment.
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
                  title: "Mental Health America",
                  description: "Tools and resources for maintaining mental wellness and practicing self-care.",
                  link: "https://mhanational.org/taking-good-care-yourself"
                },
                {
                  title: "National Alliance on Mental Illness (NAMI)",
                  description: "Information on self-care strategies for individuals with mental health conditions.",
                  link: "https://nami.org"
                },
                {
                  title: "Headspace",
                  description: "App offering guided meditations and mindfulness exercises for stress reduction.",
                  link: "https://www.headspace.com"
                },
                {
                  title: "Self-Compassion.org",
                  description: "Research-based resources on self-compassion from Dr. Kristin Neff.",
                  link: "https://self-compassion.org"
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
