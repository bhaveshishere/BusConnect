import {
  Zap,
  Gauge,
  CloudOff,
  Cpu,
  Satellite,
  Signal,
  Bluetooth,
  Ticket,
  ShieldCheck,
  RotateCcw,
  Layers,
  Weight,
  Bell,
  Footprints,
  Bus,
  MapPin,
  Search,
  Sparkles,
  Navigation,
  Smile,
  Wifi,
} from "lucide-react";
import { CrowdBadge, SlideFrame, d } from "../deck/ui";

/* ---------------- 6. EDGE TELEMETRY ---------------- */
export function EdgeSlide() {
  const feats = [
    {
      icon: Zap,
      t: "Starts with the engine",
      s: "Fused 12V/24V automotive step-down regulator on the bus power line — no switch, no crew action.",
    },
    {
      icon: Gauge,
      t: "Smart data pacing",
      s: "Compact packets every 5–10 s while moving; throttles when parked at stands → minimal monthly data cost.",
    },
    {
      icon: CloudOff,
      t: "Offline resilience",
      s: "Buffers telemetry in cellular dead zones and map-matches raw GPS onto known road corridors.",
    },
  ];
  return (
    <SlideFrame stop={6} kicker="A · Location & Edge Telemetry" title={<>A tiny box that makes <span className="text-sun">any bus smart.</span></>}>
      <div className="grid h-full grid-cols-[470px_1fr] gap-10">
        {/* hardware illustration */}
        <div className="rise relative flex flex-col rounded-3xl bg-ink p-6 text-white" style={d(2)}>
          <div className="font-mono text-[12px] font-bold tracking-[0.2em] text-white/50">RUGGEDISED CABIN UNIT</div>
          <div className="mt-4 grid flex-1 grid-cols-2 gap-3 rounded-2xl border-2 border-dashed border-sun/50 p-4">
            {[
              { i: Cpu, t: "ESP32", s: "Brain + Wi-Fi/BLE" },
              { i: Satellite, t: "GPS", s: "Live position" },
              { i: Signal, t: "Cellular / M2M", s: "Low-cost uplink" },
              { i: Bluetooth, t: "Probe Scanner", s: "Cabin density" },
            ].map((c, k) => (
              <div key={c.t} className="pop flex flex-col justify-center rounded-xl bg-ink2 p-3" style={d(3 + k)}>
                <c.i className="h-6 w-6 text-sun" />
                <div className="mt-2 font-bold">{c.t}</div>
                <div className="text-[13px] text-white/55">{c.s}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <div className="rounded-lg bg-coral px-3 py-2 text-[13px] font-bold">12V / 24V bus line</div>
            <div className="flow flex-1" />
            <div className="rounded-lg bg-sun px-3 py-2 text-[13px] font-bold text-ink">Fused step-down</div>
          </div>
          <div className="mt-4 flex gap-2 text-[12px]">
            {["Compact", "Quick-swap enclosure", "Proto ≈ ₹1,500–2,000"].map((t) => (
              <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-white/70">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center gap-5">
          {feats.map((f, i) => (
            <div key={f.t} className="rise flex gap-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/10" style={d(4 + i)}>
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sunsoft text-[#a56f00]">
                <f.icon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-display text-[23px] font-extrabold">{f.t}</h3>
                <p className="mt-1 text-[16px] leading-snug text-ink/70">{f.s}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- 7. O-D DECAY MATH ---------------- */
export function DecaySlide() {
  const SEATS = 42;
  const stops = [
    { n: "Aluva", load: 14 },
    { n: "Kalamassery", load: 29 },
    { n: "Edappally", load: 44 },
    { n: "Palarivattom", load: 58 },
    { n: "Kaloor", load: 40, drop: 18 },
    { n: "MG Road", load: 33, you: true },
    { n: "Vyttila", load: 21 },
  ];
  const max = 64;
  const H = 300;
  const tone = (l: number) => (l <= SEATS ? "bg-leaf" : l <= 52 ? "bg-sun" : "bg-coral");
  return (
    <SlideFrame stop={7} kicker="B · Occupancy Engine" title={<>O-D Ticket Decay: we know <span className="text-sun">who gets off where.</span></>}>
      <div className="grid h-full grid-cols-[400px_1fr] gap-8">
        <div className="flex flex-col gap-4">
          <div className="rise rounded-3xl bg-ink p-5 text-white" style={d(2)}>
            <div className="font-mono text-[12px] font-bold tracking-[0.2em] text-white/50">READ FROM TICKET LOGS</div>
            <div className="mt-3 space-y-2">
              {[
                ["Aluva", "Kaloor", "₹28"],
                ["Edappally", "Kaloor", "₹15"],
                ["Kalamassery", "Vyttila", "₹30"],
              ].map(([a, b, f], i) => (
                <div key={i} className="pop flex items-center gap-2 rounded-xl bg-ink2 px-3 py-2 font-mono text-[13px]" style={d(3 + i)}>
                  <Ticket className="h-4 w-4 text-sun" />
                  <span>{a}</span>
                  <span className="text-sun">→</span>
                  <span>{b}</span>
                  <span className="ml-auto text-white/60">{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rise rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/10" style={d(5)}>
            <div className="font-mono text-[12px] font-bold tracking-[0.2em] text-ink/50">THE MATH</div>
            <div className="mt-3 font-mono text-[15px] leading-relaxed">
              <span className="font-bold">Load</span>
              <sub>next</sub> = Load<sub>now</sub>
              <br />
              <span className="text-leaf">&nbsp;&nbsp;+ tickets issued</span>
              <br />
              <span className="text-coral">&nbsp;&nbsp;− riders whose destination = this stop</span>
            </div>
            <p className="mt-3 text-[14px] leading-snug text-ink/60">
              Increments on ticket issue, auto-decrements as destinations pass → enables <b className="text-ink">downstream seat forecasts</b>.
            </p>
          </div>
        </div>

        {/* chart */}
        <div className="rise relative rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/10" style={d(3)}>
          <div className="flex items-center justify-between">
            <div className="font-display text-[19px] font-extrabold">Forecast load along the corridor</div>
            <div className="flex gap-2">
              <CrowdBadge tier="seats" small />
              <CrowdBadge tier="standing" small />
              <CrowdBadge tier="packed" small />
            </div>
          </div>
          <div className="relative mt-6" style={{ height: H }}>
            {/* seat capacity line */}
            <div className="absolute inset-x-0 border-t-2 border-dashed border-ink/25" style={{ bottom: (SEATS / max) * H }}>
              <span className="absolute -top-6 right-0 font-mono text-[11px] font-bold text-ink/45">{SEATS} SEATS</span>
            </div>
            <div className="absolute inset-0 flex items-end gap-4 px-2">
              {stops.map((s, i) => (
                <div key={s.n} className="relative flex flex-1 flex-col items-center justify-end" style={{ height: H }}>
                  {s.drop && (
                    <div className="pop absolute z-10 whitespace-nowrap rounded-xl bg-leaf px-3 py-1.5 text-[13px] font-bold text-white shadow-lg" style={{ bottom: (58 / max) * H + 12, ...d(12) }}>
                      −{s.drop} riders get off
                    </div>
                  )}
                  {s.you && (
                    <div className="pop absolute z-10 flex flex-col items-center" style={{ bottom: (s.load / max) * H + 26, ...d(13) }}>
                      <span className="rounded-full bg-ink px-2.5 py-1 text-[12px] font-bold text-sun">YOU</span>
                      <MapPin className="h-5 w-5 text-ink" />
                    </div>
                  )}
                  <div className="mb-1 font-mono text-[13px] font-bold text-ink/70">{s.load}</div>
                  <div className={`grow-up w-full rounded-t-xl ${tone(s.load)} ${s.you ? "ring-4 ring-ink/80" : ""}`} style={{ height: (s.load / max) * H, ...d(4 + i, 0.12) }} />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 flex gap-4 border-t border-ink/10 px-2 pt-2">
            {stops.map((s) => (
              <div key={s.n} className={`flex-1 text-center text-[12px] ${s.you ? "font-bold text-ink" : "text-ink/55"}`}>
                {s.n}
              </div>
            ))}
          </div>
          <div className="pop mx-auto mt-4 flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2 text-[14px] text-white shadow-xl" style={d(14)}>
            <Sparkles className="h-4 w-4 text-sun" /> Packed at Palarivattom → <b className="text-sun">seats open before you board</b>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- 8. CALIBRATION ---------------- */
export function CalibrationSlide() {
  const items = [
    {
      icon: Wifi,
      t: "Passive Wi-Fi/BLE Probe Counting",
      s: "Counts anonymised smartphone probe bursts — no personal data stored, no door wiring. Bridges un-ticketed students & monthly pass holders in rush hours.",
    },
    {
      icon: RotateCcw,
      t: "Terminal Auto-Reset",
      s: "Baseline count resets at every terminal stand, so small errors never accumulate across the day.",
    },
    {
      icon: Layers,
      t: "Confidence Tiers, not fake precision",
      s: "Rider-friendly tiers with a confidence indicator instead of misleading exact headcounts.",
    },
  ];
  return (
    <SlideFrame stop={8} kicker="B · Occupancy Engine" title={<>Closing the <span className="text-sun">pass-holder blind spot.</span></>}>
      <div className="grid h-full grid-cols-[1fr_500px] gap-8">
        <div className="flex flex-col gap-4">
          {items.map((it, i) => (
            <div key={it.t} className="rise flex gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/10" style={d(2 + i)}>
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sunsoft text-[#a56f00]">
                <it.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-[21px] font-extrabold leading-tight">{it.t}</h3>
                <p className="mt-1 text-[15px] leading-snug text-ink/70">{it.s}</p>
              </div>
            </div>
          ))}
          <div className="rise flex items-center gap-3 rounded-2xl border-2 border-dashed border-ink/15 px-5 py-3 text-[14px] text-ink/60" style={d(5)}>
            <Weight className="h-5 w-5 shrink-0" />
            <span>
              <b className="text-ink">V2 (optional):</b> chassis/step load cells — deferred due to mounting & vibration noise; future secondary check only.
            </span>
          </div>
        </div>

        {/* fusion visual */}
        <div className="rise flex flex-col rounded-3xl bg-ink p-6 text-white" style={d(3)}>
          <div className="font-mono text-[12px] font-bold tracking-[0.2em] text-white/50">LIVE FUSION · 7:45 AM COLLEGE RUSH</div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="pop rounded-2xl bg-ink2 p-4" style={d(5)}>
              <Ticket className="h-5 w-5 text-sun" />
              <div className="mt-2 font-display text-[40px] font-extrabold leading-none">31</div>
              <div className="text-[13px] text-white/60">from O-D tickets</div>
            </div>
            <div className="pop rounded-2xl bg-ink2 p-4" style={d(6)}>
              <Bluetooth className="h-5 w-5 text-sun" />
              <div className="mt-2 font-display text-[40px] font-extrabold leading-none">~49</div>
              <div className="text-[13px] text-white/60">probe density estimate</div>
            </div>
          </div>
          <div className="my-4 flex items-center gap-3">
            <div className="flow flex-1" />
            <span className="font-mono text-[12px] font-bold text-sun">FUSE + CALIBRATE</span>
            <div className="flow flex-1" />
          </div>
          <div className="pop rounded-2xl bg-white p-5 text-ink" style={d(8)}>
            <div className="text-[13px] font-semibold text-ink/50">What the rider sees</div>
            <div className="mt-2 flex items-center justify-between">
              <CrowdBadge tier="standing" />
              <span className="flex items-center gap-1.5 text-[13px] font-semibold text-leaf">
                <ShieldCheck className="h-4 w-4" /> High confidence
              </span>
            </div>
            <div className="mt-4 flex gap-1.5">
              {Array.from({ length: 10 }).map((_, k) => (
                <div key={k} className={`h-2 flex-1 rounded-full ${k < 4 ? "bg-leaf" : k < 8 ? "bg-sun" : "bg-ink/10"}`} />
              ))}
            </div>
          </div>
          <div className="pop mt-4 flex items-center gap-3 rounded-2xl border border-leaf/40 bg-leaf/15 px-4 py-3 text-[14px]" style={d(10)}>
            <span className="font-display text-[26px] font-extrabold text-leaf">+18</span>
            <span className="leading-snug text-white/80">un-ticketed students & pass holders bridged — invisible to ticket data alone</span>
          </div>
          <div className="mt-auto pt-3 text-[12px] text-white/45">No personal data stored · counts only · auto-reset at terminals</div>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- 9. COMMUTER APP ---------------- */
export function CommuterSlide() {
  const buses = [
    { r: "Fort Kochi", eta: "~3–5 min", tier: "packed" as const, note: "Seats open at Kaloor (−18)" },
    { r: "Vyttila Hub", eta: "~7–10 min", tier: "standing" as const, note: "" },
    { r: "Thripunithura", eta: "~12–15 min", tier: "seats" as const, note: "" },
  ];
  return (
    <SlideFrame stop={9} kicker="Dual-Sided UX · Rider" title={<>Commuter & Tourist App: <span className="text-leaf">ride with certainty.</span></>}>
      <div className="grid h-full grid-cols-[300px_1fr] gap-10">
        {/* phone */}
        <div className="rise relative mx-auto h-[452px] w-[262px] rounded-[38px] bg-ink p-2.5 shadow-2xl" style={d(2)}>
          <div className="h-full overflow-hidden rounded-[30px] bg-paper">
            <div className="bg-ink px-4 pb-3 pt-4 text-white">
              <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-white/20" />
              <div className="text-[11px] text-white/60">Live at</div>
              <div className="flex items-center gap-1 font-display text-[17px] font-bold">
                <MapPin className="h-4 w-4 text-sun" /> Edappally Stop
              </div>
            </div>
            <div className="space-y-2 p-3">
              {buses.map((b, i) => (
                <div key={b.r} className="pop rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-ink/5" style={d(4 + i)}>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[13px] font-bold">
                      <Bus className="h-4 w-4 text-sun" /> {b.r}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-ink/60">{b.eta}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <CrowdBadge tier={b.tier} small />
                    <span className="text-[9px] text-ink/40">updated 8s ago</span>
                  </div>
                  {b.note && <div className="mt-1.5 rounded-md bg-leafsoft px-2 py-1 text-[11px] font-semibold text-leaf">✨ {b.note}</div>}
                </div>
              ))}
              <div className="pop flex items-start gap-2 rounded-xl bg-leaf p-2.5 text-white" style={d(8)}>
                <Bell className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="text-[11px] leading-snug">
                  <b>Seat alert:</b> Fort Kochi bus offloads 18 riders 2 stops before you.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { i: Navigation, t: "Live Corridor Map & Crowd Badges", s: "Approaching buses, live ETA windows, real-time occupancy state." },
              { i: Bell, t: "Seat-Opening Alerts", s: "Know when a crowded bus will offload riders 1–3 stops before your boarding point." },
            ].map((f, k) => (
              <div key={f.t} className="rise rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/10" style={d(3 + k)}>
                <f.i className="h-7 w-7 text-leaf" />
                <h3 className="mt-3 font-display text-[19px] font-extrabold leading-tight">{f.t}</h3>
                <p className="mt-1 text-[14px] leading-snug text-ink/65">{f.s}</p>
              </div>
            ))}
          </div>
          {/* planner */}
          <div className="rise flex flex-1 flex-col rounded-3xl bg-ink p-5 text-white" style={d(5)}>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[20px] font-extrabold">From–To Landmark Planner</h3>
              <span className="rounded-full bg-sun px-3 py-1 text-[12px] font-bold text-ink">For tourists & newcomers</span>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-ink2 px-4 py-2.5 text-[14px]">
              <Search className="h-4 w-4 text-sun" />
              <span className="text-white/60">From</span> <b>Lulu Mall</b>
              <span className="text-sun">→</span>
              <span className="text-white/60">To</span> <b>Marine Drive</b>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { i: Footprints, t: "Walk 4 min", s: "to Edappally stop (“Edappally Junction”)" },
                { i: Bus, t: "Board ‘Fort Kochi’", s: "Direct · or 1-transfer options shown" },
                { i: Smile, t: "Arrive 9:42–9:48", s: "Comfort score 4/5 · Standing Room" },
              ].map((s, k) => (
                <div key={s.t} className="pop relative rounded-2xl bg-ink2 p-3.5" style={d(7 + k)}>
                  <div className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-sun text-[12px] font-extrabold text-ink">{k + 1}</span>
                    <s.i className="h-5 w-5 text-sun" />
                  </div>
                  <div className="mt-2 font-bold">{s.t}</div>
                  <div className="text-[12px] leading-snug text-white/60">{s.s}</div>
                </div>
              ))}
            </div>
            {/* journey strip */}
            <div className="pop mt-auto flex items-center gap-2 pt-4 text-[12px] font-semibold" style={d(10)}>
              <span className="flex items-center gap-1 text-white/80"><MapPin className="h-4 w-4 text-coral" /> Lulu Mall</span>
              <div className="h-0 flex-[0.6] border-t-2 border-dotted border-white/40" />
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-white/70">Edappally Jn</span>
              <div className="flow flex-[2]" />
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-white/70">MG Road</span>
              <div className="flow flex-1" />
              <span className="flex items-center gap-1 text-sun"><MapPin className="h-4 w-4" /> Marine Drive</span>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
