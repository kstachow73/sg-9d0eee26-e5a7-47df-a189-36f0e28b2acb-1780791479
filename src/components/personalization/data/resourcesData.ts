
import React from "react";
import { Brain, Heart, Users, BookOpen, FileText, Download } from "lucide-react";
import { Resource } from "../types";

export const personalizedResources: Resource[] = [
  {
    id: "depression-guide",
    title: "Depression Recovery Guide",
    description: "A comprehensive guide to understanding and managing depression with evidence-based strategies.",
    icon: React.createElement(Brain, { className: "h-8 w-8 text-sage-600" }),
    link: "/resources/depression-recovery",
    tags: ["depression", "mood", "chronic", "symptom-focused"]
  },
  {
    id: "anxiety-toolkit",
    title: "Anxiety Management Toolkit",
    description: "Practical tools and techniques to reduce anxiety and manage stress in daily life.",
    icon: React.createElement(Download, { className: "h-8 w-8 text-sage-600" }),
    link: "/resources/anxiety-toolkit",
    tags: ["anxiety", "stress", "skills", "coping"]
  },
  {
    id: "michigan-resources",
    title: "Michigan Mental Health Resources",
    description: "Local support options and resources specifically for Michigan residents.",
    icon: React.createElement(FileText, { className: "h-8 w-8 text-sage-600" }),
    link: "/resources/michigan",
    tags: ["michigan", "local", "general"]
  },
  {
    id: "grand-blanc-support",
    title: "Grand Blanc Community Support",
    description: "Mental health resources and support groups in the Grand Blanc and Genesee County area.",
    icon: React.createElement(Users, { className: "h-8 w-8 text-sage-600" }),
    link: "/resources/community",
    tags: ["michigan", "grand-blanc", "local", "relationships"]
  },
  {
    id: "transgender-resources",
    title: "Gender-Affirming Care Guide",
    description: "Resources and information for individuals exploring gender identity or seeking transition support.",
    icon: React.createElement(Heart, { className: "h-8 w-8 text-sage-600" }),
    link: "/services/transgender-care",
    tags: ["lgbtq", "transgender", "self-awareness"]
  },
  {
    id: "self-care",
    title: "Self-Care Strategies",
    description: "Practical approaches to maintaining and improving your mental wellness through self-care.",
    icon: React.createElement(BookOpen, { className: "h-8 w-8 text-sage-600" }),
    link: "/resources/self-care",
    tags: ["wellness", "general", "growth", "development"]
  },
  {
    id: "seasonal-depression",
    title: "Seasonal Affective Disorder Guide",
    description: "Understanding and managing seasonal mood changes, especially during Michigan winters.",
    icon: React.createElement(Brain, { className: "h-8 w-8 text-sage-600" }),
    link: "/resources/seasonal-depression",
    tags: ["depression", "michigan", "cyclical", "seasonal"]
  },
  {
    id: "relationship-skills",
    title: "Healthy Relationship Skills",
    description: "Communication techniques and relationship-building strategies for healthier connections.",
    icon: React.createElement(Users, { className: "h-8 w-8 text-sage-600" }),
    link: "/resources/relationships",
    tags: ["relationships", "communication", "skills"]
  }
];
