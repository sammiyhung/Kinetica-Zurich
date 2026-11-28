/**
 * Pocket Foyer Central Microsite Configuration
 * ---------------------------------------------------------------------------
 * Future Pocket Foyer users can customize every aspect of this Tech Event
 * microsite by modifying this configuration object without altering layout
 * components or interaction logic.
 */

export interface ThemeSettings {
  canvasColor: string;
  surfaceColor: string;
  inkColor: string;
  mutedInkColor: string;
  accentColor: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface OperationalMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ThesisPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  essayLead: string;
  essayBody: string;
  marginNoteTitle: string;
  marginNoteText: string;
  specimenLabel: string;
  specimenMetric: string;
  overlayHotspots: Array<{
    id: string;
    xPercent: number;
    yPercent: number;
    code: string;
    title: string;
    spec: string;
  }>;
}

export interface ScheduleSession {
  id: string;
  dayId: string;
  startTime: string;
  endTime: string;
  title: string;
  speaker: string;
  track: 'Keynote' | 'Lab' | 'Critique';
  room: string;
  duration: string;
  abstract: string;
  takeaway: string;
}

export interface ScheduleDay {
  id: string;
  label: string;
  dateLabel: string;
  theme: string;
}

export interface SpeakerProfile {
  id: string;
  name: string;
  role: string;
  organization: string;
  city: string;
  image: string;
  imageAlt: string;
  talkTitle: string;
  sessionSlot: string;
  abstract: string;
  monographNote: string;
  notableWork: string;
  sessionId: string;
}

export interface VenueZone {
  id: string;
  name: string;
  level: string;
  capacity: string;
  acoustics: string;
  description: string;
  activeHighlight: string;
  svgBounds: { x: number; y: number; width: number; height: number };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PocketFoyerEventConfig {
  templateMeta: {
    platformName: string;
    category: string;
    editionCode: string;
  };
  theme: ThemeSettings;
  brand: {
    wordmark: string;
    eventTitle: string;
    eventSubtitle: string;
    editionLabel: string;
    ctaLabel: string;
  };
  openingExperience: {
    enabled: boolean;
    badgeLabel: string;
    passNumber: string;
    headline: string;
    subline: string;
    tearInstruction: string;
    skipLabel: string;
    venueLine: string;
    dateLine: string;
  };
  navigation: NavItem[];
  hero: {
    kicker: string;
    headline: string;
    lead: string;
    primaryActionLabel: string;
    secondaryActionLabel: string;
    targetIsoDate: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
    operationalStrip: OperationalMetric[];
  };
  thesisSection: {
    chapterLabel: string;
    heading: string;
    intro: string;
    artifactImage: string;
    artifactAlt: string;
    artifactCaption: string;
    pillars: ThesisPillar[];
  };
  programSection: {
    chapterLabel: string;
    heading: string;
    intro: string;
    days: ScheduleDay[];
    sessions: ScheduleSession[];
  };
  speakersSection: {
    chapterLabel: string;
    heading: string;
    intro: string;
    speakers: SpeakerProfile[];
  };
  venueSection: {
    chapterLabel: string;
    heading: string;
    venueName: string;
    address: string;
    coordinates: string;
    transitNote: string;
    mapUrl: string;
    zones: VenueZone[];
  };
  rsvpSection: {
    chapterLabel: string;
    heading: string;
    intro: string;
    tracks: string[];
    workshops: string[];
    /**
     * Integration hook for external Pocket Foyer backends or webhooks.
     * Leave undefined for local browser demonstration mode.
     */
    webhookEndpoint?: string;
    whatsappNumber?: string;
    contactEmail: string;
  };
  faqs: FaqItem[];
  calendarDetails: {
    title: string;
    description: string;
    location: string;
    startIsoUtc: string;
    endIsoUtc: string;
  };
  footer: {
    copyright: string;
    pressKitUrl: string;
    codeOfConductNote: string;
  };
}

export const DEFAULT_EVENT_CONFIG: PocketFoyerEventConfig = {
  templateMeta: {
    platformName: 'Pocket Foyer',
    category: 'Tech Event',
    editionCode: 'PF-TECH-07',
  },
  theme: {
    canvasColor: '#F5F4F0',
    surfaceColor: '#EAE8E2',
    inkColor: '#141413',
    mutedInkColor: '#5C5B57',
    accentColor: '#D9381E',
  },
  brand: {
    wordmark: 'Kinetica',
    eventTitle: 'Kinetica Zurich 2027',
    eventSubtitle: 'Symposium on Computational Architecture, Tactile Robotics & Spatial Interfaces',
    editionLabel: 'Third Biennial Edition · Zurich',
    ctaLabel: 'Reserve Seat',
  },
  openingExperience: {
    enabled: true,
    badgeLabel: 'Symposium Admission Credential',
    passNumber: 'NO. 0418 / ZRH',
    headline: 'Kinetica 2027',
    subline: 'Where computation acquires weight, grain, and physical resistance.',
    tearInstruction: 'Slide across perforation or tap to unseal',
    skipLabel: 'Skip entrance',
    venueLine: 'Kunsthalle Limmat · Zurich',
    dateLine: '12–14 November 2027',
  },
  navigation: [
    { label: 'Thesis', href: '#thesis' },
    { label: 'Program', href: '#program' },
    { label: 'Speakers', href: '#speakers' },
    { label: 'Venue', href: '#venue' },
  ],
  hero: {
    kicker: '12–14 November 2027 · Kunsthalle Limmat, Zurich',
    headline: 'Systems that live in concrete, metal, and human hand.',
    lead: 'Three days of live hardware demonstrations, spatial interface critiques, and architectural computation for engineers, industrial designers, and systems researchers.',
    primaryActionLabel: 'Reserve Seat',
    secondaryActionLabel: 'Explore Program',
    targetIsoDate: '2027-11-12T09:00:00+01:00',
    image: '/src/assets/images/hero_kinetica_pavilion_1795784163511.jpg',
    imageAlt: 'Sunlit concrete and brushed aluminum kinetic pavilion inside Kunsthalle Limmat Zurich',
    imageCaption: 'Plate 01 — Main Exhibition Nave, Kunsthalle Limmat, Zurich.',
    operationalStrip: [
      { label: 'Dates', value: '12–14 Nov 2027', detail: '3 Full Symposium Days' },
      { label: 'Location', value: 'Zurich, CH', detail: 'Limmatstrasse 270' },
      { label: 'Attendance', value: '320 Seats', detail: 'Single-track & lab cohorts' },
      { label: 'Format', value: '18 Live Demos', detail: 'Keynotes, labs & critiques' },
    ],
  },
  thesisSection: {
    chapterLabel: 'Chapter 01 · The Thesis',
    heading: 'Beyond flat glass: returning software to physical craft.',
    intro: 'Software spent two decades retreating behind frictionless panes of glass. Kinetica gathers the labs building computational mechanisms you can hear click, feel resist, and inhabit at architectural scale.',
    artifactImage: '/src/assets/images/exhibition_kinetic_artifact_1795784163407.jpg',
    artifactAlt: 'Precision-machined aluminum and ceramic kinetic actuator resting on a travertine plinth',
    artifactCaption: 'Fig. 02 — Articulated compliant actuator prototype exhibited in the Kinetic Lab.',
    pillars: [
      {
        id: 'tactile',
        index: '01',
        title: 'Tactile Computation',
        subtitle: 'Force-feedback & mechanical detents',
        essayLead: 'Digital logic expressed through inertia, torque, and micro-ceramic tolerances.',
        essayBody:
          'When interfaces recover physical resistance, errors drop and muscle memory returns. Sessions in this track examine programmable clutches, magnetic detents, and silent pneumatic actuation for high-reliability instruments.',
        marginNoteTitle: 'Curatorial Note · A1',
        marginNoteText: 'All live benches run open-loop and closed-loop telemetry at 4 kHz without screen dependency.',
        specimenLabel: 'Actuator Specimen K-04',
        specimenMetric: '0.02 mm tolerance · 4 kHz loop',
        overlayHotspots: [
          {
            id: 'gear',
            xPercent: 50,
            yPercent: 54,
            code: 'M-01',
            title: 'Ceramic Involute Gear',
            spec: 'Zero-lubrication zirconia tooth profile',
          },
          {
            id: 'arm',
            xPercent: 78,
            yPercent: 34,
            code: 'L-02',
            title: 'Compliant Linkage Arm',
            spec: '3-axis force sensing up to 18 N',
          },
          {
            id: 'frame',
            xPercent: 34,
            yPercent: 31,
            code: 'F-03',
            title: 'Bead-Blasted Chassis',
            spec: '7075-T6 anodized aluminum frame',
          },
        ],
      },
      {
        id: 'spatial',
        index: '02',
        title: 'Spatial Typography',
        subtitle: 'Daylight projection & kinetic grids',
        essayLead: 'Type and information calibrated to room acoustics, sun angle, and movement.',
        essayBody:
          'How does typography behave when cast through motorized louvers or across twelve-meter concrete walls? Designers share field studies on ambient signage, low-glare optical waveguides, and architectural reading cadence.',
        marginNoteTitle: 'Curatorial Note · B2',
        marginNoteText: 'Featured installation in the Nave adjusts contrast dynamically against Zurich winter daylight.',
        specimenLabel: 'Optical Louver Array',
        specimenMetric: '14°–78° sweep · 6500K neutral',
        overlayHotspots: [
          {
            id: 'gear',
            xPercent: 48,
            yPercent: 52,
            code: 'O-01',
            title: 'Optical Encoder Drum',
            spec: '16-bit absolute angular positioning',
          },
          {
            id: 'arm',
            xPercent: 68,
            yPercent: 42,
            code: 'S-02',
            title: 'Acoustic Dampened Link',
            spec: 'Sub-22 dBA silent travel at peak torque',
          },
          {
            id: 'frame',
            xPercent: 28,
            yPercent: 48,
            code: 'C-03',
            title: 'Bus Controller Bay',
            spec: 'Deterministic EtherCAT node interface',
          },
        ],
      },
      {
        id: 'robotics',
        index: '03',
        title: 'Embodied Robotics',
        subtitle: 'Human-scale studio collaborators',
        essayLead: 'Slow, legible machines built to work beside craftspeople rather than inside cages.',
        essayBody:
          'Instead of chasing opaque autonomy, contemporary labs are building transparent robotic tools whose next motion is readable from their posture. Expect live timber-milling, ceramic-extrusion, and cable-driven rigs.',
        marginNoteTitle: 'Curatorial Note · C3',
        marginNoteText: 'Workshop participants will calibrate real-time impedance controllers on three test rigs.',
        specimenLabel: 'Impedance Rig Mk. III',
        specimenMetric: '12 kg payload · 1.2 ms latency',
        overlayHotspots: [
          {
            id: 'gear',
            xPercent: 52,
            yPercent: 58,
            code: 'D-01',
            title: 'Backdrivable Harmonic Core',
            spec: 'Safe human-contact torque limiting',
          },
          {
            id: 'arm',
            xPercent: 75,
            yPercent: 32,
            code: 'T-02',
            title: 'Modular End-Effector',
            spec: 'Quick-lock magnetic tool coupler',
          },
          {
            id: 'frame',
            xPercent: 38,
            yPercent: 66,
            code: 'B-03',
            title: 'Travertine Isolation Base',
            spec: 'High-mass vibration damping plinth',
          },
        ],
      },
    ],
  },
  programSection: {
    chapterLabel: 'Chapter 02 · Program & Itinerary',
    heading: 'Three days structured around demonstration and critique.',
    intro: 'Filter by day or format, expand session briefs, and bookmark talks to export a personalized .ics calendar itinerary.',
    days: [
      {
        id: 'day-1',
        label: 'Day 01',
        dateLabel: 'Friday, 12 Nov',
        theme: 'Foundations & Material Logic',
      },
      {
        id: 'day-2',
        label: 'Day 02',
        dateLabel: 'Saturday, 13 Nov',
        theme: 'Systems, Telemetry & Labs',
      },
      {
        id: 'day-3',
        label: 'Day 03',
        dateLabel: 'Sunday, 14 Nov',
        theme: 'Fieldwork & Open Critique',
      },
    ],
    sessions: [
      {
        id: 's-101',
        dayId: 'day-1',
        startTime: '09:30',
        endTime: '10:30',
        title: 'Opening Address: Weight as an Interface Primitive',
        speaker: 'Dr. Elena Vance',
        track: 'Keynote',
        room: 'Main Hall',
        duration: '60 min',
        abstract:
          'Why decades of weightless UI eroded spatial trust, and how programmable mass, friction, and physical hysteresis establish clearer mental models in complex control systems.',
        takeaway: 'Includes live force-curve demonstration on custom bench hardware.',
      },
      {
        id: 's-102',
        dayId: 'day-1',
        startTime: '11:00',
        endTime: '12:30',
        title: 'Compliant Mechanisms & Ceramic Gear Trains',
        speaker: 'Kenji Sato',
        track: 'Lab',
        room: 'Kinetic Lab',
        duration: '90 min',
        abstract:
          'Hands-on dissection of flexure joints and dry-running zirconia gear reductions designed for quiet, long-life kinetic installations without synthetic lubricants.',
        takeaway: 'Participants inspect CAD tolerances and assemble a miniature detent module.',
      },
      {
        id: 's-103',
        dayId: 'day-1',
        startTime: '14:30',
        endTime: '15:45',
        title: 'Architectural Legibility in Public Computing',
        speaker: 'Amara Okafor',
        track: 'Keynote',
        room: 'Main Hall',
        duration: '75 min',
        abstract:
          'Case studies from Lagos and Zurich examining how municipal transit halls, libraries, and civic plazas integrate ambient computation without visual noise.',
        takeaway: 'Covers daylight contrast ratios and calm notification choreography.',
      },
      {
        id: 's-104',
        dayId: 'day-1',
        startTime: '16:30',
        endTime: '18:00',
        title: 'Portfolio & Prototype Desk Critique I',
        speaker: 'Curatorial Panel',
        track: 'Critique',
        room: 'Glass Atrium',
        duration: '90 min',
        abstract:
          'Six pre-selected hardware and spatial software prototypes undergo live structural and typographic critique on the Atrium workbenches.',
        takeaway: 'Open seating for all pass holders; Q&A with studio directors.',
      },
      {
        id: 's-201',
        dayId: 'day-2',
        startTime: '09:30',
        endTime: '10:45',
        title: 'Sub-Millisecond Haptics Over Deterministic Buses',
        speaker: 'Lukas Meyer',
        track: 'Keynote',
        room: 'Main Hall',
        duration: '75 min',
        abstract:
          'Engineering jitter-free closed-loop motor control across distributed EtherCAT nodes for synchronized multi-user tactile tables.',
        takeaway: 'Full firmware timing breakdowns and open-source reference schematics.',
      },
      {
        id: 's-202',
        dayId: 'day-2',
        startTime: '11:15',
        endTime: '13:00',
        title: 'Kinetic Louver Typography Workshop',
        speaker: 'Amara Okafor',
        track: 'Lab',
        room: 'Kinetic Lab',
        duration: '105 min',
        abstract:
          'Choreographing variable letterforms and architectural shadows across 24 motorized aluminum blades responding to live occupancy sensors.',
        takeaway: 'Write motion curves directly to the Atrium ceiling array.',
      },
      {
        id: 's-203',
        dayId: 'day-2',
        startTime: '15:00',
        endTime: '16:30',
        title: 'Posture-Driven Robotics in Timber Fabrication',
        speaker: 'Dr. Elena Vance',
        track: 'Critique',
        room: 'Main Hall',
        duration: '90 min',
        abstract:
          'Evaluating how robotic arms communicate intent to human carpenters solely through joint acceleration and pause geometry.',
        takeaway: 'Live 1:1 joinery assembly in the central exhibition nave.',
      },
      {
        id: 's-301',
        dayId: 'day-3',
        startTime: '10:00',
        endTime: '11:30',
        title: 'Designing Instruments That Age Gracefully',
        speaker: 'Kenji Sato',
        track: 'Keynote',
        room: 'Main Hall',
        duration: '90 min',
        abstract:
          'On repairability, modular firmware preservation, and choosing raw brass, travertine, and anodized aluminum that gain patina over twenty-year lifespans.',
        takeaway: 'Includes exhibition tour of 1970s–2020s Swiss kinetic artifacts.',
      },
      {
        id: 's-302',
        dayId: 'day-3',
        startTime: '13:30',
        endTime: '15:30',
        title: 'Open Bench & Closing Plenary',
        speaker: 'All Speakers',
        track: 'Critique',
        room: 'Glass Atrium',
        duration: '120 min',
        abstract:
          'Unstructured workbench testing across all eighteen symposium installations followed by the closing synthesis dialogue.',
        takeaway: 'Direct access to hardware creators and printed monograph signing.',
      },
    ],
  },
  speakersSection: {
    chapterLabel: 'Chapter 03 · Speakers & Curators',
    heading: 'Practitioners bridging physical making and computation.',
    intro: 'Select any speaker plate to inspect their curatorial dossier, talk abstract, and past studio work.',
    speakers: [
      {
        id: 'elena-vance',
        name: 'Dr. Elena Vance',
        role: 'Director of Spatial Computation',
        organization: 'ETH Architectural Systems Lab',
        city: 'Zurich',
        image: '/src/assets/images/speaker_elena_vance_1795784162031.jpg',
        imageAlt: 'Portrait of Dr. Elena Vance in a sunlit concrete architecture studio',
        talkTitle: 'Weight as an Interface Primitive',
        sessionSlot: 'Day 01 · 09:30 · Main Hall',
        abstract:
          'Vance investigates how physical inertia and calibrated friction reshape human-machine trust. Her lab builds cable-driven robotic timber assemblers and tactile drafting surfaces.',
        monographNote: 'Author of "Tactile Logic" (Lars Müller Publishers, 2025).',
        notableWork: 'Limmat Pavilion Timber Lattice (2025)',
        sessionId: 's-101',
      },
      {
        id: 'kenji-sato',
        name: 'Kenji Sato',
        role: 'Principal Kinetic Architect',
        organization: 'Studio Forme',
        city: 'Tokyo',
        image: '/src/assets/images/speaker_kenji_sato_1795784163867.jpg',
        imageAlt: 'Portrait of Kenji Sato in a workshop surrounded by wooden scale models',
        talkTitle: 'Compliant Mechanisms & Ceramic Gear Trains',
        sessionSlot: 'Day 01 · 11:00 · Kinetic Lab',
        abstract:
          'Trained in horology and mechatronics, Sato designs whisper-quiet kinetic facades, tactile audio consoles, and zero-backlash ceramic mechanisms built to endure decades.',
        monographNote: 'Recipient of the 2026 Good Design Grand Award for Acoustic Mechanisms.',
        notableWork: 'Kyoto Sound Wall — 140 Motorized Cedar Reed Louvers',
        sessionId: 's-102',
      },
      {
        id: 'amara-okafor',
        name: 'Amara Okafor',
        role: 'Lead Spatial Interface Researcher',
        organization: 'Civic Light Collective',
        city: 'Lagos & Basel',
        image: '/src/assets/images/speaker_amara_okafor_1795784164321.jpg',
        imageAlt: 'Portrait of Amara Okafor beside an architectural notebook in a sunlit gallery',
        talkTitle: 'Architectural Legibility in Public Computing',
        sessionSlot: 'Day 01 · 14:30 · Main Hall',
        abstract:
          'Okafor builds calm, screen-free civic information systems—from solar-powered kinetic wayfinding totems in West Africa to daylight-responsive museum typography in Europe.',
        monographNote: 'Visiting Critic at Basel Academy of Art and Design.',
        notableWork: 'Victoria Island Daylight Transit Chronometer',
        sessionId: 's-103',
      },
    ],
  },
  venueSection: {
    chapterLabel: 'Chapter 04 · Spatial Floorplan',
    heading: 'Kunsthalle Limmat, Zurich',
    venueName: 'Kunsthalle Limmat',
    address: 'Limmatstrasse 270, 8005 Zurich, Switzerland',
    coordinates: '47.3894° N, 8.5191° E',
    transitNote: '4 minutes on foot from Zürich Hardbrücke S-Bahn · Tram 4, 8, 17 to Technopark.',
    mapUrl: 'https://maps.google.com/?q=Limmatstrasse+270+Zurich',
    zones: [
      {
        id: 'main-hall',
        name: 'Main Exhibition Nave',
        level: 'Ground Level · West Wing',
        capacity: '320 Seated',
        acoustics: 'RT60 0.85s · Timber-baffled concrete',
        description:
          'Daylit industrial hall housing all single-track keynotes, full-scale robotic timber joinery rigs, and the suspended kinetic louver canopy.',
        activeHighlight: 'Opening Address · Weight as an Interface Primitive (Day 01, 09:30)',
        svgBounds: { x: 24, y: 24, width: 220, height: 152 },
      },
      {
        id: 'kinetic-lab',
        name: 'Kinetic Mechanism Lab',
        level: 'Mezzanine · North Bay',
        capacity: '48 Workbench Seats',
        acoustics: 'Isolated floor slab · Bench power',
        description:
          'Equipped with 16 precision soldering, logic-analyzer, and EtherCAT calibration benches for hands-on ceramic gear assembly and firmware tuning.',
        activeHighlight: 'Lab · Compliant Mechanisms & Ceramic Gear Trains (Day 01, 11:00)',
        svgBounds: { x: 260, y: 24, width: 156, height: 92 },
      },
      {
        id: 'glass-atrium',
        name: 'Glass Atrium & Press Lounge',
        level: 'Ground Level · Riverfront',
        capacity: '110 Standing / Tables',
        acoustics: 'Natural daylight · Espresso bar',
        description:
          'Overlooking the Limmat canal, hosting live prototype critiques, printed monograph reading tables, and unhurried conversation between sessions.',
        activeHighlight: 'Open Bench & Closing Plenary (Day 03, 13:30)',
        svgBounds: { x: 260, y: 128, width: 156, height: 48 },
      },
    ],
  },
  rsvpSection: {
    chapterLabel: 'Chapter 05 · Registration & Pass Issuance',
    heading: 'Claim your symposium credential.',
    intro: 'Reserve a seat to generate a personalized digital admission pass and add Kinetica Zurich to your calendar.',
    tracks: [
      'Full Symposium (3 Days)',
      'Tactile & Hardware Track',
      'Spatial Typography Track',
      'Press & Curatorial Pass',
    ],
    workshops: [
      'Ceramic Gear Assembly Lab',
      'Kinetic Louver Choreography',
      'Prototype Desk Critique Observer',
      'No Lab (Keynotes Only)',
    ],
    contactEmail: 'concierge@kinetica-zurich.example',
    whatsappNumber: '+41 44 580 12 00',
  },
  faqs: [
    {
      id: 'faq-1',
      question: 'Are sessions recorded or livestreamed?',
      answer:
        'Keynotes in the Main Nave are archived in 4K with synchronized hardware telemetry overlays and published four weeks after the symposium. Labs and critiques remain in-person only to encourage candid prototyping.',
    },
    {
      id: 'faq-2',
      question: 'What is included with a Kinetica credential?',
      answer:
        'Full access to all three days of keynotes, the 18 live exhibition benches, espresso & lunch service in the Glass Atrium, and a numbered softcover edition of the 2027 Symposium Monograph.',
    },
    {
      id: 'faq-3',
      question: 'Do I need to bring hardware for the Kinetic Lab?',
      answer:
        'No. All tools, ceramic actuator kits, oscilloscopes, and pre-flashed controller boards are supplied at each mezzanine workbench. Bringing a laptop with USB-C is optional.',
    },
  ],
  calendarDetails: {
    title: 'Kinetica Zurich 2027 — Symposium',
    description:
      'Symposium on Computational Architecture, Tactile Robotics & Spatial Interfaces at Kunsthalle Limmat, Zurich.',
    location: 'Kunsthalle Limmat, Limmatstrasse 270, 8005 Zurich, Switzerland',
    startIsoUtc: '20271112T083000Z',
    endIsoUtc: '20271114T163000Z',
  },
  footer: {
    copyright: '© 2027 Kinetica Symposium Zurich · Template crafted for Pocket Foyer',
    pressKitUrl: '#rsvp',
    codeOfConductNote: 'Accessible step-free venue · Quiet room available on Mezzanine East',
  },
};
