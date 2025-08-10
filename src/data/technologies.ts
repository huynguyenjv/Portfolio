import type { Technology } from '../types';

export const technologiesData: Technology[] = [
  // Backend Technologies
  { id: 'java', name: 'Java', category: 'backend', color: '#ED8B00' },
  { id: 'spring-boot', name: 'Spring Boot', category: 'backend', color: '#6DB33F' },
  { id: 'python', name: 'Python', category: 'backend', color: '#3776AB' },
  { id: 'fastapi', name: 'FastAPI', category: 'backend', color: '#009688' },
  { id: 'nodejs', name: 'Node.js', category: 'backend', color: '#339933' },

  // Frontend Technologies
  { id: 'react', name: 'React', category: 'frontend', color: '#61DAFB' },
  { id: 'typescript', name: 'TypeScript', category: 'frontend', color: '#3178C6' },
  { id: 'javascript', name: 'JavaScript', category: 'frontend', color: '#F7DF1E' },
  { id: 'vue', name: 'Vue.js', category: 'frontend', color: '#4FC08D' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', color: '#38B2AC' },
  { id: 'vite', name: 'Vite', category: 'frontend', color: '#646CFF' },
  { id: 'socketio', name: 'Socket.io', category: 'frontend', color: '#25C2A0' },
  { id: 'zustand', name: 'Zustand', category: 'frontend', color: '#FF6B35' },

  // Database Technologies
  { id: 'postgresql', name: 'PostgreSQL', category: 'database', color: '#336791' },
  { id: 'mongodb', name: 'MongoDB', category: 'database', color: '#47A248' },
  { id: 'redis', name: 'Redis', category: 'database', color: '#DC382D' },
  { id: 'elasticsearch', name: 'Elasticsearch', category: 'database', color: '#005571' },
  { id: 'sqlite', name: 'SQLite', category: 'database', color: '#003B57' },
  { id: 'dynamodb', name: 'DynamoDB', category: 'database', color: '#FF9900' },

  // DevOps Technologies
  { id: 'docker', name: 'Docker', category: 'devops', color: '#2496ED' },
  { id: 'kubernetes', name: 'Kubernetes', category: 'devops', color: '#326CE5' },
  { id: 'aws', name: 'AWS', category: 'devops', color: '#FF9900' },
  { id: 'aws-lambda', name: 'AWS Lambda', category: 'devops', color: '#FF9900' },
  { id: 'jenkins', name: 'Jenkins', category: 'devops', color: '#D33833' },
  { id: 'grafana', name: 'Grafana', category: 'devops', color: '#F46800' },
  { id: 'prometheus', name: 'Prometheus', category: 'devops', color: '#E6522C' },
  { id: 'kibana', name: 'Kibana', category: 'devops', color: '#005571' },

  // Mobile Technologies
  { id: 'react-native', name: 'React Native', category: 'mobile', color: '#61DAFB' },
  { id: 'async-storage', name: 'AsyncStorage', category: 'mobile', color: '#61DAFB' },

  // Other Technologies
  { id: 'apache-kafka', name: 'Apache Kafka', category: 'other', color: '#231F20' },
  { id: 'apache-spark', name: 'Apache Spark', category: 'other', color: '#E25A1C' },
  { id: 'keycloak', name: 'Keycloak', category: 'other', color: '#4D4D4D' },
  { id: 'oauth2', name: 'OAuth2', category: 'other', color: '#4285F4' },
  { id: 'openai-gpt', name: 'OpenAI GPT', category: 'other', color: '#10A37F' },
  { id: 'chartjs', name: 'Chart.js', category: 'other', color: '#FF6384' },
  { id: 'spring-security', name: 'Spring Security', category: 'backend', color: '#6DB33F' },
];

// Helper function to find technologies by their IDs
export const getTechnologiesByIds = (ids: string[]): Technology[] => {
  return ids.map(id => {
    const tech = technologiesData.find(t => t.id === id);
    if (!tech) {
      console.warn(`Technology with id '${id}' not found`);
      return { id, name: id, category: 'other' as const };
    }
    return tech;
  });
};

// Helper function to get technologies by category
export const getTechnologiesByCategory = (category: string) => {
  return technologiesData.filter(tech => tech.category === category);
};
