import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { AnimatedSection } from '../components/AnimatedSection';
import { contactLinks, personalInfo } from '../data/portfolio';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';

const renderContactIcon = (iconName: string) => {
  switch (iconName) {
    case 'Mail':
      return <Mail className="w-4 h-4 shrink-0" />;
    case 'Linkedin':
      return (
        <svg
          className="w-4 h-4 shrink-0 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 0 0-1.6 1.6 1.6 1.6 0 0 0 1.6 1.6 1.6 1.6 0 0 0 1.6-1.6 1.6 1.6 0 0 0-1.6-1.6Z" />
        </svg>
      );
    case 'Github':
    default:
      return (
        <svg
          className="w-4 h-4 shrink-0 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      );
  }
};

const EMAIL_ADDRESS = 'anamullah.dev@gmail.com';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(EMAIL_ADDRESS);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatedSection id="contact" className="py-24 sm:py-32 max-w-4xl mx-auto px-4 sm:px-6 text-center">
      <SectionHeader
        label="07 — Connect"
        title="Have an idea? Let's create something meaningful."
        subtitle="I am always open to discussing creative design projects, web development opportunities, or exploratory collaborations."
        align="center"
      />

      <div className="max-w-xl mx-auto mt-10">
        {/* Contact Links Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {contactLinks.map((link, idx) => (
            <motion.a
              key={idx}
              href={link.href}
              target={link.isExternal ? '_blank' : undefined}
              rel={link.isExternal ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1]
              }}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 border ${
                idx === 0
                  ? 'bg-[#111111] text-white dark:bg-[#f5f5f7] dark:text-[#111111] border-[#111111] dark:border-[#f5f5f7] hover:opacity-90 shadow-sm'
                  : 'bg-white dark:bg-[#1D1D1F] text-[#111111] dark:text-[#f5f5f7] border-[#E5E5EA] dark:border-[#333336] hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E]'
              }`}
            >
              {renderContactIcon(link.iconName)}
              <span>{link.label}</span>
              {link.isExternal && <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />}
            </motion.a>
          ))}
        </div>

        {/* Quick Copy Email Pill */}
        <div className="mt-6 flex justify-center">
          <motion.button
            type="button"
            onClick={handleCopyEmail}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="max-w-full inline-flex items-center gap-2 sm:gap-2.5 px-4 py-2 rounded-full text-xs font-mono bg-[#F5F5F7] dark:bg-[#1D1D1F] border border-[#E5E5EA] dark:border-[#333336] text-[#86868B] dark:text-[#a1a1a6] hover:text-[#111111] dark:hover:text-[#f5f5f7] hover:border-[#111111]/30 dark:hover:border-white/30 transition-colors"
          >
            <span className="truncate">{EMAIL_ADDRESS}</span>
            <span className="h-3.5 w-[1px] bg-[#E5E5EA] dark:bg-[#333336]" />
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-sans font-medium"
                >
                  <Check className="w-3.5 h-3.5" />
                  Copied!
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-1 font-sans font-medium"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Location note */}
        <p className="mt-6 text-xs text-[#86868B] dark:text-[#a1a1a6]">
          Based in {personalInfo.location} · Open to remote collaboration
        </p>
      </div>
    </AnimatedSection>
  );
};
