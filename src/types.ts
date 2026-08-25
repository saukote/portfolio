export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  featured?: boolean;
  summary: string;
  description: string;
  technologies: string[];
  contributions: string[];
  modules: string[];
  architectureNotes?: string;
  metrics?: { label: string; value: string }[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    description: string;
    highlight?: boolean;
  }[];
}

export interface Service {
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  technologies: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  status: string;
  summary: string;
  responsibilities: string[];
  modules: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  university: string;
  year: string;
  academics?: { label: string; score: string }[];
  details: string;
}

export interface ContactInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  availability: string;
}
