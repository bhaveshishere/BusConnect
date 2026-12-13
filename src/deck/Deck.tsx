import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize, StickyNote, LayoutGrid, Printer, Timer, X, RotateCcw, Download } from "lucide-react";
import type { SlideDef } from "../slides";
import { RouteBar } from "./ui";

const W = 1280;
const H = 720;
const NOTES_W = 380;
const BAR_H = 60;
const PITCH = 300; // 5 minutes

function fmt(s: number) {
  const a = Math.abs(s);
  return `${s < 0 ? "-" : ""}${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
}

export default function Deck({ slides }: { slides: SlideDef[] }) {
  const total = slides.length;
  const [i, setI] = useState(() => {
    const n = parseInt(window.location.hash.replace("#", ""), 10);
    return Number.isFinite(n) && n >= 1 && n <= total ? n - 1 : 0;
  });
  const [notes, setNotes] = useState(false);
  const [grid, setGrid] = useState(false);
  const [full, setFull] = useState(false);
  const [timerOn, setTimerOn] = useState(false);
  const [left, setLeft] = useState(PITCH);
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight });
  const touch = useRef<number | null>(null);

  const go = useCallback((n: number) => setI(Math.max(0, Math.min(total - 1, n))), [total]);

  useEffect(() => {
    window.history.replaceState(null, "", `#${i + 1}`);
  }, [i]);

  useEffect(() => {
    const r = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    const f = () => setFull(!!document.fullscreenElement);
    window.addEventListener("resize", r);
    document.addEventListener("fullscreenchange", f);
    return () => {
      window.removeEventListener("resize", r);
      document.removeEventListener("fullscreenchange", f);
    };
  }, []);

  useEffect(() => {
    if (!timerOn) return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [timerOn]);

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (["arrowright", "pagedown", " ", "enter"].includes(key)) {
        e.preventDefault();
        go(i + 1);
      } else if (["arrowleft", "pageup", "backspace"].includes(key)) {
        e.preventDefault();
        go(i - 1);
      } else if (key === "home") go(0);
      else if (key === "end") go(total - 1);
      else if (key === "n") setNotes((v) => !v);
      else if (key === "g" || key === "o") setGrid((v) => !v);
      else if (key === "f") toggleFull();
      else if (key === "t") setTimerOn((v) => !v);
      else if (key === "r") {
        setTimerOn(false);
        setLeft(PITCH);
      } else if (key === "escape") setGrid(false);
      else if (/^[1-9]$/.test(key)) go(parseInt(key, 10) - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [i, go, total, toggleFull]);

  const availW = vp.w - (notes ? NOTES_W : 0) - 32;
  const availH = vp.h - BAR_H - 24;
  const scale = Math.max(0.2, Math.min(availW / W, availH / H));
  const S = slides[i];

  // elapsed target time up to the current slide
  const targetElapsed = slides.slice(0, i).reduce((a, s) => a + s.seconds, 0);

  const btn = "grid h-9 w-9 place-items-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-colors";
  const btnOn = "bg-white/15 text-white";

  return (
    <>
      <div className="screen-only fixed inset-0 flex select-none flex-col bg-[#0a1220]">
        <div className="flex min-h-0 flex-1">
          {/* stage */}
          <div
            className="relative flex flex-1 items-center justify-center"
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touch.current === null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
              touch.current = null;
            }}
          >
            <div style={{ width: W * scale, height: H * scale }} className="relative">
              <div
                className="absolute left-0 top-0 overflow-hidden rounded-[6px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
                style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left" }}
              >
                <div key={i} className="absolute inset-0">
                  <S.Component />
                </div>
                <RouteBar index={i} total={total} dark={!!S.dark} onJump={go} />
                {/* click zones */}
                <button aria-label="Previous" className="absolute left-0 top-[90px] h-[540px] w-[60px] cursor-w-resize opacity-0" onClick={() => go(i - 1)} />
                <button aria-label="Next" className="absolute right-0 top-[90px] h-[540px] w-[60px] cursor-e-resize opacity-0" onClick={() => go(i + 1)} />
              </div>
            </div>
          </div>

          {/* notes */}
          {notes && (
            <aside className="flex shrink-0 flex-col border-l border-white/10 bg-[#0f1828] p-5 text-white" style={{ width: NOTES_W }}>
              <div className="flex items-center justify-between">
                <div className="font-mono text-[11px] font-bold tracking-[0.2em] text-white/40">SPEAKER NOTES</div>
                <button className={btn} onClick={() => setNotes(false)} aria-label="Close notes">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 font-display text-2xl font-extrabold">
                {i + 1}. {S.title}
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-[12px]">
                <span className="rounded-full bg-[#f6a800] px-2.5 py-0.5 font-bold text-[#0f1b2d]">🎤 {S.speaker}</span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5">⏱ ~{S.seconds}s</span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5">target start {fmt(targetElapsed)}</span>
              </div>
              <p className="mt-4 flex-1 overflow-auto text-[16px] leading-relaxed text-white/85">{S.notes}</p>
              {i < total - 1 && (
                <div className="mt-4 rounded-xl bg-white/5 p-3 text-[13px] text-white/50">
                  Next → <b className="text-white/80">{slides[i + 1].title}</b>
                </div>
              )}
              <div className="mt-3 text-[11px] leading-relaxed text-white/35">
                Keys: ← → navigate · N notes · G overview · F fullscreen · T timer · R reset timer. Hide notes (N) before sharing your screen.
              </div>
            </aside>
          )}
        </div>

        {/* toolbar */}
        <div className="flex shrink-0 items-center justify-between gap-3 px-4" style={{ height: BAR_H }}>
          <div className="hidden items-center gap-2 text-[13px] font-semibold text-white/50 sm:flex">
            <span className="font-display text-white">
              Bus<span className="text-[#f6a800]">Connect</span>
            </span>
            <span>· Team De Novo</span>
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-white/5 p-1">
            <button className={btn} onClick={() => go(i - 1)} aria-label="Previous slide">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="w-16 text-center font-mono text-[13px] font-bold text-white/80">
              {i + 1} / {total}
            </span>
            <button className={btn} onClick={() => go(i + 1)} aria-label="Next slide">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            <button
              className={`flex h-9 items-center gap-1.5 rounded-lg px-2.5 font-mono text-[13px] font-bold transition-colors ${
                timerOn ? (left <= 30 ? "bg-[#ef5b4c] text-white" : "bg-white/15 text-white") : "text-white/70 hover:bg-white/10"
              }`}
              onClick={() => setTimerOn((v) => !v)}
              title="5-minute pitch timer (T)"
            >
              <Timer className="h-4 w-4" /> {fmt(left)}
            </button>
            {left !== PITCH && (
              <button
                className={btn}
                onClick={() => {
                  setTimerOn(false);
                  setLeft(PITCH);
                }}
                title="Reset timer (R)"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
            <button className={`${btn} ${notes ? btnOn : ""}`} onClick={() => setNotes((v) => !v)} title="Speaker notes (N)">
              <StickyNote className="h-4 w-4" />
            </button>
            <button className={`${btn} ${grid ? btnOn : ""}`} onClick={() => setGrid((v) => !v)} title="Overview (G)">
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button className={btn} onClick={() => window.print()} title="Export PDF (print → Save as PDF)">
              <Printer className="h-4 w-4" />
            </button>
            <a
              className={btn}
              href="bus-connect-deck.zip"
              download="bus-connect-deck.zip"
              title="Download the GitHub Pages project ZIP"
            >
              <Download className="h-4 w-4" />
            </a>
            <button className={btn} onClick={toggleFull} title="Fullscreen (F)">
              {full ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* overview */}
        {grid && (
          <div className="fixed inset-0 z-50 overflow-auto bg-[#0a1220]/95 p-8 backdrop-blur" onClick={() => setGrid(false)}>
            <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
              {slides.map((s, k) => {
                const ts = 0.24;
                return (
                  <button
                    key={k}
                    onClick={(e) => {
                      e.stopPropagation();
                      go(k);
                      setGrid(false);
                    }}
                    className={`group text-left`}
                  >
                    <div
                      className={`relative overflow-hidden rounded-lg ring-2 transition ${k === i ? "ring-[#f6a800]" : "ring-white/10 group-hover:ring-white/40"}`}
                      style={{ width: W * ts, height: H * ts, maxWidth: "100%" }}
                    >
                      <div className="pointer-events-none absolute left-0 top-0" style={{ width: W, height: H, transform: `scale(${ts})`, transformOrigin: "top left" }}>
                        <s.Component />
                        <RouteBar index={k} total={total} dark={!!s.dark} />
                      </div>
                    </div>
                    <div className="mt-2 text-[13px] font-semibold text-white/70">
                      {k + 1}. {s.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* print / PDF version: every slide on its own page */}
      <div className="print-only">
        {slides.map((s, k) => (
          <div key={k} className="print-page">
            <s.Component />
            <RouteBar index={k} total={total} dark={!!s.dark} />
          </div>
        ))}
      </div>
    </>
  );
}
