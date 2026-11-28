import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Scissors, Volume2, VolumeX } from 'lucide-react';
import type { PocketFoyerEventConfig } from '../config/eventConfig';
import { playDetentClick, playPaperTearSound } from '../utils/sound';

interface OpeningPassGateProps {
  config: PocketFoyerEventConfig;
  isOpen: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onComplete: () => void;
}

export function OpeningPassGate({
  config,
  isOpen,
  soundEnabled,
  onToggleSound,
  onComplete,
}: OpeningPassGateProps) {
  const { openingExperience } = config;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [tearProgress, setTearProgress] = useState(0); // 0 to 1
  const [isDragging, setIsDragging] = useState(false);
  const [isTorn, setIsTorn] = useState(false);

  const triggerTear = () => {
    if (isTorn) return;
    setTearProgress(1);
    setIsTorn(true);
    playPaperTearSound(soundEnabled);
    window.setTimeout(() => {
      onComplete();
    }, 620);
  };

  const updateProgressFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const raw = (clientX - rect.left) / Math.max(rect.width, 1);
    const clamped = Math.max(0, Math.min(1, raw));
    setTearProgress(clamped);

    if (clamped >= 0.72) {
      setIsDragging(false);
      triggerTear();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isTorn) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    playDetentClick(soundEnabled);
    updateProgressFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isTorn) return;
    updateProgressFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    if (!isDragging || isTorn) return;
    setIsDragging(false);
    if (tearProgress < 0.72) {
      setTearProgress(0);
    }
  };

  const handleSkip = () => {
    playDetentClick(soundEnabled);
    onComplete();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="opening-gate"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F5F4F0] drafting-grid text-[#141413] p-4 sm:p-6 md:p-8 overflow-y-auto overflow-x-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Symposium Admission Credential"
        >
          {/* Top Utility Bar inside Entrance */}
          <div className="flex items-center justify-between gap-3 max-w-6xl w-full mx-auto shrink-0">
            <span className="font-mono text-xs tracking-wider uppercase text-[#5C5B57] tabular-nums truncate">
              {openingExperience.passNumber}
            </span>

            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex items-center gap-2 min-h-[40px] px-3 py-2 text-xs font-medium text-[#5C5B57] hover:text-[#141413] border border-[#141413]/15 bg-[#F5F4F0] rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#D9381E] whitespace-nowrap shrink-0 cursor-pointer"
                aria-label={soundEnabled ? 'Mute tactile audio' : 'Enable tactile audio'}
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-[#D9381E]" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
                <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
              </button>

              <button
                type="button"
                onClick={handleSkip}
                className="min-h-[40px] px-2.5 sm:px-3 py-2 text-xs font-medium text-[#141413] hover:text-[#D9381E] transition-colors underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#D9381E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {openingExperience.skipLabel}
              </button>
            </div>
          </div>

          {/* Center Perforated Physical Credential Card */}
          <div className="flex-1 flex items-center justify-center py-4 sm:py-6 my-auto">
            <div className="w-full max-w-xl">
              {/* Upper Credential Body */}
              <motion.div
                animate={
                  isTorn
                    ? { y: -12, opacity: 0.92 }
                    : { y: 0, opacity: 1 }
                }
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#EAE8E2] border border-[#141413]/20 p-5 sm:p-8 md:p-10 relative"
              >
                {/* Architectural corner registration marks */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141413]/15 pb-3.5 sm:pb-4 mb-6 sm:mb-8">
                  <span className="text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[#5C5B57]">
                    {openingExperience.badgeLabel}
                  </span>
                  <span className="font-mono text-xs text-[#141413] tabular-nums">
                    {openingExperience.dateLine}
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#141413] leading-[0.98] text-balance mb-4 sm:mb-5">
                  {openingExperience.headline}
                </h1>

                <p className="text-sm sm:text-base md:text-lg text-[#5C5B57] leading-relaxed max-w-md mb-6 sm:mb-8">
                  {openingExperience.subline}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 pt-4 sm:pt-5 border-t border-[#141413]/12 text-xs text-[#5C5B57]">
                  <span>{openingExperience.venueLine}</span>
                  <span className="font-mono tabular-nums text-[#141413]">
                    {config.brand.editionLabel}
                  </span>
                </div>
              </motion.div>

              {/* Perforated Tear Line */}
              <div className="relative h-5 flex items-center bg-[#EAE8E2] border-x border-[#141413]/20 overflow-hidden">
                {/* Left & Right semicircular ticket notches */}
                <span className="absolute -left-2.5 w-5 h-5 rounded-full bg-[#F5F4F0] border-r border-[#141413]/20" />
                <span className="absolute -right-2.5 w-5 h-5 rounded-full bg-[#F5F4F0] border-l border-[#141413]/20" />
                <div className="w-full h-2.5 perforation-line opacity-80" />
                {/* Progress shear indicator */}
                <div
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#D9381E] transition-all duration-75"
                  style={{ width: `${tearProgress * 100}%` }}
                />
              </div>

              {/* Detachable Bottom Tear Stub */}
              <motion.div
                animate={
                  isTorn
                    ? {
                        y: 68,
                        rotate: 3.5,
                        opacity: 0,
                      }
                    : {
                        y: tearProgress * 8,
                        rotate: tearProgress * 0.8,
                        opacity: 1,
                      }
                }
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#EAE8E2] border border-t-0 border-[#141413]/20 p-4 sm:px-8 sm:py-6 md:px-10"
              >
                {/* Interactive Drag Track */}
                <div
                  ref={trackRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  role="slider"
                  tabIndex={0}
                  aria-label="Slide across perforation to tear pass and enter"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(tearProgress * 100)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
                      e.preventDefault();
                      triggerTear();
                    }
                  }}
                  className="relative min-h-[48px] bg-[#F5F4F0] border border-[#141413]/20 flex items-center justify-between gap-2 px-2.5 sm:px-4 py-1.5 select-none touch-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-[#D9381E]"
                >
                  {/* Fill bar */}
                  <div
                    className="absolute inset-y-0 left-0 bg-[#D9381E]/10 pointer-events-none"
                    style={{ width: `${tearProgress * 100}%` }}
                  />

                  <div className="relative z-10 flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 bg-[#141413] text-[#F5F4F0] shrink-0 transition-transform"
                      style={{
                        transform: `translateX(${tearProgress * 18}px)`,
                      }}
                    >
                      <Scissors className="w-4 h-4" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#141413] truncate">
                      {isTorn ? 'Credential unsealed' : openingExperience.tearInstruction}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerTear();
                    }}
                    className="relative z-10 inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 bg-[#D9381E] text-[#F5F4F0] text-xs font-medium hover:bg-[#B82C15] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Enter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Quiet Footer inside Entrance */}
          <div className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto text-xs text-[#5C5B57] shrink-0">
            <span className="truncate">{config.brand.eventSubtitle}</span>
            <span className="hidden sm:inline font-mono tabular-nums shrink-0">
              {config.venueSection.coordinates}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
