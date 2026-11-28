import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import type { PocketFoyerEventConfig } from '../config/eventConfig';
import { playDetentClick } from '../utils/sound';

interface VenueSpatialMapProps {
  config: PocketFoyerEventConfig;
  soundEnabled: boolean;
}

export function VenueSpatialMap({ config, soundEnabled }: VenueSpatialMapProps) {
  const { venueSection } = config;
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    venueSection.zones[0]?.id ?? '',
  );

  const activeZone =
    venueSection.zones.find((z) => z.id === selectedZoneId) ?? venueSection.zones[0];

  return (
    <section id="venue" className="border-b border-[#141413]/12 bg-[#F5F4F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Architectural Context & Interactive Room Selector */}
          <div className="md:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#D9381E] mb-3">
                {venueSection.chapterLabel}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] leading-[1.1] text-balance mb-3">
                {venueSection.heading}
              </h2>
              <p className="text-sm text-[#5C5B57]">{venueSection.address}</p>
              <p className="font-mono text-xs text-[#5C5B57] tabular-nums mt-1">
                {venueSection.coordinates}
              </p>
            </div>

            {/* Room Selector List */}
            <div className="border border-[#141413]/15 divide-y divide-[#141413]/15">
              {venueSection.zones.map((zone, index) => {
                const isSelected = zone.id === activeZone?.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => {
                      playDetentClick(soundEnabled);
                      setSelectedZoneId(zone.id);
                    }}
                    className={`w-full min-h-[44px] text-left p-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9381E] ${
                      isSelected
                        ? 'bg-[#141413] text-[#F5F4F0]'
                        : 'bg-[#EAE8E2]/45 text-[#141413] hover:bg-[#EAE8E2]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-base font-semibold">
                        0{index + 1}. {zone.name}
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isSelected ? 'text-[#D9381E]' : 'text-[#5C5B57]'
                        }`}
                      >
                        {zone.capacity}
                      </span>
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        isSelected ? 'text-[#F5F4F0]/70' : 'text-[#5C5B57]'
                      }`}
                    >
                      {zone.level} · {zone.acoustics}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Transit & Map Link */}
            <div className="pt-2 space-y-3 text-sm text-[#5C5B57]">
              <p>{venueSection.transitNote}</p>
              <a
                href={venueSection.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] text-xs font-medium text-[#141413] hover:text-[#D9381E] underline underline-offset-4 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Open Directions in Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive SVG Architectural Floorplan & Zone Readout */}
          <div className="md:col-span-7 space-y-6">
            <div className="border border-[#141413]/15 bg-[#EAE8E2]/65 p-4 sm:p-6 lg:p-8">
              <div className="flex items-center justify-between text-xs text-[#5C5B57] mb-4">
                <span>Interactive Floorplan — Select a Wing</span>
                <span className="font-mono tabular-nums">Scale 1 : 400</span>
              </div>

              <svg
                viewBox="0 0 440 200"
                className="w-full h-auto bg-[#F5F4F0] border border-[#141413]/15"
                role="img"
                aria-label="Interactive floorplan of Kunsthalle Limmat symposium spaces"
              >
                {/* Architectural grid lines */}
                <defs>
                  <pattern
                    id="arch-grid"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="rgba(20,20,19,0.06)"
                      strokeWidth="0.75"
                    />
                  </pattern>
                </defs>
                <rect width="440" height="200" fill="url(#arch-grid)" />

                {/* Interactive Zones */}
                {venueSection.zones.map((zone, idx) => {
                  const isSelected = zone.id === activeZone?.id;
                  const { x, y, width, height } = zone.svgBounds;
                  return (
                    <g
                      key={zone.id}
                      onClick={() => {
                        playDetentClick(soundEnabled);
                        setSelectedZoneId(zone.id);
                      }}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${zone.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          playDetentClick(soundEnabled);
                          setSelectedZoneId(zone.id);
                        }
                      }}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        fill={isSelected ? '#141413' : '#EAE8E2'}
                        stroke={isSelected ? '#D9381E' : '#141413'}
                        strokeWidth={isSelected ? 2 : 1}
                        strokeOpacity={isSelected ? 1 : 0.35}
                      />
                      <text
                        x={x + 12}
                        y={y + 22}
                        fill={isSelected ? '#D9381E' : '#5C5B57'}
                        fontSize="9"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        0{idx + 1}
                      </text>
                      <text
                        x={x + 12}
                        y={y + 37}
                        fill={isSelected ? '#F5F4F0' : '#141413'}
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {zone.name}
                      </text>
                    </g>
                  );
                })}

                {/* Compass North Indicator */}
                <g transform="translate(414, 184)">
                  <text
                    x="0"
                    y="0"
                    textAnchor="middle"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#5C5B57"
                  >
                    N ↑
                  </text>
                </g>
              </svg>
            </div>

            {/* Selected Zone Detailed Specification */}
            {activeZone && (
              <div className="border border-[#141413]/15 bg-[#F5F4F0] p-6 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-[#141413]">
                    {activeZone.name}
                  </h3>
                  <span className="font-mono text-xs text-[#5C5B57] tabular-nums">
                    {activeZone.level} · {activeZone.capacity}
                  </span>
                </div>
                <p className="text-sm text-[#5C5B57] leading-relaxed">
                  {activeZone.description}
                </p>
                <div className="pt-3 border-t border-[#141413]/10 text-xs text-[#141413]">
                  <span className="text-[#5C5B57]">Featured Programming: </span>
                  {activeZone.activeHighlight}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
