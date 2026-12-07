import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export interface LightBeamButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: ReactNode;
  className?: string;
  /** Three-stop color tuple for the rotating conic-gradient light beam border */
  gradientColors?: [string, string, string];
  size?: 'sm' | 'md';
  /** Optional React Router path; renders as an accessible Link when provided */
  to?: string;
}

const DEFAULT_RED_NOIR_BEAM: [string, string, string] = ['#ef233c', '#ff8598', '#ef233c'];

/**
 * High-performance Red Noir button with a rotating CSS @property light beam border
 * and radial hover glow. Supports both <button> and React Router <Link> via `to`.
 */
export function LightBeamButton({
  children,
  className,
  gradientColors = DEFAULT_RED_NOIR_BEAM,
  size = 'md',
  to,
  type = 'button',
  ...buttonProps
}: LightBeamButtonProps) {
  const beamStyle = {
    '--beam-c1': gradientColors[0],
    '--beam-c2': gradientColors[1],
    '--beam-c3': gradientColors[2],
  } as CSSProperties;

  const classes = cn('light-beam-btn', size === 'sm' && 'is-sm', className);

  const inner = (
    <>
      <span className="light-beam-border" aria-hidden="true" />
      <span className="light-beam-bg" aria-hidden="true" />
      <span className="light-beam-shine" aria-hidden="true" />
      <span className="light-beam-content">{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} style={beamStyle} title={buttonProps.title} aria-label={buttonProps['aria-label']}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} style={beamStyle} {...buttonProps}>
      {inner}
    </button>
  );
}

export default LightBeamButton;
