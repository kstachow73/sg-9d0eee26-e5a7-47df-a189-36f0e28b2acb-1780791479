
import { validateEmail, validatePhoneNumber } from "@/lib/validation";

interface TherapistInfo {
  name: string;
  credentials: string[];
  title: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  specialties: string[];
  education: string[];
  licenses: string[];
  acceptedInsurance: string[];
  bio: string;
  profileImage: string;
}

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateTherapistInfo(info: TherapistInfo): ValidationResult {
  const errors: Record<string, string> = {};
  
  // Required fields
  if (!info.name || info.name.trim() === "") {
    errors.name = "Therapist name is required";
  }
  
  if (!info.title || info.title.trim() === "") {
    errors.title = "Professional title is required";
  }
  
  if (!info.email || !validateEmail(info.email)) {
    errors.email = "Valid email address is required";
  }
  
  if (!info.phone || !validatePhoneNumber(info.phone)) {
    errors.phone = "Valid phone number is required";
  }
  
  // Address validation
  if (!info.address.street || info.address.street.trim() === "") {
    errors["address.street"] = "Street address is required";
  }
  
  if (!info.address.city || info.address.city.trim() === "") {
    errors["address.city"] = "City is required";
  }
  
  if (!info.address.state || info.address.state.trim() === "") {
    errors["address.state"] = "State is required";
  }
  
  if (!info.address.zip || !/^\d{5}(-\d{4})?$/.test(info.address.zip)) {
    errors["address.zip"] = "Valid ZIP code is required";
  }
  
  // Array fields should have at least one item
  if (!info.credentials || info.credentials.length === 0) {
    errors.credentials = "At least one credential is required";
  }
  
  if (!info.specialties || info.specialties.length === 0) {
    errors.specialties = "At least one specialty is required";
  }
  
  if (!info.education || info.education.length === 0) {
    errors.education = "Education information is required";
  }
  
  if (!info.licenses || info.licenses.length === 0) {
    errors.licenses = "License information is required";
  }
  
  // Bio should have a minimum length
  if (!info.bio || info.bio.length < 100) {
    errors.bio = "Bio should be at least 100 characters";
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

const therapistValidation = {
  validateTherapistInfo
};

export default therapistValidation;
