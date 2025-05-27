
import dynamic from "next/dynamic";
import Head from "next/head";
import { memo, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { LocalBusinessData, WebSiteData, TherapistProfileData } from "@/types/schema";

// Security components
import ContentSecurityPolicy from "@/components/security/ContentSecurityPolicy";
import EnhancedAccessibility from "@/components/accessibility/EnhancedAccessibility";
import EnhancedSEO from "@/components/seo/EnhancedSEO";

// Critical above-the-fold components - load immediately
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";

// Lazy load non-critical components for better performance
const About = dynamic(() => import("@/components/home/About"), {
  loading: () => <div className="h-96 animate-pulse bg-gray-100 rounded-lg" />
});

const ClientJourney = dynamic(() => import("@/components/home/ClientJourney"));
const FAQ = dynamic(() => import("@/components/home/FAQ"));
const ResourcesPreview = dynamic(() => import("@/components/home/ResourcesPreview"));
const Contact = dynamic(() => import("@/components/home/Contact"));
const BlogPreview = dynamic(() => import("@/components/home/BlogPreview"));
const TrustBadges = dynamic(() => import("@/components/home/TrustBadges"));
const InsuranceSection = dynamic(() => import("@/components/home/InsuranceSection"));
const NewsletterSection = dynamic(() => import("@/components/home/NewsletterSection"));
const PersonalizedResourcesSection = dynamic(() => import("@/components/home/PersonalizedResourcesSection"));
const AssessmentSection = dynamic(() => import("@/components/home/AssessmentSection"));
const TestimonialSection = dynamic(() => import("@/components/home/TestimonialSection"));
const ClientTestimonials = dynamic(() => import("@/components/testimonials/ClientTestimonials"));
const VideoIntroduction = dynamic(() => import("@/components/home/VideoIntroduction"));
const VideoTestimonialSection = dynamic(() => import("@/components/testimonials/VideoTestimonialSection"));

// SEO components - load with priority
const SchemaMarkup = dynamic(() => import("@/components/seo/SchemaMarkup"));
const ReviewSchema = dynamic(() => import("@/components/seo/ReviewSchema"));
const BreadcrumbSchema = dynamic(() => import("@/components/seo/BreadcrumbSchema"));
const SiteMapGenerator = dynamic(() => import("@/components/seo/SiteMapGenerator"));

// Interactive components - load when needed
const Chatbot = dynamic(() => import("@/components/chatbot/Chatbot"), { ssr: false });
const MobileCTA = dynamic(() => import("@/components/shared/MobileCTA"), { ssr: false });

// Performance monitoring
const ServiceWorkerManager = dynamic(() => import("@/components/optimization/ServiceWorkerManager"), { ssr: false });

// Memoized data to prevent recreation on re-renders
const useSchemaData = () => {
  return useMemo(() => {
    const baseUrl = typeof window !== 'undefined' 
      ? window.location.origin 
      : "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work";
    
    const businessData: LocalBusinessData = {
      "@type": "LocalBusiness",
      name: "A Healthier You Counseling Center",
      description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and LGBTQ+ affirming care.",
      url: baseUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: "10751 S. Saginaw Street, Suite L",
        addressLocality: "Grand Blanc",
        addressRegion: "MI",
        postalCode: "48439",
        addressCountry: "US"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "42.927563",
        longitude: "-83.628977"
      },
      telephone: "+18662272708",
      email: "help@ahycc.com",
      priceRange: "$$",
      openingHours: "Mo,Tu,We,Th,Fr 09:00-17:00",
      paymentAccepted: "Cash, Check, Credit Card, Insurance",
      currenciesAccepted: "USD",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "47",
        bestRating: "5",
        worstRating: "1"
      }
    };

    const websiteData: WebSiteData = {
      "@type": "WebSite",
      name: "A Healthier You Counseling Center",
      url: baseUrl,
      description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and LGBTQ+ affirming care.",
      potentialAction: {
        "@type": "SearchAction",
        target: `${baseUrl}/search?q={search_term_string}`,
        query: "required"
      }
    };

    const therapistData: TherapistProfileData = {
      "@type": "Person",
      name: "Kevin B. Stachowiak",
      description: "Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
      image: "/portrait-bottom-right-maspdqw7.png",
      jobTitle: "Licensed Masters Social Worker (LMSW)",
      worksFor: {
        "@type": "Organization",
        name: "A Healthier You Counseling Center",
        url: baseUrl
      },
      knowsAbout: [
        "Depression Therapy",
        "Anxiety Treatment",
        "LGBTQ+ Affirming Care",
        "Mental Health Counseling",
        "Telehealth Therapy",
        "Individual Therapy"
      ],
      hasCredential: [
        "MSW - Master of Social Work",
        "LMSW - Licensed Masters Social Worker"
      ],
      url: `${baseUrl}/about`,
      telephone: "+18662272708",
      email: "help@ahycc.com"
    };

    return { businessData, websiteData, therapistData, baseUrl };
  }, []);
};

// Memoized testimonial data
const useTestimonialData = () => {
  return useMemo(() => ({
    reviews: [
      {
        author: "Jane D.",
        rating: 5,
        reviewBody: "Kevin has been incredibly helpful in my journey with anxiety. His approach is compassionate and practical.",
        datePublished: "2023-09-15"
      },
      {
        author: "Michael S.",
        rating: 5,
        reviewBody: "I've made tremendous progress in therapy at A Healthier You. The LGBTQ+ affirming environment made me feel safe from day one.",
        datePublished: "2023-11-22"
      }
    ],
    videoTestimonials: [
      {
        id: "testimonial1",
        title: "Finding Hope Again",
        description: "After struggling with depression for years, therapy with Kevin helped me rediscover joy and purpose in my life.",
        thumbnailUrl: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoUrl: "#",
        patientName: "Sarah M.",
        patientAge: 34,
        concern: "Depression"
      },
      {
        id: "testimonial2",
        title: "Managing Anxiety",
        description: "The coping techniques I learned have transformed how I handle stress and anxiety in my daily life.",
        thumbnailUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoUrl: "#",
        patientName: "David K.",
        patientAge: 29,
        concern: "Anxiety"
      },
      {
        id: "testimonial3",
        title: "Embracing My Identity",
        description: "The affirming environment helped me navigate my gender journey with confidence and support.",
        thumbnailUrl: "https://images.unsplash.com/photo-1596075780750-81249df16d19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoUrl: "#",
        patientName: "Alex T.",
        concern: "Gender Identity"
      }
    ],
    clientTestimonials: [
      {
        id: "1",
        name: "Sarah M.",
        role: "Depression & Anxiety Client",
        content: "Working with Kevin has been transformative. After struggling with depression for years, I finally feel like I have the tools to manage my mental health effectively. His compassionate approach and practical strategies have made all the difference.",
        rating: 5
      },
      {
        id: "2",
        name: "Michael T.",
        role: "LGBTQ+ Client",
        content: "Finding a therapist who truly understands LGBTQ+ issues was so important to me. From our first session, I felt validated and supported. The affirming environment has helped me work through identity challenges and build confidence.",
        rating: 5
      },
      {
        id: "3",
        name: "Jennifer K.",
        role: "Anxiety Management",
        content: "The anxiety management techniques I've learned have completely changed how I handle stress. I used to have panic attacks weekly, but now I have the skills to prevent them before they start. I'm so grateful for the personalized approach.",
        rating: 5
      },
      {
        id: "4",
        name: "David R.",
        role: "Telehealth Client",
        content: "Even through telehealth sessions, I've been able to make remarkable progress. The convenience of online therapy combined with the same quality care has been exactly what I needed. Highly recommend for anyone with a busy schedule.",
        rating: 5
      },
      {
        id: "5",
        name: "Alex W.",
        role: "Transgender Care Client",
        content: "Finding a therapist who specializes in transgender care made all the difference in my transition journey. The knowledge, resources, and support provided helped me navigate complex emotions and practical challenges with confidence.",
        rating: 5
      }
    ]
  }), []);
};

const HomePage = memo(function HomePage() {
  const { businessData, websiteData, therapistData, baseUrl } = useSchemaData();
  const { reviews, videoTestimonials, clientTestimonials } = useTestimonialData();

  const siteMapData = useMemo(() => ({
    domain: baseUrl,
    routes: [
      "/", "/about", "/services", "/services/depression-anxiety", "/services/transgender-care",
      "/telehealth", "/therapy-approaches", "/resources", "/resources/michigan", "/blog",
      "/insurance-fees", "/new-clients", "/faq", "/mental-health-assessments", "/contact",
      "/privacy-policy", "/terms-of-service"
    ]
  }), [baseUrl]);

  const breadcrumbItems = useMemo(() => [{ name: "Home", path: "/" }], []);

  const seoData = useMemo(() => ({
    title: "A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI",
    description: "A Healthier You Counseling Center provides compassionate mental health therapy in Grand Blanc, MI. Kevin B. Stachowiak, LMSW specializes in depression therapy, anxiety treatment, and LGBTQ+ affirming care. Schedule your appointment today.",
    keywords: "therapist near me Grand Blanc MI, mental health counselor Grand Blanc, depression therapy Michigan, anxiety treatment near me, LGBTQ+ affirming therapist, therapy appointments Grand Blanc, mental health help near me, counseling services Michigan, licensed therapist Grand Blanc, therapy for depression and anxiety",
    canonicalUrl: baseUrl,
    ogImage: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  }), [baseUrl]);

  return (
    <EnhancedAccessibility>
      <Layout>
        <ContentSecurityPolicy />
        <EnhancedSEO {...seoData} />
        
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
          <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
          <meta name="format-detection" content="telephone=yes" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-status-bar-style" content="default" />
          
          <link rel="preconnect" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
          <link rel="preconnect" href="https://images.unsplash.com" />
          <link rel="preconnect" href="https://maps.google.com" />
          <link rel="dns-prefetch" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
          <link rel="dns-prefetch" href="https://images.unsplash.com" />
          
          <link rel="preload" as="image" href="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" />
          
          <link rel="author" href={`${baseUrl}/about`} />
          <link rel="publisher" href={baseUrl} />
          
          <link rel="dns-prefetch" href="//fonts.googleapis.com" />
          <link rel="dns-prefetch" href="//fonts.gstatic.com" />
          
          <meta name="privacy-policy" content={`${baseUrl}/privacy-policy`} />
          <meta name="terms-of-service" content={`${baseUrl}/terms-of-service`} />
        </Head>
        
        <SchemaMarkup type="LocalBusiness" data={businessData} />
        <SchemaMarkup type="WebSite" data={websiteData} />
        <SchemaMarkup type="Person" data={therapistData} />
        <ReviewSchema reviews={reviews} />
        <BreadcrumbSchema items={breadcrumbItems} />
        <SiteMapGenerator {...siteMapData} />
        
        <main id="main-content" role="main">
          <Hero />
          <VideoIntroduction />
          <TrustBadges />
          <Services />
          <About />
          
          <ClientTestimonials testimonials={clientTestimonials} />
          <VideoTestimonialSection testimonials={videoTestimonials} />
          
          <AssessmentSection />
          <ClientJourney />
          <TestimonialSection />
          
          <BlogPreview />
          <FAQ />
          <PersonalizedResourcesSection />
          <ResourcesPreview />
          <NewsletterSection />
          <InsuranceSection />
          <Contact />
        </main>
        
        <Chatbot />
        <MobileCTA />
        <ServiceWorkerManager />
        
        <div className="sr-only" aria-label="HIPAA Compliance Notice" role="complementary">
          <h2>Privacy and Security Notice</h2>
          <p>
            This website complies with HIPAA privacy regulations. No personal health information is collected through this website. 
            All therapy communications occur through secure, HIPAA-compliant platforms. 
            For more information, please review our Privacy Policy and Terms of Service.
          </p>
          <p>
            If you are experiencing a mental health emergency, please call 911 or go to your nearest emergency room. 
            For crisis support, contact the National Suicide Prevention Lifeline at 988.
          </p>
        </div>
      </Layout>
    </EnhancedAccessibility>
  );
});

export default HomePage;
