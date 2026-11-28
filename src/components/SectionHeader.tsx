import React from 'react';

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  subtitle,
  align = 'center',
  className = ''
}) => {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-12 sm:mb-16 ${alignmentClass} ${className}`}>
      {label && (
        <span className="inline-block text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#86868B] dark:text-[#a1a1a6] mb-3">
          {label}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#111111] dark:text-[#f5f5f7] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#86868B] dark:text-[#a1a1a6] leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
};
