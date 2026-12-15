import { useEffect, useState } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  BusFront,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  Clock3,
  Compass,
  Download,
  Footprints,
  Layers3,
  LocateFixed,
  MapPin,
  Navigation,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
  Wallet,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Deck from "./deck/Deck";
import { slides } from "./slides";
import { buses, stops, type Bus } from "./app/data";
import "./app/app.css";
import { readSavedTrips } from "./app/storage";

type View = "explore" | "saved" | "owner";
function CityMap({
  selected,
  onSelect,
  zoom,
  detail,
}: {
  selected: string;
  onSelect: (id: string) => void;
  zoom: number;
  detail: boolean;
}) {
  return (
    <svg
      className="city-map"
      viewBox="0 0 900 650"
      role="img"
      aria-label="Illustrative Kochi corridor map. Select buses using the nearby bus list."
    >
      <defs>
        <linearGradient id="water" x2="1" y2="1">
          <stop stopColor="#b7d9d3" />
          <stop offset="1" stopColor="#daece5" />
        </linearGradient>
        <linearGradient id="roof">
          <stop stopColor="#f9faf4" />
          <stop offset="1" stopColor="#dae2d7" />
        </linearGradient>
        <filter id="shadow">
          <feDropShadow dx="0" dy="12" stdDeviation="10" floodOpacity=".13" />
        </filter>
        <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path
            d="M 36 0 L 0 0 0 36"
            fill="none"
            stroke="#637a6a"
            strokeOpacity=".045"
          />
        </pattern>
      </defs>
      <rect width="900" height="650" fill="#e9ede3" />
      <rect width="900" height="650" fill="url(#grid)" />
      <g
        style={{
          transform: `translate(450px,325px) scale(${zoom}) translate(-450px,-325px)`,
          transition: "transform .4s",
        }}
      >
        <path
          d="M0 0H200C130 130 310 170 226 300S65 414 140 650H0Z"
          fill="url(#water)"
        />
        <path
          d="M45 0C-10 140 170 175 94 319S-20 449 39 650"
          fill="none"
          stroke="#f4faf2"
          strokeWidth="2"
          opacity=".6"
        />
        <path
          d="M0 470L900 60M90 650L900 225M0 240L735 650M280 0L900 410"
          fill="none"
          stroke="#d0d9ca"
          strokeWidth="34"
        />
        <path
          d="M0 470L900 60M90 650L900 225M0 240L735 650M280 0L900 410"
          fill="none"
          stroke="#fcfcf7"
          strokeWidth="24"
        />
        <path
          d="M0 470L900 60M90 650L900 225M0 240L735 650M280 0L900 410"
          fill="none"
          stroke="#d8ddcf"
          strokeWidth="1.5"
          strokeDasharray="7 7"
        />
        {detail && (
          <g>
            {Array.from({ length: 34 }, (_, i) => {
              const x = 260 + (i % 7) * 83 + (Math.floor(i / 7) % 2) * 21,
                y = 45 + Math.floor(i / 7) * 120;
              return (
                <g
                  key={i}
                  transform={`translate(${x} ${y})`}
                  opacity={i % 5 === 0 ? 0.5 : 1}
                >
                  <path d="M0 0L36 -18L71 2L35 21Z" fill="url(#roof)" />
                  <path d="M0 0L35 21V48L0 27Z" fill="#c4d0c1" />
                  <path d="M35 21L71 2V29L35 48Z" fill="#d5dece" />
                  <path
                    d="M8 12L26 22M8 20L26 30M43 25L61 15M43 33L61 23"
                    stroke="#a8baa5"
                    strokeWidth="3"
                  />
                </g>
              );
            })}
          </g>
        )}
        <g fill="#acc6a5">
          {[
            [236, 190],
            [686, 480],
            [747, 170],
            [371, 502],
            [583, 88],
            [192, 548],
          ].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y + 11} rx="23" ry="10" opacity=".3" />
              <path
                d={`M${x} ${y + 12}v-20`}
                stroke="#73896a"
                strokeWidth="4"
              />
              <circle cx={x} cy={y - 10} r="17" />
              <circle cx={x - 7} cy={y - 17} r="12" fill="#bdd2b2" />
            </g>
          ))}
        </g>
        <path
          d="M285 568L346 500L470 432Q497 419 481 392L432 350Q414 330 440 313L568 249L650 177L739 131"
          fill="none"
          stroke="#d7e5bb"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M285 568L346 500L470 432Q497 419 481 392L432 350Q414 330 440 313L568 249L650 177L739 131"
          fill="none"
          stroke="#365c44"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M285 568L346 500L470 432Q497 419 481 392L432 350Q414 330 440 313L568 249L650 177L739 131"
          fill="none"
          stroke="#ddf9a1"
          strokeWidth="3"
          strokeDasharray="5 11"
          className="route-flow"
        />
        {[
          [285, 568, "MARINE DRIVE"],
          [346, 500, "MG ROAD"],
          [477, 421, "KALOOR"],
          [432, 336, "PALARIVATTOM"],
          [568, 249, "EDAPPALLY"],
          [650, 177, "KALAMASSERY"],
          [739, 131, "ALUVA"],
        ].map(([x, y, name]) => (
          <g key={name} transform={`translate(${x} ${y})`}>
            <circle r="7" fill="#fff" stroke="#365c44" strokeWidth="3" />
            <text
              x="16"
              y="-12"
              fontSize="10"
              fontWeight="750"
              letterSpacing="1"
              fill="#526455"
              style={{
                paintOrder: "stroke",
                stroke: "#e9ede3",
                strokeWidth: 4,
              }}
            >
              {name}
            </text>
          </g>
        ))}
        <text
          x="80"
          y="370"
          transform="rotate(-66 80 370)"
          fill="#689e98"
          fontSize="12"
          letterSpacing="4"
        >
          VEMBANAD LAKE
        </text>
        {buses.map((b, i) => {
          const [x, y] = [
            [589, 228],
            [452, 370],
            [346, 500],
          ][i];
          return (
            <g
              key={b.id}
              className="map-bus"
              transform={`translate(${x} ${y})`}
              onClick={() => onSelect(b.id)}
              style={{ cursor: "pointer" }}
            >
              <ellipse cy="22" rx="27" ry="11" fill="#203c2c" opacity=".18" />
              {selected === b.id && (
                <circle r="42" fill="#f9cc62" opacity=".22" />
              )}
              <g filter="url(#shadow)">
                <rect
                  x="-22"
                  y="-29"
                  width="44"
                  height="49"
                  rx="13"
                  fill={selected === b.id ? "#f9cc62" : "#223d33"}
                />
                <rect
                  x="-14"
                  y="-19"
                  width="28"
                  height="23"
                  rx="5"
                  fill={selected === b.id ? "#31443a" : "#d8ecdd"}
                />
                <path
                  d="M-13 11h7m12 0h7"
                  stroke={selected === b.id ? "#31443a" : "#d8ecdd"}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
              {selected === b.id && (
                <g transform="translate(-55,-65)">
                  <rect width="110" height="27" rx="8" fill="#182c23" />
                  <text
                    x="55"
                    y="18"
                    textAnchor="middle"
                    fill="white"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {b.id} · {b.eta} min away
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <g transform="translate(529,293)">
          <circle r="29" fill="#6d9af5" opacity=".14" />
          <circle r="15" fill="#6d9af5" opacity=".15" />
          <circle r="7" fill="#557eed" stroke="white" strokeWidth="3" />
        </g>
      </g>
    </svg>
  );
}
function BusCard({
  bus,
  selected,
  onClick,
}: {
  bus: Bus;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      className={`bus-card ${selected ? "selected" : ""}`}
      onClick={onClick}
    >
      <div className="bus-card-top">
        <span className="bus-symbol" style={{ background: bus.color + "45" }}>
          <BusFront size={20} />
        </span>
        <span className="bus-name">
          <strong>{bus.name}</strong>
          <small>
            {bus.id} <span>•</span> Private bus
          </small>
        </span>
        <span className="eta">
          <strong>
            {bus.eta}
            <small> min</small>
          </strong>
          <small>away</small>
        </span>
      </div>
      <div className="bus-card-bottom">
        <span className="crowd-tag" style={{ background: bus.color + "45" }}>
          <i style={{ background: bus.color }} />
          {bus.crowd}
        </span>
        <span>
          {bus.seats
            ? `${bus.seats} seats available`
            : "Seats opening at Kaloor"}
        </span>
        <ChevronRight size={15} />
      </div>
    </button>
  );
}
function AppShell() {
  const [view, setView] = useState<View>("explore");
  const [from, setFrom] = useState("Edappally");
  const [to, setTo] = useState("Marine Drive");
  const [journey, setJourney] = useState({
    from: "Edappally",
    to: "Marine Drive",
  });
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState("BC 101");
  const [zoom, setZoom] = useState(1);
  const [detail, setDetail] = useState(true);
  const [saved, setSaved] =
    useState<{ from: string; to: string }[]>(readSavedTrips);
  const [notice, setNotice] = useState("");
  const [notifications, setNotifications] = useState(false);
  const [tracking, setTracking] = useState(false);
  const [filter, setFilter] = useState("All buses");
  const [settings, setSettings] = useState(false);
  const bus = buses.find((b) => b.id === selected)!;
  const activeSaved = saved.some(
    (s) => s.from === journey.from && s.to === journey.to,
  );
  useEffect(() => {
    try {
      localStorage.setItem("bc-saved", JSON.stringify(saved));
    } catch {
      /* Storage can be disabled in private browser contexts. */
    }
  }, [saved]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSettings(false);
        setNotifications(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(""), 4000);
      return () => clearTimeout(t);
    }
  }, [notice]);
  const save = () => {
    setSaved(
      activeSaved
        ? saved.filter((s) => s.from !== journey.from || s.to !== journey.to)
        : [...saved, journey],
    );
    setNotice(
      activeSaved
        ? "Journey removed from saved trips"
        : "Journey saved. Find it in Saved trips.",
    );
  };
  const search = () => {
    if (from === to) {
      setError("Choose two different stops.");
      return;
    }
    if (stops.indexOf(from) > stops.indexOf(to)) {
      setError(
        "This demo runs toward Marine Drive. Swap your stops to explore this corridor.",
      );
      return;
    }
    setError("");
    setJourney({ from, to });
    setSearched(true);
    setTracking(false);
    setView("explore");
  };
  const exportFleet = () => {
    const csv =
      "Bus,Operator,Seats available,ETA (minutes)\n" +
      buses.map((b) => `${b.id},${b.name},${b.seats},${b.eta}`).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "bus-connect-demo-fleet.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="bc-app">
      <aside className="sidebar">
        <a className="brand" href="?app=1">
          <span className="brand-icon">
            <BusFront size={25} />
          </span>
          <span>
            bus<span className="brand-light">connect</span>
            <small>A BETTER WAY TO MOVE</small>
          </span>
        </a>
        <div className="workspace-label">YOUR WORKSPACE</div>
        <nav>
          <button
            className={view === "explore" ? "nav-active" : ""}
            onClick={() => setView("explore")}
          >
            <Compass size={19} />
            Explore buses
            <span className="nav-dot" />
          </button>
          <button
            className={view === "saved" ? "nav-active" : ""}
            onClick={() => setView("saved")}
          >
            <Bookmark size={19} />
            Saved trips{saved.length > 0 && <small>{saved.length}</small>}
          </button>
          <button
            className={view === "owner" ? "nav-active" : ""}
            onClick={() => setView("owner")}
          >
            <ChartNoAxesCombined size={19} />
            Owner dashboard
            <ArrowUpRight className="nav-arrow" size={14} />
          </button>
        </nav>
        <div className="sidebar-line" />
        <div className="workspace-label">THE LITTLE THINGS</div>
        <button className="plain-nav" onClick={() => setSettings(true)}>
          <Settings2 size={18} />
          App preferences
        </button>
        <a className="plain-nav" href="?deck=1">
          <Layers3 size={18} />
          Our story
          <ArrowUpRight size={14} />
        </a>
        <div className="sidebar-bottom">
          <div className="better-card">
            <div className="mini-road">
              <BusFront size={34} />
              <span>··············</span>
            </div>
            <h3>
              Less waiting.
              <br />
              More living.
            </h3>
            <p>
              Your city, a little closer.
              <br />
              One better bus ride at a time.
            </p>
            <span>
              MADE FOR EVERYDAY JOURNEYS <Sparkles size={12} />
            </span>
          </div>
          <div className="profile">
            <span className="avatar">B</span>
            <span>
              <strong>Hello, traveller</strong>
              <small>Let’s get you there.</small>
            </span>
            <span className="online-dot" />
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            Your daily commute <ChevronRight size={13} />
            <strong>
              {view === "explore"
                ? "Explore"
                : view === "saved"
                  ? "Saved trips"
                  : "Owner dashboard"}
            </strong>
          </div>
          <div className="topbar-right">
            <span className="city-label">
              <MapPin size={14} />
              Kochi, Kerala
            </span>
            <span className="demo-badge">
              <i />
              Demo mode
            </span>
            <button
              className="icon-button bell"
              aria-label="Notifications"
              onClick={() => setNotifications(!notifications)}
            >
              <Bell size={19} />
              <i />
            </button>
            <span className="avatar small">B</span>
          </div>
        </header>
        <div className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                <span />
                MOVE SMARTER. BREATHE EASIER.
              </div>
              <h1>
                {view === "owner"
                  ? "A clearer view of your fleet."
                  : view === "saved"
                    ? "Your everyday, saved."
                    : "Good journeys start here."}
                <span className="heading-spark">✳</span>
              </h1>
              <p>
                {view === "owner"
                  ? "A little more insight. A lot more possibility."
                  : view === "saved"
                    ? "Less searching. More getting where you love to go."
                    : "Find your bus. Know the crowd. Get there with a little more peace of mind."}
              </p>
            </div>
            <div className="date-label">
              <span className="weather-sun">☀</span>
              <span>
                It’s a good day to ride
                <small>KOCHI · YOUR CITY, CONNECTED</small>
              </span>
            </div>
          </div>
          {view === "explore" && (
            <>
              <section className="journey-panel">
                <div className="journey-intro">
                  <span className="journey-icon">
                    <Navigation size={20} />
                  </span>
                  <div>
                    <strong>Where are we headed?</strong>
                    <span>Plan a better way from A to B.</span>
                  </div>
                </div>
                <div className="journey-fields">
                  <label>
                    <span>
                      <i className="stop-circle" />
                      FROM
                    </span>
                    <select
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                    >
                      {stops.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <button
                    className="swap-button"
                    aria-label="Swap origin and destination"
                    onClick={() => {
                      setFrom(to);
                      setTo(from);
                    }}
                  >
                    <ArrowDownUp size={17} />
                  </button>
                  <label>
                    <span>
                      <MapPin size={12} />
                      TO
                    </span>
                    <select value={to} onChange={(e) => setTo(e.target.value)}>
                      {stops.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <button className="search-button" onClick={search}>
                    <Search size={17} />
                    Find my bus
                    <ArrowRight size={17} />
                  </button>
                </div>
                {error && (
                  <p className="search-error" role="alert">
                    {error}
                  </p>
                )}
              </section>
              <div className="explore-layout">
                <section className="map-panel">
                  <div className="map-top">
                    <span>
                      <i />
                      THE CITY IS MOVING
                    </span>
                    <span>Illustrative route map</span>
                  </div>
                  <CityMap
                    selected={selected}
                    onSelect={setSelected}
                    zoom={zoom}
                    detail={detail}
                  />
                  <div className="map-place">
                    <MapPin size={16} />
                    <div>
                      <strong>
                        {journey.from} <span>to</span> {journey.to}
                      </strong>
                      <small>Kochi corridor · Southbound</small>
                    </div>
                    <button
                      className={
                        activeSaved ? "saved-button active" : "saved-button"
                      }
                      aria-label={
                        activeSaved ? "Remove saved journey" : "Save journey"
                      }
                      onClick={save}
                    >
                      <Bookmark
                        size={17}
                        fill={activeSaved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                  <div className="map-tools">
                    <button
                      aria-label="Zoom in"
                      disabled={zoom >= 1.6}
                      onClick={() => setZoom(Math.min(1.6, zoom + 0.2))}
                    >
                      <ZoomIn size={18} />
                    </button>
                    <button
                      aria-label="Zoom out"
                      disabled={zoom <= 0.8}
                      onClick={() => setZoom(Math.max(0.8, zoom - 0.2))}
                    >
                      <ZoomOut size={18} />
                    </button>
                    <span />
                    <button
                      aria-label="Reset map view"
                      onClick={() => setZoom(1)}
                    >
                      <LocateFixed size={18} />
                    </button>
                    <button
                      aria-label="Toggle map buildings"
                      aria-pressed={detail}
                      onClick={() => setDetail(!detail)}
                    >
                      <Layers3 size={18} />
                    </button>
                  </div>
                  <div className="map-bottom">
                    <span>
                      <i className="your-location" />
                      Your starting area
                    </span>
                    <span>
                      <i className="route-dot" />
                      Bus corridor
                    </span>
                    <strong>
                      3D <span>/</span> {detail ? "CITY VIEW" : "ROUTE VIEW"}
                    </strong>
                  </div>
                </section>
                <section className="results-panel">
                  <div className="section-heading">
                    <div>
                      <h2>
                        {searched ? "Your matching buses" : "Buses around you"}{" "}
                        <span>{filter === "Seats available" ? 2 : 3}</span>
                      </h2>
                      <p>
                        {searched
                          ? `${journey.from} → ${journey.to}`
                          : "A little less waiting, a lot more knowing."}
                      </p>
                    </div>
                    <span className="refresh-dot" title="Simulated demo data" />
                  </div>
                  <div className="filter-row">
                    {["All buses", "Seats available"].map((f) => (
                      <button
                        key={f}
                        className={filter === f ? "filter-active" : ""}
                        onClick={() => setFilter(f)}
                      >
                        {f === "Seats available" && <Users size={12} />} {f}
                      </button>
                    ))}
                    <span>
                      <Clock3 size={12} />
                      By arrival
                    </span>
                  </div>
                  <div className="bus-list">
                    {buses
                      .filter(
                        (b) => filter !== "Seats available" || b.seats > 0,
                      )
                      .map((b) => (
                        <BusCard
                          key={b.id}
                          bus={b}
                          selected={selected === b.id}
                          onClick={() => {
                            setSelected(b.id);
                            setTracking(false);
                          }}
                        />
                      ))}
                  </div>
                  <div className="seat-insight">
                    <span>
                      <Sparkles size={19} />
                    </span>
                    <div>
                      <strong>A little heads-up goes a long way.</strong>
                      <p>
                        Seats may open up at Kaloor. We look ahead so you don’t
                        have to.
                      </p>
                    </div>
                  </div>
                  <div className="data-caption">
                    <ShieldCheck size={13} />
                    Demo estimates, not live service information.
                  </div>
                </section>
              </div>
              <section className="trip-strip">
                <div className="trip-strip-main">
                  <span className="strip-icon">
                    <BusFront size={25} />
                  </span>
                  <div>
                    <span className="eyebrow">YOUR NEXT RIDE</span>
                    <h3>
                      {bus.name} <span>{bus.id}</span>
                    </h3>
                    <p>
                      {journey.from} <ArrowRight size={12} /> {journey.to}
                    </p>
                  </div>
                </div>
                <div className="trip-metric">
                  <Clock3 size={17} />
                  <div>
                    <strong>{bus.eta} min</strong>
                    <span>Arrival estimate</span>
                  </div>
                </div>
                <div className="trip-metric">
                  <Users size={17} />
                  <div>
                    <strong>
                      {bus.seats > 0 ? `${bus.seats} seats` : "Standing"}
                    </strong>
                    <span>
                      {bus.seats > 0
                        ? "Room to settle in"
                        : "Seats may open soon"}
                    </span>
                  </div>
                </div>
                <div className="trip-metric">
                  <Wallet size={17} />
                  <div>
                    <strong>
                      ₹
                      {Math.max(
                        10,
                        Math.round(
                          (bus.fare *
                            (stops.indexOf(journey.to) -
                              stops.indexOf(journey.from))) /
                            6,
                        ),
                      )}
                    </strong>
                    <span>Estimated fare</span>
                  </div>
                </div>
                <button
                  className="dark-button"
                  onClick={() => setTracking(!tracking)}
                >
                  {tracking ? <Check size={16} /> : <Navigation size={16} />}{" "}
                  {tracking ? "Hide trip details" : "Track this bus"}
                  <ArrowUpRight size={16} />
                </button>
              </section>
              {tracking && (
                <section className="tracking-panel">
                  <div>
                    <span className="eyebrow">TRIP PREVIEW · SIMULATED</span>
                    <h2>You’re on the right route.</h2>
                    <p>
                      <Footprints size={15} />
                      Walk to the {journey.from} bus stop, then board {bus.id}{" "}
                      toward {journey.to}.
                    </p>
                  </div>
                  <div className="stop-timeline">
                    {stops
                      .slice(
                        stops.indexOf(journey.from),
                        stops.indexOf(journey.to) + 1,
                      )
                      .map((s, i) => (
                        <div key={s}>
                          <i />
                          <strong>{s}</strong>
                          <span>
                            {i === 0
                              ? `Arrives in ${bus.eta} min`
                              : `~${bus.eta + i * 5} min`}
                          </span>
                        </div>
                      ))}
                  </div>
                  <p className="tracking-note">
                    Sample timings only. Confirm the destination and fare with
                    the crew before boarding.
                  </p>
                </section>
              )}
              <div className="bottom-cards">
                <div>
                  <span className="feature-icon mint">
                    <Users size={21} />
                  </span>
                  <div>
                    <h3>Know before you go.</h3>
                    <p>Real clarity on crowds. A more comfortable ride.</p>
                  </div>
                  <span className="feature-number">01</span>
                </div>
                <div>
                  <span className="feature-icon peach">
                    <Ticket size={21} />
                  </span>
                  <div>
                    <h3>Your journey, simplified.</h3>
                    <p>From your first stop to your favourite place.</p>
                  </div>
                  <span className="feature-number">02</span>
                </div>
                <div>
                  <span className="feature-icon lavender">
                    <ShieldCheck size={21} />
                  </span>
                  <div>
                    <h3>Built on a little trust.</h3>
                    <p>Honest estimates. No impossible promises.</p>
                  </div>
                  <span className="feature-number">03</span>
                </div>
              </div>
            </>
          )}
          {view === "saved" && (
            <section className="saved-panel">
              <div className="section-heading">
                <h2>
                  Favourite routes <span>{saved.length}</span>
                </h2>
                <Bookmark size={21} />
              </div>
              {saved.length === 0 ? (
                <div className="empty-state">
                  <Bookmark size={40} />
                  <h2>Your next favourite is out there.</h2>
                  <p>Tap the bookmark on the map to save a journey here.</p>
                  <button
                    className="dark-button"
                    onClick={() => setView("explore")}
                  >
                    Explore buses <ArrowRight size={16} />
                  </button>
                </div>
              ) : (
                saved.map((s) => (
                  <div className="saved-route" key={s.from + s.to}>
                    <span className="feature-icon mint">
                      <Navigation size={22} />
                    </span>
                    <div>
                      <strong>
                        {s.from} → {s.to}
                      </strong>
                      <p>Kochi corridor · Southbound</p>
                    </div>
                    <button
                      className="dark-button"
                      onClick={() => {
                        setFrom(s.from);
                        setTo(s.to);
                        setJourney(s);
                        setSearched(true);
                        setView("explore");
                      }}
                    >
                      Find buses <ArrowRight size={16} />
                    </button>
                    <button
                      className="icon-button"
                      aria-label={`Remove ${s.from} to ${s.to}`}
                      onClick={() => setSaved(saved.filter((x) => x !== s))}
                    >
                      <X size={18} />
                    </button>
                  </div>
                ))
              )}
            </section>
          )}
          {view === "owner" && (
            <>
              <div className="owner-banner">
                <div>
                  <span className="eyebrow">FLEET INTELLIGENCE</span>
                  <h2>Every bus. A bigger picture.</h2>
                  <p>
                    Illustrative operational insights for your Kochi corridor.
                  </p>
                </div>
                <button className="dark-button" onClick={exportFleet}>
                  <Download size={17} />
                  Export demo data
                </button>
              </div>
              <div className="owner-stats">
                {[
                  ["Active buses", "3", "On the demo corridor"],
                  ["Available seats", "24", "Across your fleet"],
                  ["Sample revenue", "₹14,280", "Illustrative daily total"],
                  ["Average headway", "5 min", "Simulated spacing"],
                ].map(([name, value, sub]) => (
                  <div key={name}>
                    <span>{name}</span>
                    <strong>{value}</strong>
                    <small>{sub}</small>
                  </div>
                ))}
              </div>
              <div className="owner-grid">
                <section className="chart-panel">
                  <div className="section-heading">
                    <h2>When the city moves.</h2>
                    <span className="demo-badge">Sample demand</span>
                  </div>
                  <p>Passenger demand by time of day</p>
                  <div className="bar-chart">
                    {[24, 48, 92, 72, 36, 42, 57, 88, 68, 32].map((h, i) => (
                      <div key={i}>
                        <span
                          style={{
                            height: h + "%",
                            background:
                              i === 2 || i === 7 ? "#284c3d" : "#c5d7b6",
                          }}
                          title={`${6 + i}:00 · ${h} sample riders`}
                        />
                        <small>{6 + i}:00</small>
                      </div>
                    ))}
                  </div>
                </section>
                <section className="fleet-panel">
                  <h2>Fleet at a glance</h2>
                  {buses.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => {
                        setSelected(b.id);
                        setView("explore");
                      }}
                    >
                      <span
                        className="bus-symbol"
                        style={{ background: b.color + "55" }}
                      >
                        <BusFront size={20} />
                      </span>
                      <span>
                        <strong>{b.name}</strong>
                        <small>
                          {b.id} · {b.crowd}
                        </small>
                      </span>
                      <ArrowUpRight size={18} />
                    </button>
                  ))}
                </section>
              </div>
            </>
          )}
          <footer className="app-footer">
            <span>
              <span className="footer-dot" />
              Thoughtfully connected. <strong>Bus Connect</strong>
            </span>
            <span>
              Made for the way you move.<span className="footer-star">✳</span>
            </span>
          </footer>
        </div>
      </main>
      {notifications && (
        <div className="notification-popover">
          <div className="section-heading">
            <h3>Your updates</h3>
            <button
              className="icon-button"
              aria-label="Close notifications"
              onClick={() => setNotifications(false)}
            >
              <X size={16} />
            </button>
          </div>
          <span className="feature-icon mint">
            <Bell size={21} />
          </span>
          <strong>You’re all caught up.</strong>
          <p>
            This is a demo workspace. Live journey alerts will appear here when
            a telemetry service is connected.
          </p>
        </div>
      )}
      {notice && (
        <div className="toast" role="status">
          <Check size={18} />
          {notice}
        </div>
      )}
      {settings && (
        <div className="modal-backdrop" onClick={() => setSettings(false)}>
          <section
            className="preferences-modal"
            role="dialog"
            aria-modal="true"
            aria-label="App preferences"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="section-heading">
              <h2>Make yourself at home.</h2>
              <button
                className="icon-button"
                aria-label="Close preferences"
                onClick={() => setSettings(false)}
              >
                <X size={20} />
              </button>
            </div>
            <p>
              Bus Connect is an interactive prototype using sample Kochi route
              data. No live GPS, ticketing, or crowd feeds are connected.
            </p>
            <label>
              <span>Show 3D map buildings</span>
              <input
                type="checkbox"
                checked={detail}
                onChange={(e) => setDetail(e.target.checked)}
              />
            </label>
            <p>Saved trips stay in this browser only.</p>
            <button
              className="dark-button"
              onClick={() => {
                setSaved([]);
                setNotice("Saved trips cleared.");
                setSettings(false);
              }}
            >
              Clear saved trips
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
export default function App() {
  return !new URLSearchParams(window.location.search).has("app") ? (
    <>
      <a className="back-to-app" href="presentation.html">
        Read presentation &amp; speaker notes
      </a>
      <Deck slides={slides} />
    </>
  ) : (
    <AppShell />
  );
}
