/**
 * Types and interfaces for the kpop route portal
 */

export interface ProgramTrack {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  highlights: string[];
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  price: string;
  badgeColor: string;
  accentColor: string;
}

export interface Trainer {
  id: string;
  name: string;
  englishName: string;
  role: string;
  quote: string;
  background: string[];
  imagePrompt: string;
  color: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ConceptResult {
  idolName: string;
  groupName: string;
  tagline: string;
  aestheticDescription: string;
  personalityType: string;
  producersComment: string;
  curriculum: Array<{
    day: string;
    content: string;
  }>;
}

export interface BookingForm {
  name: string;
  contact: string;
  email: string;
  selectedTrack: string;
  preferredDate: string;
  preferredTime: string;
  comments: string;
}
