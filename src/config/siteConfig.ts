
/**
 * Site configuration settings
 * 
 * This file contains centralized configuration for the entire website.
 * Update these values to match your specific site requirements.
 */

export const siteConfig = {
  // Basic site information
  name: "A Healthier You Counseling Center",
  description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and other mental health concerns.",
  url: "https://ahycc.com",
  ogImage: "/og-image.jpg",
  
  // Extended site information for SEO
  siteName: "A Healthier You Counseling Center",
  siteUrl: "https://ahycc.com",
  defaultTitle: "A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI",
  defaultDescription: "Compassionate mental health therapy specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
  defaultKeywords: [
    "therapy",
    "mental health",
    "counseling",
    "depression",
    "anxiety",
    "Grand Blanc",
    "Michigan",
    "LGBTQ affirming",
    "telehealth"
  ],
  
  // Contact information
  contact: {
    address: {
      street: "10751 S. Saginaw Street, Suite L",
      city: "Grand Blanc",
      state: "MI",
      zip: "48439",
      country: "US"
    },
    phone: {
      display: "(866) 227-2708",
      value: "+18662272708",
      local: {
        display: "(866) 227-2708",
        value: "+18662272708"
      }
    },
    fax: {
      display: "(810) 771-7047",
      value: "+18107717047"
    },
    email: "help@ahycc.com",
    hours: {
      monday: "9:00 AM - 5:00 PM",
      tuesday: "9:00 AM - 5:00 PM",
      wednesday: "9:00 AM - 5:00 PM",
      thursday: "9:00 AM - 5:00 PM",
      friday: "9:00 AM - 5:00 PM",
      saturday: "Closed",
      sunday: "Closed"
    },
    location: {
      latitude: "42.927563",
      longitude: "-83.628977"
    }
  },
  
  // Services offered
  services: {
    primary: [
      {
        id: "depression-anxiety",
        name: "Depression & Anxiety Therapy",
        description: "Evidence-based treatment for depression, anxiety, and mood disorders.",
        url: "/services/depression-anxiety"
      },
      {
        id: "lgbtq",
        name: "LGBTQ+ Affirming Care",
        description: "Supportive therapy for LGBTQ+ individuals in a safe, affirming environment.",
        url: "/services/transgender-care"
      },
      {
        id: "telehealth",
        name: "Telehealth Services",
        description: "Convenient online therapy sessions from the comfort of your home.",
        url: "/telehealth"
      }
    ],
    additional: [
      "Stress Management",
      "Grief & Loss",
      "Life Transitions",
      "Relationship Issues",
      "Self-Esteem",
      "Trauma Recovery"
    ]
  },
  
  // Therapist information
  therapist: {
    name: "Kevin B. Stachowiak",
    credentials: "LMSW",
    title: "Licensed Masters Social Worker",
    bio: "Kevin is a Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care. With over 10 years of experience, he provides compassionate, evidence-based therapy to help clients overcome challenges and improve their mental wellbeing.",
    education: [
      {
        degree: "Master of Social Work",
        institution: "University of Michigan",
        year: "2010"
      },
      {
        degree: "Bachelor of Science in Psychology",
        institution: "Michigan State University",
        year: "2008"
      }
    ],
    licenses: [
      {
        name: "Licensed Masters Social Worker",
        state: "Michigan",
        number: "6801123456",
        year: "2012"
      }
    ],
    specialties: [
      "Depression",
      "Anxiety",
      "LGBTQ+ Issues",
      "Trauma",
      "Grief & Loss"
    ],
    approaches: [
      "Cognitive Behavioral Therapy (CBT)",
      "Acceptance and Commitment Therapy (ACT)",
      "Mindfulness-Based Cognitive Therapy",
      "Solution-Focused Brief Therapy",
      "Trauma-Informed Care"
    ]
  },
  
  // Social media profiles
  social: {
    facebook: "https://facebook.com/ahealthieryoucounselingcenter",
    instagram: "https://instagram.com/ahealthieryou_therapy",
    twitter: "https://twitter.com/ahycc_therapy",
    linkedin: "https://linkedin.com/company/a-healthier-you-counseling-center",
    youtube: "https://youtube.com/channel/ahealthieryou"
  },
  
  // Professional profiles
  profiles: {
    psychologyToday: "https://www.psychologytoday.com/profile/1234567",
    therapyDen: "https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi",
    goodTherapy: "https://www.goodtherapy.org/therapists/profile/kevin-stachowiak",
    monarch: "https://www.monarchtherapy.com/therapist/kevin-stachowiak"
  },
  
  // Insurance information
  insurance: {
    accepted: [
      "Blue Cross Blue Shield",
      "Blue Care Network",
      "Aetna",
      "Cigna",
      "United Healthcare",
      "Medicare",
      "Medicaid",
      "Priority Health"
    ],
    verificationUrl: "https://ahealthieryoucounselingcenter.clientsecure.me"
  },
  
  // Appointment scheduling
  scheduling: {
    newClients: "https://ahealthieryoucounselingcenter.clientsecure.me",
    existingClients: "https://ahealthieryoucounselingcenter.clientsecure.me/client-portal",
    phone: "(866) 227-2708"
  },
  
  // Legal information
  legal: {
    privacyPolicy: "/privacy-policy",
    termsOfService: "/terms-of-service",
    hipaaNotice: "/hipaa-notice",
    copyright: `© ${new Date().getFullYear()} A Healthier You Counseling Center. All rights reserved.`
  }
};

export type Config = typeof siteConfig;
