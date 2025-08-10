import type { Project } from '../types';
import { getTechnologiesByIds } from './technologies';

export const projectsData: Project[] = [
  {
    id: 'product-management-system',
    title: 'Product Management System',
    description: 'Enterprise-grade product management system built with Java Spring Boot microservices architecture. Features include real-time inventory tracking, automated reporting, and distributed caching with Redis.',
    category: 'backend',
    technologies: getTechnologiesByIds(['java', 'spring-boot', 'postgresql', 'redis', 'apache-kafka', 'docker']),
    sourceUrl: 'https://github.com/huynguyen/product-management',
    demoUrl: 'https://product-management-demo.vercel.app',
    images: [
      { id: 'product-mgmt-1', url: '/images/projects/product-management.jpg', alt: 'Product Management System Dashboard', type: 'desktop' }
    ],
    featured: true,
    status: 'completed',
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    highlights: [
      'Microservices architecture with 8 independent services',
      'Real-time data processing with Apache Kafka',
      'Redis caching reducing database load by 70%',
      'Docker containerization for scalable deployment'
    ]
  },
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with React frontend and Spring Boot backend. Includes payment integration, inventory management, and advanced search capabilities with Elasticsearch.',
    category: 'fullstack',
    technologies: getTechnologiesByIds(['react', 'typescript', 'java', 'spring-boot', 'elasticsearch', 'postgresql']),
    sourceUrl: 'https://github.com/huynguyen/ecommerce-platform',
    demoUrl: 'https://ecommerce-demo.vercel.app',
    images: [
      { id: 'ecommerce-1', url: '/images/projects/ecommerce-platform.jpg', alt: 'E-Commerce Platform Homepage', type: 'desktop' }
    ],
    featured: true,
    status: 'completed',
    startDate: '2023-09-01',
    endDate: '2024-02-28',
    highlights: [
      'Advanced search with Elasticsearch',
      'Payment integration with Stripe',
      'Admin dashboard with real-time analytics',
      'Responsive design optimized for mobile'
    ]
  },
  {
    id: 'ai-powered-chatbot',
    title: 'AI-Powered Customer Service Bot',
    description: 'Intelligent chatbot system integrating Large Language Models for customer service automation. Built with Python and deployed on AWS with auto-scaling capabilities.',
    category: 'backend',
    technologies: getTechnologiesByIds(['python', 'fastapi', 'openai-gpt', 'aws-lambda', 'dynamodb', 'docker']),
    sourceUrl: 'https://github.com/huynguyen/ai-chatbot',
    demoUrl: 'https://ai-chatbot-demo.herokuapp.com',
    images: [
      { id: 'ai-chatbot-1', url: '/images/projects/ai-chatbot.jpg', alt: 'AI Chatbot Interface', type: 'desktop' }
    ],
    featured: true,
    status: 'completed',
    startDate: '2024-03-01',
    endDate: '2024-07-15',
    highlights: [
      'GPT-4 integration for natural conversation',
      'Serverless architecture on AWS',
      'Multi-language support',
      '95% customer satisfaction rate'
    ]
  },
  {
    id: 'task-management-app',
    title: 'Task Management Dashboard',
    description: 'Modern task management application with real-time collaboration features. Built with React and TypeScript frontend, featuring drag-and-drop functionality and team collaboration tools.',
    category: 'frontend',
    technologies: getTechnologiesByIds(['react', 'typescript', 'tailwind', 'socketio', 'vite', 'zustand']),
    sourceUrl: 'https://github.com/huynguyen/task-management',
    demoUrl: 'https://task-management-app.vercel.app',
    images: [
      { id: 'task-mgmt-1', url: '/images/projects/task-management.jpg', alt: 'Task Management Dashboard', type: 'desktop' }
    ],
    featured: false,
    status: 'completed',
    startDate: '2024-05-01',
    endDate: '2024-08-30',
    highlights: [
      'Real-time collaboration with Socket.io',
      'Drag-and-drop task organization',
      'Team member management',
      'Dark/light theme support'
    ]
  },
  {
    id: 'microservices-monitoring',
    title: 'Microservices Monitoring System',
    description: 'Comprehensive monitoring and observability platform for microservices. Features distributed tracing, metrics collection, and alerting with Grafana dashboards.',
    category: 'backend',
    technologies: getTechnologiesByIds(['java', 'spring-boot', 'grafana', 'prometheus', 'elasticsearch', 'kibana']),
    sourceUrl: 'https://github.com/huynguyen/microservices-monitoring',
    images: [
      { id: 'monitoring-1', url: '/images/projects/monitoring-system.jpg', alt: 'Monitoring System Dashboard', type: 'desktop' }
    ],
    featured: false,
    status: 'in-progress',
    startDate: '2024-08-01',
    highlights: [
      'Distributed tracing across services',
      'Custom Grafana dashboards',
      'Automated alerting system',
      'Performance metrics collection'
    ]
  },
  {
    id: 'mobile-expense-tracker',
    title: 'Mobile Expense Tracker',
    description: 'React Native mobile application for personal expense tracking with offline capabilities and data synchronization. Features budget planning and expense analytics.',
    category: 'mobile',
    technologies: getTechnologiesByIds(['react-native', 'typescript', 'sqlite', 'async-storage', 'chartjs']),
    sourceUrl: 'https://github.com/huynguyen/expense-tracker-mobile',
    images: [
      { id: 'expense-tracker-1', url: '/images/projects/expense-tracker.jpg', alt: 'Expense Tracker Mobile App', type: 'mobile' }
    ],
    featured: false,
    status: 'completed',
    startDate: '2023-11-01',
    endDate: '2024-01-31',
    highlights: [
      'Offline-first architecture',
      'Interactive expense charts',
      'Budget tracking and alerts',
      'Cross-platform compatibility'
    ]
  },
  {
    id: 'identity-management-system',
    title: 'Identity & Access Management',
    description: 'Secure identity management system built with Keycloak integration. Provides single sign-on (SSO), role-based access control, and multi-factor authentication.',
    category: 'backend',
    technologies: getTechnologiesByIds(['keycloak', 'java', 'spring-security', 'postgresql', 'docker', 'oauth2']),
    sourceUrl: 'https://github.com/huynguyen/identity-management',
    images: [
      { id: 'identity-mgmt-1', url: '/images/projects/identity-management.jpg', alt: 'Identity Management System', type: 'desktop' }
    ],
    featured: false,
    status: 'completed',
    startDate: '2024-02-01',
    endDate: '2024-05-31',
    highlights: [
      'Single Sign-On (SSO) implementation',
      'Multi-factor authentication',
      'Role-based access control',
      'LDAP integration support'
    ]
  },
  {
    id: 'data-processing-pipeline',
    title: 'Real-time Data Processing Pipeline',
    description: 'Scalable data processing pipeline using Apache Kafka for stream processing. Handles high-volume data ingestion and real-time analytics with fault tolerance.',
    category: 'backend',
    technologies: getTechnologiesByIds(['apache-kafka', 'python', 'apache-spark', 'elasticsearch', 'docker', 'kubernetes']),
    sourceUrl: 'https://github.com/huynguyen/data-pipeline',
    images: [
      { id: 'data-pipeline-1', url: '/images/projects/data-pipeline.jpg', alt: 'Data Processing Pipeline', type: 'desktop' }
    ],
    featured: false,
    status: 'completed',
    startDate: '2023-08-01',
    endDate: '2023-12-31',
    highlights: [
      'Processes 1M+ messages per minute',
      'Fault-tolerant architecture',
      'Real-time analytics dashboard',
      'Auto-scaling with Kubernetes'
    ]
  }
];

// Featured projects for hero section
export const featuredProjects = projectsData.filter(project => project.featured);

// Projects by category for filtering
export const projectsByCategory = {
  all: projectsData,
  fullstack: projectsData.filter(p => p.category === 'fullstack'),
  backend: projectsData.filter(p => p.category === 'backend'),
  frontend: projectsData.filter(p => p.category === 'frontend'),
  mobile: projectsData.filter(p => p.category === 'mobile'),
  other: projectsData.filter(p => p.category === 'other'),
};

// Project categories for filtering UI
export const projectCategories = [
  { id: 'all', label: 'All Projects', count: projectsData.length },
  { id: 'fullstack', label: 'Full Stack', count: projectsByCategory.fullstack.length },
  { id: 'backend', label: 'Backend', count: projectsByCategory.backend.length },
  { id: 'frontend', label: 'Frontend', count: projectsByCategory.frontend.length },
  { id: 'mobile', label: 'Mobile', count: projectsByCategory.mobile.length },
  { id: 'other', label: 'Other', count: projectsByCategory.other.length },
];
