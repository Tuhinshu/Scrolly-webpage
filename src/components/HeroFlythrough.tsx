"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 139;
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
    eyebrow: "01 · ASSEMBLED MONOBLOCK",
    title: "Single-Piston Precision",
    subtitle:
      "Scroll to disassemble a four-stroke single-cylinder engine from its finned alloy casing down to the crankshaft core.",
    range: "0% – 25%",
  },
  {
    eyebrow: "02 · VALVETRAIN & TOP END",
    title: "Camshafts, Valves & Ignition",
    subtitle:
      "Watch the cylinder head lift away to expose overhead cam lobes, twin coil springs, throttle body, and spark timing.",
    range: "35% – 60%",
  },
  {
    eyebrow: "03 · RECIPROCATING CORE",
    title: "Forged Torque in Motion",
    subtitle:
      "Every piston ring, connecting rod, timing chain, and helical transmission gear suspended in mechanical balance.",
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
      aria-label="Single-Piston Engine Exploded Teardown"
      className="relative w-full h-[400vh] bg-[#eceef2]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#1b1d21]">
        {/* Full-viewport scrub canvas */}
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-hidden="true"
        />

        {/* Subtle bottom-only gradient scrim for crisp bottom text legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#141518]/85 via-[#141518]/35 to-transparent"
        />

        {/* 3 Bottom-Aligned Text Overlays (0%-25%, 35%-60%, 70%-95%) — no center box */}
        <div className="pointer-events-none absolute inset-x-0 bottom-14 sm:bottom-16 flex items-end justify-center px-6">
          {HEADLINES.map((item, idx) => (
            <div
              key={item.eyebrow}
              ref={(el) => {
                headlineRefs.current[idx] = el;
              }}
              style={{ opacity: idx === 0 ? 1 : 0 }}
              className="absolute bottom-0 max-w-2xl w-full text-center"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.22em] text-[#fb923c] uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                {item.eyebrow}
              </span>
              {idx === 0 ? (
                <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#f4f4f5] drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] sm:text-4xl sm:leading-[1.12]">
                  {item.title}
                </h1>
              ) : (
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#f4f4f5] drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] sm:text-4xl sm:leading-[1.12]">
                  {item.title}
                </h2>
              )}
              <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#d4d4d8] drop-shadow-[0_1px_10px_rgba(0,0,0,0.65)] sm:text-sm">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Subtle bottom scroll indicator */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[#a1a1aa] uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f97316]" />
            <span>Scroll to explore</span>
            {loadPercent < 100 && (
              <span className="font-mono text-[#fb923c]">· {loadPercent}%</span>
            )}
          </div>
        </div>

        {/* Minimal loading progress bar until first 20% of frames are loaded */}
        <div
          aria-hidden={isReady}
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#eceef2] px-6 transition-opacity duration-500 ${
            isReady ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="w-full max-w-xs text-center">
            <p className="text-xs font-medium tracking-[0.22em] text-[#c2410c] uppercase">
              Preparing Engine Teardown
            </p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#d4d8e0]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#fb923c] to-[#ea580c] transition-all duration-150 ease-out"
                style={{ width: `${readyPercent}%` }}
              />
            </div>
            <p className="mt-3 font-mono text-xs text-[#525a66]">
              {readyPercent}% · Buffering frames
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
