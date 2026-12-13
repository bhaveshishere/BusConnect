import type { CSSProperties, ReactNode } from "react";

export const d = (i: number, base = 0.08): CSSProperties => ({ animationDelay: `${0.1 + i * base}s` });

export function BusIcon({ width = 72, className = "", windows = true }: { width?: number; className?: string; windows?: boolean }) {
  return (
    <svg width={width} viewBox="0 0 120 56" className={className} aria-hidden>
      <rect x="2" y="4" width="114" height="40" rx="9" fill="#F6A800" />
      <rect x="2" y="30" width="114" height="6" fill="#0F1B2D" opacity="0.9" />
      <rect x="2" y="36" width="114" height="8" rx="3" fill="#EF5B4C" />
      {windows && (
        <g fill="#0F1B2D">
          <rect x="10" y="10" width="16" height="14" rx="3" />
          <rect x="30" y="10" width="16" height="14" rx="3" />
          <rect x="50" y="10" width="16" height="14" rx="3" />
          <rect x="70" y="10" width="16" height="14" rx="3" />
          <rect x="92" y="10" width="18" height="20" rx="3" fill="#1C2A40" />
        </g>
      )}
      <rect x="112" y="20" width="5" height="6" rx="2" fill="#FFF1CC" />
      <circle cx="28" cy="46" r="8" fill="#0F1B2D" />
      <circle cx="28" cy="46" r="3" fill="#FBF7EE" />
      <circle cx="92" cy="46" r="8" fill="#0F1B2D" />
      <circle cx="92" cy="46" r="3" fill="#FBF7EE" />
    </svg>
  );
}

export function Logo({ dark = false, size = 22 }: { dark?: boolean; size?: number }) {
  return (
    <div className="flex items-center gap-2">
      <BusIcon width={size * 1.6} />
      <span className={`font-display font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`} style={{ fontSize: size }}>
        Bus<span className="text-sun">Connect</span>
      </span>
    </div>
  );
}

type Tier = "seats" | "standing" | "packed";
const tierStyle: Record<Tier, { label: string; cls: string; dot: string }> = {
  seats: { label: "Seats Available", cls: "bg-leafsoft text-leaf", dot: "bg-leaf" },
  standing: { label: "Standing Room", cls: "bg-sunsoft text-[#a56f00]", dot: "bg-sun" },
  packed: { label: "Packed", cls: "bg-coralsoft text-coral", dot: "bg-coral" },
};
export function CrowdBadge({ tier, small = false, label }: { tier: Tier; small?: boolean; label?: string }) {
  const t = tierStyle[tier];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${t.cls} ${small ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-sm"}`}>
      <span className={`h-2 w-2 rounded-full ${t.dot}`} />
      {label ?? t.label}
    </span>
  );
}

export function SlideFrame({
  stop,
  kicker,
  title,
  children,
}: {
  stop: number;
  kicker: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="absolute inset-0 bg-paper text-ink">
      <div className="dotgrid absolute inset-0 opacity-60" />
      <div className="relative flex h-full flex-col px-14 pb-[84px] pt-10">
        <header className="mb-7 flex items-start justify-between">
          <div>
            <div className="rise mb-3 flex items-center gap-3" style={d(0)}>
              {/* bus-stop style sign */}
              <span className="flex items-center gap-2 rounded-md bg-ink px-2.5 py-1 font-mono text-[12px] font-bold tracking-widest text-sun">
                STOP {String(stop).padStart(2, "0")}
              </span>
              <span className="font-mono text-[12px] font-bold uppercase tracking-[0.2em] text-muted">{kicker}</span>
            </div>
            <h2 className="rise font-display text-[44px] font-extrabold leading-[1.05] tracking-tight" style={d(1)}>
              {title}
            </h2>
          </div>
          <div className="rise pt-1 opacity-80" style={d(0)}>
            <Logo size={18} />
          </div>
        </header>
        <div className="relative flex-1">{children}</div>
      </div>
    </div>
  );
}

export function RouteBar({
  index,
  total,
  dark,
  onJump,
}: {
  index: number;
  total: number;
  dark: boolean;
  onJump?: (i: number) => void;
}) {
  const left = 64;
  const right = 1216;
  const span = right - left;
  const x = (i: number) => left + (span * i) / (total - 1);
  const line = dark ? "bg-white/15" : "bg-ink/10";
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[66px]">
      <div className={`absolute top-[38px] h-[4px] rounded-full ${line}`} style={{ left, width: span }} />
      <div
        className="absolute top-[38px] h-[4px] rounded-full bg-sun transition-all duration-700 ease-out"
        style={{ left, width: x(index) - left }}
      />
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onJump?.(i)}
          className={`pointer-events-auto absolute top-[33px] h-[14px] w-[14px] -translate-x-1/2 rounded-full border-[3px] transition-colors ${
            i <= index ? "border-sun bg-sun" : dark ? "border-white/30 bg-ink" : "border-ink/20 bg-paper"
          }`}
          style={{ left: x(i) }}
          aria-label={`Go to slide ${i + 1}`}
        />
      ))}
      <div
        className="absolute top-[4px] -translate-x-1/2 transition-all duration-700 ease-out"
        style={{ left: x(index) }}
      >
        <div className="bob">
          <BusIcon width={52} />
        </div>
      </div>
      <div className={`absolute right-[64px] top-[48px] font-mono text-[11px] font-bold ${dark ? "text-white/40" : "text-ink/35"}`}>
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
      <div className={`absolute left-[64px] top-[48px] font-mono text-[11px] font-bold tracking-widest ${dark ? "text-white/40" : "text-ink/35"}`}>
        TEAM DE NOVO · IEEE TECHSORTIUM — DHRUVA
      </div>
    </div>
  );
}
