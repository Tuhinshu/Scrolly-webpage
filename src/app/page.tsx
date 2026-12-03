import { HeroFlythrough } from "@/components/HeroFlythrough";
import { SplitScreenShowcase } from "@/components/SplitScreenShowcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#eceef2] text-[#1f242d]">
      {/* Minimal Floating Top Navigation */}
      <header className="pointer-events-none fixed top-5 left-0 right-0 z-20 flex justify-center px-6">
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex w-full max-w-4xl items-center justify-between rounded-full border border-[#cfd4dc]/90 bg-[#f4f5f7]/85 px-5 py-2.5 shadow-[0_10px_35px_-12px_rgba(31,36,45,0.18)] backdrop-blur-md"
        >
          <a
            href="#"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#1f242d]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#fb923c] to-[#ea580c]" />
            <span>Scrolly-Trial</span>
          </a>

          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="#teardown"
              className="text-xs font-medium text-[#525a66] transition-colors hover:text-[#ea580c] sm:text-sm"
            >
              Components
            </a>
            <a
              href="#teardown"
              className="rounded-full border border-[#fdba74] bg-[#ffedd5] px-4 py-1.5 text-xs font-medium text-[#c2410c] transition-colors hover:bg-[#fed7aa]"
            >
              Inspect Parts
            </a>
          </div>
        </nav>
      </header>

      <main>
        <HeroFlythrough />
        <SplitScreenShowcase />
      </main>

      {/* Grey & Orange Minimal Footer */}
      <footer className="border-t border-[#d1d5db] bg-[#e2e5ea] py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left lg:px-10">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#f97316]" />
            <span className="text-sm font-semibold text-[#1f242d]">
              Scrolly-Trial
            </span>
          </div>
          <p className="text-xs text-[#525a66]">
            139-frame WebP engine teardown · GSAP ScrollTrigger &amp; Lenis
            smooth scroll
          </p>
        </div>
      </footer>
    </div>
  );
}
