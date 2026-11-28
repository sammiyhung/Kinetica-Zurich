import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PocketFoyerEventConfig } from '../config/eventConfig';
import { playDetentClick } from '../utils/sound';

interface TopNavProps {
  config: PocketFoyerEventConfig;
  soundEnabled: boolean;
}

export function TopNav({ config, soundEnabled }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = () => {
      if (mq.matches) {
        setMobileMenuOpen(false);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const handleLinkClick = () => {
    playDetentClick(soundEnabled);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#F5F4F0]/95 backdrop-blur-sm border-b border-[#141413]/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="font-display text-lg font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D9381E]"
        >
          {config.brand.wordmark}
        </a>

        {/* Zone 2: 4 single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#5C5B57]"
        >
          {config.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="hover:text-[#141413] hover:underline underline-offset-4 decoration-[#D9381E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D9381E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#rsvp"
            onClick={handleLinkClick}
            className="inline-flex items-center justify-center min-h-[38px] px-4 py-2 text-xs font-medium bg-[#141413] text-[#F5F4F0] hover:bg-[#D9381E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D9381E]"
          >
            {config.brand.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => {
              playDetentClick(soundEnabled);
              setMobileMenuOpen((prev) => !prev);
            }}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#141413] border border-[#141413]/15 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#141413]/12 bg-[#F5F4F0] px-4 sm:px-6 py-3 flex flex-col"
        >
          {config.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="min-h-[44px] flex items-center text-sm font-medium text-[#141413] border-b border-[#141413]/10 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
