import type { SectionProps } from '../../types';

export default function Section({ 
  id, 
  className = '', 
  children 
}: Readonly<SectionProps>) {
  return (
    <section 
      id={id}
      className={`py-16 md:py-20 lg:py-24 ${className}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
