// Global types for portfolio project

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone?: string;
  location?: string;
  bio: string;
  avatar?: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}

export interface ProjectImage {
  id: string;
  url: string;
  alt: string;
  type: 'desktop' | 'mobile' | 'tablet' | 'logo';
}

export interface Technology {
  id: string;
  name: string;
  icon?: string;
  category: TechCategory;
  color?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: Technology[];
  images: ProjectImage[];
  demoUrl?: string;
  sourceUrl?: string;
  category: 'frontend' | 'fullstack' | 'mobile' | 'backend' | 'other';
  featured?: boolean;
  status: 'completed' | 'in-progress' | 'planned';
  startDate: string;
  endDate?: string;
  teamSize?: number;
  role?: string;
  challenges?: string[];
  achievements?: string[];
    highlights?: string[];
}

export type SkillCategory = 'frontend' | 'backend' | 'database' | 'mobile' | 'devops' | 'design' | 'tools' | 'other';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: 1 | 2 | 3 | 4 | 5;
  experienceYears: number;
  description?: string;
  icon?: string;
  isFeatured?: boolean;
  projects?: string[];
  certifications?: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  phone?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  availability: string;
  responseTime: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  description: string;
  technologies: string[];
  startDate: string;
  endDate?: string;
  current: boolean;
  location?: string;
  companyUrl?: string;
}

export interface Technology {
  id: string;
  name: string;
  icon?: string;
  category: TechCategory;
  color?: string;
}

export type TechCategory = 
  | 'frontend'
  | 'backend'
  | 'database'
  | 'mobile'
  | 'devops'
  | 'design'
  | 'other';

export type ProjectCategory = 
  | 'web-development'
  | 'mobile-app'
  | 'desktop-app'
  | 'api'
  | 'ui-ux'
  | 'other';

// UI Component Props
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonType = 'button' | 'submit' | 'reset';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: ButtonType;
}

export interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
}

// Form validation
export interface FormErrors {
  [key: string]: string;
}

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  message?: string;
}
