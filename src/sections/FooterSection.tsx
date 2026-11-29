import React from 'react';
import { motion } from 'motion/react';
import { Frame, Mail, ArrowUpRight } from 'lucide-react';
import { contactLinks, personalInfo } from '../data/portfolio';

interface AnimatedContainerProps {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

const AnimatedContainer: React.FC<AnimatedContainerProps> = ({
  delay = 0.1,
  className = '',
  children
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(4px)', y: -8 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const renderSocialIcon = (iconName: string) => {
  switch (iconName) {
    case 'Mail':
      return <Mail className="me-1.5 size-4 shrink-0" strokeWidth={2.2} />;
    case 'Linkedin':
      return (
        <svg
          className="me-1.5 size-4 shrink-0 fill-current"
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
          className="me-1.5 size-4 shrink-0 fill-current"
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

const footerColumns = [
  {
    title: 'Navigation',
    delay: 0.1,
    links: [
      { label: 'Home', href: '#hero' },
      { label: 'About', href: '#about' },
      { label: 'Works', href: '#works' },
      { label: 'Expertise', href: '#expertise' }
    ]
  },
  {
    title: 'Background',
    delay: 0.2,
    links: [
      { label: 'Journey', href: '#journey' },
      { label: 'Education', href: '#education' },
      { label: 'Contact', href: '#contact' }
    ]
  },
  {
    title: 'Specialties',
    delay: 0.3,
    links: [
      { label: 'UI/UX Design', href: '#expertise' },
      { label: 'Visual Design', href: '#expertise' },
      { label: 'Web Development', href: '#expertise' }
    ]
  }
];

const CURRENT_YEAR = new Date().getFullYear();

export const FooterSection: React.FC = () => {
  return (
    <div className="relative z-10 w-full px-3 sm:px-6 mt-6 sm:mt-10">
      <footer className="relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center rounded-t-[2rem] md:rounded-t-[3rem] border-t border-black/10 dark:border-white/10 bg-[radial-gradient(35%_128px_at_50%_0%,rgba(17,17,17,0.06),transparent)] dark:bg-[radial-gradient(35%_128px_at_50%_0%,rgba(255,255,255,0.08),transparent)] px-5 sm:px-6 pt-10 sm:pt-12 pb-36 sm:pb-32 lg:pt-16">
        {/* Top subtle glowing hairline */}
        <div
          aria-hidden="true"
          className="bg-[#111111]/20 dark:bg-white/25 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur"
        />

        <div className="grid w-full gap-6 sm:gap-8 xl:grid-cols-3 xl:gap-8">
          {/* Brand Column */}
          <AnimatedContainer delay={0.1} className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#111111] dark:text-[#f5f5f7]">
              <Frame className="size-6 sm:size-7" strokeWidth={2.2} />
              <span className="text-base sm:text-lg font-semibold tracking-tight">Namss</span>
            </div>
            <p className="text-xs text-[#86868B] dark:text-[#a1a1a6] max-w-xs leading-relaxed">
              {personalInfo.primaryTagline} Based in {personalInfo.location}.
            </p>
            <p className="text-[#86868B] dark:text-[#a1a1a6] pt-1 text-xs">
              © {CURRENT_YEAR} {personalInfo.displayName}. All rights reserved.
            </p>
          </AnimatedContainer>

          {/* Links Columns */}
          <div className="mt-2 sm:mt-4 grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-4 xl:col-span-2 xl:mt-0">
            {footerColumns.map((col) => (
              <AnimatedContainer key={col.title} delay={col.delay}>
                <div className="mb-4 md:mb-0">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111] dark:text-[#e5e5ea]">
                    {col.title}
                  </h3>
                  <ul className="text-[#86868B] dark:text-[#a1a1a6] mt-4 space-y-2.5 text-sm">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="hover:text-[#111111] dark:hover:text-white inline-flex items-center transition-colors duration-200"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedContainer>
            ))}

            {/* Social Links Column */}
            <AnimatedContainer delay={0.4}>
              <div className="mb-4 md:mb-0">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111] dark:text-[#e5e5ea]">
                  Social Links
                </h3>
                <ul className="text-[#86868B] dark:text-[#a1a1a6] mt-4 space-y-2.5 text-sm">
                  {contactLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.isExternal ? '_blank' : undefined}
                        rel={link.isExternal ? 'noopener noreferrer' : undefined}
                        className="hover:text-[#111111] dark:hover:text-white inline-flex items-center transition-colors duration-200"
                      >
                        {renderSocialIcon(link.iconName)}
                        <span>{link.label}</span>
                        {link.isExternal && (
                          <ArrowUpRight className="ms-1 size-3 opacity-60" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          </div>
        </div>
      </footer>
    </div>
  );
};
