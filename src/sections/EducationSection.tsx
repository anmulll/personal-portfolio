import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { CertBadge } from '../components/CertBadge';
import { CertModal } from '../components/CertModal';
import { AnimatedSection } from '../components/AnimatedSection';
import {
  educationHistory,
  certifications,
  type CertificationItem
} from '../data/portfolio';
import { GraduationCap, Award } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <AnimatedSection
      id="education"
      className="py-20 sm:py-28 bg-[#F5F5F7]/50 dark:bg-[#141416]/50 border-y border-[#E5E5EA] dark:border-[#262629]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          label="06 — Background"
          title="Education & Credentials"
          subtitle="Academic degree pursuit and structured professional certifications in software engineering and digital design."
          align="center"
        />

        {/* Academic Education (2-column balanced row) */}
        <div className="mb-14">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] mb-5 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#111111] dark:text-[#f5f5f7]" />
            <span>Academic Education</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {educationHistory.map((edu, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] shadow-sm hover:border-[#111111]/25 dark:hover:border-white/25 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-medium text-[#86868B] dark:text-[#a1a1a6]">
                      {edu.period}
                    </span>
                    {edu.gpa && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#111111] dark:text-[#f5f5f7] border border-[#E5E5EA] dark:border-[#3A3A3D]">
                        {edu.gpa}
                      </span>
                    )}
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-[#111111] dark:text-[#f5f5f7] tracking-tight">
                    {edu.degree}
                  </h4>
                  <p className="text-sm font-medium text-[#86868B] dark:text-[#a1a1a6] mt-0.5 mb-2.5">
                    {edu.institution}
                  </p>
                </div>
                {edu.description && (
                  <p className="text-xs sm:text-sm text-[#86868B] dark:text-[#a1a1a6] leading-relaxed">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Gallery (4 columns x 2 balanced rows on desktop) */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#86868B] dark:text-[#a1a1a6] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#111111] dark:text-[#f5f5f7]" />
              <span>Certifications & Structured Training</span>
            </h3>
            <span className="text-[11px] font-mono text-[#86868B] dark:text-[#a1a1a6]">
              {certifications.length} Credentials
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {certifications.map((cert, idx) => (
              <CertBadge key={idx} cert={cert} onSelect={setSelectedCert} />
            ))}
          </div>
        </div>
      </div>

      <CertModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </AnimatedSection>
  );
};
