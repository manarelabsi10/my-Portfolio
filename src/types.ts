export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: "AI" | "Frontend" | "DevOps" | "Fullstack";
  description: string;
  details: string;
  technologies: string[];
  metrics: string[];
  architectureNodes?: string[];
  devopsHighlight?: string;
  aiHighlight?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface SkillCategory {
  title: string;
  color: string;
  skills: { name: string; level: number; description: string }[];
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
