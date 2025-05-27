
import React from "react";
import Head from "next/head";
import { siteConfig } from "@/config/siteConfig";

interface SchemaMarkupProps {
  type: "LocalBusiness" | "WebSite" | "Person" | "Article" | "FAQPage" | "Service" | "MedicalOrganization" | "HealthAndBeautyBusiness";
  data: any;
}

/**
 * Enhanced schema markup component for improved SEO
 * 
 * @param type - Schema.org type
 * @param data - Schema data to be enhanced
 */
export default function EnhancedSchemaMarkup({ type, data }: SchemaMarkupProps) {
  // Base schema with @context
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": type
  };

  // Merge base schema with provided data
  const schema = { ...baseSchema, ...data };

  // Add additional context based on schema type
  const enhancedSchema = enhanceSchemaByType(schema, type);

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(enhancedSchema)
        }}
      />
    </Head>
  );
}

function enhanceSchemaByType(schema: any, type: string) {
  switch (type) {
    case "LocalBusiness":
      return enhanceLocalBusinessSchema(schema);
    case "WebSite":
      return enhanceWebsiteSchema(schema);
    case "Person":
      return enhancePersonSchema(schema);
    case "Article":
      return enhanceArticleSchema(schema);
    case "FAQPage":
      return enhanceFAQPageSchema(schema);
    case "Service":
      return enhanceServiceSchema(schema);
    case "MedicalOrganization":
    case "HealthAndBeautyBusiness":
      return enhanceHealthcareSchema(schema);
    default:
      return schema;
  }
}

function enhanceLocalBusinessSchema(schema: any) {
  // Add default values if not provided
  return {
    ...schema,
    "@type": schema["@type"] || "LocalBusiness",
    // Add subtype for more specific categorization
    additionalType: schema.additionalType || "MentalHealthService",
    // Add business hours if not provided
    openingHoursSpecification: schema.openingHoursSpecification || [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00"
      }
    ],
    // Add payment accepted methods if not provided
    paymentAccepted: schema.paymentAccepted || "Credit Card, Insurance",
    // Add price range if not provided
    priceRange: schema.priceRange || "$$",
    // Add service area if not provided
    serviceArea: schema.serviceArea || {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: schema.geo?.latitude || "42.927563",
        longitude: schema.geo?.longitude || "-83.628977"
      },
      geoRadius: "50000" // 50km radius
    },
    // Add accessibility features
    accessibilityFeature: schema.accessibilityFeature || [
      "wheelchairAccessible",
      "handicapAccessible",
      "audioDescription",
      "highContrastDisplay"
    ],
    // Add accessibility hazards
    accessibilityHazard: schema.accessibilityHazard || [
      "noFlashingHazard",
      "noMotionSimulationHazard",
      "noSoundHazard"
    ],
    // Add public transport accessibility
    publicAccess: schema.publicAccess || true,
    isAccessibleForFree: schema.isAccessibleForFree || true
  };
}

function enhanceWebsiteSchema(schema: any) {
  return {
    ...schema,
    "@type": schema["@type"] || "WebSite",
    // Add publisher if not provided
    publisher: schema.publisher || {
      "@type": "Organization",
      name: siteConfig.siteName,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/logo.png`
      }
    },
    // Add language if not provided
    inLanguage: schema.inLanguage || "en-US",
    // Add copyright year if not provided
    copyrightYear: schema.copyrightYear || new Date().getFullYear(),
    // Add license if not provided
    license: schema.license || `${siteConfig.siteUrl}/terms-of-service`,
    // Add accessibility
    accessibilityAPI: schema.accessibilityAPI || "ARIA",
    accessibilityControl: schema.accessibilityControl || ["fullKeyboardControl", "fullMouseControl", "fullTouchControl"],
    accessibilityFeature: schema.accessibilityFeature || ["highContrast", "largePrint", "readingOrder", "structuralNavigation", "tableOfContents"],
    accessibilityHazard: schema.accessibilityHazard || ["noFlashingHazard", "noMotionSimulationHazard", "noSoundHazard"]
  };
}

function enhancePersonSchema(schema: any) {
  return {
    ...schema,
    "@type": schema["@type"] || "Person",
    // Add gender if not provided (only if appropriate and with consent)
    gender: schema.gender || "Prefer not to say",
    // Add nationality if not provided (only if appropriate and with consent)
    nationality: schema.nationality || "US",
    // Add alumni of if not provided
    alumniOf: schema.alumniOf || [
      {
        "@type": "CollegeOrUniversity",
        name: "University of Michigan",
        sameAs: "https://www.umich.edu/"
      }
    ],
    // Add same as links if not provided
    sameAs: schema.sameAs || [
      "https://www.psychologytoday.com/profile/",
      "https://www.therapyden.com/therapist/"
    ],
    // Add accessibility service
    accessibilityControl: schema.accessibilityControl || ["fullKeyboardControl", "fullMouseControl", "fullTouchControl"],
    accessibilityFeature: schema.accessibilityFeature || ["highContrast", "largePrint"]
  };
}

function enhanceArticleSchema(schema: any) {
  // Ensure required fields are present
  if (!schema.headline) {
    schema.headline = "Article Title";
  }
  
  if (!schema.author) {
    schema.author = {
      "@type": "Person",
      name: "Kevin B. Stachowiak",
      jobTitle: "Licensed Masters Social Worker (LMSW)"
    };
  }
  
  if (!schema.publisher) {
    schema.publisher = {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/logo.png`
      }
    };
  }
  
  if (!schema.datePublished) {
    schema.datePublished = new Date().toISOString();
  }
  
  if (!schema.dateModified) {
    schema.dateModified = new Date().toISOString();
  }
  
  if (!schema.image) {
    schema.image = `${siteConfig.siteUrl}/og-image.jpg`;
  }
  
  return {
    ...schema,
    "@type": schema["@type"] || "Article",
    // Add article section if not provided
    articleSection: schema.articleSection || "Mental Health",
    // Add word count if not provided
    wordCount: schema.wordCount || "1000",
    // Add main entity of page if not provided
    mainEntityOfPage: schema.mainEntityOfPage || {
      "@type": "WebPage",
      "@id": schema.url || siteConfig.siteUrl
    },
    // Add accessibility features
    accessibilityFeature: schema.accessibilityFeature || ["readingOrder", "structuralNavigation", "tableOfContents", "readingOrder"],
    accessMode: schema.accessMode || ["textual", "visual"],
    accessModeSufficient: schema.accessModeSufficient || ["textual"]
  };
}

function enhanceFAQPageSchema(schema: any) {
  // Ensure mainEntity is present and properly formatted
  if (!schema.mainEntity || !Array.isArray(schema.mainEntity)) {
    schema.mainEntity = [];
  }
  
  // Ensure each FAQ item has the correct structure
  schema.mainEntity = schema.mainEntity.map((item: any) => {
    if (!item["@type"]) {
      item["@type"] = "Question";
    }
    
    if (!item.acceptedAnswer) {
      item.acceptedAnswer = {
        "@type": "Answer",
        text: item.acceptedAnswer?.text || "Please contact us for more information."
      };
    } else if (!item.acceptedAnswer["@type"]) {
      item.acceptedAnswer = {
        "@type": "Answer",
        text: item.acceptedAnswer.text || "Please contact us for more information."
      };
    }
    
    return item;
  });
  
  return {
    ...schema,
    "@type": schema["@type"] || "FAQPage",
    // Add accessibility features
    accessibilityFeature: schema.accessibilityFeature || ["tableOfContents", "readingOrder"],
    accessMode: schema.accessMode || ["textual"]
  };
}

function enhanceServiceSchema(schema: any) {
  return {
    ...schema,
    "@type": schema["@type"] || "Service",
    // Add provider if not provided
    provider: schema.provider || {
      "@type": "LocalBusiness",
      name: "A Healthier You Counseling Center",
      address: {
        "@type": "PostalAddress",
        streetAddress: "10751 S. Saginaw Street, Suite L",
        addressLocality: "Grand Blanc",
        addressRegion: "MI",
        postalCode: "48439",
        addressCountry: "US"
      }
    },
    // Add service area if not provided
    areaServed: schema.areaServed || {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: "42.927563",
        longitude: "-83.628977"
      },
      geoRadius: "50000" // 50km radius
    },
    // Add service type if not provided
    serviceType: schema.serviceType || "Mental Health Therapy",
    // Add accessibility features
    accessibilityFeature: schema.accessibilityFeature || ["highContrast", "largePrint", "readingOrder"],
    // Add offers if not provided
    offers: schema.offers || {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      price: "0",
      priceCurrency: "USD",
      validFrom: new Date().toISOString().split('T')[0],
      url: `${siteConfig.siteUrl}/services`
    }
  };
}

function enhanceHealthcareSchema(schema: any) {
  return {
    ...schema,
    "@type": schema["@type"] || "MedicalOrganization",
    // Add medical specialty if not provided
    medicalSpecialty: schema.medicalSpecialty || [
      "Psychiatry",
      "Psychology",
      "Mental Health"
    ],
    // Add available service if not provided
    availableService: schema.availableService || [
      {
        "@type": "MedicalTherapy",
        name: "Cognitive Behavioral Therapy",
        description: "Evidence-based approach to treating depression and anxiety"
      },
      {
        "@type": "MedicalTherapy",
        name: "LGBTQ+ Affirming Care",
        description: "Supportive therapy for LGBTQ+ individuals"
      }
    ],
    // Add health insurance accepted if not provided
    healthInsuranceAccepted: schema.healthInsuranceAccepted || [
      "Blue Cross Blue Shield",
      "Aetna",
      "Cigna",
      "United Healthcare",
      "Medicare",
      "Medicaid"
    ],
    // Add accessibility features
    accessibilityFeature: schema.accessibilityFeature || [
      "wheelchairAccessible",
      "handicapAccessible",
      "audioDescription",
      "highContrastDisplay"
    ],
    // Add telehealth information
    hasTeleHealthService: schema.hasTeleHealthService || true,
    // Add accreditation
    accreditation: schema.accreditation || [
      {
        "@type": "Credential",
        name: "Licensed by the State of Michigan",
        recognizedBy: {
          "@type": "Organization",
          name: "Michigan Department of Licensing and Regulatory Affairs"
        }
      }
    ]
  };
}
