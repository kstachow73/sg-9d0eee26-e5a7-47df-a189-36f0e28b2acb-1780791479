
import { useState, useEffect } from "react";
import therapistValidation from "@/utils/therapistValidation";

export function useTherapistInfo() {
  const [therapistInfo, setTherapistInfo] = useState({
    name: "Kevin B. Stachowiak",
    credentials: ["LMSW", "MSW"],
    title: "Licensed Masters Social Worker",
    email: "help@ahycc.com",
    phone: "(866) 227-2708",
    address: {
      street: "10751 S. Saginaw Street, Suite L",
      city: "Grand Blanc",
      state: "MI",
      zip: "48439"
    },
    specialties: [
      "Depression",
      "Anxiety",
      "LGBTQ+ Affirming Care",
      "Trauma",
      "Stress Management"
    ],
    education: [
      "Master of Social Work (MSW), University of Michigan",
      "Bachelor of Science in Psychology, Michigan State University"
    ],
    licenses: [
      "Licensed Masters Social Worker (LMSW), State of Michigan"
    ],
    acceptedInsurance: [
      "Blue Cross Blue Shield",
      "Aetna",
      "Cigna",
      "United Healthcare",
      "Medicare",
      "Medicaid",
      "Priority Health"
    ],
    bio: "I am a Licensed Masters Social Worker (LMSW) specializing in depression, anxiety, and LGBTQ+ affirming care. With over 10 years of experience, I am dedicated to helping clients navigate life's challenges and develop effective coping strategies. My approach is client-centered, compassionate, and evidence-based, drawing from cognitive-behavioral therapy, mindfulness practices, and strengths-based interventions.",
    profileImage: "/portrait-bottom-right-maspdqw7.png"
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isValid, setIsValid] = useState(true);

  useEffect(() => {
    const validationResult = therapistValidation.validateTherapistInfo(therapistInfo);
    setErrors(validationResult.errors);
    setIsValid(validationResult.isValid);
  }, [therapistInfo]);

  const updateTherapistInfo = (updates: Partial<typeof therapistInfo>) => {
    setTherapistInfo(prev => ({
      ...prev,
      ...updates
    }));
  };

  const updateAddress = (addressUpdates: Partial<typeof therapistInfo.address>) => {
    setTherapistInfo(prev => ({
      ...prev,
      address: {
        ...prev.address,
        ...addressUpdates
      }
    }));
  };

  const addSpecialty = (specialty: string) => {
    if (!therapistInfo.specialties.includes(specialty)) {
      setTherapistInfo(prev => ({
        ...prev,
        specialties: [...prev.specialties, specialty]
      }));
    }
  };

  const removeSpecialty = (specialty: string) => {
    setTherapistInfo(prev => ({
      ...prev,
      specialties: prev.specialties.filter(s => s !== specialty)
    }));
  };

  const addInsurance = (insurance: string) => {
    if (!therapistInfo.acceptedInsurance.includes(insurance)) {
      setTherapistInfo(prev => ({
        ...prev,
        acceptedInsurance: [...prev.acceptedInsurance, insurance]
      }));
    }
  };

  const removeInsurance = (insurance: string) => {
    setTherapistInfo(prev => ({
      ...prev,
      acceptedInsurance: prev.acceptedInsurance.filter(i => i !== insurance)
    }));
  };

  return {
    therapistInfo,
    errors,
    isValid,
    updateTherapistInfo,
    updateAddress,
    addSpecialty,
    removeSpecialty,
    addInsurance,
    removeInsurance
  };
}

export default useTherapistInfo;
