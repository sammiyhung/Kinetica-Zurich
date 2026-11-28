import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { PocketFoyerEventConfig } from '../config/eventConfig';
import { playDetentClick } from '../utils/sound';

interface FooterProps {
  config: PocketFoyerEventConfig;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReplayEntrance: () => void;
}

export function Footer({
  config,
  soundEnabled,
  onToggleSound,
  onReplayEntrance,
}: FooterProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(config.faqs[0]?.id ?? null);

  return (
    <footer className="bg-[#F5F4F0] text-[#141413]">
      {/* Essential Logistics & FAQ Strip */}
      <div className="border-b border-[#141413]/12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight mb-2">
              Practical Notes
            </h2>
            <p className="text-sm text-[#5C5B57]">
              Essential information for visiting speakers, engineers, and press.
            </p>
          </div>

          <div className="md:col-span-8 divide-y divide-[#141413]/12 border-t border-b border-[#141413]/12">
            {config.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => {
                      playDetentClick(soundEnabled);
                      setOpenFaqId(isOpen ? null : faq.id);
                    }}
                    aria-expanded={isOpen}
                    className="w-full min-h-[40px] flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9381E]"
                  >
                    <span className="font-medium text-sm sm:text-base text-[#141413]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#5C5B57] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#5C5B57] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#5C5B57] leading-relaxed max-w-[65ch]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quiet Architectural Footer */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-[#5C5B57]">
        <div className="space-y-1.5">
          <div className="font-display text-base font-semibold text-[#141413]">
            {config.brand.wordmark}
          </div>
          <p>{config.footer.copyright}</p>
          <p>{config.footer.codeOfConductNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          {config.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1.5 hover:text-[#141413] transition-colors"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-1.5 py-1.5 text-[#141413] hover:text-[#D9381E] transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playDetentClick(soundEnabled);
              onReplayEntrance();
            }}
            className="inline-flex items-center gap-1.5 py-1.5 text-[#141413] hover:text-[#D9381E] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Pass</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
