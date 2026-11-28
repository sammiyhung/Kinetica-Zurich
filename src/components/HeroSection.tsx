import { useEffect, useState } from 'react';
import { ArrowDownRight, CalendarPlus } from 'lucide-react';
import type { PocketFoyerEventConfig } from '../config/eventConfig';
import { downloadMainEventIcs } from '../utils/calendar';
import { playDetentClick } from '../utils/sound';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  config: PocketFoyerEventConfig;
  soundEnabled: boolean;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(targetIso: string): CountdownParts {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export function HeroSection({ config, soundEnabled }: HeroSectionProps) {
  const { hero } = config;
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(hero.targetIsoDate),
  );
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(hero.targetIsoDate));
    }, 1000);
    const handleResize = () => setParallax({ x: 0, y: 0 });
    window.addEventListener('resize', handleResize);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [hero.targetIsoDate]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -10, y: ny * -10 });
  };

  const resetParallax = () => setParallax({ x: 0, y: 0 });

  return (
    <section
      id="top"
      className="border-b border-[#141413]/12 bg-[#F5F4F0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-16 lg:pb-14">
        {/* Main Asymmetric Architectural Split (Tablet & Desktop side-by-side) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline + Action + Live Tabular Countdown */}
          <div className="md:col-span-6 flex flex-col justify-between gap-7 sm:gap-8">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#5C5B57] mb-3 sm:mb-4">
                {hero.kicker}
              </p>

              <h1 className="font-display text-[clamp(2rem,4.2vw,4rem)] font-semibold tracking-tight leading-[1.03] text-[#141413] text-balance mb-5 sm:mb-6">
                {hero.headline}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#5C5B57] leading-relaxed max-w-xl mb-6 sm:mb-8">
                {hero.lead}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#rsvp"
                  onClick={() => playDetentClick(soundEnabled)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 sm:px-6 py-3 text-sm font-medium bg-[#D9381E] text-[#F5F4F0] hover:bg-[#B82C15] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#141413]"
                >
                  <span>{hero.primaryActionLabel}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href="#program"
                  onClick={() => playDetentClick(soundEnabled)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 py-3 text-sm font-medium text-[#141413] border border-[#141413]/20 hover:border-[#141413] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D9381E]"
                >
                  <span>{hero.secondaryActionLabel}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    playDetentClick(soundEnabled);
                    downloadMainEventIcs(config);
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 text-xs font-medium text-[#5C5B57] hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CalendarPlus className="w-4 h-4" />
                  <span>Add .ics</span>
                </button>
              </div>
            </div>

            {/* Live Tabular Countdown */}
            <div className="pt-5 sm:pt-6 border-t border-[#141413]/12">
              <p className="text-xs font-medium text-[#5C5B57] mb-3">
                Opening Keynote Countdown
              </p>
              <div className="grid grid-cols-4 gap-2 sm:gap-5 max-w-md font-mono tabular-nums">
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-medium text-[#141413]">
                    {String(countdown.days).padStart(3, '0')}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-[#5C5B57]">
                    Days
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-medium text-[#141413]">
                    {String(countdown.hours).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-[#5C5B57]">
                    Hours
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-medium text-[#141413]">
                    {String(countdown.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-[#5C5B57]">
                    Min
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-medium text-[#D9381E]">
                    {String(countdown.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-[#5C5B57]">
                    Sec
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Stretched Architectural Visual Plate */}
          <div className="md:col-span-6 flex flex-col">
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={resetParallax}
              className="relative flex-1 min-h-[240px] sm:min-h-[320px] md:min-h-[380px] lg:min-h-[460px] overflow-hidden border border-[#141413]/12 bg-[#EAE8E2]"
            >
              <div
                className="w-full h-full transition-transform duration-300 ease-out will-change-transform"
                style={{
                  transform: `scale(1.03) translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                }}
              >
                <ResilientImage
                  src={hero.image}
                  alt={hero.imageAlt}
                  aspectClassName="w-full h-full"
                  className="md:h-full object-cover"
                  fallbackLabel="Exhibition Nave Plate"
                />
              </div>
            </div>
            <p className="mt-2.5 text-xs text-[#5C5B57] italic">
              {hero.imageCaption}
            </p>
          </div>
        </div>

        {/* Full-Width 4-Column Operational Strip Below Hero Split */}
        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#141413]/15 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {hero.operationalStrip.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="text-xs font-medium text-[#5C5B57]">
                {item.label}
              </div>
              <div className="font-display text-base sm:text-lg lg:text-xl font-semibold text-[#141413] tabular-nums">
                {item.value}
              </div>
              <div className="text-xs text-[#5C5B57]">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
