import { useState, type CSSProperties } from 'react';
import { DEFAULT_EVENT_CONFIG, type PocketFoyerEventConfig } from './config/eventConfig';
import { OpeningPassGate } from './components/OpeningPassGate';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { ThesisExplorer } from './components/ThesisExplorer';
import { ProgramTimeline } from './components/ProgramTimeline';
import { SpeakersDossier } from './components/SpeakersDossier';
import { VenueSpatialMap } from './components/VenueSpatialMap';
import { RsvpClosingExperience } from './components/RsvpClosingExperience';
import { Footer } from './components/Footer';

interface AppProps {
  config?: PocketFoyerEventConfig;
}

export default function App({ config = DEFAULT_EVENT_CONFIG }: AppProps) {
  const [gateOpen, setGateOpen] = useState<boolean>(config.openingExperience.enabled);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [savedSessionIds, setSavedSessionIds] = useState<string[]>(['s-101']);
  const [highlightedSessionId, setHighlightedSessionId] = useState<string | null>(null);

  const handleToggleSaveSession = (sessionId: string) => {
    setSavedSessionIds((prev) =>
      prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId],
    );
  };

  const handleJumpToSession = (sessionId: string) => {
    setHighlightedSessionId(sessionId);
    const programEl = document.getElementById('program');
    if (programEl) {
      programEl.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      const sessionEl = document.getElementById(`session-${sessionId}`);
      sessionEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 260);
  };

  const handleReplayEntrance = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setGateOpen(true);
  };

  const themeVars = {
    '--pf-canvas': config.theme.canvasColor,
    '--pf-surface': config.theme.surfaceColor,
    '--pf-ink': config.theme.inkColor,
    '--pf-muted': config.theme.mutedInkColor,
    '--pf-accent': config.theme.accentColor,
  } as CSSProperties;

  return (
    <div style={themeVars} className="min-h-screen overflow-x-clip bg-[#F5F4F0] text-[#141413]">
      <OpeningPassGate
        config={config}
        isOpen={gateOpen}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onComplete={() => setGateOpen(false)}
      />

      <TopNav config={config} soundEnabled={soundEnabled} />

      <main>
        <HeroSection config={config} soundEnabled={soundEnabled} />

        <ThesisExplorer config={config} soundEnabled={soundEnabled} />

        <ProgramTimeline
          config={config}
          soundEnabled={soundEnabled}
          savedSessionIds={savedSessionIds}
          onToggleSaveSession={handleToggleSaveSession}
          highlightedSessionId={highlightedSessionId}
        />

        <SpeakersDossier
          config={config}
          soundEnabled={soundEnabled}
          onJumpToSession={handleJumpToSession}
        />

        <VenueSpatialMap config={config} soundEnabled={soundEnabled} />

        <RsvpClosingExperience
          config={config}
          soundEnabled={soundEnabled}
          onReplayEntrance={handleReplayEntrance}
        />
      </main>

      <Footer
        config={config}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onReplayEntrance={handleReplayEntrance}
      />
    </div>
  );
}
