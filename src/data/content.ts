// Personal Information
export const personalInfo = {
  name: "Nguyen Mai Bao Huy",
  title: "Backend Developer",
  email: "huynguyen.job2003@gmail.com",
  phone: "+84 0834250103",
  location: "Ho Chi Minh City, Vietnam",
  availability: "Available for new projects",
  
  // Social Links
  social: {
    github: "https://github.com/huynguyenjv",
    linkedin: "https://linkedin.com/in/huynguyen",
    facebook: "https://facebook.com/huynguyen"
  },

  // Bio & Description
  tagline: "I build scalable backend systems and microservices. Specialized in Java Spring Boot, Python, React.js, and modern distributed architecture with Kafka, Elasticsearch, and cloud technologies.",
  aboutDescription: "With 5+ years of experience in backend development, I'm passionate about building scalable distributed systems and integrating cutting-edge technologies like AI/ML."
};

// Website Content
export const siteContent = {
  // Hero Section
  hero: {
    greeting: "Available for new projects",
    headline: {
      prefix: "Hi, I'm a",
      highlight: "Backend Developer"
    },
    subtitle: "I build scalable backend systems and microservices. Specialized in Java Spring Boot, Python, React.js, and modern distributed architecture with Kafka, Elasticsearch, and cloud technologies.",
    scrollText: "Explore More",
    buttons: {
      projects: "View Projects",
      contact: "Contact Me"
    },
    stats: [
        { value: "20+", label: "Projects & Research Works" },
        { value: "2+", label: "Microservices Built" },
        { value: "99.9%", label: "System Reliability" },
        { value: "4+", label: "AI & Data Pipelines Delivered" }
      ]
  },

  // About Section
  about: {
    title: "About Me",
    subtitle: "With 1+ years of experience in backend development, I'm passionate about building scalable distributed systems and integrating cutting-edge technologies like AI/ML.",
    skillsHeading: "Technical Skills",
    experienceHeading: "Work Experience",
    quickFacts: [
      { value: "5+", label: "Years Experience" },
      { value: "30+", label: "Services Built" },
      { value: "15+", label: "Technologies" },
      { value: "99.9%", label: "System Uptime" }
    ],
    experiences: [
      {
        id: 'exp-1',
        title: 'Software Engineer in Test',
        company: 'AGEST VIET NAM',
        period: '2024 - Present',
        description: 'Designed and implemented a custom E2E automation framework with Karate for a large-scale banking system, boosting test coverage and reducing execution time by 40%.'
      },
      {
        id: 'exp-2',
        title: 'Fullstack Developer (Remote Freelance)',
        company: 'RUBIK GROUP',
        period: '2024 - 2025',
        description: 'Built a full-featured e-learning platform with course management, online testing, and certification tracking, enabling seamless user experience for thousands of learners.'
      },
      {
        id: 'exp-3',
        title: 'Fullstack Developer',
        company: 'AVG TEAM',
        period: '2023 - Present',
        description: 'Developed web applications for education, e-commerce, and legal sectors, integrating NLP for advanced search, automated data analysis, and interactive user engagement.'
      }
    ]

  },

  // Skills Section
  skills: {
    title: "Technical Skills",
    subtitle: "Specialized in backend development with expertise in Java ecosystem, microservices architecture, and modern distributed systems.",
    coreExpertiseTitle: "Core Expertise",
    viewModes: {
      grid: "Grid View",
      list: "List View"
    },
    summary: {
      totalSkillsLabel: "Total Skills",
      coreSkillsLabel: "Core Skills", 
      experienceLabel: "Years Experience",
      projectsLabel: "Projects Built"
    }
  },

  // Projects Section
 projects: {
  title: "Highlighted Projects",
  subtitle: "From AI-powered legal chatbots to e-signature platforms and waste classification AI, here are some of my most impactful works. Each project reflects my passion for scalable, reliable, and user-focused solutions.",
  stats: {
    completedLabel: "Completed Projects",
    featuredLabel: "Showcased Projects", 
    technologiesLabel: "Tech Stack"
  },
  cta: {
    title: "Got a Project in Mind?",
    description: "Whether it's an AI system, a microservice architecture, or a complete web platform, I'm ready to bring your ideas to life with clean code and solid architecture.",
    buttonText: "Start a Conversation"
  },
  emptyState: {
    title: "No Projects Yet",
    description: "Looks like this category is empty. Check back soon for updates!"
  },
  featured: [
    {
      id: "proj-1",
      name: "LegalWise – AI Legal Consultation Platform",
      description: "Developed a Vietnamese legal chatbot using RAG (Retrieval-Augmented Generation) with ChromaDB, SentenceTransformers, and PhoGPT, enabling accurate legal Q&A and document retrieval.",
      technologies: ["Python", "Flask", "ChromaDB", "Kafka", "Keycloak", "Transformers"],
      link: "https://github.com/yourusername/legalwise"
    },
    {
      id: "proj-2",
      name: "E-Signature Platform",
      description: "Built a full-featured electronic signature system with document management, form fields, audit trails, and secure signature workflows, similar to DocuSign.",
      technologies: ["Spring Boot", "ReactJS", "MySQL", "Redis", "Kafka", "PDF.js"],
      link: "https://github.com/yourusername/esignature"
    },
    {
      id: "proj-3",
      name: "Waste Classification with Mask R-CNN",
      description: "Created an AI model using Detectron2 and the TACO dataset (plus augmented data) to classify and segment waste types, aimed at supporting smart recycling systems.",
      technologies: ["Python", "Detectron2", "PyTorch", "OpenCV", "TACO Dataset"],
      link: "https://github.com/yourusername/waste-classification"
    },
    {
      id: "proj-4",
      name: "HIJOB – Job Search Platform",
      description: "Developed a job search system with Elasticsearch-powered search, matching job seekers with employers in real time, and providing analytics for recruiters.",
      technologies: ["Spring Boot", "Elasticsearch", "ReactJS", "MySQL"],
      link: "https://github.com/yourusername/hijob"
    },
    {
      id: "proj-5",
      name: "Automation Testing Framework for Banking",
      description: "Designed a custom E2E automation framework using Karate for a banking platform, significantly improving test coverage and reducing execution time.",
      technologies: ["Karate", "Java", "Cucumber", "Jenkins"],
      link: "https://github.com/yourusername/banking-test-framework"
    }
  ]
}


  // Contact Section
  contact: {
    title: "Let's Build Something Amazing",
    subtitle: "Ready to transform your ideas into powerful backend solutions? Let's discuss your project and create something extraordinary together.",
    sections: {
      getInTouch: "Get In Touch",
      connectWithMe: "Connect With Me", 
      specializingIn: "Specializing In"
    },
    contactInfo: [
      {
        label: 'Email',
        value: 'huynguyen.job2003@gmail.com',
        href: 'mailto:huynguyen.job2003@gmail.com',
        iconType: 'mail'
      },
      {
        label: 'Phone',
        value: '+84 0834250103',
        href: 'tel:+0834250103',
        iconType: 'phone'
      },
      {
        label: 'Location',
        value: 'Ho Chi Minh City, Vietnam',
        iconType: 'mapPin'
      },
      {
        label: 'Availability',
        value: 'Available for new projects',
        iconType: 'clock'
      }
    ],
    socialLinks: [
      {
        label: 'GitHub',
        href: 'https://github.com/huynguyenjv',
        color: 'hover:text-gray-300',
        iconType: 'github'
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/huynguyen251/',
        color: 'hover:text-blue-400',
        iconType: 'linkedin'
      },
      {
        label: 'Facebook',
        href: 'https://www.facebook.com/huynguyen1885/',
        color: 'hover:text-blue-400',
        iconType: 'facebook'
      }
    ],
    technologies: [
      'Java Spring Boot',
      'Microservices',
      'Python',
      'Apache Kafka',
      'Elasticsearch',
      'AI/ML Integration'
    ],
    cta: {
      title: "Ready to Start Your Next Project?",
      description: "Whether you need scalable backend architecture, microservices development, or AI integration, I'm here to help bring your vision to life.",
      availability: [
        { status: "Available for new projects", color: "green" },
        { status: "Remote & On-site", color: "blue" },
        { status: "Full-time & Contract", color: "purple" }
      ]
    },
    form: {
      title: "Send Message",
      fields: {
        name: "Name",
        email: "Email", 
        company: "Company (optional)",
        phone: "Phone (optional)",
        projectType: "Project Type",
        message: "Message"
      },
      placeholders: {
        name: "Your full name",
        email: "example@email.com",
        company: "Company name", 
        phone: "Your phone number",
        message: "Tell me about your project, requirements, timeline, and any specific technologies you'd like to use..."
      },
      projectTypes: [
        { value: "", label: "Select project type" },
        { value: "backend-development", label: "Backend Development" },
        { value: "microservices", label: "Microservices Architecture" },
        { value: "api-development", label: "API Development" },
        { value: "system-integration", label: "System Integration" },
        { value: "ai-ml-integration", label: "AI/ML Integration" },
        { value: "consulting", label: "Technical Consulting" },
        { value: "collaboration", label: "Project Collaboration" },
        { value: "other", label: "Other" }
      ],
      validation: {
        nameRequired: "Name is required",
        emailRequired: "Email is required", 
        emailInvalid: "Invalid email address",
        subjectRequired: "Subject is required",
        messageRequired: "Message is required",
        messageMinLength: "Message must be at least 10 characters"
      },
      status: {
        sending: "Sending...",
        sendMessage: "Send Message",
        success: "Message sent successfully!",
        successDescription: "Thank you for contacting me. I'll get back to you as soon as possible, usually within 24 hours.",
        sendAnother: "Send another message",
        error: "An error occurred while sending the message. Please try again.",
        responseTime: "I usually respond within 24 hours"
      },
      characterCount: "Minimum 10 characters. Current: {count} characters."
    }
  },

  // Navigation
  navigation: {
    logo: "Huy Nguyen",
    menu: {
      home: "Home",
      about: "About", 
      projects: "Projects",
      skills: "Skills",
      contact: "Contact"
    },
    exploreMore: "Explore More"
  },

  // Technologies for Contact Section
  technologies: [
    "Java Spring Boot",
    "Microservices", 
    "Python",
    "Apache Kafka",
    "Elasticsearch",
    "AI/ML Integration"
  ]
};

// Category Labels
export const categoryLabels = {
  all: "All Projects",
  fullstack: "Full Stack",
  frontend: "Frontend", 
  backend: "Backend",
  mobile: "Mobile",
  other: "Other"
};

// Skill Category Labels  
export const skillCategoryLabels = {
  all: "All Skills",
  backend: "Backend",
  database: "Database",
  devops: "DevOps", 
  frontend: "Frontend",
  tools: "Tools",
  other: "AI/ML"
};

// Navigation
export const navigation = {
  logo: "𝐏𝐨𝐫𝐭𝐟𝐨𝐥𝐢𝐨",
  items: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "contact", label: "Contact", href: "#contact" }
  ]
};
