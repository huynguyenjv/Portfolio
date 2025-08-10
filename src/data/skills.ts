import type { Skill } from '../types';

export const skillsData: Skill[] = [
  // Backend Core - Primary Focus
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    level: 5,
    experienceYears: 5,
    isFeatured: true,
    description: 'Enterprise-grade programming language for scalable applications',
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    category: 'backend',
    level: 5,
    experienceYears: 4,
    isFeatured: true,
    description: 'Java framework for building microservices and web applications',
  },
  {
    id: 'microservices',
    name: 'Microservices',
    category: 'backend',
    level: 4,
    experienceYears: 3,
    isFeatured: true,
    description: 'Distributed architecture pattern for scalable systems',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    level: 4,
    experienceYears: 4,
    isFeatured: true,
    description: 'Versatile programming language for backend and AI development',
  },
  {
    id: 'kafka',
    name: 'Apache Kafka',
    category: 'backend',
    level: 4,
    experienceYears: 2,
    isFeatured: true,
    description: 'Distributed streaming platform for real-time data processing',
  },
  {
    id: 'elasticsearch',
    name: 'Elasticsearch',
    category: 'database',
    level: 4,
    experienceYears: 2,
    isFeatured: true,
    description: 'Distributed search and analytics engine',
  },

  // Database Technologies
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    level: 4,
    experienceYears: 3,
    description: 'Advanced open-source relational database',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    level: 4,
    experienceYears: 3,
    description: 'NoSQL document database',
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'database',
    level: 4,
    experienceYears: 2,
    description: 'In-memory data structure store',
  },

  // DevOps & Cloud
  {
    id: 'docker',
    name: 'Docker',
    category: 'devops',
    level: 4,
    experienceYears: 3,
    description: 'Containerization platform',
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    category: 'devops',
    level: 3,
    experienceYears: 2,
    description: 'Container orchestration platform',
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'devops',
    level: 3,
    experienceYears: 2,
    description: 'Amazon Web Services cloud platform',
  },

  // Frontend Technologies
  {
    id: 'react',
    name: 'React.js',
    category: 'frontend',
    level: 4,
    experienceYears: 3,
    description: 'JavaScript library for building user interfaces',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    level: 4,
    experienceYears: 3,
    description: 'Typed superset of JavaScript',
  },
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'frontend',
    level: 3,
    experienceYears: 2,
    description: 'Progressive JavaScript framework',
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    level: 5,
    experienceYears: 5,
    description: 'Version control system',
  },
  {
    id: 'jenkins',
    name: 'Jenkins',
    category: 'devops',
    level: 3,
    experienceYears: 2,
    description: 'CI/CD automation server',
  },
  {
    id: 'grafana',
    name: 'Grafana',
    category: 'devops',
    level: 3,
    experienceYears: 1,
    description: 'Monitoring and observability platform',
  },

  // AI/ML
  {
    id: 'keycloak',
    name: 'Keycloak',
    category: 'other',
    level: 3,
    experienceYears: 1,
    description: 'Identity and access management solution',
  },
  {
    id: 'llm',
    name: 'LLM Integration',
    category: 'other',
    level: 3,
    experienceYears: 1,
    description: 'Large Language Model integration and development',
  }
];

// About section skills for progress bars
export const aboutSkills = [
  { name: 'Java & Spring Boot', level: 95 },
  { name: 'Microservices Architecture', level: 90 },
  { name: 'Python Development', level: 85 },
  { name: 'React.js & Frontend', level: 80 },
  { name: 'Apache Kafka & Messaging', level: 88 },
  { name: 'Elasticsearch & Search', level: 85 },
  { name: 'Keycloak & Security', level: 82 },
  { name: 'LLM Integration & AI', level: 75 },
];
