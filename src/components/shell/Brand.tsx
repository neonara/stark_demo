/** STARK logo (sun over horizon) + wordmark — copied from the design. */
export function LogoMark({ width = 44, height = 34, className = '' }: { width?: number; height?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={width} height={height} viewBox="0 0 44 34" className={className}>
      <path d="M8 30a14 14 0 0 1 28 0" fill="#f6c344" />
      <g stroke="#f6c344" strokeWidth="3" strokeLinecap="round"><path d="M22 4v6M6 13l4 4M38 13l-4 4M2 26h5M37 26h5" /></g>
    </svg>
  );
}
export default function Brand({ tagline = 'RENEWABLE ENERGY', dark = true }: { tagline?: string; dark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <LogoMark />
      <div className="leading-none">
        <div className={`font-extrabold text-[24px] tracking-[.02em] ${dark ? 'text-white' : 'text-ink'}`}>STARK</div>
        <div className={`text-[8px] font-semibold tracking-[.14em] mt-[3px] ${dark ? 'text-[#c8d3ea]' : 'text-muted'}`}>{tagline}</div>
      </div>
    </div>
  );
}
