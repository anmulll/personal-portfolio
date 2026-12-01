import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ZoomIn } from 'lucide-react';
import type { CertificationItem } from '../data/portfolio';

interface CertBadgeProps {
  cert: CertificationItem;
  onSelect: (cert: CertificationItem) => void;
}

export const CertBadge: React.FC<CertBadgeProps> = ({ cert, onSelect }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(cert)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className="group h-full flex flex-col text-left overflow-hidden rounded-2xl bg-white dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] transition-shadow hover:border-[#111111]/30 dark:hover:border-white/30 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white cursor-pointer"
    >
      {/* Framed Certificate / Badge Thumbnail */}
      {cert.image && !imgError && (
        <div className="p-2.5 pb-0 w-full">
          <div
            className={`relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#E5E5EA]/80 dark:border-white/[0.08] ${
              cert.displayMode === 'badge'
                ? 'bg-[#F5F5F7] dark:bg-[#111113] flex items-center justify-center p-3 bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.04),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.07),transparent_70%)]'
                : 'bg-[#F5F5F7] dark:bg-[#141416]'
            }`}
          >
            <img
              src={cert.image}
              alt={`${cert.title} ${cert.displayMode === 'badge' ? 'badge' : 'certificate'}`}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className={
                cert.displayMode === 'badge'
                  ? 'h-full w-auto max-w-full object-contain rounded-lg drop-shadow-md transition-transform duration-500 ease-out group-hover:scale-110'
                  : 'w-full h-full object-cover dark:brightness-[0.94] dark:group-hover:brightness-100 transition-all duration-500 ease-out group-hover:scale-105'
              }
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 text-white text-[10px] font-medium backdrop-blur-md">
                <ZoomIn className="w-3 h-3" />
                {cert.displayMode === 'badge' ? 'View Badge' : 'Preview'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Card Metadata */}
      <div className="flex flex-1 flex-col justify-between p-3.5 w-full">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-xs sm:text-[13px] font-semibold text-[#111111] dark:text-[#f5f5f7] leading-snug line-clamp-2">
            {cert.title}
          </h4>
          {cert.url && (
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#86868B] dark:text-[#a1a1a6] group-hover:text-[#111111] dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          )}
        </div>

        <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[#E5E5EA]/60 dark:border-[#2C2C2E] text-[11px] font-medium text-[#86868B] dark:text-[#a1a1a6]">
          <span className="truncate">{cert.issuer}</span>
          <span className="font-mono shrink-0">{cert.year}</span>
        </div>
      </div>
    </motion.button>
  );
};
