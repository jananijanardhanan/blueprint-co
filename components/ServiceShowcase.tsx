"use client";

import { useState } from "react";
import ServiceDrawing from "./ServiceDrawing";
import ServiceIcon from "./ServiceIcon";
import { services } from "@/data/content";

// Left: the four services as big rows. Right: a drawing board that shows the
// one you're pointing at. Hover, focus or tap a row to switch.
export default function ServiceShowcase() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <div className="mt-14 grid gap-8 md:grid-cols-[1fr_1.15fr] md:gap-12">
      <ul className="border-t border-rule">
        {services.map((service, index) => {
          const isActive = index === active;
          return (
            <li key={service.title} className="border-b border-rule">
              <button
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-pressed={isActive}
                className={`flex w-full items-center justify-between gap-4 py-6 text-left transition-all duration-300 ${
                  isActive ? "pl-5 text-brand" : "pl-0 text-fg hover:pl-3"
                }`}
              >
                <span>
                  <span className="block font-display text-3xl font-bold tracking-tight sm:text-4xl">{service.title}</span>
                  <span className="mt-1 block text-sm text-muted">{service.stage}</span>
                </span>
                <span className={`transition-colors ${isActive ? "text-accent" : "text-muted"}`}>
                  <ServiceIcon name={service.icon} size={32} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* the drawing board */}
      <div className="node relative border border-rule bg-card p-6 sm:p-8">
        <div className="aspect-[4/3] w-full">
          {/* key makes React remount the drawing, which replays the line animation */}
          <ServiceDrawing key={current.title} type={current.icon} />
        </div>
        <div
          key={`${current.title}-text`}
          className="label-in mt-6 border-t border-rule pt-5"
          style={{ "--d": "0.15s" } as React.CSSProperties}
        >
          <p className="text-sm font-semibold text-accent">{current.stage}</p>
          <h3 className="mt-1 font-display text-2xl font-bold">{current.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{current.description}</p>
        </div>
      </div>
    </div>
  );
}