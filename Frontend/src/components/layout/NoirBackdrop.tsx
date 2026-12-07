import { TubesBackground } from '@/components/ui/TubesBackground';

/**
 * Global Red Noir atmospheric backdrop: crimson-to-black wash,
 * interactive 3D WebGL neon tubes, drifting star particles, radial crimson glow,
 * architectural 40px grid, and top header blur mask.
 */
export function NoirBackdrop() {
  return (
    <>
      <div className="noir-backdrop" aria-hidden="true">
        <div className="noir-backdrop-wash" />
        <TubesBackground className="noir-tubes-layer" globalClickInteraction />
        <div className="noir-stars noir-stars-1" />
        <div className="noir-stars noir-stars-2" />
        <div className="noir-stars noir-stars-3" />
        <div className="noir-ambient-orb" />
        <div className="noir-grid-overlay" />
      </div>
      <div className="noir-gradient-blur" aria-hidden="true" />
    </>
  );
}
