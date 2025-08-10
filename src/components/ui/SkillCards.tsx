import type { Skill } from '../../types';

interface SkillCardProps {
  skill: Skill;
  variant?: 'card' | 'compact';
  featured?: boolean;
  viewMode?: 'grid' | 'list';
}

export default function SkillCards({ 
  skill, 
  variant = 'card', 
  featured = false,
  viewMode = 'grid' 
}: Readonly<SkillCardProps>) {
  const getLevelColor = (level: number) => {
    const colors = {
      1: 'from-red-400 to-red-500',
      2: 'from-orange-400 to-orange-500',
      3: 'from-yellow-400 to-yellow-500',
      4: 'from-blue-400 to-blue-600',
      5: 'from-green-400 to-emerald-600',
    };
    return colors[level as keyof typeof colors] || colors[3];
  };

  const getLevelPercentage = (level: number) => {
    return level * 20; // Convert 1-5 scale to percentage
  };

  const getLevelText = (level: number) => {
    const texts = {
      1: 'Cơ bản',
      2: 'Khá tốt', 
      3: 'Tốt',
      4: 'Giỏi',
      5: 'Chuyên gia',
    };
    return texts[level as keyof typeof texts] || 'Tốt';
  };

  if (variant === 'compact' || viewMode === 'list') {
    return (
      <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-neutral-200 hover:border-primary-300 hover:shadow-md transition-all duration-200">
        {/* Skill Icon/Avatar */}
        <div 
          className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
          style={{ backgroundColor: '#6B7280' }}
        >
          {skill.name.slice(0, 2).toUpperCase()}
        </div>
        
        {/* Skill Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-semibold text-neutral-900 truncate">{skill.name}</h4>
            <span className="text-sm text-neutral-600">{getLevelText(skill.level)}</span>
            {skill.experienceYears > 0 && (
              <span className="text-xs text-neutral-500 ml-2">
                <svg className="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {skill.experienceYears} năm
              </span>
            )}
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-neutral-200 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${getLevelColor(skill.level)} transition-all duration-500`}
              style={{ width: `${getLevelPercentage(skill.level)}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  // Card variant
  return (
    <div className={`group relative bg-gray-900 rounded-xl shadow-soft hover:shadow-large transition-all duration-300 overflow-hidden border border-gray-700 hover:border-primary-200 ${
      featured ? 'ring-2 ring-accent-500 ring-opacity-20' : ''
    }`}>
      {/* Skill Icon/Avatar */}
      <div className="p-6 pb-4">
        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg mb-4 mx-auto"
          style={{ backgroundColor: '#6B7280' }}
        >
          {skill.name.slice(0, 2).toUpperCase()}
        </div>

        {/* Featured Badge */}
        {(featured || skill.isFeatured) && (
          <div className="absolute top-4 right-4 bg-accent-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            ⭐
          </div>
        )}

        {/* Skill Name */}
        <h3 className="text-lg font-bold text-white text-center mb-2 group-hover:text-primary-600 transition-colors">
          {skill.name}
        </h3>

        {/* Category */}
        <div className="text-center mb-4">
          <span className="inline-block px-2 py-1 bg-neutral-100 text-neutral-400 rounded-md text-xs font-medium capitalize">
            {skill.category}
          </span>
        </div>

        {/* Level and Stats */}
        <div className="text-center space-y-3">
          <div>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-sm font-medium text-neutral-900">
                {getLevelText(skill.level)}
              </span>
              <span className="text-sm text-primary-600 font-bold">
                {getLevelPercentage(skill.level)}%
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-neutral-200 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${getLevelColor(skill.level)} transition-all duration-1000 ease-out`}
                style={{ width: `${getLevelPercentage(skill.level)}%` }}
              />
            </div>
          </div>

          {/* Description */}
          {skill.description && (
            <p className="text-sm text-neutral-400 line-clamp-2 leading-relaxed">
              {skill.description}
            </p>
          )}

          {/* Experience Years */}
          {skill.experienceYears > 0 && (
            <div className="flex items-center justify-center text-xs text-neutral-500 gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {skill.experienceYears} năm kinh nghiệm
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
