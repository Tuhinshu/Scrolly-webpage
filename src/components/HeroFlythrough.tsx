"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 140;
const READY_THRESHOLD = Math.ceil(TOTAL_FRAMES * 0.2); // 20% = 28 frames

function getFramePath(index: number): string {
  const padded = String(index + 1).padStart(4, "0");
  return `/frames/frame_${padded}.webp`;
}

interface HeadlineBlock {
  eyebrow: string;
  title: string;
  subtitle: string;
  range: string;
}

const HEADLINES: HeadlineBlock[] = [
  {
    eyebrow: "01 · CORTICAL SURFACE",
    title: "Sculpted in Translucent Light",
    subtitle:
      "Scroll to navigate a high-resolution neural topography rendered with spatial clarity and organic depth.",
    range: "0% – 25%",
  },
  {
    eyebrow: "02 · SYNAPTIC CONVERGENCE",
    title: "Where Signals Become Structure",
    subtitle:
      "Descend past the outer cortex into luminous pathways firing across interconnected dendritic lattices.",
    range: "35% – 60%",
  },
  {
    eyebrow: "03 · DEEP NETWORK CORE",
    title: "Precision at Every Node",
    subtitle:
      "Sub-millimeter glassmorphic fidelity reveals the living geometry powering real-time cognitive synthesis.",
    range: "70% – 95%",
  },
];

export function HeroFlythrough() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headlineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const currentFrameRef = useRef<number>(0);

  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const loadPercent = Math.min(
    100,
    Math.round((loadedCount / TOTAL_FRAMES) * 100)
  );
  const readyPercent = Math.min(
    100,
    Math.round((loadedCount / READY_THRESHOLD) * 100)
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isCancelled = false;
    let firstFrameLoaded = false;
    let completedLoads = 0;

    const drawImageCover = (img: HTMLImageElement) => {
      if (!img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = canvas.clientWidth;
      const cssHeight = canvas.clientHeight;
      if (cssWidth === 0 || cssHeight === 0) return;

      const targetWidth = Math.round(cssWidth * dpr);
      const targetHeight = Math.round(cssHeight * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = cssWidth / cssHeight;

      let drawWidth = cssWidth;
      let drawHeight = cssHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawWidth = cssWidth;
        drawHeight = cssWidth / imgRatio;
        offsetY = (cssHeight - drawHeight) / 2;
      } else {
        drawHeight = cssHeight;
        drawWidth = cssHeight * imgRatio;
        offsetX = (cssWidth - drawWidth) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const renderFrame = (requestedIndex: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, requestedIndex));
      currentFrameRef.current = clamped;

      // Use requested frame if loaded; otherwise fall back to nearest earlier loaded frame
      let img = framesRef.current[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let i = clamped - 1; i >= 0; i--) {
          const candidate = framesRef.current[i];
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            img = candidate;
            break;
          }
        }
      }

      if (img) {
        drawImageCover(img);
      }
    };

    const handleResize = () => {
      renderFrame(currentFrameRef.current);
      ScrollTrigger.refresh();
    };

    const resizeObserver = new ResizeObserver(() => {
      renderFrame(currentFrameRef.current);
    });
    resizeObserver.observe(canvas);
    window.addEventListener("resize", handleResize);

    // Preload all 140 WebP frames
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new window.Image();
      img.decoding = "async";
      img.src = getFramePath(i);

      const onResolve = (success: boolean) => {
        if (isCancelled) return;
        if (success) {
          framesRef.current[i] = img;
          if (i === 0) {
            firstFrameLoaded = true;
          }
        }
        completedLoads += 1;
        setLoadedCount(completedLoads);

        if (firstFrameLoaded && completedLoads >= READY_THRESHOLD) {
          setIsReady((prev) => {
            if (!prev) {
              // Render frame_0001 immediately once threshold is met
              requestAnimationFrame(() => renderFrame(0));
            }
            return true;
          });
        }

        // Refresh if user has already scrolled onto an unloaded frame that just finished
        if (success && i === currentFrameRef.current) {
          renderFrame(i);
        }
      };

      img.onload = () => onResolve(true);
      img.onerror = () => onResolve(false);
    }

    // GSAP ScrollTrigger scrub for canvas frames + 3 headline fade intervals
    const playhead = { frame: 0 };

    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });

      tl.to(
        playhead,
        {
          frame: TOTAL_FRAMES - 1,
          ease: "none",
          duration: 1,
          onUpdate: () => {
            renderFrame(Math.round(playhead.frame));
          },
        },
        0
      );

      const h0 = headlineRefs.current[0];
      const h1 = headlineRefs.current[1];
      const h2 = headlineRefs.current[2];

      // Block 1: 0% - 25%
      if (h0) {
        gsap.set(h0, { opacity: 1, y: 0, scale: 1 });
        tl.to(
          h0,
          { opacity: 1, y: 0, scale: 1, duration: 0.17, ease: "none" },
          0
        ).to(
          h0,
          { opacity: 0, y: -18, scale: 0.98, duration: 0.08, ease: "power2.in" },
          0.17
        );
      }

      // Block 2: 35% - 60%
      if (h1) {
        gsap.set(h1, { opacity: 0, y: 20, scale: 0.98 });
        tl.to(
          h1,
          { opacity: 1, y: 0, scale: 1, duration: 0.07, ease: "power2.out" },
          0.35
        )
          .to(
            h1,
            { opacity: 1, y: 0, scale: 1, duration: 0.11, ease: "none" },
            0.42
          )
          .to(
            h1,
            {
              opacity: 0,
              y: -18,
              scale: 0.98,
              duration: 0.07,
              ease: "power2.in",
            },
            0.53
          );
      }

      // Block 3: 70% - 95%
      if (h2) {
        gsap.set(h2, { opacity: 0, y: 20, scale: 0.98 });
        tl.to(
          h2,
          { opacity: 1, y: 0, scale: 1, duration: 0.07, ease: "power2.out" },
          0.7
        )
          .to(
            h2,
            { opacity: 1, y: 0, scale: 1, duration: 0.11, ease: "none" },
            0.77
          )
          .to(
            h2,
            {
              opacity: 0,
              y: -18,
              scale: 0.98,
              duration: 0.07,
              ease: "power2.in",
            },
            0.88
          );
      }
    }, container);

    return () => {
      isCancelled = true;
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      gsapCtx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="3D Neural Flythrough Hero"
      className="relative w-full h-[400vh] bg-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#fff7fa]">
        {/* Full-viewport scrub canvas */}
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-hidden="true"
        />

        {/* Soft pastel pink atmospheric framing overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-[#fff7fa]/45"
        />

        {/* 3 Centered Headline Blocks (0%-25%, 35%-60%, 70%-95%) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
          {HEADLINES.map((item, idx) => (
            <div
              key={item.eyebrow}
              ref={(el) => {
                headlineRefs.current[idx] = el;
              }}
              style={{ opacity: idx === 0 ? 1 : 0 }}
              className="absolute max-w-2xl w-full rounded-3xl border border-[#f8cddc]/90 bg-white/85 px-8 py-7 text-center shadow-[0_20px_60px_-15px_rgba(242,138,178,0.28)] backdrop-blur-md sm:px-12 sm:py-9"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f8cddc] bg-[#fff5f9] px-3.5 py-1 text-[11px] font-medium tracking-[0.2em] text-[#c76489] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f28ab2]" />
                {item.eyebrow}
              </span>
              {idx === 0 ? (
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#7a4659] sm:text-5xl sm:leading-[1.12]">
                  {item.title}
                </h1>
              ) : (
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#7a4659] sm:text-5xl sm:leading-[1.12]">
                  {item.title}
                </h2>
              )}
              <p className="mx-auto mt-3.5 max-w-lg text-sm leading-relaxed text-[#9e697c] sm:text-base">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Subtle bottom scroll indicator */}
        <div className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-2.5 rounded-full border border-[#f8cddc] bg-white/90 px-4 py-1.5 text-xs font-medium tracking-wide text-[#a67285] shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#f28ab2]" />
            <span>Scroll to explore</span>
            {loadPercent < 100 && (
              <span className="font-mono text-[11px] text-[#c76489]">
                · {loadPercent}%
              </span>
            )}
          </div>
        </div>

        {/* Minimal loading progress bar until first 20% of frames are loaded */}
        <div
          aria-hidden={isReady}
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-white px-6 transition-opacity duration-500 ${
            isReady ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="w-full max-w-xs text-center">
            <p className="text-xs font-medium tracking-[0.22em] text-[#c76489] uppercase">
              Preparing Flythrough
            </p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#ffeaf2]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#f8b4ce] to-[#ec709b] transition-all duration-150 ease-out"
                style={{ width: `${readyPercent}%` }}
              />
            </div>
            <p className="mt-3 font-mono text-xs text-[#a67285]">
              {readyPercent}% · Buffering frames
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
