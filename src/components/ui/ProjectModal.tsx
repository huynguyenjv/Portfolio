import { useEffect } from 'react';
import type { Project } from '../../types';
import Button from "./Button";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: Readonly<ProjectModalProps>) {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const mainImage = project.images.find(img => img.type === 'desktop') || project.images[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <button 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity cursor-default"
        onClick={onClose}
        aria-label="Close modal"
      />
      
      {/* Modal Content */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Project Image */}
          <div className="aspect-video bg-neutral-100 overflow-hidden rounded-t-2xl">
            {mainImage ? (
              <img
                src={mainImage.url}
                alt={mainImage.alt}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-primary-200 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-primary-600 font-medium">Project Preview</p>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <h2 className="text-3xl font-bold text-neutral-900">{project.title}</h2>
                {project.featured && (
                  <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                    ⭐ Nổi bật
                  </span>
                )}
              </div>
              
              <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                {project.longDescription || project.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mb-8">
                {project.demoUrl && (
                  <Button variant="primary" size="md" onClick={() => window.open(project.demoUrl, '_blank')}>
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Xem Demo
                  </Button>
                )}
                {project.sourceUrl && (
                  <Button variant="outline" size="md" onClick={() => window.open(project.sourceUrl, '_blank')}>
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    Xem Code
                  </Button>
                )}
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Technologies */}
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Công nghệ sử dụng</h3>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech) => (
                    <div
                      key={tech.id}
                      className="flex items-center gap-2 bg-neutral-100 px-4 py-2 rounded-lg"
                      style={{ backgroundColor: tech.color ? `${tech.color}20` : undefined }}
                    >
                      {tech.icon && <img src={tech.icon} alt={tech.name} className="w-5 h-5" />}
                      <span className="text-neutral-700 font-medium">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Info */}
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Thông tin dự án</h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-neutral-500 text-sm">Danh mục:</span>
                    <p className="text-neutral-900 font-medium capitalize">
                      {project.category.replace('-', ' ')}
                    </p>
                  </div>
                  <div>
                    <span className="text-neutral-500 text-sm">Thời gian:</span>
                    <p className="text-neutral-900 font-medium">
                      {new Date(project.startDate).toLocaleDateString('vi-VN')}
                      {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString('vi-VN')}`}
                    </p>
                  </div>
                  <div>
                    <span className="text-neutral-500 text-sm">Trạng thái:</span>
                    <p className="text-neutral-900 font-medium">
                      {(() => {
                        if (project.status === 'completed') return 'Hoàn thành';
                        if (project.status === 'in-progress') return 'Đang phát triển';
                        return 'Lên kế hoạch';
                      })()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-8">
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Điểm nổi bật</h3>
                <ul className="space-y-2">
                  {project.highlights.map((highlight) => (
                    <li key={`highlight-${highlight.substring(0, 20)}`} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-neutral-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Challenges */}
            {project.challenges && project.challenges.length > 0 && (
              <div className="mt-8">
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Thách thức & Giải pháp</h3>
                <ul className="space-y-2">
                  {project.challenges.map((challenge) => (
                    <li key={`challenge-${challenge.substring(0, 20)}`} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-accent-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-neutral-700">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
