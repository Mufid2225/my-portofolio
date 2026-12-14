/**
 * Wordmark pieces for the Rift design.
 *
 * The reference ships its logotype as an image. These are rebuilt as vectors
 * and type, so the brand costs no image payload and stays crisp at any size.
 */

export function RiftEmblem({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 57"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.7"
      aria-hidden="true"
    >
      <ellipse cx="18" cy="28.5" rx="17" ry="28" />
      <ellipse cx="18" cy="28.5" rx="12" ry="21" />
      <ellipse cx="18" cy="28.5" rx="7" ry="13" />
      <path d="M18 0.5v56" />
    </svg>
  );
}

interface RiftTitleProps {
  top: string;
  bottom: string;
  className?: string;
  /** Adds the arrival animation used on the hero only. */
  animated?: boolean;
}

/**
 * Two-line title: a wireframe line above a metallic line.
 *
 * Built from type rather than SVG paths so the tracking, size and wrapping
 * follow the container at every breakpoint — an SVG with a fixed viewBox
 * clips the last glyph once the letterspacing pushes it past the edge.
 */
export function RiftTitle({ top, bottom, className = "", animated = false }: RiftTitleProps) {
  return (
    <span className={`block select-none ${className}`}>
      <span
        className={`block font-[Arial,Helvetica,sans-serif] text-[clamp(34px,6.6vw,76px)] leading-[0.95] font-light tracking-[0.14em] text-transparent [-webkit-text-stroke:1px_rgba(232,223,212,0.62)] ${
          animated ? "rift-wire-line" : ""
        }`}
      >
        {top}
      </span>
      <span
        className={`block bg-[linear-gradient(115deg,#fbf6ef_0%,#e8dfd4_38%,#a9b5b4_62%,#f2ebe2_100%)] bg-clip-text font-[Arial,Helvetica,sans-serif] text-[clamp(22px,4.2vw,52px)] leading-[1] font-light tracking-[0.2em] text-transparent ${
          animated ? "rift-solid-line" : ""
        }`}
      >
        {bottom}
      </span>
    </span>
  );
}
