import React from 'react';

/**
 * ToolCard Component
 * Reusable card component for displaying tool previews
 * Used across AcademicGround, FitnessProGuide, and WhatsUK
 */

export const ToolCard = ({
  title,
  description,
  icon,
  category,
  onClick,
  featured = false,
  comingSoon = false,
  usageCount
}) => {
  return (
    <div
      onClick={comingSoon ? undefined : onClick}
      className={`
        relative overflow-hidden rounded-lg border transition-all duration-200
        ${comingSoon 
          ? 'opacity-60 cursor-not-allowed bg-gray-50' 
          : 'cursor-pointer hover:shadow-lg hover:-translate-y-1 bg-white'
        }
        ${featured ? 'border-2 border-blue-500' : 'border-gray-200'}
        p-6
      `}
    >
      {/* Featured badge */}
      {featured && (
        <div className="absolute top-2 right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
          Popular
        </div>
      )}

      {/* Coming soon badge */}
      {comingSoon && (
        <div className="absolute top-2 right-2 bg-gray-400 text-white text-xs px-2 py-1 rounded-full">
          Coming Soon
        </div>
      )}

      {/* Icon */}
      <div className="flex items-center gap-4 mb-4">
        <div className="text-4xl">{icon}</div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {category && (
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              {category}
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {description}
      </p>

      {/* Usage count (if available) */}
      {usageCount && (
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span>{usageCount.toLocaleString()} uses</span>
        </div>
      )}

      {/* Action hint */}
      {!comingSoon && (
        <div className="mt-4 flex items-center text-sm text-blue-600 font-medium">
          <span>Use tool</span>
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      )}
    </div>
  );
};

/**
 * ToolGrid Component
 * Grid layout for displaying multiple tool cards
 */
export const ToolGrid = ({ children, columns = 3 }) => {
  const gridClass = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  }[columns] || 'grid-cols-1 md:grid-cols-3';

  return (
    <div className={`grid ${gridClass} gap-6`}>
      {children}
    </div>
  );
};

/**
 * ToolCategory Component
 * Section header for grouping tools by category
 */
export const ToolCategory = ({ title, description, icon, count }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        {icon && <span className="text-3xl">{icon}</span>}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {title}
            {count && <span className="text-gray-400 ml-2">({count})</span>}
          </h2>
          {description && (
            <p className="text-gray-600 text-sm mt-1">{description}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Example usage
export const ExampleToolPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <ToolCategory
        title="Academic Calculators"
        description="Essential tools for students"
        icon="📚"
        count={15}
      />
      
      <ToolGrid columns={3}>
        <ToolCard
          title="GPA Calculator"
          description="Calculate your GPA with support for multiple grading systems"
          icon="🎓"
          category="Grades"
          featured={true}
          usageCount={5234}
          onClick={() => console.log('Navigate to GPA calculator')}
        />
        
        <ToolCard
          title="Citation Generator"
          description="Generate citations in APA, MLA, and Chicago formats"
          icon="📝"
          category="Writing"
          usageCount={3891}
          onClick={() => console.log('Navigate to citation generator')}
        />
        
        <ToolCard
          title="Study Planner"
          description="Create optimized study schedules for your exams"
          icon="📅"
          category="Planning"
          comingSoon={true}
        />
      </ToolGrid>
    </div>
  );
};

export default ToolCard;
