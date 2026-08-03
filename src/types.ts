export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    userAnswer?: number;
    isSubmitted?: boolean;
  } | null;
  mindmap?: {
    nodes: Array<{ id: string; label: string; details: string }>;
  };
}

export interface HowItWorksStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  previewType: 'topic' | 'syllabus' | 'chat' | 'mastery';
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  badge?: string;
  detailText: string;
  sampleVisual: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceAnnual: number;
  badge?: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  institution: string;
  avatar: string;
  quote: string;
  metric: string;
  rating: number;
}
