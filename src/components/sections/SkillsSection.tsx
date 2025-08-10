import { useState } from 'react';
import { Grid3X3, List, TrendingUp, Award, Code, Database } from 'lucide-react';
import Section from '../ui/Section';
import { skillsData } from '../../data/skills';
import { siteContent } from '../../data/content';

export default function SkillsSection() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const { skills } = siteContent;
  
  // Get unique categories
  const categories = [
    { id: 'all', name: 'All Skills', count: skillsData.length },
    ...Array.from(new Set(skillsData.map(skill => skill.category)))
      .map(category => ({
        id: category,
        name: category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' '),
        count: skillsData.filter(skill => skill.category === category).length
      }))
  ];

  // Filter skills based on selected category
  const filteredSkills = selectedCategory === 'all' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === selectedCategory);

  // Get featured skills for grid view
  const featuredSkills = skillsData.filter(skill => skill.isFeatured);
  
  // Calculate statistics
  const totalExperience = Math.max(...skillsData.map(skill => skill.experienceYears));
  const coreSkillsCount = featuredSkills.length;
  const totalProjects = skillsData.reduce((total, skill) => total + (skill.projects?.length || 0), 0);

  return (
    <Section id="skills" className="bg-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {skills.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            {skills.subtitle}
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay="200">
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
              <div className="text-2xl font-bold text-blue-400 mb-1">{skillsData.length}</div>
              <div className="text-sm text-gray-400">{skills.summary.totalSkillsLabel}</div>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
              <div className="text-2xl font-bold text-purple-400 mb-1">{coreSkillsCount}</div>
              <div className="text-sm text-gray-400">{skills.summary.coreSkillsLabel}</div>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
              <div className="text-2xl font-bold text-green-400 mb-1">{totalExperience}+</div>
              <div className="text-sm text-gray-400">{skills.summary.experienceLabel}</div>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
              <div className="text-2xl font-bold text-orange-400 mb-1">{totalProjects}</div>
              <div className="text-sm text-gray-400">{skills.summary.projectsLabel}</div>
            </div>
          </div>
        </div>

        {/* Core Expertise Section */}
        <div className="mb-16" data-aos="fade-up" data-aos-delay="300">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">{skills.coreExpertiseTitle}</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredSkills.slice(0, 3).map((skill, index) => (
              <div 
                key={skill.id}
                className="bg-gray-900 border border-gray-700 rounded-2xl p-8 text-center hover:border-blue-500/50 transition-all duration-300"
                data-aos="zoom-in"
                data-aos-delay={350 + index * 100}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                  {index === 0 && <Code className="h-8 w-8 text-white" />}
                  {index === 1 && <Database className="h-8 w-8 text-white" />}
                  {index === 2 && <TrendingUp className="h-8 w-8 text-white" />}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{skill.name}</h4>
                <p className="text-gray-400 mb-4">{skill.description}</p>
                <div className="flex justify-center items-center gap-4 text-sm">
                  <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">
                    {skill.level}% Proficiency
                  </span>
                  <span className="text-gray-400">
                    {skill.experienceYears} years
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12" data-aos="fade-up" data-aos-delay="400">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                data-aos="fade-up"
                data-aos-delay={450}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div className="flex bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-all duration-300 ${
                viewMode === 'grid'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
              title={skills.viewModes.grid}
            >
              <Grid3X3 className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-all duration-300 ${
                viewMode === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
              title={skills.viewModes.list}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Skills Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="500">
            {filteredSkills.map((skill, index) => (
              <div
                key={skill.id}
                className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 group"
                data-aos="zoom-in"
                data-aos-delay={500 + index * 50}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {skill.name}
                  </h3>
                  {skill.isFeatured && (
                    <Award className="h-5 w-5 text-yellow-500" />
                  )}
                </div>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {skill.description}
                </p>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Proficiency</span>
                    <span className="text-sm font-bold text-blue-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">{skill.experienceYears} years experience</span>
                    {skill.projects && (
                      <span className="text-green-400">{skill.projects.length} projects</span>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span
                      className="px-2 py-1 bg-gray-800 border border-gray-600 rounded-md text-xs text-gray-300"
                    >
                      {skill.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4" data-aos="fade-up" data-aos-delay="500">
            {filteredSkills.map((skill, index) => (
              <div
                key={skill.id}
                className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300"
                data-aos="slide-right"
                data-aos-delay={500 + index * 100}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                    {skill.isFeatured && (
                      <Award className="h-5 w-5 text-yellow-500" />
                    )}
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <span className="text-gray-400">{skill.experienceYears} years</span>
                    <span className="font-bold text-blue-400">{skill.level}%</span>
                  </div>
                </div>
                
                <p className="text-gray-400 mb-4">{skill.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    <span
                      className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-full text-xs text-gray-300"
                    >
                      {skill.category}
                    </span>
                  </div>
                  
                  <div className="w-32">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
