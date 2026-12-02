"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface FeatureBlock {
  step: string;
  tag: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  frameSrc: string;
  frameAlt: string;
  cardCaption: string;
}

const FEATURES: FeatureBlock[] = [
  {
    step: "01",
    tag: "Cortical Mapping",
    title: "Translucent Geometry Without Visual Noise",
    description:
      "Every fold and sulcus is reconstructed as a whisper-thin glass membrane, letting light pass cleanly through outer layers to reveal deeper anatomical contours.",
    metricLabel: "Surface Resolution",
    metricValue: "1920 × 1080 WebP",
    frameSrc: "/frames/frame_0012.webp",
    frameAlt: "Outer translucent cortex suspended in space",
    cardCaption: "Outer cortical shell · Frame 0012",
  },
  {
    step: "02",
    tag: "Pathway Illumination",
    title: "Synchronized Signals Across Regions",
    description:
      "As camera depth increases, dormant pathways awaken with delicate luminous pulses—tracing how distributed clusters exchange state in parallel.",
    metricLabel: "Active Clusters",
    metricValue: "140 Keyframes",
    frameSrc: "/frames/frame_0052.webp",
    frameAlt: "Illuminated neural clusters inside the mid-cortex",
    cardCaption: "Sub-cortical convergence · Frame 0052",
  },
  {
    step: "03",
    tag: "Dendritic Lattice",
    title: "Organic Branching With Sub-Pixel Clarity",
    description:
      "Scroll-scrubbed interpolation keeps every filament crisp at high DPI, smoothly bridging wide structural overviews to microscopic arborizations.",
    metricLabel: "Interpolation",
    metricValue: "GSAP Scrub 0.5s",
    frameSrc: "/frames/frame_0092.webp",
    frameAlt: "Close-up of luminous dendritic neural lattice",
    cardCaption: "Micro-lattice flythrough · Frame 0092",
  },
  {
    step: "04",
    tag: "Synaptic Core",
    title: "Fluid Motion Tuned to Human Scroll",
    description:
      "Lenis momentum and ScrollTrigger ticker synchronization remove jitter completely, turning deep spatial exploration into a tactile, weightless glide.",
    metricLabel: "Motion Pipeline",
    metricValue: "Lenis + ScrollTrigger",
    frameSrc: "/frames/frame_0132.webp",
    frameAlt: "Deepest synaptic core with glowing nodes",
    cardCaption: "Core node focus · Frame 0132",
  },
];

export function SplitScreenShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      blockRefs.current.forEach((block, index) => {
        if (!block) return;

        ScrollTrigger.create({
          trigger: block,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="architecture"
      aria-label="Neural Architecture Breakdown"
      className="relative w-full bg-gradient-to-b from-white via-[#fff8fb] to-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Intro */}
        <div className="mb-16 max-w-2xl lg:mb-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f8cddc] bg-[#fff5f9] px-3.5 py-1 text-[11px] font-medium tracking-[0.2em] text-[#c76489] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f28ab2]" />
            Anatomy of the Flythrough
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#7a4659] sm:text-5xl sm:leading-[1.12]">
            Four layers of depth, revealed in motion.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9e697c] sm:text-lg">
            Continue scrolling to inspect each structural stage while the visual
            viewport stays anchored beside the narrative.
          </p>
        </div>

        {/* 2-Column Split Screen Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: 4 Tall Feature Blocks */}
          <div className="flex flex-col gap-10 lg:gap-16 lg:pb-24">
            {FEATURES.map((feature, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={feature.step}
                  ref={(el) => {
                    blockRefs.current[index] = el;
                  }}
                  className={`min-h-[46vh] lg:min-h-[62vh] flex flex-col justify-center rounded-3xl border p-8 sm:p-10 transition-all duration-500 ${
                    isActive
                      ? "border-[#f3a6c2] bg-white shadow-[0_20px_60px_-20px_rgba(242,138,178,0.28)]"
                      : "border-[#fce4ed] bg-[#fff9fb]/80 opacity-65"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#ffeaf2] px-3.5 py-1 font-mono text-xs font-medium text-[#c76489]">
                      {feature.step} · {feature.tag}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-[#ec709b]" : "bg-[#fad4e2]"
                      }`}
                    />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#7a4659] sm:text-3xl">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#9e697c]">
                    {feature.description}
                  </p>

                  <div className="mt-8 inline-flex w-fit items-center gap-3 rounded-2xl border border-[#f8cddc] bg-[#fff5f9] px-4 py-2.5">
                    <span className="text-xs font-medium tracking-wide text-[#b57b90] uppercase">
                      {feature.metricLabel}
                    </span>
                    <span className="h-3.5 w-px bg-[#f6c4d7]" />
                    <span className="font-mono text-xs font-semibold text-[#c76489]">
                      {feature.metricValue}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Visual Card */}
          <div className="relative">
            <div className="sticky top-24 h-[70vh] w-full overflow-hidden rounded-[2rem] border border-[#f8cddc] bg-[#fff5f9] shadow-[0_24px_80px_-20px_rgba(242,138,178,0.3)]">
              {/* Crossfading Stacked Visual Layers */}
              {FEATURES.map((feature, index) => {
                const isActive = activeIndex === index;

                return (
                  <div
                    key={feature.step}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "pointer-events-none opacity-0 scale-[1.03]"
                    }`}
                  >
                    <Image
                      src={feature.frameSrc}
                      alt={feature.frameAlt}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />

                    {/* Soft pastel blush atmospheric veil (no dark shades) */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#fff5f9]/95 via-[#ffeaf2]/20 to-white/25"
                    />

                    {/* Top chapter pills */}
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                      <span className="rounded-full border border-[#f8cddc] bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#c76489] shadow-sm backdrop-blur-md">
                        Layer {feature.step}
                      </span>
                      <div className="flex items-center gap-1.5 rounded-full border border-[#f8cddc] bg-white/90 px-3 py-2 backdrop-blur-md">
                        {FEATURES.map((dot, dotIdx) => (
                          <span
                            key={dot.step}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              dotIdx === activeIndex
                                ? "w-5 bg-[#ec709b]"
                                : "w-1.5 bg-[#f8cddc]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Bottom light-pink glassmorphic card caption */}
                    <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-[#f8cddc] bg-white/90 p-5 shadow-[0_12px_36px_-12px_rgba(242,138,178,0.3)] backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#c76489] uppercase">
                          {feature.tag}
                        </span>
                        <span className="font-mono text-[11px] text-[#b57b90]">
                          {feature.cardCaption}
                        </span>
                      </div>
                      <p className="mt-2 text-lg font-semibold text-[#7a4659]">
                        {feature.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
