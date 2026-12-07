import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface TubesController {
  setColors: (colors: string[]) => void;
  setLightsColors: (colors: string[]) => void;
}

interface TubesCursorApp {
  tubes: TubesController;
  dispose?: () => void;
}

type TubesCursorFactory = (
  canvas: HTMLCanvasElement,
  options?: {
    tubes?: {
      colors?: string[];
      lights?: {
        intensity?: number;
        colors?: string[];
      };
    };
  }
) => TubesCursorApp;

const TUBES_CDN_URL =
  'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js';

const DEFAULT_RED_NOIR_TUBES = ['#ef233c', '#ff4d63', '#9f1239'];
const DEFAULT_RED_NOIR_LIGHTS = ['#ef233c', '#ff4d63', '#fb7185', '#ffffff'];

function randomHexColors(count: number): string[] {
  return Array.from({ length: count }, () =>
    `#${Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, '0')}`
  );
}

function canRunWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (/jsdom/i.test(navigator.userAgent || '')) return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  return typeof WebGLRenderingContext !== 'undefined';
}

export interface TubesBackgroundProps {
  children?: ReactNode;
  className?: string;
  enableClickInteraction?: boolean;
  /** Listen to non-interactive background clicks across document when used as a fixed backdrop */
  globalClickInteraction?: boolean;
  initialColors?: string[];
  initialLightColors?: string[];
  lightIntensity?: number;
}

/**
 * Interactive 3D WebGL neon tubes cursor background adapted for RASEED's Red Noir theme.
 */
export function TubesBackground({
  children,
  className,
  enableClickInteraction = true,
  globalClickInteraction = false,
  initialColors = DEFAULT_RED_NOIR_TUBES,
  initialLightColors = DEFAULT_RED_NOIR_LIGHTS,
  lightIntensity = 175,
}: TubesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tubesRef = useRef<TubesCursorApp | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const randomizeColors = useCallback(() => {
    if (!enableClickInteraction || !tubesRef.current) return;
    tubesRef.current.tubes.setColors(randomHexColors(3));
    tubesRef.current.tubes.setLightsColors(randomHexColors(4));
  }, [enableClickInteraction]);

  useEffect(() => {
    if (!canRunWebGL() || !canvasRef.current) return undefined;

    let mounted = true;
    const canvas = canvasRef.current;

    const initTubes = async () => {
      try {
        const mod = (await import(/* @vite-ignore */ TUBES_CDN_URL)) as {
          default?: TubesCursorFactory;
        };
        if (!mounted || !mod.default) return;

        const app = mod.default(canvas, {
          tubes: {
            colors: initialColors,
            lights: {
              intensity: lightIntensity,
              colors: initialLightColors,
            },
          },
        });

        if (!mounted) {
          app.dispose?.();
          return;
        }

        tubesRef.current = app;
        setIsLoaded(true);
      } catch {
        // Silently degrade to CSS Red Noir backdrop if WebGL or CDN is unavailable
      }
    };

    void initTubes();

    return () => {
      mounted = false;
      tubesRef.current?.dispose?.();
      tubesRef.current = null;
    };
  }, [initialColors, initialLightColors, lightIntensity]);

  useEffect(() => {
    if (!enableClickInteraction) return undefined;

    const onTriggerRandomize = () => {
      randomizeColors();
    };
    window.addEventListener('raseed:randomize-tubes', onTriggerRandomize);

    if (!globalClickInteraction) {
      return () => {
        window.removeEventListener('raseed:randomize-tubes', onTriggerRandomize);
      };
    }

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      // Avoid randomizing when user clicks interactive UI elements
      if (
        target.closest(
          'a, button, input, select, textarea, label, [role="button"], [role="tab"], .modal-content, .app-card, .pcs-region-card, .header-main-bar'
        )
      ) {
        return;
      }
      randomizeColors();
    };

    document.addEventListener('click', onDocumentClick);
    return () => {
      window.removeEventListener('raseed:randomize-tubes', onTriggerRandomize);
      document.removeEventListener('click', onDocumentClick);
    };
  }, [enableClickInteraction, globalClickInteraction, randomizeColors]);

  return (
    <div
      className={cn('noir-tubes-container', isLoaded && 'is-ready', className)}
      onClick={globalClickInteraction ? undefined : randomizeColors}
    >
      <canvas
        ref={canvasRef}
        className="noir-tubes-canvas"
        style={{ touchAction: 'none' }}
        aria-hidden="true"
      />
      {children ? <div className="noir-tubes-overlay">{children}</div> : null}
    </div>
  );
}

export default TubesBackground;
