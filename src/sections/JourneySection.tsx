import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { TimelineItem } from '../components/TimelineItem';
import { AnimatedSection } from '../components/AnimatedSection';
import { journeyTimeline } from '../data/portfolio';

export const JourneySection: React.FC = () => {
  return (
    <AnimatedSection id="journey" className="py-20 sm:py-28 max-w-4xl mx-auto px-4 sm:px-6">
      <SectionHeader
        label="05 — Experience"
        title="Professional Journey"
        subtitle="Active roles in student leadership, creative direction, developer communities, and contract design."
        align="center"
      />

      <div className="max-w-2xl mx-auto pl-2 sm:pl-4">
        {journeyTimeline.map((item, index) => (
          <TimelineItem
            key={index}
            item={item}
            index={index}
            isLast={index === journeyTimeline.length - 1}
          />
        ))}
      </div>
    </AnimatedSection>
  );
};
