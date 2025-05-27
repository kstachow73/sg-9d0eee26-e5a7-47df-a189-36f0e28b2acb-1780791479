
import { Question } from "../types";

export const personalizedQuestions: Question[] = [
  {
    id: "primary_concern",
    text: "What brings you here today?",
    options: [
      { id: "depression", text: "I've been feeling down or depressed", tags: ["depression", "mood"] },
      { id: "anxiety", text: "I'm experiencing anxiety or worry", tags: ["anxiety", "stress"] },
      { id: "identity", text: "I'm exploring my gender identity", tags: ["lgbtq", "transgender"] },
      { id: "relationships", text: "I'm having relationship challenges", tags: ["relationships", "communication"] },
      { id: "general", text: "I'm just looking for general information", tags: ["general", "wellness"] }
    ]
  },
  {
    id: "duration",
    text: "How long have you been experiencing these concerns?",
    options: [
      { id: "recent", text: "Recently (less than a month)", tags: ["acute", "new"] },
      { id: "short", text: "For a few months", tags: ["developing", "short-term"] },
      { id: "long", text: "For a year or longer", tags: ["chronic", "long-term"] },
      { id: "variable", text: "It comes and goes", tags: ["recurring", "cyclical"] }
    ]
  },
  {
    id: "goal",
    text: "What are you hoping to achieve?",
    options: [
      { id: "symptoms", text: "Relief from specific symptoms", tags: ["symptom-focused", "relief"] },
      { id: "understanding", text: "Better understanding of myself", tags: ["insight", "self-awareness"] },
      { id: "skills", text: "Learn new coping skills", tags: ["skills", "coping"] },
      { id: "growth", text: "Personal growth and development", tags: ["growth", "development"] }
    ]
  },
  {
    id: "location",
    text: "Are you located in Michigan?",
    options: [
      { id: "michigan", text: "Yes, I'm in Michigan", tags: ["michigan", "local"] },
      { id: "grand_blanc", text: "Yes, specifically in Grand Blanc area", tags: ["michigan", "grand-blanc", "local"] },
      { id: "no", text: "No, I'm outside Michigan", tags: ["non-local"] }
    ]
  }
];
