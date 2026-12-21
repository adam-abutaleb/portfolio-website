import { content } from "@/content";

const SIZE = 144;
const CENTER = SIZE / 2;
const OUTER_RADIUS = 62;
const INNER_RADIUS = 49;

function circlePath(radius: number): string {
  return `M ${CENTER} ${CENTER - radius} a ${radius} ${radius} 0 1 1 0 ${radius * 2} a ${radius} ${radius} 0 1 1 0 ${-radius * 2}`;
}

export function StatusBadge({ className = "" }: { className?: string }) {
  const { text, location, timezone } = content.site.status;
  const unit = `${location} ✳ ${timezone} ✳`;
  const inner = `${unit} ${unit}`;

  return (
    <div className={`relative size-36 shrink-0 ${className}`}>
      <p className="sr-only">
        {text}. {location}, {timezone}.
      </p>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="text-muted absolute inset-0 size-full overflow-visible"
      >
        <defs>
          <path id="status-badge-outer" d={circlePath(OUTER_RADIUS)} />
          <path id="status-badge-inner" d={circlePath(INNER_RADIUS)} />
        </defs>
        <g className="status-badge-ring fill-current font-sans text-[11px]">
          <text>
            <textPath
              href="#status-badge-outer"
              textLength={2 * Math.PI * OUTER_RADIUS - 6}
              lengthAdjust="spacing"
            >
              {text} ✳
            </textPath>
          </text>
          <text>
            <textPath
              href="#status-badge-inner"
              textLength={2 * Math.PI * INNER_RADIUS - 6}
              lengthAdjust="spacing"
            >
              {inner}
            </textPath>
          </text>
        </g>
      </svg>
      <span
        aria-hidden="true"
        className="text-accent absolute inset-0 flex items-center justify-center text-3xl leading-none"
      >
        ✳
      </span>
    </div>
  );
}
