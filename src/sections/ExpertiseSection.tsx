import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { ExpertiseCard } from '../components/ExpertiseCard';
import { AnimatedSection } from '../components/AnimatedSection';
import { expertiseCategories } from '../data/portfolio';

export const ExpertiseSection: React.FC = () => {
  return (
    <AnimatedSection
      id="expertise"
      className="py-20 sm:py-28 bg-[#F5F5F7]/50 dark:bg-[#141416]/50 border-y border-[#E5E5EA] dark:border-[#262629]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="04 — Capabilities"
          title="Core Expertise"
          subtitle="A multidisciplinary foundation spanning visual aesthetics, user-centered experience, and robust frontend engineering."
          align="center"
        />

        {/* 3 Columns on desktop, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {expertiseCategories.map((expertise, idx) => (
            <ExpertiseCard key={expertise.categoryKey} expertise={expertise} index={idx} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};
