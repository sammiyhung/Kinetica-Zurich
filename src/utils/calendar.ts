import type { PocketFoyerEventConfig, ScheduleSession } from '../config/eventConfig';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadMainEventIcs(config: PocketFoyerEventConfig): void {
  const { calendarDetails, brand } = config;
  const uid = `${brand.wordmark.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}@pocketfoyer.local`;
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pocket Foyer//Tech Event Microsite//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${calendarDetails.startIsoUtc}`,
    `DTEND:${calendarDetails.endIsoUtc}`,
    `SUMMARY:${escapeIcsText(calendarDetails.title)}`,
    `DESCRIPTION:${escapeIcsText(calendarDetails.description)}`,
    `LOCATION:${escapeIcsText(calendarDetails.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  triggerIcsDownload(icsLines, `${brand.wordmark.toLowerCase()}-2027.ics`);
}

function resolveSessionUtcWindow(dayId: string, startTime: string, endTime: string): { start: string; end: string } {
  const dayDateMap: Record<string, string> = {
    'day-1': '20271112',
    'day-2': '20271113',
    'day-3': '20271114',
  };
  const datePart = dayDateMap[dayId] ?? '20271112';
  const toUtcCompact = (hhmm: string) => {
    const [hStr, mStr] = hhmm.split(':');
    const hourUtc = Math.max(0, Number(hStr) - 1); // CET (UTC+1) in November
    return `${datePart}T${String(hourUtc).padStart(2, '0')}${mStr}00Z`;
  };
  return {
    start: toUtcCompact(startTime),
    end: toUtcCompact(endTime),
  };
}

export function downloadSavedSessionsIcs(
  sessions: ScheduleSession[],
  config: PocketFoyerEventConfig,
): void {
  if (sessions.length === 0) {
    downloadMainEventIcs(config);
    return;
  }

  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const events = sessions
    .map((session) => {
      const { start, end } = resolveSessionUtcWindow(session.dayId, session.startTime, session.endTime);
      return [
        'BEGIN:VEVENT',
        `UID:${session.id}@pocketfoyer.local`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:${escapeIcsText(`${config.brand.wordmark}: ${session.title}`)}`,
        `DESCRIPTION:${escapeIcsText(`${session.speaker} · ${session.track} · ${session.abstract}`)}`,
        `LOCATION:${escapeIcsText(`${session.room}, ${config.venueSection.venueName}, Zurich`)}`,
        'END:VEVENT',
      ].join('\r\n');
    })
    .join('\r\n');

  const icsBody = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pocket Foyer//Tech Event Itinerary//EN',
    'CALSCALE:GREGORIAN',
    events,
    'END:VCALENDAR',
  ].join('\r\n');

  triggerIcsDownload(icsBody, `${config.brand.wordmark.toLowerCase()}-my-itinerary.ics`);
}

function triggerIcsDownload(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
