export function FinitySectionHeader({
  index,
  title,
  aside,
}: {
  index: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/15 pb-4">
      <span className="finity-label text-white/50">{index}</span>
      <span className="finity-display text-[clamp(30px,5vw,84px)] text-white">{title}</span>
      <span className="finity-label text-white/50">{aside ?? ""}</span>
    </div>
  );
}
