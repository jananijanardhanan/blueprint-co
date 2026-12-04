import HeroDrawing from "./HeroDrawing";
import { agency } from "@/data/content";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* graph paper behind everything, fades out toward the bottom */}
      <div className="grid-paper pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-14 md:grid-cols-[1.1fr_1fr] md:pb-28 md:pt-24">
        <div>
          <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            {agency.headline}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{agency.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#work"
              className="bg-brand px-7 py-3.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
            >
              View our work
            </a>
            <a
              href="#contact"
              className="border border-brand px-7 py-3.5 text-sm font-semibold text-brand transition-colors hover:bg-card"
            >
              Start a project
            </a>
          </div>
        </div>
        <HeroDrawing className="mx-auto w-full max-w-md md:max-w-none" />
      </div>
    </section>
  );
}
