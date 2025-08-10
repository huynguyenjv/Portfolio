import { useState, useMemo } from 'react';
import Section from "../ui/Section";
import SkillCard from '../ui/SkillCards';
import type { Skill } from '../../types';

type SkillCategory = 'frontend' | 'backend' | 'database' | 'mobile' | 'devops' | 'design' | 'tools' | 'other';

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const skills: Skill[] = useMemo(() => [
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
    {
      id: 'keycloak',
      name: 'Keycloak',
      category: 'backend',
      level: 4,
      experienceYears: 2,
      description: 'Open-source identity and access management solution',
    },
    {
      id: 'llm',
      name: 'LLM Integration',
      category: 'other',
      level: 3,
      experienceYears: 1,
      description: 'Large Language Model integration and AI development',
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
      id: 'redis',
      name: 'Redis',
      category: 'database',
      level: 4,
      experienceYears: 2,
      description: 'In-memory data structure store for caching',
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      category: 'database',
      level: 3,
      experienceYears: 2,
      description: 'NoSQL document database',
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

    // Frontend (Supporting Skills)
    {
      id: 'react',
      name: 'React',
      category: 'frontend',
      level: 4,
      experienceYears: 3,
      description: 'Frontend library for building user interfaces',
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
      id: 'nodejs',
      name: 'Node.js',
      category: 'backend',
      level: 3,
      experienceYears: 2,
      description: 'JavaScript runtime for backend development',
    },

    // Tools & Others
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
  ], []);

  const categories = useMemo(() => [
    { key: 'all' as const, label: 'All Skills', count: skills.length },
    { key: 'backend' as const, label: 'Backend', count: skills.filter(s => s.category === 'backend').length },
    { key: 'database' as const, label: 'Database', count: skills.filter(s => s.category === 'database').length },
    { key: 'devops' as const, label: 'DevOps', count: skills.filter(s => s.category === 'devops').length },
    { key: 'frontend' as const, label: 'Frontend', count: skills.filter(s => s.category === 'frontend').length },
    { key: 'tools' as const, label: 'Tools', count: skills.filter(s => s.category === 'tools').length },
    { key: 'other' as const, label: 'AI/ML', count: skills.filter(s => s.category === 'other').length },
  ], [skills]);

  const filteredSkills = useMemo(() => {
    return selectedCategory === 'all' 
      ? skills 
      : skills.filter(skill => skill.category === selectedCategory);
  }, [skills, selectedCategory]);

  const featuredSkills = useMemo(() => {
    return skills.filter(skill => skill.isFeatured);
  }, [skills]);

  return (
    <Section id="skills" className="bg-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Technical <span className="text-blue-400">Skills</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Specialized in backend development with expertise in Java ecosystem, 
            microservices architecture, and modern distributed systems.
          </p>

          {/* View toggle */}
          <div className="flex justify-center mb-8" data-aos="fade-up" data-aos-delay="100">
            <div className="bg-gray-700 p-1 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'grid'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                Grid View
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                List View
              </button>
            </div>
          </div>
        </div>

        {/* Featured Skills */}
        <div className="mb-16" data-aos="fade-up" data-aos-delay="200">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Core Expertise</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredSkills.map((skill, index) => (
              <div
                key={skill.id}
                data-aos="zoom-in"
                data-aos-delay={250 + index * 100}
              >
                <SkillCard 
                  skill={skill} 
                  variant="card"
                  featured={true}
                  viewMode="grid"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" data-aos="fade-up" data-aos-delay="400">
          {categories.map((category, index) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(category.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
              }`}
              data-aos="fade-up"
              data-aos-delay={450 + index * 50}
            >
              {category.label} ({category.count})
            </button>
          ))}
        </div>

        {/* Skills Grid/List */}
        <div className={`${
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
            : 'space-y-4'
        }`} data-aos="fade-up" data-aos-delay="500">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.id}
              data-aos={viewMode === 'grid' ? 'flip-up' : 'slide-right'}
              data-aos-delay={550 + index * 50}
            >
              <SkillCard 
                skill={skill} 
                variant={viewMode === 'list' ? 'compact' : 'card'}
                featured={skill.isFeatured}
                viewMode={viewMode}
              />
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay="600">
          <div className="text-center p-6 bg-gray-700 rounded-xl" data-aos="zoom-in" data-aos-delay="650">
            <div className="text-3xl font-bold text-blue-400 mb-2">{skills.length}</div>
            <div className="text-gray-300">Total Skills</div>
          </div>
          <div className="text-center p-6 bg-gray-700 rounded-xl" data-aos="zoom-in" data-aos-delay="700">
            <div className="text-3xl font-bold text-blue-400 mb-2">{featuredSkills.length}</div>
            <div className="text-gray-300">Core Skills</div>
          </div>
          <div className="text-center p-6 bg-gray-700 rounded-xl" data-aos="zoom-in" data-aos-delay="750">
            <div className="text-3xl font-bold text-blue-400 mb-2">5+</div>
            <div className="text-gray-300">Years Experience</div>
          </div>
          <div className="text-center p-6 bg-gray-700 rounded-xl" data-aos="zoom-in" data-aos-delay="800">
            <div className="text-3xl font-bold text-blue-400 mb-2">30+</div>
            <div className="text-gray-300">Projects Built</div>
          </div>
        </div>
      </div>
    </Section>
  );
}