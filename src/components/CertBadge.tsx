import React from 'react';
import { Award } from 'lucide-react';
import type { CertificationItem } from '../data/portfolio';

interface CertBadgeProps {
  cert: CertificationItem;
}

export const CertBadge: React.FC<CertBadgeProps> = ({ cert }) => {
  return (
    <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] transition-all hover:border-[#111111]/30 dark:hover:border-white/30">
      <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#F5F5F7] dark:bg-[#2C2C2E] shrink-0 text-[#111111] dark:text-[#f5f5f7]">
        <Award className="w-4 h-4" />
      </div>
      <div>
        <h4 className="text-xs sm:text-sm font-semibold text-[#111111] dark:text-[#f5f5f7] leading-snug">
          {cert.title}
        </h4>
        <span className="text-[11px] font-medium text-[#86868B] dark:text-[#a1a1a6]">
          {cert.issuer}
        </span>
      </div>
    </div>
  );
};
