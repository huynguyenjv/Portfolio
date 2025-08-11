import type { Project } from '../types';
import { getTechnologiesByIds } from './technologies';

export const projectsData: Project[] = [
  {
    id: 'legalwise-ai-chatbot',
    title: 'LegalWise – AI Legal Consultation Platform',
    description: 'Vietnamese legal chatbot using RAG (Retrieval-Augmented Generation) with ChromaDB, SentenceTransformers, and PhoGPT, enabling accurate legal Q&A and legal document retrieval.',
    category: 'backend',
    technologies: getTechnologiesByIds(['python', 'flask', 'chromadb', 'transformers', 'apache-kafka', 'keycloak', 'docker']),
    sourceUrl: 'https://github.com/huynguyen/legalwise',
    demoUrl: '',
    images: [
      { id: 'legalwise-1', url: '/images/projects/legalwise.jpg', alt: 'LegalWise AI Chatbot Interface', type: 'desktop' }
    ],
    featured: true,
    status: 'completed',
    startDate: '2024-03-01',
    endDate: '2024-08-31',
    highlights: [
      'RAG architecture for accurate legal Q&A',
      'ChromaDB for semantic search',
      'PhoGPT integration for Vietnamese language generation',
      'Authentication & authorization with Keycloak'
    ]
  },
  {
    id: 'e-signature-platform',
    title: 'E-Signature Platform',
    description: 'DocuSign-like platform for managing and signing documents online, with audit trails, multi-recipient workflows, and PDF form field management.',
    category: 'fullstack',
    technologies: getTechnologiesByIds(['spring-boot', 'react', 'mysql', 'redis', 'apache-kafka', 'pdfjs', 'docker']),
    sourceUrl: 'https://github.com/huynguyen/esignature',
    demoUrl: '',
    images: [
      { id: 'esignature-1', url: '/images/projects/e-signature.jpg', alt: 'E-Signature Document Workflow', type: 'desktop' }
    ],
    featured: true,
    status: 'in-progress',
    startDate: '2024-07-01',
    highlights: [
      'Full PDF viewing and field management',
      'Multi-step signature workflows',
      'Audit trail for compliance',
      'Integration with Redis caching & Kafka messaging'
    ]
  },
  {
    id: 'waste-classification-ai',
    title: 'Waste Classification with Mask R-CNN',
    description: 'AI system for waste detection and classification using Detectron2 with TACO dataset and augmented images, supporting smart recycling initiatives.',
    category: 'ai',
    technologies: getTechnologiesByIds(['python', 'pytorch', 'detectron2', 'opencv', 'docker']),
    sourceUrl: 'https://github.com/huynguyen/waste-classification',
    demoUrl: '',
    images: [
      { id: 'waste-ai-1', url: '/images/projects/waste-classification.jpg', alt: 'Waste Classification AI Result', type: 'desktop' }
    ],
    featured: true,
    status: 'completed',
    startDate: '2024-05-01',
    endDate: '2024-07-30',
    highlights: [
      'Custom dataset augmentation',
      'Mask R-CNN segmentation & classification',
      'Evaluation for national scientific paper',
      'Training pipeline optimization'
    ]
  },
  {
    id: 'hijob-job-search',
    title: 'HIJOB – Job Search Platform',
    description: 'Job search and recruitment system powered by Elasticsearch for instant search and match-making between employers and job seekers.',
    category: 'fullstack',
    technologies: getTechnologiesByIds(['spring-boot', 'react', 'elasticsearch', 'mysql', 'docker']),
    sourceUrl: 'https://github.com/huynguyen/hijob',
    demoUrl: '',
    images: [
      { id: 'hijob-1', url: '/images/projects/hijob.jpg', alt: 'HIJOB Job Search Homepage', type: 'desktop' }
    ],
    featured: false,
    status: 'completed',
    startDate: '2023-10-01',
    endDate: '2024-02-28',
    highlights: [
      'Elasticsearch for advanced search',
      'Employer & candidate dashboards',
      'Real-time job recommendations',
      'Responsive web design'
    ]
  },
  {
    id: 'banking-test-framework',
    title: 'Automation Testing Framework for Banking',
    description: 'Custom E2E automation testing framework using Karate for a large-scale banking platform, improving test coverage and reducing execution time.',
    category: 'backend',
    technologies: getTechnologiesByIds(['karate', 'java', 'cucumber', 'jenkins']),
    sourceUrl: 'https://github.com/huynguyen/banking-test-framework',
    demoUrl: '',
    images: [
      { id: 'bank-test-1', url: '/images/projects/banking-test.jpg', alt: 'Banking Automation Test Dashboard', type: 'desktop' }
    ],
    featured: false,
    status: 'completed',
    startDate: '2024-01-15',
    endDate: '2024-05-30',
    highlights: [
      'Reusable Karate test modules',
      'Automated reporting & CI/CD integration',
      'Improved execution speed by 40%',
      'Increased coverage for core banking features'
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
