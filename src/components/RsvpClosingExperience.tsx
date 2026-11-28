import { useEffect, useState } from 'react';
import { CalendarPlus, Check, Copy, Mail, MessageSquare, RotateCcw } from 'lucide-react';
import type { PocketFoyerEventConfig } from '../config/eventConfig';
import { downloadMainEventIcs } from '../utils/calendar';
import { playConfirmChime, playDetentClick } from '../utils/sound';
import { CustomSelect } from './CustomSelect';

interface RsvpClosingExperienceProps {
  config: PocketFoyerEventConfig;
  soundEnabled: boolean;
  onReplayEntrance: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  affiliation: string;
  track: string;
  workshop: string;
}

interface IssuedPass {
  fullName: string;
  email: string;
  affiliation: string;
  track: string;
  workshop: string;
  serialCode: string;
}

export function RsvpClosingExperience({
  config,
  soundEnabled,
  onReplayEntrance,
}: RsvpClosingExperienceProps) {
  const { rsvpSection, brand, openingExperience } = config;
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    affiliation: '',
    track: rsvpSection.tracks[0] ?? '',
    workshop: rsvpSection.workshops[0] ?? '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);
  const [issuedPass, setIssuedPass] = useState<IssuedPass | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const handleResize = () => setCardTilt({ rx: 0, ry: 0 });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.affiliation.trim()) {
      nextErrors.affiliation = 'Please provide your studio, lab, or role.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitNotice(null);

    try {
      if (rsvpSection.webhookEndpoint) {
        const res = await fetch(rsvpSection.webhookEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error('Registration endpoint returned an error.');
        }
      }

      const seed = Math.abs(
        form.fullName
          .trim()
          .split('')
          .reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7),
      );
      const serialCode = `ZRH-${String((seed % 899) + 100)}-${String(
        new Date().getFullYear(),
      ).slice(-2)}`;

      setIssuedPass({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        affiliation: form.affiliation.trim(),
        track: form.track,
        workshop: form.workshop,
        serialCode,
      });
      playConfirmChime(soundEnabled);
    } catch {
      setSubmitNotice('Unable to reach registration hook. Please verify configuration or retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyInvite = async () => {
    playDetentClick(soundEnabled);
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rx: ny * -8, ry: nx * 10 });
  };

  const whatsappHref = rsvpSection.whatsappNumber
    ? `https://wa.me/${rsvpSection.whatsappNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
        `Hello Kinetica Zurich team, I have an inquiry regarding ${brand.eventTitle}.`,
      )}`
    : undefined;

  return (
    <section id="rsvp" className="border-b border-[#141413]/12 bg-[#EAE8E2]/55 paper-grain">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Heading + Direct Enquiries */}
          <div className="md:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#D9381E] mb-3">
                {rsvpSection.chapterLabel}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141413] leading-[1.08] text-balance mb-4">
                {rsvpSection.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed">
                {rsvpSection.intro}
              </p>
            </div>

            <div className="border-t border-[#141413]/15 pt-6 space-y-3 text-sm text-[#5C5B57]">
              <div className="text-xs font-medium text-[#141413]">
                Curatorial &amp; Institutional Concierge
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${rsvpSection.contactEmail}`}
                  className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium text-[#141413] hover:text-[#D9381E] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{rsvpSection.contactEmail}</span>
                </a>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium text-[#141413] hover:text-[#D9381E] transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Desk</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Registration Form OR Issued Collectible Pass */}
          <div className="md:col-span-7">
            {!issuedPass ? (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#F5F4F0] border border-[#141413]/15 p-5 sm:p-6 lg:p-8 space-y-5 sm:space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-xs font-medium text-[#141413] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Ada Lovelace"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-transparent border border-[#141413]/25 text-[#141413] placeholder:text-[#5C5B57]/60 focus:outline-none focus:border-[#D9381E]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#D9381E]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-email"
                      className="block text-xs font-medium text-[#141413] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="ada@studio.ch"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-transparent border border-[#141413]/25 text-[#141413] placeholder:text-[#5C5B57]/60 focus:outline-none focus:border-[#D9381E]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#D9381E]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-affiliation"
                    className="block text-xs font-medium text-[#141413] mb-2"
                  >
                    Studio, Institution or Discipline
                  </label>
                  <input
                    id="rsvp-affiliation"
                    type="text"
                    value={form.affiliation}
                    onChange={(e) => setForm({ ...form, affiliation: e.target.value })}
                    placeholder="Industrial Designer · Basel"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-transparent border border-[#141413]/25 text-[#141413] placeholder:text-[#5C5B57]/60 focus:outline-none focus:border-[#D9381E]"
                  />
                  {errors.affiliation && (
                    <p className="mt-1.5 text-xs text-[#D9381E]">{errors.affiliation}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <CustomSelect
                    id="rsvp-track"
                    label="Admission Track"
                    value={form.track}
                    options={rsvpSection.tracks}
                    onChange={(val) => setForm({ ...form, track: val })}
                    soundEnabled={soundEnabled}
                  />

                  <CustomSelect
                    id="rsvp-workshop"
                    label="Kinetic Lab Bench"
                    value={form.workshop}
                    options={rsvpSection.workshops}
                    onChange={(val) => setForm({ ...form, workshop: val })}
                    soundEnabled={soundEnabled}
                  />
                </div>

                {submitNotice && (
                  <p className="text-xs text-[#D9381E]">{submitNotice}</p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[44px] w-full sm:w-auto px-6 py-3 text-sm font-medium bg-[#D9381E] text-[#F5F4F0] hover:bg-[#B82C15] disabled:opacity-60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141413]"
                  >
                    {isSubmitting ? 'Issuing Credential...' : 'Issue Symposium Pass'}
                  </button>

                  <span className="text-xs text-[#5C5B57]">
                    No payment required for template preview
                  </span>
                </div>
              </form>
            ) : (
              /* Closing Personalized Collectible Pass Experience */
              <div className="space-y-6">
                <div
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={() => setCardTilt({ rx: 0, ry: 0 })}
                  style={{
                    transform: `perspective(900px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                  }}
                  className="bg-[#141413] text-[#F5F4F0] border border-[#141413] p-5 sm:p-8 transition-transform duration-200 ease-out will-change-transform"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F5F4F0]/15 mb-6">
                    <span className="text-xs font-medium text-[#D9381E]">
                      Confirmed · {brand.eventTitle}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#F5F4F0]/75">
                      {issuedPass.serialCode}
                    </span>
                  </div>

                  <div className="space-y-1 mb-6 sm:mb-8">
                    <div className="text-xs text-[#F5F4F0]/60">Pass Holder</div>
                    <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight">
                      {issuedPass.fullName}
                    </h3>
                    <p className="text-sm text-[#F5F4F0]/75">
                      {issuedPass.affiliation}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#F5F4F0]/15 text-xs">
                    <div>
                      <span className="block text-[#F5F4F0]/55 mb-1">Track</span>
                      <span className="font-medium text-[#F5F4F0]">{issuedPass.track}</span>
                    </div>
                    <div>
                      <span className="block text-[#F5F4F0]/55 mb-1">Bench Assignment</span>
                      <span className="font-medium text-[#F5F4F0]">{issuedPass.workshop}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F5F4F0]/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5F4F0]/60">
                    <span>{openingExperience.venueLine}</span>
                    <span className="font-mono tabular-nums">{openingExperience.dateLine}</span>
                  </div>
                </div>

                {/* Closing Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playDetentClick(soundEnabled);
                      downloadMainEventIcs(config);
                    }}
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2.5 text-xs font-medium bg-[#141413] text-[#F5F4F0] hover:bg-[#D9381E] transition-colors cursor-pointer"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>Add to Calendar (.ics)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyInvite}
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2.5 text-xs font-medium border border-[#141413]/25 text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D9381E]" />
                        <span>Invite Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Share Invite Link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playDetentClick(soundEnabled);
                      setIssuedPass(null);
                    }}
                    className="min-h-[42px] px-3 py-2.5 text-xs font-medium text-[#5C5B57] hover:text-[#141413] cursor-pointer"
                  >
                    Edit Details
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playDetentClick(soundEnabled);
                      onReplayEntrance();
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-3 py-2.5 text-xs font-medium text-[#5C5B57] hover:text-[#D9381E] sm:ml-auto cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay Entrance</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
