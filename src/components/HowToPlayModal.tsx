import { useEffect, useRef } from 'react';
import { X, Play, BookOpen, Lightbulb, Eye, MessageCircle, Vote, ShieldAlert } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToPlayModal = ({ isOpen, onClose }: HowToPlayModalProps) => {
  const sheetRef = useRef<HTMLDivElement>(null);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleBackdropClick}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1000,
          background: 'rgba(0,0,0,0.72)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          transition: 'opacity 0.35s cubic-bezier(0.4,0,0.2,1)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'all' : 'none',
        }}
      >
        {/* Bottom Sheet */}
        <div
          ref={sheetRef}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            maxHeight: '88vh',
            borderRadius: '2rem 2rem 0 0',
            background: 'var(--color-surface, #1a1d2e)',
            overflowY: 'auto',
            padding: '0 0 env(safe-area-inset-bottom, 1.5rem)',
            transform: isOpen ? 'translateY(0)' : 'translateY(105%)',
            transition: 'transform 0.4s cubic-bezier(0.32,0.72,0,1)',
            boxShadow: '0 -8px 48px rgba(0,0,0,0.5)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drag handle */}
          <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem 0 0' }}>
            <div style={{
              width: '2.5rem', height: '4px', borderRadius: '2px',
              background: 'rgba(255,255,255,0.18)',
            }} />
          </div>

          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '1rem 1.5rem 0.5rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <BookOpen size={20} style={{ color: 'var(--color-primary, #7c6dfa)' }} />
              <h2 style={{
                margin: 0, fontSize: '1.25rem', fontWeight: 800,
                color: '#fff', letterSpacing: '-0.01em',
              }}>
                How to Play
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              style={{
                width: '2.25rem', height: '2.25rem', borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)', border: 'none',
                cursor: 'pointer', display: 'flex', alignItems: 'center',
                justifyContent: 'center', transition: 'background 0.2s',
              }}
            >
              <X size={18} style={{ color: 'rgba(255,255,255,0.6)' }} />
            </button>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '0.75rem 0' }} />

          {/* Content */}
          <div style={{ padding: '0.25rem 1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Section 1: How to Play */}
            <section>
              <SectionHeading icon={<Play size={15} />} title="How to Play" color="var(--color-primary, #7c6dfa)" />
              <ol style={{ margin: '0.75rem 0 0', padding: '0 0 0 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {[
                  'Choose the number of players and imposters, then tap Start Game.',
                  'Pass the phone to each player one by one — keep the screen hidden from others.',
                  'Each player taps "Reveal My Card" privately and memorises their secret word (or "IMPOSTER" if chosen).',
                  'After everyone has seen their card, place the phone in the centre.',
                  'Players take turns giving a one-word clue related to the secret word.',
                  'Discuss as a group, then vote on who you think the Imposter is.',
                  'Reveal the result and see if the Imposter was caught!',
                ].map((step, i) => (
                  <li key={i} style={{
                    fontSize: '0.9rem', lineHeight: '1.55', color: 'rgba(255,255,255,0.78)',
                    paddingLeft: '0.25rem',
                  }}>
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            {/* Divider */}
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />

            {/* Section 2: Game Rules */}
            <section>
              <SectionHeading icon={<ShieldAlert size={15} />} title="Game Rules" color="#f97171" />
              <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {[
                  { icon: <Eye size={15} />, text: 'Never show your card to another player.' },
                  { icon: <MessageCircle size={15} />, text: 'Only one clue per round — no phrases, no sentences.' },
                  { icon: <Vote size={15} />, text: 'Voting must be done simultaneously (everyone points at once).' },
                  { icon: <ShieldAlert size={15} />, text: 'The Imposter wins if they survive the vote or correctly guess the secret word at the end.' },
                  { icon: <Eye size={15} />, text: 'Players may not pass or say "I don\'t know" — every player must give a clue.' },
                ].map((rule, i) => (
                  <RuleRow key={i} icon={rule.icon} text={rule.text} />
                ))}
              </div>
            </section>

            {/* Divider */}
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />

            {/* Section 3: Tips & Strategy */}
            <section>
              <SectionHeading icon={<Lightbulb size={15} />} title="Tips & Strategy" color="#fbbf24" />
              <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {[
                  'If you\'re a regular player: give clues that only someone who knows the word would understand, but keep them subtle enough to not instantly expose it.',
                  'If you\'re the Imposter: listen carefully to others\' clues — they\'ll hint at the word without revealing it. Blend in with a plausible but vague clue.',
                  'Be suspicious of anyone giving clues that are too obvious or too vague — both can be signs of the Imposter!',
                  'The Imposter can still win at the end by correctly guessing the secret word even after being voted out.',
                ].map((tip, i) => (
                  <TipRow key={i} text={tip} index={i} />
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </>
  );
};

/* ── Small helper sub-components ── */

const SectionHeading = ({ icon, title, color }: { icon: React.ReactNode; title: string; color: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
    <span style={{ color, display: 'flex', alignItems: 'center' }}>{icon}</span>
    <h3 style={{
      margin: 0, fontSize: '0.78rem', fontWeight: 800,
      letterSpacing: '0.1em', textTransform: 'uppercase', color,
    }}>{title}</h3>
  </div>
);

const RuleRow = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div style={{
    display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
    background: 'rgba(249,113,113,0.07)', borderRadius: '1rem',
    padding: '0.75rem 1rem',
  }}>
    <span style={{ color: '#f97171', marginTop: '0.1rem', flexShrink: 0 }}>{icon}</span>
    <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.5' }}>{text}</span>
  </div>
);

const TipRow = ({ text, index }: { text: string; index: number }) => (
  <div style={{
    display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
    background: 'rgba(251,191,36,0.07)', borderRadius: '1rem',
    padding: '0.75rem 1rem',
  }}>
    <span style={{
      fontSize: '0.7rem', fontWeight: 900, color: '#fbbf24',
      background: 'rgba(251,191,36,0.15)', borderRadius: '50%',
      width: '1.4rem', height: '1.4rem', display: 'flex', alignItems: 'center',
      justifyContent: 'center', flexShrink: 0, marginTop: '0.05rem',
    }}>
      {index + 1}
    </span>
    <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.5' }}>{text}</span>
  </div>
);
