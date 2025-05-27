
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Users, Clock, Sparkles, Heart, AlertCircle } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Link from "next/link";
import Head from "next/head";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { ServiceData, LocalBusinessData } from "@/types/schema";

export default function ServicesPage() {
  // Enhanced schema markup for services
  const servicesSchema: ServiceData[] = [
    {
      "@type": "Service",
      name: "Depression & Anxiety Therapy",
      description: "Evidence-based therapy for depression and anxiety using CBT, mindfulness, and behavioral activation techniques.",
      provider: {
        "@type": "Person",
        name: "Kevin B. Stachowiak",
        jobTitle: "Licensed Masters Social Worker"
      },
      areaServed: "Grand Blanc, Michigan",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceType: "In-person and telehealth therapy sessions"
      }
    },
    {
      "@type": "Service", 
      name: "Individual Therapy",
      description: "Personalized one-on-one therapy sessions for life transitions, grief, self-esteem, and stress management.",
      provider: {
        "@type": "Person",
        name: "Kevin B. Stachowiak",
        jobTitle: "Licensed Masters Social Worker"
      },
      areaServed: "Grand Blanc, Michigan",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceType: "In-person and telehealth therapy sessions"
      }
    },
    {
      "@type": "Service",
      name: "LGBTQ+ Affirming Care",
      description: "Gender-affirming therapy and support for LGBTQ+ individuals navigating identity and transition.",
      provider: {
        "@type": "Person",
        name: "Kevin B. Stachowiak", 
        jobTitle: "Licensed Masters Social Worker"
      },
      areaServed: "Grand Blanc, Michigan",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceType: "In-person and telehealth therapy sessions"
      }
    },
    {
      "@type": "Service",
      name: "Telehealth Therapy",
      description: "Secure, HIPAA-compliant online therapy sessions for clients throughout Michigan.",
      provider: {
        "@type": "Person",
        name: "Kevin B. Stachowiak",
        jobTitle: "Licensed Masters Social Worker"
      },
      areaServed: "Michigan",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceType: "Telehealth video conferencing"
      }
    }
  ];

  const businessSchema: LocalBusinessData = {
    "@type": "LocalBusiness",
    name: "A Healthier You Counseling Center, PLLC",
    description: "Mental health therapy services specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
    url: "https://ahycc.com/services",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10751 S Saginaw St, Suite L",
      addressLocality: "Grand Blanc",
      addressRegion: "MI", 
      postalCode: "48439",
      addressCountry: "US"
    },
    telephone: "+18662272708",
    email: "kevin@ahycc.com",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Therapy Services",
      itemListElement: servicesSchema
    }
  };

  return (
    <Layout>
      <Head>
        <title>Therapy Services | Mental Health Counselor Grand Blanc, MI | A Healthier You Counseling</title>
        <meta name="description" content="Professional therapy services in Grand Blanc, MI. Specializing in depression, anxiety, LGBTQ+ affirming care, and telehealth. Evidence-based treatment by Licensed Masters Social Worker." />
        <meta name="keywords" content="therapy services Grand Blanc MI, mental health counselor near me, depression therapy, anxiety treatment, LGBTQ+ therapist, telehealth therapy Michigan" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="Therapy Services | Mental Health Counselor Grand Blanc, MI" />
        <meta property="og:description" content="Professional therapy services specializing in depression, anxiety, and LGBTQ+ affirming care. Evidence-based treatment in Grand Blanc, Michigan." />
        <meta property="og:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        <meta property="og:url" content="https://ahycc.com/services" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Therapy Services | Mental Health Counselor Grand Blanc, MI" />
        <meta name="twitter:description" content="Professional therapy services specializing in depression, anxiety, and LGBTQ+ affirming care." />
        <meta name="twitter:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://ahycc.com/services" />
        
        {/* Author and publisher meta tags */}
        <meta name="author" content="Kevin B. Stachowiak, MSW, LMSW" />
        <link rel="author" href="https://ahycc.com/about" />
        <link rel="publisher" href="https://ahycc.com" />
        
        {/* Mobile optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="format-detection" content="telephone=yes" />
        
        {/* Voice search optimization */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      
      {/* Schema markup for SEO */}
      <SchemaMarkup type="LocalBusiness" data={businessSchema} />
      {servicesSchema.map((service, index) => (
        <SchemaMarkup key={index} type="Service" data={service} />
      ))}
      
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Therapy Services</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized mental health services to support your well-being. Each approach is tailored to your unique needs and goals.
            </p>
          </div>

          {/* Depression & Anxiety Section */}
          <div id="depression-anxiety" className="mb-16 scroll-mt-24">
            <Card className="border-sage-200 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-8 lg:p-10">
                    <div className="flex items-start mb-6">
                      <div className="bg-sage-100 p-3 rounded-full mr-4">
                        <Brain className="h-8 w-8 text-sage-600" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Depression & Anxiety Therapy</h2>
                        <p className="text-sage-600 font-medium">Evidence-based approaches for symptom relief</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4">
                      Depression and anxiety can make everyday tasks feel overwhelming. I provide a supportive environment where we'll work together to understand your unique experience and develop practical strategies to manage symptoms and improve your quality of life.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">My Approach Includes:</h3>
                    <ul className="space-y-3 mb-6" role="list">
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">1</span>
                        <span className="text-gray-700">Cognitive Behavioral Therapy (CBT) to identify and change negative thought patterns</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">2</span>
                        <span className="text-gray-700">Mindfulness techniques to reduce stress and increase present-moment awareness</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">3</span>
                        <span className="text-gray-700">Behavioral activation to help you engage in meaningful activities</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">4</span>
                        <span className="text-gray-700">Practical coping skills you can use in your daily life</span>
                      </li>
                    </ul>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <AppointmentWidget />
                      <Button asChild variant="outline" className="min-h-[44px]" aria-label="Learn about therapeutic approaches">
                        <Link href="/therapy-approaches">
                          Learn About My Approach
                        </Link>
                      </Button>
                    </div>
                  </div>
                  
                  <div className="bg-sage-50 p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Common Concerns I Help With:</h3>
                    <ul className="space-y-3 mb-6" role="list">
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Brain className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Generalized Anxiety</span>
                          <p className="text-sm text-gray-600">Persistent worry, restlessness, and difficulty concentrating</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Brain className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Social Anxiety</span>
                          <p className="text-sm text-gray-600">Fear of judgment in social situations</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Brain className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Panic Attacks</span>
                          <p className="text-sm text-gray-600">Sudden episodes of intense fear with physical symptoms</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Brain className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Major Depression</span>
                          <p className="text-sm text-gray-600">Persistent sadness, loss of interest, and low energy</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Brain className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Persistent Depressive Disorder</span>
                          <p className="text-sm text-gray-600">Long-term, chronic depression</p>
                        </div>
                      </li>
                    </ul>
                    
                    <div className="bg-white p-4 rounded-lg border border-sage-200">
                      <blockquote className="text-gray-700 italic">
                        "Working with Kevin has given me practical tools to manage my anxiety. For the first time in years, I feel like I have control over my thoughts instead of them controlling me."
                      </blockquote>
                      <cite className="text-right text-gray-600 mt-2 block">— Client testimonial</cite>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Individual Therapy Section */}
          <div id="individual" className="mb-16 scroll-mt-24">
            <Card className="border-sage-200 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="order-2 lg:order-1 bg-sage-50 p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Individual Therapy Can Help With:</h3>
                    <ul className="space-y-4 mb-6" role="list">
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Sparkles className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Life Transitions</span>
                          <p className="text-sm text-gray-600">Career changes, relocations, relationship shifts</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Sparkles className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Grief and Loss</span>
                          <p className="text-sm text-gray-600">Processing emotions after losing a loved one</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Sparkles className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Self-Esteem Issues</span>
                          <p className="text-sm text-gray-600">Building confidence and self-worth</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Sparkles className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Stress Management</span>
                          <p className="text-sm text-gray-600">Developing healthy coping mechanisms</p>
                        </div>
                      </li>
                    </ul>
                    
                    <div className="bg-white p-4 rounded-lg border border-sage-200">
                      <blockquote className="text-gray-700 italic">
                        "Kevin creates a space where I feel completely accepted and understood. His guidance has helped me navigate some of the most challenging periods of my life with greater clarity and confidence."
                      </blockquote>
                      <cite className="text-right text-gray-600 mt-2 block">— Client testimonial</cite>
                    </div>
                  </div>
                  
                  <div className="order-1 lg:order-2 p-8 lg:p-10">
                    <div className="flex items-start mb-6">
                      <div className="bg-sage-100 p-3 rounded-full mr-4">
                        <Sparkles className="h-8 w-8 text-sage-600" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Individual Therapy</h2>
                        <p className="text-sage-600 font-medium">Personalized support for your unique journey</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4">
                      Individual therapy provides a dedicated space for you to explore your thoughts, feelings, and behaviors with professional guidance. Our one-on-one sessions are tailored to your specific needs, goals, and identity, creating a safe, affirming environment for personal growth and healing.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">What to Expect:</h3>
                    <ul className="space-y-3 mb-6" role="list">
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">1</span>
                        <span className="text-gray-700">A collaborative approach where your input shapes our work together</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">2</span>
                        <span className="text-gray-700">Evidence-based techniques adapted to your unique situation</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">3</span>
                        <span className="text-gray-700">Regular progress reviews to ensure we're meeting your goals</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">4</span>
                        <span className="text-gray-700">A non-judgmental space where all aspects of your identity are respected</span>
                      </li>
                    </ul>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <AppointmentWidget />
                      <Button asChild variant="outline" className="min-h-[44px]" aria-label="Learn more about Kevin B. Stachowiak">
                        <Link href="/about">
                          Learn More About Me
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Telehealth Services Section */}
          <div id="telehealth" className="mb-16 scroll-mt-24">
            <Card className="border-sage-200 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="order-2 lg:order-1 bg-sage-50 p-8 lg:p-10 flex flex-col justify-center">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Benefits of Telehealth Therapy:</h3>
                    <ul className="space-y-4 mb-6" role="list">
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Clock className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Convenience</span>
                          <p className="text-sm text-gray-600">No travel time, attend from anywhere with internet access</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Clock className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Comfort</span>
                          <p className="text-sm text-gray-600">Participate from the familiar environment of your own home</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Clock className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Consistency</span>
                          <p className="text-sm text-gray-600">Fewer missed appointments due to weather, illness, or transportation issues</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="bg-white p-2 rounded-full mr-3 mt-0.5">
                          <Clock className="h-5 w-5 text-sage-600" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">Accessibility</span>
                          <p className="text-sm text-gray-600">Ideal for those with mobility issues, busy schedules, or who live far from the office</p>
                        </div>
                      </li>
                    </ul>
                    
                    <div className="bg-white p-4 rounded-lg border border-sage-200">
                      <blockquote className="text-gray-700 italic">
                        "Telehealth sessions with Kevin have been just as effective as in-person therapy, but so much more convenient for my busy schedule. The quality of care hasn't changed at all."
                      </blockquote>
                      <cite className="text-right text-gray-600 mt-2 block">— Telehealth client</cite>
                    </div>
                  </div>
                  
                  <div className="order-1 lg:order-2 p-8 lg:p-10">
                    <div className="flex items-start mb-6">
                      <div className="bg-sage-100 p-3 rounded-full mr-4">
                        <Clock className="h-8 w-8 text-sage-600" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Telehealth Services</h2>
                        <p className="text-sage-600 font-medium">Quality care from the comfort of your home</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4">
                      Telehealth therapy offers the same quality care as in-person sessions but with added convenience and flexibility. Using secure, HIPAA-compliant video conferencing, we can connect for therapy sessions regardless of your location within Michigan.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">How Telehealth Works:</h3>
                    <ul className="space-y-3 mb-6" role="list">
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">1</span>
                        <span className="text-gray-700">Schedule your appointment through our secure client portal</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">2</span>
                        <span className="text-gray-700">Receive a link to join your private, secure video session</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">3</span>
                        <span className="text-gray-700">Connect using your computer, tablet, or smartphone</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm font-medium" aria-hidden="true">4</span>
                        <span className="text-gray-700">Engage in therapy just as you would in person, with the same quality of care</span>
                      </li>
                    </ul>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <AppointmentWidget />
                      <Button asChild variant="outline" className="min-h-[44px]" aria-label="View telehealth frequently asked questions">
                        <Link href="/faq">
                          Telehealth FAQs
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Specialized Services Section */}
          <div id="specialized" className="mb-16 scroll-mt-24">
            <Card className="border-sage-200 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-8 lg:p-10">
                    <div className="flex items-start mb-6">
                      <div className="bg-sage-100 p-3 rounded-full mr-4">
                        <Heart className="h-8 w-8 text-sage-600" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Specialized Services</h2>
                        <p className="text-sage-600 font-medium">Tailored approaches for specific needs</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4">
                      In addition to my core services, I offer specialized therapeutic approaches to address specific needs and populations. These services draw on my additional training and experience in these areas to provide targeted support.
                    </p>
                    
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">Gender-Affirming Care</h3>
                      <p className="text-gray-700 mb-4">
                        I provide a safe, affirming space for LGBTQ+ individuals, with specific expertise in supporting those exploring gender identity or navigating gender transition. Services include:
                      </p>
                      <ul className="space-y-2 mb-4" role="list">
                        <li className="flex items-start">
                          <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm" aria-hidden="true">•</span>
                          <span className="text-gray-700">Supportive therapy throughout gender exploration and transition</span>
                        </li>
                        <li className="flex items-start">
                          <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm" aria-hidden="true">•</span>
                          <span className="text-gray-700">Letters for gender-affirming medical care when appropriate</span>
                        </li>
                        <li className="flex items-start">
                          <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm" aria-hidden="true">•</span>
                          <span className="text-gray-700">Assistance navigating family, social, and workplace transitions</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">Trauma-Informed Therapy</h3>
                      <p className="text-gray-700 mb-4">
                        I use a trauma-informed approach that recognizes the widespread impact of trauma and understands potential paths for recovery. This includes:
                      </p>
                      <ul className="space-y-2" role="list">
                        <li className="flex items-start">
                          <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm" aria-hidden="true">•</span>
                          <span className="text-gray-700">Creating a safe, trustworthy therapeutic environment</span>
                        </li>
                        <li className="flex items-start">
                          <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm" aria-hidden="true">•</span>
                          <span className="text-gray-700">Empowerment-focused approaches that restore a sense of control</span>
                        </li>
                        <li className="flex items-start">
                          <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm" aria-hidden="true">•</span>
                          <span className="text-gray-700">Recognition of cultural, historical, and gender issues in trauma</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <AppointmentWidget />
                      <Button asChild variant="outline" className="min-h-[44px]" aria-label="Contact about specialized services">
                        <Link href="/#contact">
                          Ask About Specialized Services
                        </Link>
                      </Button>
                    </div>
                  </div>
                  
                  <div className="bg-sage-50 p-8 lg:p-10 flex flex-col justify-center">
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">Grief and Loss Counseling</h3>
                      <p className="text-gray-700 mb-4">
                        Grief is a natural response to loss, but it can sometimes feel overwhelming. I provide compassionate support for those experiencing:
                      </p>
                      <ul className="space-y-2" role="list">
                        <li className="flex items-start">
                          <span className="bg-white p-2 rounded-full mr-3 mt-0.5">
                            <Heart className="h-5 w-5 text-sage-600" aria-hidden="true" />
                          </span>
                          <span className="text-gray-700">Loss of loved ones</span>
                        </li>
                        <li className="flex items-start">
                          <span className="bg-white p-2 rounded-full mr-3 mt-0.5">
                            <Heart className="h-5 w-5 text-sage-600" aria-hidden="true" />
                          </span>
                          <span className="text-gray-700">Major life transitions and changes</span>
                        </li>
                        <li className="flex items-start">
                          <span className="bg-white p-2 rounded-full mr-3 mt-0.5">
                            <Heart className="h-5 w-5 text-sage-600" aria-hidden="true" />
                          </span>
                          <span className="text-gray-700">Anticipatory grief</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">Referrals for Specialized Treatment</h3>
                      <p className="text-gray-700 mb-4">
                        While I focus my practice on the methods where I have the most expertise, I maintain a network of trusted colleagues for specialized treatments:
                      </p>
                      <div className="bg-white p-4 rounded-lg border border-sage-200 mb-4">
                        <div className="flex items-start">
                          <AlertCircle className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                          <div>
                            <p className="text-gray-700 text-sm">
                              For specialized treatments like EMDR and DBT, I can provide thoughtful referrals to ensure you receive the most appropriate care for your specific needs.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border border-sage-200">
                      <blockquote className="text-gray-700 italic">
                        "As a transgender person, finding a therapist who truly understood gender identity issues was crucial. Kevin provided the affirming care I needed during my transition, including helping me navigate the medical system."
                      </blockquote>
                      <cite className="text-right text-gray-600 mt-2 block">— LGBTQ+ client</cite>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="bg-sage-50 p-8 rounded-lg max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Begin Your Healing Journey?</h3>
            <p className="text-gray-600 mb-6">
              Taking the first step toward better mental health is a sign of strength. I'm here to support you with compassionate, evidence-based care tailored to your unique needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-sage-600 hover:bg-sage-700 h-11 min-w-[180px] min-h-[44px]" aria-label="Contact Kevin B. Stachowiak for therapy services">
                <Link href="/#contact">
                  Contact Me
                </Link>
              </Button>
            </div>
          </div>
          
          {/* E-E-A-T Authority Footer */}
          <div className="mt-12 pt-8 border-t border-sage-200 text-center">
            <p className="text-sm text-gray-600">
              <strong>Reviewed by Kevin B. Stachowiak, MSW, LMSW</strong><br />
              Licensed Masters Social Worker | A Healthier You Counseling Center, PLLC<br />
              10751 S Saginaw St, Suite L, Grand Blanc, MI 48439 | (866) 227-2708
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
