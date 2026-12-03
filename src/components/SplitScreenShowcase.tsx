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
    tag: "Cylinder & Cooling",
    title: "Air-Cooled Finned Monoblock",
    description:
      "Deep horizontal cooling fins surround the cast alloy barrel and crankcase, shedding combustion heat evenly without extra liquid plumbing.",
    metricLabel: "Architecture",
    metricValue: "Single Cylinder · 4-Stroke",
    frameSrc: "/frames/frame_0001.webp",
    frameAlt: "Assembled single-piston air-cooled engine block",
    cardCaption: "Assembled monoblock · Frame 0001",
  },
  {
    step: "02",
    tag: "Top-End Valvetrain",
    title: "Overhead Cam & Twin Springs",
    description:
      "Precision-ground cam lobes actuate intake and exhaust valves in tight mechanical sync, sealed beneath a ribbed rocker cover.",
    metricLabel: "Valve Actuation",
    metricValue: "SOHC · Chain-Driven",
    frameSrc: "/frames/frame_0020.webp",
    frameAlt: "Engine cylinder head and camshaft separating from barrel",
    cardCaption: "Head & camshaft lift · Frame 0020",
  },
  {
    step: "03",
    tag: "Combustion Core",
    title: "Forged Piston & Connecting Rod",
    description:
      "A lightweight crowned piston translates high-pressure ignition forces straight down the forged connecting rod toward the crankpin.",
    metricLabel: "Power Stroke",
    metricValue: "Direct Ignition · Spark",
    frameSrc: "/frames/frame_0045.webp",
    frameAlt: "Exploded piston, valves, spark plug, and throttle body",
    cardCaption: "Piston & ignition core · Frame 0045",
  },
  {
    step: "04",
    tag: "Cranktrain & Gearbox",
    title: "Counterweighted Crank & Helical Gears",
    description:
      "Dual timing chains, ball-bearing journals, and stepped transmission gears convert reciprocating strokes into smooth output shaft torque.",
    metricLabel: "Drivetrain",
    metricValue: "Helical Multi-Stage",
    frameSrc: "/frames/frame_0132.webp",
    frameAlt: "Full exploded view of crankshaft, timing chain, and gearbox",
    cardCaption: "Exploded cranktrain · Frame 0132",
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
      id="teardown"
      aria-label="Single-Piston Engine Teardown"
      className="relative w-full bg-gradient-to-b from-[#eceef2] via-[#e4e7ec] to-[#eceef2] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Intro */}
        <div className="mb-16 max-w-2xl lg:mb-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#fdba74] bg-[#fff7ed] px-3.5 py-1 text-[11px] font-medium tracking-[0.2em] text-[#c2410c] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
            Four-Stroke Mechanical Breakdown
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#1f242d] sm:text-5xl sm:leading-[1.12]">
            Every moving part, separated in space.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525a66] sm:text-lg">
            Scroll through each assembly group to inspect how combustion energy
            becomes rotational torque while the visual card stays anchored beside
            you.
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
                      ? "border-[#fb923c] bg-[#f8f9fa] shadow-[0_20px_60px_-20px_rgba(249,115,22,0.22)]"
                      : "border-[#d1d5db] bg-[#e5e8ed]/80 opacity-65"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#ffedd5] px-3.5 py-1 font-mono text-xs font-medium text-[#c2410c]">
                      {feature.step} · {feature.tag}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-[#f97316]" : "bg-[#cbd5e1]"
                      }`}
                    />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#1f242d] sm:text-3xl">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#525a66]">
                    {feature.description}
                  </p>

                  <div className="mt-8 inline-flex w-fit items-center gap-3 rounded-2xl border border-[#d1d5db] bg-[#eceef2] px-4 py-2.5">
                    <span className="text-xs font-medium tracking-wide text-[#6b7280] uppercase">
                      {feature.metricLabel}
                    </span>
                    <span className="h-3.5 w-px bg-[#cbd5e1]" />
                    <span className="font-mono text-xs font-semibold text-[#ea580c]">
                      {feature.metricValue}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Visual Card */}
          <div className="relative">
            <div className="sticky top-24 h-[70vh] w-full overflow-hidden rounded-[2rem] border border-[#cfd4dc] bg-[#202227] shadow-[0_24px_80px_-20px_rgba(31,36,45,0.28)]">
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

                    {/* Subtle studio grey bottom scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#18191c]/85 via-transparent to-transparent"
                    />

                    {/* Top chapter pills */}
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-[#272a30]/80 px-3.5 py-1.5 text-xs font-medium text-[#fb923c] shadow-sm backdrop-blur-md">
                        Stage {feature.step}
                      </span>
                      <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#272a30]/80 px-3 py-2 backdrop-blur-md">
                        {FEATURES.map((dot, dotIdx) => (
                          <span
                            key={dot.step}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              dotIdx === activeIndex
                                ? "w-5 bg-[#f97316]"
                                : "w-1.5 bg-[#71717a]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Bottom grey & orange glassmorphic caption */}
                    <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#272a30]/85 p-5 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                          {feature.tag}
                        </span>
                        <span className="font-mono text-[11px] text-[#a1a1aa]">
                          {feature.cardCaption}
                        </span>
                      </div>
                      <p className="mt-2 text-lg font-semibold text-[#f4f4f5]">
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
