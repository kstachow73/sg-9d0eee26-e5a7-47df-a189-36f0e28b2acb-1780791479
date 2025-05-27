
"use client";

import { useEffect, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";

interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  h2: string[];
  h3: string[];
  searchIntent: "informational" | "navigational" | "transactional" | "commercial";
  voiceSearchPhrases: string[];
  localKeywords: string[];
  serviceCluster: string[];
}

interface AdvancedSEOOptimizerProps {
  pageData: SEOData;
  location?: {
    city: string;
    state: string;
    zipCode: string;
  };
}

export default function AdvancedSEOOptimizer({ pageData, location }: AdvancedSEOOptimizerProps) {
  const router = useRouter();
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, [router.asPath]);

  const generateVoiceSearchSchema = () => {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: pageData.voiceSearchPhrases.map((phrase, index) => ({
        "@type": "Question",
        name: phrase,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Professional ${pageData.serviceCluster[index % pageData.serviceCluster.length]} services in ${location?.city}, ${location?.state}.`
        }
      }))
    };
  };

  const generateLocalBusinessSchema = () => {
    if (!location) return null;

    return {
      "@context": "https://schema.org",
      "@type": "PsychologicalService",
      name: "A Healthier You Counseling Center",
      description: pageData.description,
      url: currentUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: "10751 S. Saginaw Street, Suite L",
        addressLocality: location.city,
        addressRegion: location.state,
        postalCode: location.zipCode,
        addressCountry: "US"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "42.927563",
        longitude: "-83.628977"
      },
      telephone: "+18662272708",
      email: "help@ahycc.com",
      openingHours: [
        "Mo 09:00-17:00",
        "Tu 09:00-17:00", 
        "We 09:00-17:00",
        "Th 09:00-17:00",
        "Fr 09:00-17:00"
      ],
      serviceType: pageData.serviceCluster,
      areaServed: {
        "@type": "City",
        name: location.city,
        containedInPlace: {
          "@type": "State",
          name: location.state
        }
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Mental Health Services",
        itemListElement: pageData.serviceCluster.map((service, index) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service,
            description: `Professional ${service.toLowerCase()} therapy services`
          }
        }))
      }
    };
  };

  const generateHreflangTags = () => {
    const baseUrl = currentUrl.split('?')[0];
    return [
      { hreflang: "en-US", href: baseUrl },
      { hreflang: "en", href: baseUrl },
      { hreflang: "x-default", href: baseUrl }
    ];
  };

  const optimizedTitle = `${pageData.title} | ${location?.city}, ${location?.state} | A Healthier You Counseling`;
  const optimizedDescription = `${pageData.description} Located in ${location?.city}, ${location?.state}. ${pageData.voiceSearchPhrases[0] || "Professional mental health services"}`;

  return (
    <Head>
      <title>{optimizedTitle}</title>
      <meta name="description" content={optimizedDescription} />
      <meta name="keywords" content={[...pageData.keywords, ...pageData.localKeywords].join(", ")} />
      
      {/* Voice Search Optimization */}
      <meta name="voice-search-phrases" content={pageData.voiceSearchPhrases.join(", ")} />
      <meta name="search-intent" content={pageData.searchIntent} />
      
      {/* Local SEO */}
      <meta name="geo.region" content={`US-${location?.state}`} />
      <meta name="geo.placename" content={location?.city} />
      <meta name="geo.position" content="42.927563;-83.628977" />
      <meta name="ICBM" content="42.927563, -83.628977" />
      
      {/* Hreflang Tags */}
      {generateHreflangTags().map((tag, index) => (
        <link key={index} rel="alternate" hrefLang={tag.hreflang} href={tag.href} />
      ))}
      
      {/* Enhanced Open Graph */}
      <meta property="og:title" content={optimizedTitle} />
      <meta property="og:description" content={optimizedDescription} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content="A Healthier You Counseling Center" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={optimizedTitle} />
      <meta name="twitter:description" content={optimizedDescription} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={currentUrl} />
      
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateVoiceSearchSchema())
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateLocalBusinessSchema())
        }}
      />
      
      {/* Preconnect for Performance */}
      <link rel="preconnect" href="https://maps.googleapis.com" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />
    </Head>
  );
}
