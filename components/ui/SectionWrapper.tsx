import React from 'react';

interface SectionWrapperProps {
  id: string;
  headingId: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export default function SectionWrapper({
  id,
  headingId,
  children,
  className = '',
  containerClassName = ''
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-12 md:py-20 ${className}`}
    >
      <div className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
