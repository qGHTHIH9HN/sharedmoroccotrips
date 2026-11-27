export type AdventureKind = "hiking" | "mountains" | "nomad" | "camel" | "camp";
// Preserve the approved illustration artwork instead of approximating it with paths.
const frames: Record<AdventureKind, [number, number]> = {
  hiking: [0, 428],
  mountains: [430, 414],
  nomad: [844, 454],
  camel: [1298, 400],
  camp: [1702, 470],
};
export default function AdventureIcon({
  kind,
  className = "size-14",
}: {
  kind: AdventureKind;
  className?: string;
}) {
  const [x, width] = frames[kind];
  return (
    <svg
      data-adventure-icon={kind}
      data-artwork="approved-gold"
      viewBox={`${x} 140 ${width} 425`}
      aria-hidden="true"
      focusable="false"
      className={`${className} overflow-hidden motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:-translate-y-1 motion-safe:group-hover:scale-[1.03]`}
    >
      <image href="/adventure-artwork.png" width="2172" height="724" />
    </svg>
  );
}
