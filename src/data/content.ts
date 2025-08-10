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
      { value: "5+", label: "Years Experience" },
      { value: "30+", label: "Backend Services" },
      { value: "99.9%", label: "System Uptime" },
      { value: "24/7", label: "API Monitoring" }
    ]
  },

  // About Section
  about: {
    title: "About Me",
    subtitle: "With 5+ years of experience in backend development, I'm passionate about building scalable distributed systems and integrating cutting-edge technologies like AI/ML.",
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
        title: 'Senior Backend Developer',
        company: 'Enterprise Solutions Inc.',
        period: '2022 - Present',
        description: 'Lead backend development with Spring Boot microservices, Kafka messaging, and cloud architecture'
      },
      {
        id: 'exp-2',
        title: 'Java Developer',
        company: 'Fintech Startup',
        period: '2020 - 2022',
        description: 'Built scalable financial systems with Java, integrated payment gateways and implemented security with Keycloak'
      },
      {
        id: 'exp-3',
        title: 'Full Stack Developer',
        company: 'Tech Agency',
        period: '2019 - 2020',
        description: 'Started career developing web applications with Java Spring and React.js frontend'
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
    title: "Featured Projects",
    subtitle: "Explore some of the projects I've worked on, from personal websites to enterprise applications. Each project is a journey of learning and creativity.",
    stats: {
      completedLabel: "Completed Projects",
      featuredLabel: "Featured Projects", 
      technologiesLabel: "Technologies"
    },
    cta: {
      title: "Have a project idea?",
      description: "I'm always ready to listen and discuss new ideas. Let's connect so we can create something amazing together!",
      buttonText: "Let's Talk"
    },
    emptyState: {
      title: "No projects found",
      description: "There are no projects in this category."
    }
  },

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
