import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Volume2, VolumeX } from "lucide-react";
import {
  playWaterTransition,
  setSoundEnabled,
  soundEnabled,
} from "@/lib/water-sound";
import { COVER_MS, HOLD_MS, FALL_TOTAL, drawWaterfall, fitCanvas } from "@/lib/water-fx";

interface WaveContextValue {
  waveNavigate: (to: string) => void;
  playing: boolean;
}

const WaveContext = createContext<WaveContextValue | null>(null);

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function WaveTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [playing, setPlaying] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const store = timers.current;
    return () => {
      store.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const waveNavigate = useCallback(
    (to: string) => {
      if (playing) return;

      if (prefersReducedMotion()) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }

      setPlaying(true);
      playWaterTransition();

      timers.current.push(
        window.setTimeout(() => {
          navigate(to);
          window.scrollTo(0, 0);
        }, COVER_MS + HOLD_MS * 0.5)
      );

      timers.current.push(
        window.setTimeout(() => {
          setPlaying(false);
        }, FALL_TOTAL)
      );
    },
    [navigate, playing]
  );

  const value = useMemo(
    () => ({ waveNavigate, playing }),
    [waveNavigate, playing]
  );

  return (
    <WaveContext.Provider value={value}>
      {children}
      <WaterTransition playing={playing} />
      <SoundToggle />
    </WaveContext.Provider>
  );
}

export function useWaveNavigate() {
  const ctx = useContext(WaveContext);
  return (
    ctx?.waveNavigate ??
    ((to: string) => {
      window.location.hash = to;
    })
  );
}

/* ------------------------------------------------------------------ */
/* Sound toggle                                                        */
/* ------------------------------------------------------------------ */

function SoundToggle() {
  const [enabled, setEnabled] = useState(soundEnabled);

  return (
    <button
      type="button"
      aria-label={enabled ? "Mute transition sound" : "Unmute transition sound"}
      aria-pressed={enabled}
      onClick={() => {
        const next = !enabled;
        setEnabled(next);
        setSoundEnabled(next);
      }}
      className="fixed bottom-4 right-4 z-[95] grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#0a1628]/70 text-[#9cb0c4] backdrop-blur-md transition-colors hover:border-[#38bdf8]/50 hover:text-[#38bdf8]"
    >
      {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
    </button>
  );
}

function WaterTransition({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!playing || !el) return;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const c = fitCanvas(el, W, H);
    if (!c) return;
    const start = performance.now();
    let raf = requestAnimationFrame(function frame(now) {
      drawWaterfall(c, W, H, now - start);
      if (now - start < FALL_TOTAL) raf = requestAnimationFrame(frame);
    });
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  if (!playing) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <canvas ref={ref} className="h-full w-full" />
    </div>
  );
}
