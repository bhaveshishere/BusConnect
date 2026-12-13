import {
  TrendingUp,
  Fuel,
  AlertTriangle,
  Lock,
  Clock,
  ShieldCheck,
  Sprout,
  IndianRupee,
  Gauge,
  Route,
  Code2,
  Cpu,
  Bus,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { BusIcon, Logo, SlideFrame, d } from "../deck/ui";

/* ---------------- 10. OWNER DASHBOARD ---------------- */
export function OwnerSlide() {
  const slots = ["6 AM", "8 AM", "10 AM", "12 PM", "3 PM", "5 PM", "7 PM"];
  const stops = ["Aluva", "Kalamassery", "Edappally", "Kaloor", "MG Road", "Vyttila"];
  const heat = [
    [2, 4, 2, 1, 1, 3, 2],
    [2, 5, 3, 1, 2, 4, 2],
    [3, 5, 4, 2, 3, 5, 3],
    [2, 4, 3, 2, 2, 4, 2],
    [1, 3, 3, 2, 3, 5, 4],
    [1, 2, 2, 1, 2, 4, 3],
  ];
  const col = ["", "bg-sun/15", "bg-sun/35", "bg-sun/60", "bg-sun", "bg-coral"];
  return (
    <SlideFrame stop={10} kicker="Dual-Sided UX · Operator" title={<>Owner Dashboard: <span className="text-sun">run buses like a business.</span></>}>
      <div className="grid h-full grid-cols-[1fr_330px] gap-6">
        {/* dashboard mock */}
        <div className="rise flex flex-col rounded-3xl bg-white p-5 shadow-lg ring-1 ring-ink/10" style={d(2)}>
          <div className="flex items-center justify-between border-b border-ink/10 pb-3">
            <Logo size={15} />
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-coral" />
              <span className="h-3 w-3 rounded-full bg-sun" />
              <span className="h-3 w-3 rounded-full bg-leaf" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {[
              { i: IndianRupee, k: "Today's revenue", v: "₹14,280" },
              { i: Gauge, k: "Avg load factor", v: "78%" },
              { i: Fuel, k: "Bunching alerts", v: "3" },
              { i: Route, k: "Dead mileage", v: "12 km" },
            ].map((m, k) => (
              <div key={m.k} className="pop rounded-xl bg-cream p-3" style={d(3 + k * 0.6)}>
                <m.i className="h-4 w-4 text-ink/50" />
                <div className="mt-1 font-display text-[22px] font-extrabold leading-none">{m.v}</div>
                <div className="mt-1 text-[11px] text-ink/55">{m.k}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 grid flex-1 grid-cols-[1fr_230px] gap-4">
            <div>
              <div className="mb-2 text-[12px] font-bold uppercase tracking-wider text-ink/50">Demand heatmap · Route 12</div>
              <div className="grid grid-cols-[86px_repeat(7,1fr)] gap-1 text-[10px]">
                <div />
                {slots.map((s) => (
                  <div key={s} className="text-center font-semibold text-ink/50">
                    {s}
                  </div>
                ))}
                {stops.map((st, r) => (
                  <div key={st} className="contents">
                    <div className="flex items-center font-semibold text-ink/70">{st}</div>
                    {heat[r].map((v, c) => (
                      <div key={c} className={`pop h-[33px] rounded-md ${col[v]}`} style={d(5 + (r + c) * 0.25, 0.05)} />
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 pl-[86px] text-[10px] font-semibold text-ink/50">
                Low
                {col.slice(1).map((c) => (
                  <span key={c} className={`h-3 w-6 rounded ${c}`} />
                ))}
                High demand
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="pop rounded-xl border-l-4 border-sun bg-sunsoft p-3" style={d(10)}>
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#a56f00]">
                  <Fuel className="h-4 w-4" /> ANTI-BUNCHING
                </div>
                <p className="mt-1 text-[12px] leading-snug text-ink/80">Bus #2 is 350 m behind Bus #1 on Route 12. Hold 90 s at Kaloor — save diesel.</p>
                <div className="mt-2 flex items-center gap-1">
                  <BusIcon width={30} windows={false} />
                  <div className="h-0.5 w-6 bg-coral" />
                  <BusIcon width={30} windows={false} />
                </div>
              </div>
              <div className="pop rounded-xl border-l-4 border-coral bg-coralsoft p-3" style={d(11)}>
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-coral">
                  <AlertTriangle className="h-4 w-4" /> LOAD vs TICKET GAP
                </div>
                <p className="mt-1 text-[12px] leading-snug text-ink/80">7:40 AM · density ~52 vs 29 tickets → pass-rush gap flagged.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {[
            { i: TrendingUp, t: "Trip Performance & Demand Heatmap", s: "High-yield stops, off-peak dead mileage, route profitability by time slot." },
            { i: Fuel, t: "Anti-Bunching & Fuel Cues", s: "Alerts when two buses on the same route get too close — less reckless racing, less wasted diesel." },
            { i: AlertTriangle, t: "Load-vs-Ticket Anomaly Flags", s: "Highlights unusual gaps between estimated cabin density and issued tickets." },
          ].map((f, k) => (
            <div key={f.t} className="rise flex-1 rounded-3xl bg-ink p-5 text-white" style={d(4 + k)}>
              <f.i className="h-6 w-6 text-sun" />
              <h3 className="mt-2 font-display text-[18px] font-extrabold leading-tight">{f.t}</h3>
              <p className="mt-1 text-[13px] leading-snug text-white/65">{f.s}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- 11. RISKS ---------------- */
export function RiskSlide() {
  const risks = [
    {
      i: Lock,
      r: "Closed / mixed ticket machines",
      m: "Start with log parsers, Android POS hooks or simulated/opt-in stage feeds before custom hardware taps. Zero manual taps from conductors.",
    },
    {
      i: Clock,
      r: "Schedule variability",
      m: "Show arrival windows (e.g. ~5–8 min) with clear “last updated” timestamps — never rigid timetable promises.",
    },
    {
      i: ShieldCheck,
      r: "Regulatory & hardware safety",
      m: "Positioned strictly as an analytics & commuter add-on, separate from statutory AIS 140 tracking. Fused, modular quick-swap enclosures.",
    },
    {
      i: Sprout,
      r: "Cold-start adoption",
      m: "Launch on one high-frequency corridor with 2–5 cooperative buses so riders instantly feel reliable live frequency.",
    },
  ];
  return (
    <SlideFrame stop={11} kicker="Risk Mitigation" title={<>We've thought about <span className="text-sun">what could go wrong.</span></>}>
      <div className="grid h-full grid-cols-2 gap-5">
        {risks.map((x, k) => (
          <div key={x.r} className="rise flex flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/10" style={d(2 + k)}>
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-coralsoft text-coral">
                <x.i className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.2em] text-coral">RISK</div>
                <h3 className="font-display text-[21px] font-extrabold leading-tight">{x.r}</h3>
              </div>
            </div>
            <div className="mt-4 flex flex-1 gap-3 rounded-2xl bg-leafsoft/70 p-4">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-leaf" />
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.2em] text-leaf">MITIGATION</div>
                <p className="mt-1 text-[17px] leading-snug text-ink/85">{x.m}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}

/* ---------------- 12. ROADMAP ---------------- */
export function RoadmapSlide() {
  const phases = [
    {
      i: Code2,
      p: "Phase 1",
      t: "Core Software & Math Prototype",
      c: "₹0",
      pts: ["O-D ticket decay engine", "Confidence-scoring logic", "From–To stop/route matcher on sample corridor data"],
      out: "Working math + planner demo",
    },
    {
      i: Cpu,
      p: "Phase 2",
      t: "Tabletop Hardware Node",
      c: "~₹1,500–2,000",
      pts: ["ESP32 + GPS + BLE/Wi-Fi scanner + cellular", "Regulated 12V bench supply", "Live packets streamed to a map dashboard"],
      out: "Live node → map, end-to-end",
    },
    {
      i: Bus,
      p: "Phase 3",
      t: "Single-Corridor Field Pilot",
      c: "2–5 buses",
      pts: ["Partner buses on one busy local route", "Calibrate pass-rush weights & arrival estimates", "Validate owner dashboard feedback"],
      out: "Real riders, real owners, real data",
    },
  ];
  return (
    <SlideFrame stop={12} kicker="Implementation Roadmap" title={<>Lean, phased, and <span className="text-sun">ready to roll.</span></>}>
      <div className="relative flex h-full flex-col">
        {/* route */}
        <div className="relative mx-10 mb-6 mt-2 h-10">
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-ink/10" />
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-sun via-sun/60 to-sun/15" />
          <div className="absolute right-0 -top-5 font-mono text-[11px] font-bold text-ink/35">→ city-wide</div>
          {phases.map((_, k) => (
            <div key={k} className="pop absolute top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink font-display font-extrabold text-sun ring-4 ring-paper" style={{ left: `${16.6 + k * 33.3}%`, ...d(2 + k * 2) }}>
              {k + 1}
            </div>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-3 gap-5">
          {phases.map((ph, k) => (
            <div key={ph.p} className={`rise flex flex-col rounded-3xl p-6 ${k === 0 ? "bg-ink text-white" : "bg-white shadow-sm ring-1 ring-ink/10"}`} style={d(3 + k * 2)}>
              <div className="flex items-center justify-between">
                <span className={`font-mono text-[12px] font-bold tracking-[0.2em] ${k === 0 ? "text-sun" : "text-ink/50"}`}>{ph.p.toUpperCase()}</span>
                <span className={`rounded-full px-3 py-1 text-[13px] font-bold ${k === 0 ? "bg-sun text-ink" : "bg-sunsoft text-[#a56f00]"}`}>{ph.c}</span>
              </div>
              <ph.i className={`mt-4 h-8 w-8 ${k === 0 ? "text-sun" : "text-ink"}`} />
              <h3 className="mt-2 font-display text-[23px] font-extrabold leading-tight">{ph.t}</h3>
              <ul className="mt-3 space-y-2">
                {ph.pts.map((p) => (
                  <li key={p} className={`flex gap-2 text-[15px] leading-snug ${k === 0 ? "text-white/75" : "text-ink/70"}`}>
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-sun" /> {p}
                  </li>
                ))}
              </ul>
              <div className={`mt-auto rounded-2xl px-4 py-3 ${k === 0 ? "bg-white/10" : "bg-cream"}`}>
                <div className={`font-mono text-[10px] font-bold tracking-[0.2em] ${k === 0 ? "text-white/50" : "text-ink/45"}`}>OUTCOME</div>
                <div className="mt-0.5 text-[15px] font-semibold">{ph.out}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- 13. THANK YOU ---------------- */
export function ThanksSlide() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink text-white">
      <div className="dotgrid-dark absolute inset-0" />
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-sun/15 blur-3xl" />
      <div className="absolute -bottom-40 -right-20 h-[480px] w-[480px] rounded-full bg-leaf/15 blur-3xl" />
      <div className="relative flex h-full flex-col items-center justify-center px-14 pb-[84px] text-center">
        <div className="rise" style={d(0)}>
          <Logo dark size={26} />
        </div>
        <h2 className="rise mt-6 font-display text-[110px] font-extrabold leading-[0.95] tracking-tight" style={d(1)}>
          Thank <span className="text-sun">you!</span>
        </h2>
        <p className="rise mt-5 max-w-[760px] text-[24px] text-white/75" style={d(2)}>
          Every idea counts — and so does <span className="font-bold text-white">every seat.</span>
        </p>
        <div className="pop mt-8 flex items-center gap-3 rounded-full bg-sun px-6 py-3 font-display text-[22px] font-extrabold text-ink" style={d(4)}>
          <Sparkles className="h-6 w-6" /> Questions?
        </div>
        <div className="rise mt-12 flex items-center gap-8" style={d(5)}>
          <div className="text-left">
            <div className="font-mono text-[11px] font-bold tracking-[0.25em] text-white/50">TEAM</div>
            <div className="font-display text-[28px] font-extrabold leading-none">De Novo</div>
          </div>
          <div className="h-10 w-px bg-white/20" />
          <div className="text-[18px] font-semibold">Krishnapriya V</div>
          <div className="h-1.5 w-1.5 rounded-full bg-sun" />
          <div className="text-[18px] font-semibold">Bhavesh B Nair</div>
        </div>
        <div className="rise mt-6 text-[13px] tracking-wide text-white/45" style={d(6)}>
          IEEE TECHSORTIUM · Phase 2 — DHRUVA · powered by IEEE YESS'26
        </div>
      </div>
    </div>
  );
}
