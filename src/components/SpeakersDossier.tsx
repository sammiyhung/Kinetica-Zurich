import { useState } from 'react';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import type { PocketFoyerEventConfig } from '../config/eventConfig';
import { playDetentClick } from '../utils/sound';
import { ResilientImage } from './ResilientImage';

interface SpeakersDossierProps {
  config: PocketFoyerEventConfig;
  soundEnabled: boolean;
  onJumpToSession: (sessionId: string) => void;
}

export function SpeakersDossier({
  config,
  soundEnabled,
  onJumpToSession,
}: SpeakersDossierProps) {
  const { speakersSection } = config;
  const [flippedIds, setFlippedIds] = useState<string[]>([]);

  const toggleCard = (speakerId: string) => {
    playDetentClick(soundEnabled);
    setFlippedIds((prev) =>
      prev.includes(speakerId)
        ? prev.filter((id) => id !== speakerId)
        : [...prev, speakerId],
    );
  };

  return (
    <section id="speakers" className="border-b border-[#141413]/12 bg-[#EAE8E2]/45">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D9381E] mb-3">
              {speakersSection.chapterLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141413] leading-[1.08] text-balance mb-4">
              {speakersSection.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed">
              {speakersSection.intro}
            </p>
          </div>
          <p className="text-xs text-[#5C5B57] font-mono tabular-nums shrink-0">
            03 Featured Keynotes &amp; Lab Directors
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {speakersSection.speakers.map((speaker, idx) => {
            const isFlipped = flippedIds.includes(speaker.id);

            return (
              <article
                key={speaker.id}
                className="flex flex-col border border-[#141413]/15 bg-[#F5F4F0]"
              >
                {/* Toggleable Plate: Portrait vs Curatorial Dossier */}
                {!isFlipped ? (
                  <div className="relative flex flex-col flex-1 justify-between">
                    <ResilientImage
                      src={speaker.image}
                      alt={speaker.imageAlt}
                      aspectClassName="aspect-[3/4] w-full"
                      fallbackLabel={speaker.name}
                    />
                    <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 flex-1">
                      <div>
                        <div className="text-xs text-[#5C5B57] mb-1.5">
                          Plate 0{idx + 1} · {speaker.city}
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-[#141413] tracking-tight">
                          {speaker.name}
                        </h3>
                        <p className="text-sm text-[#5C5B57] mt-1">
                          {speaker.role} · {speaker.organization}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#141413]/12 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#141413] truncate">
                          {speaker.talkTitle}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleCard(speaker.id)}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium border border-[#141413]/20 hover:bg-[#141413] hover:text-[#F5F4F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9381E]"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>Dossier</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 sm:p-7 flex flex-col justify-between flex-1 min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] bg-[#141413] text-[#F5F4F0]">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#F5F4F0]/15">
                        <span className="font-mono text-xs text-[#D9381E] tabular-nums truncate">
                          {speaker.sessionSlot}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleCard(speaker.id)}
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1.5 text-xs text-[#F5F4F0]/80 hover:text-[#F5F4F0] border border-[#F5F4F0]/20 shrink-0 cursor-pointer"
                        >
                          <RotateCw className="w-3 h-3" />
                          <span>Portrait</span>
                        </button>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl font-semibold tracking-tight mb-1">
                          {speaker.name}
                        </h3>
                        <p className="text-xs text-[#F5F4F0]/65">
                          {speaker.role} · {speaker.organization}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-medium text-[#F5F4F0]/60">
                          Symposium Talk
                        </div>
                        <p className="font-display text-lg font-medium text-[#F5F4F0]">
                          {speaker.talkTitle}
                        </p>
                        <p className="text-sm text-[#F5F4F0]/80 leading-relaxed">
                          {speaker.abstract}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#F5F4F0]/15 space-y-2 text-xs text-[#F5F4F0]/75">
                        <div>
                          <span className="text-[#F5F4F0]/50">Selected Work: </span>
                          {speaker.notableWork}
                        </div>
                        <div>
                          <span className="text-[#F5F4F0]/50">Publication: </span>
                          {speaker.monographNote}
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-[#F5F4F0]/15 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          playDetentClick(soundEnabled);
                          onJumpToSession(speaker.sessionId);
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-medium text-[#F5F4F0] hover:text-[#D9381E] transition-colors cursor-pointer"
                      >
                        <span>View in Schedule</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
