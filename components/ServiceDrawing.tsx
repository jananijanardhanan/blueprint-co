import type { ServiceIcon } from "@/data/content";

type LineProps = { d: string; delay: number; accent?: boolean };

// One stroke of the drawing. pathLength=1 lets the .draw animation work on any shape.
function Line({ d, delay, accent = false }: LineProps) {
  return (
    <path
      d={d}
      pathLength={1}
      className={`draw ${accent ? "stroke-accent" : "stroke-brand"}`}
      style={{ "--d": `${delay}s` } as React.CSSProperties}
      fill="none"
      strokeWidth={accent ? 2 : 3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

// A different line drawing for each service. They redraw whenever the
// parent gives this component a new key (see ServiceShowcase).
export default function ServiceDrawing({ type }: { type: ServiceIcon }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={`Line drawing for the ${type} service`}>
      {type === "plan" && (
        <>
          <Line d="M40 40 H360 V260 H40 Z" delay={0} />
          <Line d="M40 150 H200 M200 40 V150 M200 190 V260 M270 150 H360" delay={0.4} />
          <Line d="M130 150 a30 30 0 0 1 30 -30" delay={0.9} />
          <Line d="M270 40 V70 M270 100 V150" delay={1} />
          <Line d="M40 285 H360 M40 277 V293 M360 277 V293" delay={1.3} accent />
          <Line d="M290 210 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0" delay={1.6} accent />
        </>
      )}
      {type === "system" && (
        <>
          <Line d="M60 50 h100 v80 h-100 Z" delay={0} />
          <Line d="M215 90 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0" delay={0.4} />
          <Line d="M60 160 H340 V195 H60 Z" delay={0.8} />
          <Line d="M60 225 h60 v35 h-60 Z M140 225 h60 v35 h-60 Z M220 225 h60 v35 h-60 Z" delay={1.1} />
          <Line d="M160 90 H215 M175 80 L160 90 L175 100" delay={1.5} accent />
          <Line d="M320 50 V130 M312 50 H328 M312 130 H328" delay={1.7} accent />
        </>
      )}
      {type === "build" && (
        <>
          <Line d="M60 260 H340" delay={0} />
          <Line d="M80 260 V70 M200 260 V70 M320 260 V70" delay={0.3} />
          <Line d="M80 70 H320 M80 165 H320" delay={0.8} />
          <Line d="M80 70 L200 165 M200 70 L80 165 M200 165 L320 260 M320 165 L200 260" delay={1.2} />
          <Line d="M200 40 V70 M185 40 H215" delay={1.6} accent />
          <Line d="M40 70 V260 M32 70 H48 M32 260 H48" delay={1.8} accent />
        </>
      )}
      {type === "audit" && (
        <>
          <Line d="M70 40 H240 V260 H70 Z" delay={0} />
          <Line d="M100 85 H210 M100 120 H210 M100 155 H170 M100 190 H190" delay={0.5} />
          <Line d="M225 165 a50 50 0 1 0 100 0 a50 50 0 1 0 -100 0" delay={1} accent />
          <Line d="M311 201 L350 245" delay={1.4} accent />
          <Line d="M250 165 l17 17 l30 -35" delay={1.7} accent />
        </>
      )}
    </svg>
  );
}