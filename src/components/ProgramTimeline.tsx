import { useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, Download } from 'lucide-react';
import type { PocketFoyerEventConfig, ScheduleSession } from '../config/eventConfig';
import { downloadSavedSessionsIcs } from '../utils/calendar';
import { playDetentClick } from '../utils/sound';

interface ProgramTimelineProps {
  config: PocketFoyerEventConfig;
  soundEnabled: boolean;
  savedSessionIds: string[];
  onToggleSaveSession: (sessionId: string) => void;
  highlightedSessionId: string | null;
}

type TrackFilter = 'All' | 'Keynote' | 'Lab' | 'Critique';

export function ProgramTimeline({
  config,
  soundEnabled,
  savedSessionIds,
  onToggleSaveSession,
  highlightedSessionId,
}: ProgramTimelineProps) {
  const { programSection } = config;
  const [selectedDayId, setSelectedDayId] = useState<string>(
    programSection.days[0]?.id ?? 'day-1',
  );
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('All');
  const [expandedSessionIds, setExpandedSessionIds] = useState<string[]>(['s-101']);

  const effectiveDayId = highlightedSessionId
    ? programSection.sessions.find((s) => s.id === highlightedSessionId)?.dayId ?? selectedDayId
    : selectedDayId;

  const activeDay =
    programSection.days.find((d) => d.id === effectiveDayId) ?? programSection.days[0];

  const filteredSessions = programSection.sessions.filter((session) => {
    const matchesDay = session.dayId === effectiveDayId;
    const matchesTrack = trackFilter === 'All' || session.track === trackFilter;
    return matchesDay && matchesTrack;
  });

  const savedSessions: ScheduleSession[] = programSection.sessions.filter((s) =>
    savedSessionIds.includes(s.id),
  );

  const toggleExpanded = (id: string) => {
    playDetentClick(soundEnabled);
    setExpandedSessionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const trackOptions: TrackFilter[] = ['All', 'Keynote', 'Lab', 'Critique'];

  return (
    <section id="program" className="border-b border-[#141413]/12 bg-[#F5F4F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        {/* Header & Itinerary Export Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D9381E] mb-3">
              {programSection.chapterLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141413] leading-[1.08] text-balance mb-4">
              {programSection.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed">
              {programSection.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs font-mono tabular-nums text-[#5C5B57]">
              {savedSessions.length} {savedSessions.length === 1 ? 'session' : 'sessions'} saved
            </span>
            <button
              type="button"
              onClick={() => {
                playDetentClick(soundEnabled);
                downloadSavedSessionsIcs(savedSessions, config);
              }}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2.5 text-xs font-medium bg-[#141413] text-[#F5F4F0] hover:bg-[#D9381E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9381E]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {savedSessions.length > 0 ? 'Export My Itinerary (.ics)' : 'Export Full Schedule (.ics)'}
              </span>
            </button>
          </div>
        </div>

        {/* Controls Row: Day Selector + Format Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#141413]/15">
          {/* Day Tabs */}
          <div
            className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto"
            role="tablist"
            aria-label="Symposium days"
          >
            {programSection.days.map((day) => {
              const isSelected = day.id === effectiveDayId;
              return (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    playDetentClick(soundEnabled);
                    setSelectedDayId(day.id);
                  }}
                  className={`min-h-[44px] px-2.5 sm:px-4 py-2 text-left border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D9381E] flex flex-col sm:flex-row sm:items-baseline sm:gap-2 ${
                    isSelected
                      ? 'bg-[#141413] text-[#F5F4F0] border-[#141413]'
                      : 'bg-[#EAE8E2]/60 text-[#141413] border-[#141413]/15 hover:bg-[#EAE8E2]'
                  }`}
                >
                  <span className="font-mono text-[11px] sm:text-xs tabular-nums opacity-75">
                    {day.label}
                  </span>
                  <span className="text-[11px] sm:text-xs font-medium truncate">
                    {day.dateLabel.replace('Friday, ', '').replace('Saturday, ', '').replace('Sunday, ', '')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Format Segmented Control */}
          <div
            className="grid grid-cols-4 sm:inline-flex items-center p-1 bg-[#EAE8E2] border border-[#141413]/12 w-full sm:w-auto self-start md:self-auto"
            role="group"
            aria-label="Filter sessions by format"
          >
            {trackOptions.map((option) => {
              const isSelected = trackFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    playDetentClick(soundEnabled);
                    setTrackFilter(option);
                  }}
                  className={`min-h-[38px] px-2 sm:px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center ${
                    isSelected
                      ? 'bg-[#F5F4F0] text-[#141413] shadow-xs'
                      : 'text-[#5C5B57] hover:text-[#141413]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Day Theme Subline */}
        {activeDay && (
          <div className="py-4 border-b border-[#141413]/10 flex items-center justify-between gap-4 text-xs text-[#5C5B57]">
            <span className="truncate">
              Theme: <strong className="font-medium text-[#141413]">{activeDay.theme}</strong>
            </span>
            <span className="font-mono tabular-nums shrink-0">
              {filteredSessions.length} {filteredSessions.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>
        )}

        {/* Schedule List */}
        {filteredSessions.length === 0 ? (
          <div className="py-16 text-center border-b border-[#141413]/12">
            <p className="text-sm text-[#5C5B57] mb-4">
              No {trackFilter.toLowerCase()} sessions scheduled on {activeDay?.dateLabel}.
            </p>
            <button
              type="button"
              onClick={() => {
                playDetentClick(soundEnabled);
                setTrackFilter('All');
              }}
              className="min-h-[40px] px-4 py-2 text-xs font-medium border border-[#141413]/20 hover:border-[#141413] cursor-pointer"
            >
              Show all formats
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#141413]/12 border-b border-[#141413]/12">
            {filteredSessions.map((session) => {
              const isExpanded =
                expandedSessionIds.includes(session.id) ||
                highlightedSessionId === session.id;
              const isSaved = savedSessionIds.includes(session.id);

              return (
                <article
                  key={session.id}
                  id={`session-${session.id}`}
                  className={`py-5 sm:py-6 transition-colors ${
                    highlightedSessionId === session.id ? 'bg-[#EAE8E2]/65 px-3 sm:px-4 -mx-3 sm:-mx-4' : ''
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
                    {/* Time Column */}
                    <div className="md:col-span-3 flex flex-wrap items-baseline justify-between gap-2 md:block">
                      <div className="font-mono text-sm sm:text-base font-medium text-[#141413] tabular-nums">
                        {session.startTime} — {session.endTime}
                      </div>
                      <div className="text-xs text-[#5C5B57] md:mt-1">
                        {session.track} · {session.room} · {session.duration}
                      </div>
                    </div>

                    {/* Title & Speaker */}
                    <div className="md:col-span-6">
                      <button
                        type="button"
                        onClick={() => toggleExpanded(session.id)}
                        aria-expanded={isExpanded}
                        className="text-left group w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9381E]"
                      >
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141413] group-hover:text-[#D9381E] transition-colors leading-snug">
                          {session.title}
                        </h3>
                      </button>
                      <p className="text-sm text-[#5C5B57] mt-1.5">
                        Led by <span className="text-[#141413] font-medium">{session.speaker}</span>
                      </p>

                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-[#141413]/10 space-y-2.5 max-w-[65ch]">
                          <p className="text-sm text-[#141413]/85 leading-relaxed">
                            {session.abstract}
                          </p>
                          <p className="text-xs text-[#5C5B57]">
                            Format note: {session.takeaway}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="md:col-span-3 flex items-center md:justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          playDetentClick(soundEnabled);
                          onToggleSaveSession(session.id);
                        }}
                        aria-pressed={isSaved}
                        className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9381E] ${
                          isSaved
                            ? 'bg-[#D9381E] text-[#F5F4F0] border-[#D9381E]'
                            : 'bg-transparent text-[#141413] border-[#141413]/20 hover:border-[#141413]'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                        <span>{isSaved ? 'Saved' : 'Save'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpanded(session.id)}
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? 'Collapse session abstract' : 'Expand session abstract'}
                        className="inline-flex items-center gap-1 min-h-[40px] px-3 py-2 text-xs font-medium text-[#5C5B57] hover:text-[#141413] border border-[#141413]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{isExpanded ? 'Less' : 'Brief'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
