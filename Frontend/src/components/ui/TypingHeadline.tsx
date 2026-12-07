import { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';

interface TypingHeadlineProps {
  primaryText: string;
  accentText?: string;
  charDelayMs?: number;
  className?: string;
  showUnderline?: boolean;
}

function splitGraphemes(text: string): string[] {
  if (!text) return [];
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('ar', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (seg) => seg.segment);
  }
  return Array.from(text);
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Character-by-character typing animation headline with 100ms delay between characters.
 * Reserves final text dimensions during typing to prevent layout shift and preserve Arabic ligatures.
 */
export function TypingHeadline({
  primaryText,
  accentText = '',
  charDelayMs = 100,
  className,
  showUnderline = true,
}: TypingHeadlineProps) {
  const primaryChars = useMemo(() => splitGraphemes(primaryText), [primaryText]);
  const accentChars = useMemo(() => splitGraphemes(accentText), [accentText]);
  const totalChars = primaryChars.length + accentChars.length;

  const [revealedCount, setRevealedCount] = useState<number>(() =>
    prefersReducedMotion() ? totalChars : 0
  );

  useEffect(() => {
    if (prefersReducedMotion() || totalChars === 0) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setRevealedCount((prev) => {
        if (prev >= totalChars) {
          window.clearInterval(timer);
          return prev;
        }
        const next = prev + 1;
        if (next >= totalChars) {
          window.clearInterval(timer);
        }
        return next;
      });
    }, charDelayMs);

    return () => window.clearInterval(timer);
  }, [totalChars, charDelayMs]);

  const primaryVisibleCount = Math.min(revealedCount, primaryChars.length);
  const accentVisibleCount = Math.max(0, revealedCount - primaryChars.length);

  const visiblePrimary = primaryChars.slice(0, primaryVisibleCount).join('');
  const visibleAccent = accentChars.slice(0, accentVisibleCount).join('');

  const isPrimaryDone = primaryVisibleCount >= primaryChars.length;
  const isAccentDone = accentVisibleCount >= accentChars.length;
  const isTypingPrimary = !isPrimaryDone || !accentText;
  const isTypingAccent = Boolean(accentText) && isPrimaryDone;
  const isComplete = revealedCount >= totalChars;

  const fullAccessibleText = accentText ? `${primaryText} ${accentText}` : primaryText;

  return (
    <h1 className={cn('typing-headline', className)} aria-label={fullAccessibleText}>
      <span className="typing-line-wrap d-block" aria-hidden="true">
        {!isPrimaryDone && <span className="typing-line-ghost">{primaryText}</span>}
        <span className={cn('typing-line-live', isPrimaryDone && 'is-static')}>
          <span className="noir-text-gradient">{visiblePrimary}</span>
          {isTypingPrimary && (
            <span className={cn('typing-cursor', isComplete && 'is-idle')} />
          )}
        </span>
      </span>

      {accentText ? (
        <span className="typing-line-wrap noir-accent-underline" aria-hidden="true">
          {!isAccentDone && <span className="typing-line-ghost">{accentText}</span>}
          <span className={cn('typing-line-live', isAccentDone && 'is-static')}>
            <span>{visibleAccent}</span>
            {isTypingAccent && (
              <span className={cn('typing-cursor', isComplete && 'is-idle')} />
            )}
          </span>
          {showUnderline && (
            <svg
              className={cn('noir-underline-svg typing-underline-svg', isComplete && 'is-visible')}
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
            >
              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          )}
        </span>
      ) : null}
    </h1>
  );
}
