import { useMemo, useState } from 'react';
import Section from "../ui/Section";
import ProjectCard from '../ui/ProjectCard';
import ProjectModal from '../ui/ProjectModal';
import type { Project } from '../../types';
import { projectsData, projectCategories } from '../../data/projects';
import { siteContent } from '../../data/content';

type ProjectCategory = 'frontend' | 'fullstack' | 'mobile' | 'backend' | 'other';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'all'>('all');
  const { projects: projectsContent } = siteContent;

  // Use centralized projects data
  const projects = projectsData;
  // Use centralized categories data
  const categories = projectCategories;

  // Filtered projects
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter(project => project.category === activeFilter);
  }, [activeFilter, projects]);

  // Featured projects
  const featuredProjects = projects.filter(p => p.featured);

  const handleViewDetails = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <>
      <Section id="projects" className="bg-gray-900">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {projectsContent.title}
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              {projectsContent.subtitle}
            </p>
            
            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-8 mb-8" data-aos="fade-up" data-aos-delay="100">
              <div className="text-center" data-aos="zoom-in" data-aos-delay="150">
                <div className="text-2xl font-bold text-blue-400">{projects.length}</div>
                <div className="text-sm text-gray-400">{projectsContent.stats.completedLabel}</div>
              </div>
              <div className="text-center" data-aos="zoom-in" data-aos-delay="200">
                <div className="text-2xl font-bold text-blue-400">{featuredProjects.length}</div>
                <div className="text-sm text-gray-400">{projectsContent.stats.featuredLabel}</div>
              </div>
              <div className="text-center" data-aos="zoom-in" data-aos-delay="250">
                <div className="text-2xl font-bold text-blue-400">
                  {Array.from(new Set(projects.flatMap(p => p.technologies.map(t => t.category)))).length}
                </div>
                <div className="text-sm text-gray-400">Technologies</div>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12" data-aos="fade-up" data-aos-delay="300">
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id as ProjectCategory | 'all')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  activeFilter === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                data-aos="fade-up"
                data-aos-delay={350 + index * 50}
              >
                {category.label}
                <span className={`ml-2 text-sm ${
                  activeFilter === category.id ? 'text-blue-100' : 'text-gray-400'
                }`}>
                  ({category.count})
                </span>
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16" data-aos="fade-up" data-aos-delay="400">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                data-aos="fade-up"
                data-aos-delay={450 + index * 100}
              >
                <ProjectCard
                  project={project}
                  onViewDetails={handleViewDetails}
                />
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16" data-aos="fade-up">
              <div className="w-24 h-24 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No projects found</h3>
              <p className="text-gray-400">There are no projects in this category.</p>
            </div>
          )}

          {/* Call to action */}
          <div className="text-center bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20 rounded-2xl p-12 shadow-soft" data-aos="fade-up" data-aos-delay="500">
            <h3 className="text-2xl font-bold text-white mb-4">
              Have a project idea?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              I'm always ready to listen and discuss new ideas. 
              Let's connect so we can create something amazing together!
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105"
            >
              Liên hệ ngay
            </button>
          </div>
        </div>
      </Section>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
