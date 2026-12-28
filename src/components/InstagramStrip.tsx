import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Instagram,
  ArrowUpRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCw
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { useLanguage } from '../context/LanguageContext';

interface ReelItem {
  id: string;
  src: string;
  badge: string;
  duration: string;
  title: string;
}

const STUDIO_REELS: ReelItem[] = [
  {
    id: 'reel-1',
    src: '/reels/reel-1.mp4',
    badge: 'Reel 01',
    duration: '0:38',
    title: 'Hair Spray Studio Reel #1'
  },
  {
    id: 'reel-2',
    src: '/reels/reel-2.mp4',
    badge: 'Reel 02',
    duration: '0:34',
    title: 'Hair Spray Studio Reel #2'
  },
  {
    id: 'reel-3',
    src: '/reels/reel-3.mp4',
    badge: 'Reel 03',
    duration: '0:16',
    title: 'Hair Spray Studio Reel #3'
  },
  {
    id: 'reel-4',
    src: '/reels/reel-4.mp4',
    badge: 'Reel 04',
    duration: '0:25',
    title: 'Hair Spray Studio Reel #4'
  }
];

const COUNT = STUDIO_REELS.length;
const DEGREES_PER_SEC = 16; // Smooth full circle every ~22.5s

export const InstagramStrip: React.FC = () => {
  const { t } = useLanguage();

  // Spotlight modal state (when a reel is clicked & expanded big)
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isOrbitManuallyPaused, setIsOrbitManuallyPaused] = useState(false);
  const [frontIndex, setFrontIndex] = useState(0);

  // Expanded video controls
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isModalPaused, setIsModalPaused] = useState(false);
  const [isModalMuted, setIsModalMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  // Direct DOM refs for 60fps zero-rerender circular orbit
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const orbitVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const angleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const hoveredRef = useRef(false);
  const activeIndexRef = useRef<number | null>(null);
  const manualPauseRef = useRef(false);
  const lastFrontRef = useRef(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    manualPauseRef.current = isOrbitManuallyPaused;
  }, [isOrbitManuallyPaused]);

  // Pause background orbit videos while spotlight modal is open; resume when closed
  useEffect(() => {
    orbitVideoRefs.current.forEach((v) => {
      if (!v) return;
      if (activeIndex !== null) {
        v.pause();
      } else {
        v.muted = true;
        v.play().catch(() => {});
      }
    });
  }, [activeIndex]);

  // 60fps Circular Orbit Animation Loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const applyTransforms = (deg: number) => {
      const stageWidth = stageRef.current?.clientWidth ?? 1000;
      const isCompact = stageWidth < 640;
      const radiusX = isCompact
        ? Math.min(130, stageWidth * 0.34)
        : Math.min(340, stageWidth * 0.32);
      const radiusY = isCompact ? 18 : 26;

      let bestIdx = 0;
      let bestZ = -Infinity;

      for (let i = 0; i < COUNT; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const thetaDeg = deg + (i * 360) / COUNT;
        const rad = (thetaDeg * Math.PI) / 180;
        const x = Math.sin(rad) * radiusX;
        const z = Math.cos(rad); // -1 (back) to +1 (front)
        const y = -z * radiusY; // subtle tilted ring illusion
        const scale = (isCompact ? 0.68 : 0.72) + ((z + 1) / 2) * (isCompact ? 0.32 : 0.3);
        const opacity = 0.5 + ((z + 1) / 2) * 0.5;
        const rotateY = -Math.sin(rad) * (isCompact ? 14 : 20);
        const zIndex = Math.round((z + 1) * 50);

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) perspective(1100px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);

        if (z > bestZ) {
          bestZ = z;
          bestIdx = i;
        }
      }

      if (bestIdx !== lastFrontRef.current) {
        lastFrontRef.current = bestIdx;
        setFrontIndex(bestIdx);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (targetAngleRef.current !== null) {
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) < 0.35) {
          angleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
        } else {
          angleRef.current += diff * Math.min(1, dt * 8);
        }
      } else if (
        activeIndexRef.current === null &&
        !manualPauseRef.current
      ) {
        const speed = hoveredRef.current ? DEGREES_PER_SEC * 0.25 : DEGREES_PER_SEC;
        angleRef.current = (angleRef.current + speed * dt) % 360;
      }

      applyTransforms(angleRef.current);
      rafId = requestAnimationFrame(tick);
    };

    applyTransforms(angleRef.current);
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  // Rotate ring to bring a specific reel index straight to the front
  const rotateToIndex = useCallback((idx: number) => {
    const desired = ((-idx * 360) / COUNT) % 360;
    let current = angleRef.current % 360;
    let delta = desired - current;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    targetAngleRef.current = angleRef.current + delta;
  }, []);

  const handleOpenReel = useCallback((idx: number) => {
    setProgress(0);
    setIsModalPaused(false);
    setIsModalMuted(false);
    setActiveIndex(idx);
    // Align circle so this reel is front-and-center when it finishes
    const desired = ((-idx * 360) / COUNT) % 360;
    angleRef.current = desired;
    targetAngleRef.current = null;
  }, []);

  const handleCloseReel = useCallback(() => {
    setActiveIndex(null);
    setProgress(0);
    setIsModalPaused(false);
    setIsOrbitManuallyPaused(false);
  }, []);

  const handlePrevReel = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      const next = (prev - 1 + COUNT) % COUNT;
      setProgress(0);
      setIsModalPaused(false);
      return next;
    });
  }, []);

  const handleNextReel = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      const next = (prev + 1) % COUNT;
      setProgress(0);
      setIsModalPaused(false);
      return next;
    });
  }, []);

  // Try playing the expanded reel with sound (fallback to muted if browser blocks)
  useEffect(() => {
    if (activeIndex === null) return;
    const video = modalVideoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = false;
    setIsModalMuted(false);

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsModalPaused(false);
        })
        .catch(() => {
          video.muted = true;
          setIsModalMuted(true);
          video
            .play()
            .then(() => setIsModalPaused(false))
            .catch(() => setIsModalPaused(true));
        });
    }
  }, [activeIndex]);

  // Escape & arrow keys in spotlight view
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseReel();
      if (e.key === 'ArrowLeft') handlePrevReel();
      if (e.key === 'ArrowRight') handleNextReel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, handleCloseReel, handlePrevReel, handleNextReel]);

  const toggleModalPlay = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsModalPaused(false);
    } else {
      v.pause();
      setIsModalPaused(true);
    }
  };

  const toggleModalMute = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setIsModalMuted(nextMuted);
    if (!nextMuted && v.paused) {
      v.play().catch(() => {});
      setIsModalPaused(false);
    }
  };

  const activeReel = activeIndex !== null ? STUDIO_REELS[activeIndex] : null;

  return (
    <section
      id="instagram"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#FAFAFA] text-zinc-900 relative z-10 border-b border-zinc-200 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10"
        >
          <div>
            <div className="font-sans text-xs uppercase tracking-widest text-[#9E6868] mb-3 flex items-center gap-2 font-bold">
              <Instagram className="w-3.5 h-3.5 text-[#9E6868]" />
              <span>{SALON_INFO.instagramHandle}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-tight text-zinc-950 leading-[1.12]">
              {t.instagram.heading}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-2 font-sans">
              {t.instagram.hint}
            </p>
          </div>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={SALON_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#833AB4] via-[#C13584] to-[#E1306C] hover:brightness-105 text-white text-xs font-sans font-semibold shadow-sm transition-all self-start md:self-auto whitespace-nowrap"
          >
            <Instagram className="w-4 h-4" />
            <span>{t.instagram.followPrefix} {SALON_INFO.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </motion.div>

        {/* 3D Circular Orbiting Reels Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
          }}
          className="relative w-full h-[430px] sm:h-[520px] lg:h-[560px] mx-auto select-none"
        >
          {/* Subtle Circular Orbit Track Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[700px] lg:w-[820px] h-[110px] sm:h-[180px] rounded-full border border-dashed border-zinc-300/80"
          />

          {/* 4 Orbiting Reel Cards */}
          {STUDIO_REELS.map((reel, idx) => (
            <div
              key={reel.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              id={`studio-${reel.id}`}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                willChange: 'transform, opacity'
              }}
              onClick={() => handleOpenReel(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenReel(idx);
                }
              }}
              aria-label={`Expand and play ${reel.badge}`}
              className="group w-[195px] sm:w-[250px] lg:w-[275px] aspect-[9/16] rounded-[24px] overflow-hidden bg-zinc-950 border-2 border-white shadow-2xl shadow-zinc-900/25 cursor-pointer transition-colors hover:border-[#E1306C]"
            >
              <video
                ref={(el) => {
                  orbitVideoRefs.current[idx] = el;
                }}
                src={reel.src}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover pointer-events-none"
              />

              {/* Subtle Top & Bottom Gradient */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/65 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Top Reel Pill */}
              <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white text-[10px] font-sans font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E1306C] animate-pulse" />
                  <span>{reel.badge}</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md text-white/85 text-[10px] font-sans font-medium">
                  {reel.duration}
                </span>
              </div>

              {/* Center Play/Expand Hint */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-md text-zinc-950 flex items-center justify-center shadow-xl scale-95 group-hover:scale-100 transition-transform">
                  <Play className="w-6 h-6 fill-zinc-950 ml-0.5" />
                </div>
              </div>

              {/* Bottom Handle Bar */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-white">
                <span className="text-[11px] font-sans font-semibold truncate">
                  {SALON_INFO.instagramHandle}
                </span>
                <span className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                  <Play className="w-3 h-3 fill-white ml-0.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Orbit Controls Bar */}
        <div className="mt-6 flex items-center justify-center gap-3 font-sans">
          <button
            type="button"
            id="reels-orbit-prev"
            onClick={() => rotateToIndex((frontIndex - 1 + COUNT) % COUNT)}
            aria-label="Previous reel"
            className="w-9 h-9 rounded-full bg-white border border-zinc-200 hover:border-zinc-400 text-zinc-800 flex items-center justify-center shadow-xs transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-zinc-200 shadow-xs">
            {STUDIO_REELS.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => handleOpenReel(idx)}
                aria-label={`Watch ${reel.badge}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  frontIndex === idx
                    ? 'w-6 bg-gradient-to-r from-[#833AB4] to-[#E1306C]'
                    : 'w-2 bg-zinc-300 hover:bg-zinc-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            id="reels-orbit-toggle"
            onClick={() => setIsOrbitManuallyPaused((p) => !p)}
            aria-label={isOrbitManuallyPaused ? 'Resume orbit' : 'Pause orbit'}
            className="w-9 h-9 rounded-full bg-white border border-zinc-200 hover:border-zinc-400 text-zinc-800 flex items-center justify-center shadow-xs transition-all cursor-pointer"
          >
            {isOrbitManuallyPaused ? (
              <RotateCw className="w-3.5 h-3.5" />
            ) : (
              <Pause className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            id="reels-orbit-next"
            onClick={() => rotateToIndex((frontIndex + 1) % COUNT)}
            aria-label="Next reel"
            className="w-9 h-9 rounded-full bg-white border border-zinc-200 hover:border-zinc-400 text-zinc-800 flex items-center justify-center shadow-xs transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expanded Big Reel Spotlight Modal (Auto-closes & resumes orbit when finished!) */}
      <AnimatePresence>
        {activeReel && activeIndex !== null && (
          <motion.div
            id="reel-spotlight-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleCloseReel}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg"
          >
            {/* Prev Button (Desktop outside frame) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevReel();
              }}
              aria-label="Previous reel"
              className="hidden sm:flex mr-5 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={activeReel.id}
              id="reel-spotlight-card"
              initial={{ opacity: 0, scale: 0.72, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.78, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[82vh] max-h-[780px] max-w-[92vw] aspect-[9/16] rounded-[28px] overflow-hidden bg-zinc-950 border border-white/20 shadow-2xl"
            >
              <video
                ref={modalVideoRef}
                src={activeReel.src}
                playsInline
                autoPlay
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (v.duration > 0) {
                    setProgress((v.currentTime / v.duration) * 100);
                  }
                }}
                onEnded={handleCloseReel}
                onPlay={() => setIsModalPaused(false)}
                onPause={() => setIsModalPaused(true)}
                onClick={toggleModalPlay}
                className="w-full h-full object-cover cursor-pointer"
              />

              {/* Top Overlay */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/75 to-transparent" />
              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white text-xs font-sans font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#E1306C] animate-pulse" />
                  <span>{activeReel.badge}</span>
                  <span className="text-white/70 font-normal">· {activeReel.duration}</span>
                </span>

                <button
                  type="button"
                  id="close-reel-spotlight-btn"
                  onClick={handleCloseReel}
                  aria-label="Close reel"
                  className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Center Play Indicator when Paused */}
              {isModalPaused && (
                <button
                  type="button"
                  onClick={toggleModalPlay}
                  aria-label="Resume reel"
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/30 text-white flex items-center justify-center cursor-pointer z-20"
                >
                  <Play className="w-7 h-7 fill-white ml-0.5" />
                </button>
              )}

              {/* Bottom Controls & Progress */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute inset-x-4 bottom-5 flex items-center justify-between gap-2 z-20">
                <a
                  href={SALON_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white text-xs font-sans font-semibold transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{SALON_INFO.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleModalPlay}
                    aria-label={isModalPaused ? 'Play reel' : 'Pause reel'}
                    className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/25 text-white flex items-center justify-center cursor-pointer"
                  >
                    {isModalPaused ? (
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    ) : (
                      <Pause className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleModalMute}
                    aria-label={isModalMuted ? 'Unmute reel' : 'Mute reel'}
                    className={`w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center cursor-pointer ${
                      !isModalMuted
                        ? 'bg-white text-zinc-950 border-white'
                        : 'bg-black/55 hover:bg-black/80 text-white border-white/25'
                    }`}
                  >
                    {isModalMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Playback Progress Bar */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 z-20">
                <div
                  className="h-full bg-gradient-to-r from-[#833AB4] via-[#C13584] to-[#E1306C] transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </motion.div>

            {/* Next Button (Desktop outside frame) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNextReel();
              }}
              aria-label="Next reel"
              className="hidden sm:flex ml-5 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
