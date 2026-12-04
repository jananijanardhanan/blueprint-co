// An isometric drawing of a small two-storey house, with its measurements.
// The 3D maths is kept in one tiny function (iso) so the shapes below can be
// described in plain metres: x = width, y = depth, z = height.

const SCALE = 30;
const ORIGIN_X = 254;
const ORIGIN_Y = 175;

function iso(x: number, y: number, z: number): [number, number] {
  return [
    ORIGIN_X + (x - y) * 0.866 * SCALE,
    ORIGIN_Y + (x + y) * 0.5 * SCALE - z * SCALE,
  ];
}

// Turns a list of 3D points into an SVG path string
function path(points: [number, number, number][], close = false) {
  const d = points
    .map(([x, y, z], i) => {
      const [px, py] = iso(x, y, z);
      return `${i === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)}`;
    })
    .join(" ");
  return close ? `${d} Z` : d;
}

// The three faces you can see on a box: top, right (x side) and left (y side)
function boxFaces(x: number, y: number, z: number, w: number, d: number, h: number) {
  return {
    top: path([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], true),
    right: path([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], true),
    left: path([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], true),
  };
}

type LineProps = { d: string; delay: number; accent?: boolean; width?: number };

function Line({ d, delay, accent = false, width }: LineProps) {
  return (
    <path
      d={d}
      pathLength={1}
      className={`draw ${accent ? "stroke-accent" : "stroke-brand"}`}
      style={{ "--d": `${delay}s` } as React.CSSProperties}
      fill="none"
      strokeWidth={width ?? (accent ? 1.5 : 2.5)}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

// Soft tint on a face, fading in after its outline is drawn
function Tint({ d, className, delay }: { d: string; className: string; delay: number }) {
  return <path d={d} className={`label-in ${className}`} style={{ "--d": `${delay}s` } as React.CSSProperties} />;
}

// Paper-coloured fill behind a box. Without it you would see the plot lines and
// the lower roof straight through the walls. It fades in as the box is drawn.
function Solid({ faces, delay }: { faces: ReturnType<typeof boxFaces>; delay: number }) {
  return (
    <g className="label-in fill-bg" style={{ "--d": `${delay}s` } as React.CSSProperties}>
      <path d={faces.top} />
      <path d={faces.left} />
      <path d={faces.right} />
    </g>
  );
}

// A window or door lying flat on the left face (the face at y = depth)
const onLeft = (x0: number, x1: number, z0: number, z1: number, y: number) =>
  path([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], true);

// ...or on the right face (the face at x = width)
const onRight = (y0: number, y1: number, z0: number, z1: number, x: number) =>
  path([[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]], true);

export default function HeroDrawing({ className = "" }: { className?: string }) {
  // lower floor: 7 m wide, 5 m deep, 3 m tall
  const ground = boxFaces(0, 0, 0, 7, 5, 3);
  // upper floor: smaller and pushed to the back-left
  const upper = boxFaces(0.5, 0.8, 3, 4.5, 3.4, 2.6);

  return (
    <svg
      viewBox="0 0 560 440"
      className={className}
      role="img"
      aria-label="Isometric architectural drawing of a two-storey house with measurements"
    >
      {/* site: the plot of land under the house */}
      <Line d={path([[-1.2, -1.2, 0], [8.2, -1.2, 0], [8.2, 6.2, 0], [-1.2, 6.2, 0]], true)} delay={0} width={1.2} />

      {/* ground floor: paper fill, soft tints, then the outline */}
      <Solid faces={ground} delay={0.3} />
      <Tint d={ground.right} className="fill-brand/20" delay={1.4} />
      <Tint d={ground.left} className="fill-brand/10" delay={1.4} />
      <Line d={ground.left} delay={0.4} />
      <Line d={ground.right} delay={0.7} />
      <Line d={ground.top} delay={1} />

      {/* upper floor comes after, so it correctly hides the roof behind it */}
      <Solid faces={upper} delay={1.1} />
      <Tint d={upper.right} className="fill-brand/20" delay={2} />
      <Tint d={upper.left} className="fill-brand/10" delay={2} />
      <Line d={upper.left} delay={1.2} />
      <Line d={upper.right} delay={1.45} />
      <Line d={upper.top} delay={1.7} />

      {/* windows and door */}
      <Tint d={onLeft(0.7, 2.5, 1.1, 2.4, 5)} className="fill-accent/25" delay={2.3} />
      <Tint d={onLeft(4.6, 6.4, 1.1, 2.4, 5)} className="fill-accent/25" delay={2.3} />
      <Tint d={onLeft(1.2, 4.3, 3.6, 5, 4.2)} className="fill-accent/25" delay={2.3} />
      <Line d={onLeft(0.7, 2.5, 1.1, 2.4, 5) + onLeft(4.6, 6.4, 1.1, 2.4, 5)} delay={2} width={1.8} />
      <Line d={onLeft(1.2, 4.3, 3.6, 5, 4.2)} delay={2.1} width={1.8} />
      <Line d={path([[1.6, 4.2, 3.6], [1.6, 4.2, 5]]) + path([[2.75, 4.2, 3.6], [2.75, 4.2, 5]]) + path([[3.9, 4.2, 3.6], [3.9, 4.2, 5]])} delay={2.2} width={1.4} />
      <Line d={onLeft(3, 4.1, 0, 2.2, 5)} delay={2.1} width={1.8} />
      <Line d={onRight(1.2, 2.2, 1.1, 2.4, 7) + onRight(2.8, 3.8, 1.1, 2.4, 7)} delay={2.1} width={1.8} />

      {/* a low wall and steps in front of the door */}
      <Line d={path([[3, 5, 0], [3, 5.9, 0], [4.1, 5.9, 0], [4.1, 5, 0]]) + path([[3, 5.45, 0], [4.1, 5.45, 0]])} delay={2.4} width={1.6} />

      {/* measurements, in the accent colour like markup on a plan */}
      <Line d={path([[0, 6.9, 0], [7, 6.9, 0]]) + path([[0, 6.5, 0], [0, 7.3, 0]]) + path([[7, 6.5, 0], [7, 7.3, 0]])} delay={2.6} accent />
      <Line d={path([[8.1, -0.4, 0], [8.1, -0.4, 5.6]]) + path([[7.7, -0.4, 0], [8.5, -0.4, 0]]) + path([[7.7, -0.4, 5.6], [8.5, -0.4, 5.6]])} delay={2.8} accent />

      <g className="label-in fill-accent text-[13px] font-semibold" style={{ "--d": "3.2s" } as React.CSSProperties}>
        <text x={iso(3.5, 7.4, 0)[0]} y={iso(3.5, 7.4, 0)[1] + 8} textAnchor="middle">7.0 m</text>
        <text x={iso(8.1, -0.4, 2.8)[0] + 14} y={iso(8.1, -0.4, 2.8)[1] + 4}>5.6 m</text>
      </g>

      {/* north arrow and the drawing's title */}
      <g className="label-in" style={{ "--d": "3.2s" } as React.CSSProperties}>
        <path d="M468 70 V30 M468 30 L460 46 M468 30 L476 46" className="stroke-muted" fill="none" strokeWidth="1.5" strokeLinecap="round" />
        <text x="468" y="90" textAnchor="middle" className="fill-muted text-[12px]">N</text>
        <text x="20" y="420" className="fill-muted text-[13px]">Axonometric view, scale 1:100</text>
      </g>
    </svg>
  );
}