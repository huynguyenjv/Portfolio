import { useState, useMemo } from 'react';
import Section from "../ui/Section";
import ProjectCard from '../ui/ProjectCard';
import ProjectModal from '../ui/ProjectModal';
import type { Project, ProjectCategory } from '../../types';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'all'>('all');

  // Sample projects data (trong thực tế sẽ load từ API hoặc CMS)
  const projects: Project[] = useMemo(() => [
    {
      id: 'project-1',
      title: 'E-commerce Platform',
      description: 'Nền tảng thương mại điện tử hiện đại với giao diện responsive và các tính năng thanh toán tích hợp.',
      longDescription: 'Một nền tảng thương mại điện tử hoàn chỉnh được xây dựng với React và Node.js, tích hợp thanh toán, quản lý inventory, và dashboard admin chi tiết.',
      technologies: [
        { id: 'react', name: 'React', category: 'frontend', color: '#61DAFB' },
        { id: 'typescript', name: 'TypeScript', category: 'frontend', color: '#3178C6' },
        { id: 'nodejs', name: 'Node.js', category: 'backend', color: '#339933' },
        { id: 'mongodb', name: 'MongoDB', category: 'database', color: '#47A248' },
        { id: 'stripe', name: 'Stripe', category: 'other', color: '#635BFF' },
      ],
      images: [
        { id: 'img1', url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600', alt: 'E-commerce homepage', type: 'desktop' },
      ],
      demoUrl: 'https://demo-ecommerce.example.com',
      sourceUrl: 'https://github.com/example/ecommerce',
      featured: true,
      category: 'web-development',
      startDate: '2024-01-15',
      endDate: '2024-06-20',
      status: 'completed',
      highlights: [
        'Giao diện responsive hoàn toàn, tối ưu cho mobile',
        'Tích hợp thanh toán Stripe với bảo mật cao',
        'Dashboard admin với real-time analytics',
        'System quản lý inventory tự động',
        'SEO-friendly với SSR'
      ],
      challenges: [
        'Tối ưu performance cho catalog với hàng nghìn sản phẩm',
        'Implement real-time inventory updates',
        'Xây dựng system thanh toán an toàn và đáng tin cậy'
      ]
    },
    {
      id: 'project-2',
      title: 'Task Management App',
      description: 'Ứng dụng quản lý công việc với tính năng collaboration real-time và notifications.',
      longDescription: 'Ứng dụng quản lý task phong cách Trello với drag-and-drop, real-time collaboration, và notifications push.',
      technologies: [
        { id: 'vue', name: 'Vue.js', category: 'frontend', color: '#4FC08D' },
        { id: 'firebase', name: 'Firebase', category: 'backend', color: '#FFCA28' },
        { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', color: '#06B6D4' },
      ],
      images: [
        { id: 'img2', url: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600', alt: 'Task board interface', type: 'desktop' },
      ],
      demoUrl: 'https://demo-taskapp.example.com',
      sourceUrl: 'https://github.com/example/taskapp',
      featured: false,
      category: 'web-development',
      startDate: '2024-03-01',
      endDate: '2024-05-15',
      status: 'completed',
      highlights: [
        'Drag & drop interface với smooth animations',
        'Real-time collaboration với WebSocket',
        'Push notifications đa nền tảng',
        'Offline support với data sync'
      ]
    },
    {
      id: 'project-3',
      title: 'Mobile Banking App UI',
      description: 'Thiết kế UI/UX cho ứng dụng ngân hàng mobile với focus về security và user experience.',
      longDescription: 'Thiết kế hoàn chỉnh cho ứng dụng ngân hàng mobile, từ wireframes đến prototype tương tác, với focus về security và accessibility.',
      technologies: [
        { id: 'figma', name: 'Figma', category: 'design', color: '#F24E1E' },
        { id: 'reactnative', name: 'React Native', category: 'mobile', color: '#61DAFB' },
        { id: 'sketch', name: 'Sketch', category: 'design', color: '#F7B500' },
      ],
      images: [
        { id: 'img3', url: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600', alt: 'Mobile banking UI screens', type: 'mobile' },
      ],
      featured: true,
      category: 'ui-ux',
      startDate: '2024-02-10',
      endDate: '2024-04-25',
      status: 'completed',
      highlights: [
        'User research và persona development',
        'Accessibility-first design approach',
        'Biometric authentication UX flow',
        'Dark mode support'
      ]
    },
    {
      id: 'project-4',
      title: 'API Gateway Service',
      description: 'Microservice API Gateway với rate limiting, authentication và monitoring.',
      longDescription: 'API Gateway service được xây dựng để quản lý traffic, authentication, rate limiting cho hệ thống microservices.',
      technologies: [
        { id: 'golang', name: 'Go', category: 'backend', color: '#00ADD8' },
        { id: 'redis', name: 'Redis', category: 'database', color: '#DC382D' },
        { id: 'docker', name: 'Docker', category: 'devops', color: '#2496ED' },
        { id: 'kubernetes', name: 'Kubernetes', category: 'devops', color: '#326CE5' },
      ],
      images: [
        { id: 'img4', url: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600', alt: 'API monitoring dashboard', type: 'desktop' },
      ],
      sourceUrl: 'https://github.com/example/api-gateway',
      featured: false,
      category: 'api',
      startDate: '2024-07-01',
      status: 'in-progress',
      highlights: [
        'High-performance với Go và goroutines',
        'Distributed rate limiting với Redis',
        'JWT authentication và authorization',
        'Real-time monitoring và metrics'
      ]
    }
  ], []);

  // Filter categories
  const categories = [
    { key: 'all', label: 'Tất cả', count: projects.length },
    { key: 'web-development', label: 'Web Development', count: projects.filter(p => p.category === 'web-development').length },
    { key: 'mobile-app', label: 'Mobile App', count: projects.filter(p => p.category === 'mobile-app').length },
    { key: 'ui-ux', label: 'UI/UX Design', count: projects.filter(p => p.category === 'ui-ux').length },
    { key: 'api', label: 'API & Backend', count: projects.filter(p => p.category === 'api').length },
  ];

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
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Dự án <span className="text-primary-600">nổi bật</span>
            </h2>
            <p className="text-xl text-neutral-300 max-w-3xl mx-auto mb-8">
              Khám phá một số dự án tôi đã thực hiện, từ website cá nhân đến ứng dụng doanh nghiệp. 
              Mỗi dự án là một hành trình học hỏi và sáng tạo.
            </p>
            
            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">{projects.length}</div>
                <div className="text-sm text-neutral-600">Dự án hoàn thành</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">{featuredProjects.length}</div>
                <div className="text-sm text-neutral-600">Dự án nổi bật</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">
                  {Array.from(new Set(projects.flatMap(p => p.technologies.map(t => t.category)))).length}
                </div>
                <div className="text-sm text-neutral-600">Công nghệ</div>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveFilter(category.key as ProjectCategory | 'all')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  activeFilter === category.key
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-800 text-neutral-500 hover:text-primary-600 hover:bg-primary-50 border border-gray-700'
                }`}
              >
                {category.label}
                <span className={`ml-2 text-sm ${
                  activeFilter === category.key ? 'text-primary-100' : 'text-neutral-200'
                }`}>
                  ({category.count})
                </span>
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-neutral-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">Không có dự án nào</h3>
              <p className="text-neutral-600">Chưa có dự án nào trong danh mục này.</p>
            </div>
          )}

          {/* Call to action */}
          <div className="text-center bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20 rounded-2xl p-12 shadow-soft">
            <h3 className="text-2xl font-bold text-white mb-4">
              Có ý tưởng dự án?
            </h3>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              Tôi luôn sẵn sàng lắng nghe và thảo luận về những ý tưởng mới. 
              Hãy liên hệ để chúng ta có thể tạo ra điều gì đó tuyệt vời cùng nhau!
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
