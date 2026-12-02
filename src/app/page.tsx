import { HeroFlythrough } from "@/components/HeroFlythrough";
import { SplitScreenShowcase } from "@/components/SplitScreenShowcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#7a4659]">
      {/* Minimal Floating Top Navigation */}
      <header className="pointer-events-none fixed top-5 left-0 right-0 z-20 flex justify-center px-6">
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex w-full max-w-4xl items-center justify-between rounded-full border border-[#f8cddc]/90 bg-white/85 px-5 py-2.5 shadow-[0_10px_35px_-12px_rgba(242,138,178,0.28)] backdrop-blur-md"
        >
          <a
            href="#"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#7a4659]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#f8b4ce] to-[#ec709b]" />
            <span>Aurelia Neural</span>
          </a>

          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="#architecture"
              className="text-xs font-medium text-[#9e697c] transition-colors hover:text-[#c76489] sm:text-sm"
            >
              Architecture
            </a>
            <a
              href="#architecture"
              className="rounded-full border border-[#f8cddc] bg-[#ffeaf2] px-4 py-1.5 text-xs font-medium text-[#c76489] transition-colors hover:bg-[#ffdce9]"
            >
              Explore Layers
            </a>
          </div>
        </nav>
      </header>

      <main>
        <HeroFlythrough />
        <SplitScreenShowcase />
      </main>

      {/* Light & Minimal Footer */}
      <footer className="border-t border-[#fce4ed] bg-[#fff7fa] py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left lg:px-10">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#f28ab2]" />
            <span className="text-sm font-semibold text-[#7a4659]">
              Aurelia Neural
            </span>
          </div>
          <p className="text-xs text-[#a67285]">
            140-frame WebP flythrough · GSAP ScrollTrigger &amp; Lenis smooth
            scroll
          </p>
        </div>
      </footer>
    </div>
  );
}
