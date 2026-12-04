import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/content";

export default function Portfolio() {
  return (
    <section id="work" className="overflow-hidden border-t border-rule bg-card/60">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHeading
          title="Recent work"
          intro="Six projects from the last year. Hover over one to see what we did."
        />

        {/* On large screens the middle column sits lower than the other two,
            so the grid reads like sheets pinned up at different heights. */}
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
          {projects.map((project, index) => (
            <li key={project.title} className="lg:[&:nth-child(3n+2)]:mt-16">
              <Reveal delay={(index % 3) * 120}>
                <article
                  tabIndex={0}
                  className="group block border border-rule bg-bg transition-transform duration-300 hover:-translate-y-1.5 focus-visible:-translate-y-1.5"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.title} project preview`}
                      width={800}
                      height={600}
                      unoptimized
                      priority={index < 3}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Slides up on hover or keyboard focus. Touch screens can't hover,
                        so they get the same text under the title instead. */}
                    <div className="absolute inset-x-0 bottom-0 translate-y-full bg-fg/90 p-5 transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:hidden">
                      <p className="text-sm text-bg/70">What we did</p>
                      <p className="mt-1 text-lg font-medium text-bg">{project.did}</p>
                    </div>
                  </div>

                  {/* title block, like the corner of a drawing sheet */}
                  <div className="relative border-t border-rule p-4">
                    <span
                      className="absolute left-0 top-[-1px] h-[3px] w-0 bg-accent transition-all duration-500 group-hover:w-full group-focus-visible:w-full"
                      aria-hidden="true"
                    />
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl font-bold group-hover:text-brand">{project.title}</h3>
                        <p className="text-sm text-muted">{project.category}</p>
                      </div>
                      <p className="shrink-0 text-sm text-muted">
                        Sheet {index + 1} of {projects.length}
                      </p>
                    </div>
                    <p className="mt-3 hidden text-sm text-muted [@media(hover:none)]:block">{project.did}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}