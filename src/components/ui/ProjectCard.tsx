import { useState } from 'react';
import type { Project } from '../../types';
import Button from "./Button";


interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

export default function ProjectCard({ project, onViewDetails }: Readonly<ProjectCardProps>) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const mainImage = project.images.find(img => img.type === 'desktop') || project.images[0];

  const getCategoryColor = (category: string) => {
    const colors = {
      'web-development': 'bg-blue-100 text-blue-700',
      'mobile-app': 'bg-green-100 text-green-700',
      'ui-ux': 'bg-purple-100 text-purple-700',
      'api': 'bg-orange-100 text-orange-700',
      'other': 'bg-gray-100 text-gray-700',
    };
    return colors[category as keyof typeof colors] || colors.other;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'completed': 'bg-green-100 text-green-700 border-green-200',
      'in-progress': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'planned': 'bg-gray-100 text-gray-700 border-gray-200',
    };
    return colors[status as keyof typeof colors] || colors.completed;
  };

  const getStatusText = (status: string) => {
    const texts = {
      'completed': 'Hoàn thành',
      'in-progress': 'Đang phát triển',
      'planned': 'Lên kế hoạch',
    };
    return texts[status as keyof typeof texts] || status;
  };

  return (
    <div className="group bg-gray-800 rounded-2xl shadow-soft hover:shadow-large transition-all duration-300 overflow-hidden border border-gray-700 hover:border-primary-200">
      {/* Project Image */}
      <div className="relative aspect-video overflow-hidden bg-neutral-100">
        {isImageLoading && (
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-200 to-neutral-300 animate-pulse" />
        )}
        {mainImage ? (
          <img
            src={mainImage.url}
            alt={mainImage.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onLoad={() => setIsImageLoading(false)}
            onError={() => setIsImageLoading(false)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-200 rounded-lg mx-auto mb-2 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-sm text-primary-600">Project Screenshot</p>
            </div>
          </div>
        )}
        
        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-4 left-4 bg-accent-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            ⭐ Nổi bật
          </div>
        )}
        
        {/* Status badge */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
          {getStatusText(project.status)}
        </div>

        {/* Overlay with actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-neutral-900 px-4 py-2 rounded-lg font-medium hover:bg-neutral-100 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Demo
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-neutral-800 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                Code
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        {/* Category and Date */}
        <div className="flex items-center justify-between mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(project.category)}`}>
            {project.category.replace('-', ' ').toUpperCase()}
          </span>
          <span className="text-xs text-neutral-500">
            {new Date(project.startDate).getFullYear()}
          </span>
        </div>

        {/* Title and Description */}
        <h3 className="text-xl font-bold text-neutral-300 mb-2 group-hover:text-primary-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-neutral-400 mb-4 line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech.id}
              className="px-2 py-1 bg-neutral-100 text-neutral-500 rounded-md text-xs font-medium"
              style={{ backgroundColor: tech.color ? `${tech.color}50` : undefined }}
            >
              {tech.name}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-1 bg-neutral-100 text-neutral-500 rounded-md text-xs">
              +{project.technologies.length - 4} thêm
            </span>
          )}
        </div>

        {/* Action Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onViewDetails(project)}
          className="w-full justify-center group-hover:bg-primary-50 group-hover:text-primary-700"
        >
          Xem chi tiết
          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Button>
      </div>
    </div>
  );
}
