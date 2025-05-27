
/**
 * THERAPIST INFORMATION CONFIGURATION
 * 
 * This file serves as the single source of truth for all therapist information
 * across the website. Any changes to therapist details should be made here
 * and nowhere else to ensure consistency throughout the site.
 * 
 * IMPORTANT: This website is exclusively for Kevin B. Stachowiak, MSW, LMSW.
 * No other therapist information should be added to this configuration or
 * anywhere else in the codebase.
 */

export const therapistInfo = {
  // Basic Information
  name: "Kevin B. Stachowiak",
  credentials: "MSW, LMSW",
  fullTitle: "Licensed Masters Social Worker",
  shortTitle: "LMSW",
  
  // Contact Information
  email: "help@ahycc.com",
  phone: {
    tollFree: "+18662272708",
    tollFreeFormatted: "(866) 227-2708",
    local: "(810) 207-5384",
    fax: "(866) 228-0042"
  },
  
  // Practice Information
  practiceName: "A Healthier You Counseling Center",
  practiceAddress: {
    street: "10751 S. Saginaw Street, Suite L",
    city: "Grand Blanc",
    state: "MI",
    zip: "48439",
    country: "US",
    googleMapsUrl: "https://maps.google.com/?q=10751+S.+Saginaw+Street,+Suite+L,+Grand+Blanc,+MI+48439"
  },
  
  // Education & Credentials
  education: [
    {
      degree: "Master of Social Work (MSW)",
      institution: "University of Michigan",
      year: ""
    },
    {
      degree: "Bachelor of Science in Psychology",
      institution: "University of Michigan",
      year: ""
    },
    {
      credential: "Licensed Masters Social Worker (LMSW)",
      issuedBy: "State of Michigan",
      year: ""
    }
  ],
  
  // Professional Details
  specialties: [
    "Depression & Anxiety",
    "Gender-Affirming Care",
    "Life Transitions",
    "Trauma Recovery"
  ],
  
  additionalTraining: [
    "EMDR Therapy",
    "CBT Certification",
    "Mindfulness-Based Approaches",
    "Crisis Intervention"
  ],
  
  approaches: [
    {
      name: "Cognitive Behavioral Therapy (CBT)",
      description: "Helps identify and change negative thought patterns that influence emotions and behaviors."
    },
    {
      name: "Mindfulness-Based Approaches",
      description: "Techniques to develop awareness of thoughts, feelings, and sensations without judgment."
    },
    {
      name: "Solution-Focused Brief Therapy",
      description: "Focuses on solutions rather than problems, identifying what's working and building on strengths."
    },
    {
      name: "Motivational Interviewing",
      description: "Collaborative method that helps explore and resolve ambivalence about change."
    }
  ],
  
  // Online Profiles
  profiles: {
    psychologyToday: "https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/959978",
    therapyDen: "https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi",
    monarch: "https://meetmonarch.com/therapist/kevin-b-stachowiak-msw-lmsw-licensed-masters-social-worker-lmsw-grand-blanc-mi"
  },
  
  // Media
  portraitImage: "/portrait-bottom-right-maspdqw7.png",
  
  // Scheduling
  schedulingUrl: "https://ahealthieryoucounselingcenter.clientsecure.me",
  officeHours: "Monday-Friday: 9:00 AM - 5:00 PM, Saturday: By appointment, Sunday: Closed"
};

// Validation function to ensure no other therapist information is used
export function validateTherapistInfo(name: string, credentials: string): boolean {
  if (name !== therapistInfo.name) {
    console.error(`ERROR: Invalid therapist name detected. Only ${therapistInfo.name} should be used.`);
    return false;
  }
  
  if (!credentials.includes(therapistInfo.credentials)) {
    console.error(`ERROR: Invalid therapist credentials detected. Only ${therapistInfo.credentials} should be used.`);
    return false;
  }
  
  return true;
}

export default therapistInfo;
