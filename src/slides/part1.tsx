import type { ReactNode } from "react";
import {
  Users,
  Compass,
  Briefcase,
  MapPin,
  Ticket,
  Radio,
  Check,
  X,
  Cpu,
  Server,
  Smartphone,
  LayoutDashboard,
  Calendar,
  Video,
  Sparkles,
  Plus,
  Equal,
  Wifi,
  Satellite,
} from "lucide-react";
import { BusIcon, CrowdBadge, Logo, SlideFrame, d } from "../deck/ui";

/* ---------------- 1. TITLE ---------------- */
export function TitleSlide() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink text-white">
      <div className="dotgrid-dark absolute inset-0" />
      <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sun/15 blur-3xl" />
      <div className="absolute -bottom-52 -left-32 h-[460px] w-[460px] rounded-full bg-leaf/15 blur-3xl" />

      <div className="relative flex h-full flex-col px-14 pb-[84px] pt-10">
        <div className="rise flex flex-wrap items-center gap-2 text-[13px] font-semibold" style={d(0)}>
          <span className="rounded-full bg-white px-3 py-1 font-bold tracking-wide text-ink">IEEE TECHSORTIUM</span>
          <span className="rounded-full bg-sun px-3 py-1 font-bold text-ink">PHASE 2 — DHRUVA</span>
          <span className="rounded-full border border-white/20 px-3 py-1 text-white/80">powered by IEEE YESS'26</span>
        </div>

        <div className="mt-10 grid flex-1 grid-cols-[1.15fr_1fr] gap-10">
          <div className="flex flex-col">
            <div className="rise font-mono text-sm font-bold tracking-[0.3em] text-sun" style={d(1)}>
              IDEA PITCH
            </div>
            <h1 className="rise mt-2 font-display text-[124px] font-extrabold leading-[0.9] tracking-tight" style={d(2)}>
              Bus
              <br />
              <span className="text-sun">Connect</span>
            </h1>
            <p className="rise mt-6 max-w-[540px] text-[22px] leading-snug text-white/80" style={d(3)}>
              Not just <b className="text-white">where</b> your bus is — but <b className="text-white">how crowded</b> it is, and{" "}
              <b className="text-white">when seats open up</b> ahead.
            </p>

            <div className="rise mt-auto flex items-end gap-8" style={d(5)}>
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.25em] text-white/50">TEAM</div>
                <div className="font-display text-[34px] font-extrabold leading-none">De Novo</div>
              </div>
              <div className="h-12 w-px bg-white/20" />
              <div className="flex gap-5">
                {[
                  ["KV", "Krishnapriya V"],
                  ["BN", "Bhavesh B Nair"],
                ].map(([i, n]) => (
                  <div key={n} className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-sun font-display text-sm font-extrabold text-ink">
                      {i}
                    </span>
                    <span className="text-[17px] font-semibold">{n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* hero visual */}
          <div className="relative">
            <div className="rise absolute inset-0 rounded-[28px] border border-white/10 bg-white/[0.04]" style={d(2)} />
            <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
              <span className="pop rounded-xl bg-white px-3 py-2 text-[13px] font-semibold text-ink shadow-xl" style={d(6)}>
                <MapPin className="mr-1 inline h-4 w-4 text-coral" />
                Next bus · <b>ETA ~5–8 min</b>
              </span>
              <span className="pop rounded-xl bg-white px-3 py-2 shadow-xl" style={d(7)}>
                <CrowdBadge tier="standing" small />
              </span>
            </div>

            {/* road */}
            <div className="absolute inset-x-0 top-[48%]">
              <div className="relative mx-6 h-[92px] overflow-hidden rounded-2xl bg-ink2">
                <div className="roadline absolute inset-x-0 top-1/2 h-[4px] -translate-y-1/2" />
              </div>
              <div className="drive absolute left-[22%] top-[-46px]">
                <div className="bob">
                  <BusIcon width={250} />
                </div>
              </div>
              {/* stops */}
              {["Edappally", "Kaloor", "MG Road"].map((s, i) => (
                <div key={s} className="absolute top-[104px] text-center" style={{ left: `${14 + i * 30}%` }}>
                  <div className="mx-auto h-3 w-3 rounded-full border-2 border-sun bg-ink" />
                  <div className="mt-1 text-[12px] text-white/60">{s}</div>
                </div>
              ))}
            </div>

            <div className="pop absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl bg-leaf px-4 py-3 text-white shadow-xl" style={d(8)}>
              <Sparkles className="h-6 w-6 shrink-0" />
              <div className="text-[15px] leading-tight">
                <b>Seats opening soon</b> — 14 riders get off at Kaloor, 2 stops before you.
              </div>
            </div>
          </div>
        </div>

        <div className="rise mt-6 flex items-center gap-6 text-[14px] text-white/60" style={d(6)}>
          <span className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-sun" /> 13 & 14 December 2026
          </span>
          <span className="flex items-center gap-2">
            <Video className="h-4 w-4 text-sun" /> Google Meet
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2. PROBLEM ---------------- */
export function ProblemSlide() {
  const cards = [
    {
      icon: Users,
      who: "Daily Commuters",
      color: "bg-coral",
      pains: ["GPS apps show only a dot on a map", "No idea if the bus is empty or packed to the footboard"],
      impact: "Guesswork, missed buses, uncomfortable rides",
    },
    {
      icon: Compass,
      who: "Tourists & Newcomers",
      color: "bg-sun",
      pains: ["Unwritten route conventions & local stop nicknames", "Dynamic intervals, no stop-to-stop signage"],
      impact: "Lost, confused, dependent on strangers",
    },
    {
      icon: Briefcase,
      who: "Private Bus Owners",
      color: "bg-leaf",
      pains: ["No live view of trip-level demand", "Bus bunching burns diesel racing the bus ahead", "Ticket-to-crowd gaps in peak rush"],
      impact: "Wasted diesel & invisible revenue leaks",
    },
  ];
  return (
    <SlideFrame stop={2} kicker="The Problem" title={<>A dot on a map <span className="text-coral">isn't enough.</span></>}>
      <div className="grid h-full grid-cols-[360px_1fr] gap-8">
        <div className="rise relative flex flex-col justify-between overflow-hidden rounded-3xl bg-ink p-8 text-white" style={d(2)}>
          <div className="font-display text-[64px] leading-none text-sun">“</div>
          <p className="font-display text-[34px] font-bold leading-[1.1]">
            Is the next bus empty… or packed to the <span className="text-sun">footboard?</span>
          </p>
          <p className="relative z-10 max-w-[200px] text-[15px] text-white/60">— every commuter, every morning, at every stop.</p>
          <div className="absolute -bottom-4 -right-10 opacity-25">
            <BusIcon width={150} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <div key={c.who} className="rise flex flex-col rounded-3xl border border-ink/10 bg-white p-6 shadow-sm" style={d(3 + i)}>
              <div className={`grid h-14 w-14 place-items-center rounded-2xl ${c.color} text-white`}>
                <c.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-display text-[24px] font-extrabold leading-tight">{c.who}</h3>
              <ul className="mt-4 space-y-3">
                {c.pains.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[16px] leading-snug text-ink/80">
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto rounded-2xl bg-cream px-4 py-3">
                <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-ink/45">IMPACT</div>
                <div className="mt-0.5 text-[14px] font-semibold leading-snug text-ink">{c.impact}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- 3. SOLUTION ---------------- */
export function SolutionSlide() {
  const inputs = [
    { icon: Satellite, t: "Real-time Telemetry", s: "Live GPS from the bus" },
    { icon: Ticket, t: "O-D Ticket Decay Math", s: "Who boards, who gets off where" },
    { icon: Radio, t: "Passive Cabin Sensing", s: "Anonymous Wi-Fi/BLE density" },
  ];
  return (
    <SlideFrame stop={3} kicker="Our Solution" title={<>One low-cost platform. <span className="text-sun">Two sides</span> of the bus.</>}>
      <div className="flex h-full flex-col gap-6">
        <p className="rise text-[19px] text-ink/70" style={d(2)}>
          A <b className="text-ink">dual-sided transit platform</b> built for <b className="text-ink">unorganised private stage-carriage bus networks</b>.
        </p>
        <div className="flex items-center gap-4">
          {inputs.map((x, i) => (
            <div key={x.t} className="contents">
              <div className="pop flex flex-1 items-center gap-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm" style={d(3 + i * 1.5)}>
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sunsoft text-[#a56f00]">
                  <x.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display text-[19px] font-extrabold leading-tight">{x.t}</div>
                  <div className="text-[14px] text-ink/60">{x.s}</div>
                </div>
              </div>
              {i < 2 ? (
                <Plus className="pop h-7 w-7 shrink-0 text-ink/40" style={d(4 + i * 1.5)} />
              ) : (
                <Equal className="pop h-7 w-7 shrink-0 text-ink/40" style={d(8)} />
              )}
            </div>
          ))}
          <div className="pop rounded-2xl bg-ink px-5 py-5" style={d(9)}>
            <Logo dark size={20} />
          </div>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-6">
          {[
            {
              icon: Smartphone,
              who: "For Commuters & Tourists",
              items: ["Where the bus is — live ETA window", "How crowded it is — right now", "When seats open up — stops ahead"],
              cls: "bg-leaf",
            },
            {
              icon: LayoutDashboard,
              who: "For Bus Owners",
              items: ["Trip profitability by time slot", "Spacing & anti-bunching insights", "Zero disruption to crew workflow"],
              cls: "bg-sun",
            },
          ].map((c, i) => (
            <div key={c.who} className="rise flex items-center gap-6 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/10" style={d(10 + i)}>
              <div className={`grid h-20 w-20 shrink-0 place-items-center rounded-3xl ${c.cls} text-white`}>
                <c.icon className="h-10 w-10" />
              </div>
              <div>
                <h3 className="font-display text-[26px] font-extrabold">{c.who}</h3>
                <ul className="mt-4 space-y-3">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-2.5 text-[19px] text-ink/80">
                      <Check className="h-5 w-5 shrink-0 text-leaf" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- 4. NOVELTY ---------------- */
export function NoveltySlide() {
  const rows = [
    ["Crowd Visibility", "Static or manual self-reported tags", "Fused O-D ticket math + passive Wi-Fi/BLE probe density"],
    ["Future Seat Forecast", "None", "“Seats Opening Soon” — subtracts riders whose ticket destinations are coming up"],
    ["Newcomer Navigation", "Route-number lookup", "Landmark-to-landmark planner: which stop to walk to, which bus, arrival window"],
    ["Operator Value", "Minimal or none", "Trip revenue, pass-rush gap & anti-bunching insights"],
  ];
  return (
    <SlideFrame stop={4} kicker="Novelty & Differentiators" title={<>The <span className="text-sun">Extra Layer</span> others don't have.</>}>
      <div className="rise overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/10" style={d(2)}>
        <div className="grid grid-cols-[230px_1fr_1.5fr] bg-cream text-[13px] font-bold uppercase tracking-[0.15em]">
          <div className="px-6 py-4 text-ink/50">Feature</div>
          <div className="px-6 py-4 text-ink/50">Standard Bus Apps</div>
          <div className="flex items-center gap-2 bg-ink px-6 py-4 text-sun">
            <BusIcon width={34} /> Bus Connect
          </div>
        </div>
        {rows.map(([f, a, b], i) => (
          <div key={f} className="rise grid grid-cols-[230px_1fr_1.5fr] border-t border-ink/10" style={d(3 + i)}>
            <div className="px-6 py-5 font-display text-[19px] font-extrabold">{f}</div>
            <div className="flex items-start gap-2.5 px-6 py-5 text-[16px] text-ink/50">
              <X className="mt-0.5 h-5 w-5 shrink-0 text-coral/70" /> {a}
            </div>
            <div className="flex items-start gap-2.5 bg-sunsoft/60 px-6 py-5 text-[16px] font-medium text-ink">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-leaf" /> {b}
            </div>
          </div>
        ))}
      </div>
      <div className="rise mt-6 flex items-center justify-center gap-4 rounded-2xl bg-ink px-6 py-4 text-[20px] text-white" style={d(8)}>
        <span className="text-white/60">Others show</span>
        <b>where.</b>
        <span className="text-white/30">|</span>
        <span className="text-white/60">We show</span>
        <b className="text-sun">where + how crowded + when seats open.</b>
      </div>
    </SlideFrame>
  );
}

/* ---------------- 5. ARCHITECTURE ---------------- */
export function ArchitectureSlide() {
  const Box = ({ icon: I, t, s, tone = "light", delay }: { icon: typeof Cpu; t: string; s: string; tone?: "light" | "dark"; delay: number }) => (
    <div
      className={`pop flex items-center gap-3 rounded-2xl p-4 ${tone === "dark" ? "bg-ink2 text-white" : "bg-white ring-1 ring-ink/10"}`}
      style={d(delay)}
    >
      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone === "dark" ? "bg-sun text-ink" : "bg-sunsoft text-[#a56f00]"}`}>
        <I className="h-5 w-5" />
      </div>
      <div>
        <div className="text-[16px] font-bold leading-tight">{t}</div>
        <div className={`text-[13px] ${tone === "dark" ? "text-white/60" : "text-ink/60"}`}>{s}</div>
      </div>
    </div>
  );
  const Col = ({ label, children, cls = "" }: { label: string; children: ReactNode; cls?: string }) => (
    <div className={`flex flex-col rounded-3xl p-5 ${cls}`}>
      <div className="mb-3 font-mono text-[12px] font-bold tracking-[0.2em] opacity-60">{label}</div>
      <div className="flex flex-1 flex-col justify-center gap-3">{children}</div>
    </div>
  );
  return (
    <SlideFrame stop={5} kicker="System Architecture" title={<>From the bus cabin to <span className="text-sun">two screens.</span></>}>
      <div className="grid h-full grid-cols-[1fr_56px_1.15fr_56px_1fr] items-stretch">
        <Col label="01 · ON THE BUS (EDGE)" cls="bg-cream">
          <Box icon={Cpu} t="ESP32 + GPS + Cellular node" s="Auto-starts with the engine" delay={2} />
          <Box icon={Ticket} t="Ticket stream" s="[Boarding, Destination, Fare]" delay={3} />
          <Box icon={Wifi} t="Wi-Fi / BLE probe scanner" s="Anonymised cabin density" delay={4} />
        </Col>
        <div className="flex items-center px-2">
          <div className="flow w-full" />
        </div>
        <Col label="02 · CLOUD ENGINE" cls="bg-ink text-white">
          <Box tone="dark" icon={MapPin} t="Map-matching & ETA windows" s="Snaps GPS to road corridors" delay={5} />
          <Box tone="dark" icon={Ticket} t="O-D Ticket Decay Engine" s="Live load + seat forecast" delay={6} />
          <Box tone="dark" icon={Radio} t="Probe Fusion" s="Pass-holder calibration" delay={7} />
          <Box tone="dark" icon={Server} t="Confidence Tiers + Auto-Reset" s="Resets at terminal stands" delay={8} />
        </Col>
        <div className="flex items-center px-2">
          <div className="flow w-full" />
        </div>
        <Col label="03 · OUTPUTS" cls="bg-cream">
          <div className="pop rounded-2xl bg-leaf p-5 text-white" style={d(9)}>
            <Smartphone className="h-7 w-7" />
            <div className="mt-2 font-display text-[20px] font-extrabold leading-tight">Commuter & Tourist App</div>
            <div className="text-[14px] text-white/80">Crowd badges · seat alerts · planner</div>
          </div>
          <div className="pop rounded-2xl bg-sun p-5 text-ink" style={d(10)}>
            <LayoutDashboard className="h-7 w-7" />
            <div className="mt-2 font-display text-[20px] font-extrabold leading-tight">Owner & Operator Dashboard</div>
            <div className="text-[14px] text-ink/70">Revenue · bunching · anomalies</div>
          </div>
        </Col>
      </div>
    </SlideFrame>
  );
}
