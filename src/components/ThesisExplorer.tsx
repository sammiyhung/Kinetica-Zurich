import { useState } from 'react';
import { Crosshair } from 'lucide-react';
import type { PocketFoyerEventConfig } from '../config/eventConfig';
import { playDetentClick } from '../utils/sound';
import { ResilientImage } from './ResilientImage';

interface ThesisExplorerProps {
  config: PocketFoyerEventConfig;
  soundEnabled: boolean;
}

export function ThesisExplorer({ config, soundEnabled }: ThesisExplorerProps) {
  const { thesisSection } = config;
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(
    thesisSection.pillars[0]?.overlayHotspots[0]?.id ?? '',
  );

  const activePillar = thesisSection.pillars[activePillarIndex] ?? thesisSection.pillars[0];
  const activeHotspot =
    activePillar.overlayHotspots.find((h) => h.id === selectedHotspotId) ??
    activePillar.overlayHotspots[0];

  const handleSelectPillar = (index: number) => {
    playDetentClick(soundEnabled);
    setActivePillarIndex(index);
    const nextFirstSpot = thesisSection.pillars[index]?.overlayHotspots[0]?.id ?? '';
    setSelectedHotspotId(nextFirstSpot);
  };

  return (
    <section id="thesis" className="border-b border-[#141413]/12 bg-[#F5F4F0] paper-grain">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-12">
          <p className="text-xs font-medium text-[#D9381E] mb-3">
            {thesisSection.chapterLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141413] leading-[1.08] text-balance mb-4 sm:mb-5">
            {thesisSection.heading}
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#5C5B57] leading-relaxed max-w-[68ch]">
            {thesisSection.intro}
          </p>
        </div>

        {/* Interactive Pillar Tabs */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 border border-[#141413]/15 bg-[#EAE8E2]/60 mb-8 sm:mb-10"
          role="tablist"
          aria-label="Symposium thesis pillars"
        >
          {thesisSection.pillars.map((pillar, index) => {
            const isActive = index === activePillarIndex;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectPillar(index)}
                className={`text-left p-4 sm:p-5 lg:p-6 min-h-[44px] transition-colors border-b md:border-b-0 md:border-r last:border-b-0 md:last:border-r-0 border-[#141413]/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9381E] ${
                  isActive
                    ? 'bg-[#141413] text-[#F5F4F0]'
                    : 'bg-transparent text-[#141413] hover:bg-[#EAE8E2]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3 mb-1.5 sm:mb-2">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'text-[#D9381E]' : 'text-[#5C5B57]'
                    }`}
                  >
                    {pillar.index}.
                  </span>
                  <span
                    className={`text-xs truncate ${
                      isActive ? 'text-[#F5F4F0]/70' : 'text-[#5C5B57]'
                    }`}
                  >
                    {pillar.subtitle}
                  </span>
                </div>
                <div className="font-display text-lg sm:text-xl font-semibold tracking-tight">
                  {pillar.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Asymmetric 12-Col Essay + Interactive Specimen Schematic (Tablet & Desktop side-by-side) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Curatorial Essay & Margin Note */}
          <div className="md:col-span-6 lg:col-span-5 space-y-6 sm:space-y-8 order-2 md:order-1">
            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] leading-snug text-balance">
                {activePillar.essayLead}
              </h3>
              <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed max-w-[65ch]">
                {activePillar.essayBody}
              </p>
            </div>

            {/* Clean Margin Note Box (hairline all-around, no thick left bar) */}
            <div className="border border-[#141413]/15 bg-[#EAE8E2]/75 p-4 sm:p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5B57]">
                <span className="font-medium text-[#141413]">
                  {activePillar.marginNoteTitle}
                </span>
                <span className="font-mono tabular-nums">
                  {activePillar.specimenMetric}
                </span>
              </div>
              <p className="text-sm text-[#5C5B57] leading-relaxed">
                {activePillar.marginNoteText}
              </p>
            </div>

            {/* Interactive Hotspot Specification Readout */}
            {activeHotspot && (
              <div className="border-t border-[#141413]/15 pt-5">
                <div className="text-xs font-medium text-[#5C5B57] mb-2">
                  Selected Hardware Node ({activePillar.specimenLabel})
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-display text-lg font-semibold text-[#141413]">
                    {activeHotspot.code} · {activeHotspot.title}
                  </div>
                </div>
                <p className="text-sm text-[#5C5B57] mt-1">
                  {activeHotspot.spec}
                </p>
              </div>
            )}
          </div>

          {/* Interactive Specimen Plate with Clickable Inspection Pins */}
          <div className="md:col-span-6 lg:col-span-7 order-1 md:order-2">
            <div className="relative border border-[#141413]/15 bg-[#EAE8E2]">
              <ResilientImage
                src={thesisSection.artifactImage}
                alt={thesisSection.artifactAlt}
                aspectClassName="aspect-[4/3] w-full"
                fallbackLabel="Kinetic Actuator Specimen"
              />

              {/* Interactive Inspection Nodes */}
              {activePillar.overlayHotspots.map((spot) => {
                const isSelected = spot.id === activeHotspot?.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => {
                      playDetentClick(soundEnabled);
                      setSelectedHotspotId(spot.id);
                    }}
                    style={{
                      left: `${spot.xPercent}%`,
                      top: `${spot.yPercent}%`,
                    }}
                    aria-label={`Inspect ${spot.title}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] px-2 sm:px-2.5 py-1.5 flex items-center gap-1 sm:gap-1.5 font-mono text-[11px] sm:text-xs font-medium transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141413] ${
                      isSelected
                        ? 'bg-[#D9381E] text-[#F5F4F0] scale-105 shadow-md'
                        : 'bg-[#F5F4F0]/95 text-[#141413] border border-[#141413]/25 hover:border-[#D9381E]'
                    }`}
                  >
                    <Crosshair className="w-3.5 h-3.5 shrink-0" />
                    <span className="tabular-nums">{spot.code}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5B57]">
              <span className="italic">{thesisSection.artifactCaption}</span>
              <span>Select a marker to inspect mechanism tolerances</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
