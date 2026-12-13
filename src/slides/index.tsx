import type { ComponentType } from "react";
import { TitleSlide, ProblemSlide, SolutionSlide, NoveltySlide, ArchitectureSlide } from "./part1";
import { EdgeSlide, DecaySlide, CalibrationSlide, CommuterSlide } from "./part2";
import { OwnerSlide, RiskSlide, RoadmapSlide, ThanksSlide } from "./part3";

export type SlideDef = {
  title: string;
  Component: ComponentType;
  dark?: boolean;
  seconds: number;
  speaker: "Krishnapriya" | "Bhavesh" | "Both";
  notes: string;
};

export const slides: SlideDef[] = [
  {
    title: "Bus Connect",
    Component: TitleSlide,
    dark: true,
    seconds: 15,
    speaker: "Krishnapriya",
    notes:
      "Good morning, judges. We're Team De Novo — I'm Krishnapriya V, and this is Bhavesh B Nair. Our idea is Bus Connect: it tells you not just where your bus is, but how crowded it is and when seats will open up ahead.",
  },
  {
    title: "The Problem",
    Component: ProblemSlide,
    seconds: 30,
    speaker: "Krishnapriya",
    notes:
      "Every commuter asks one question: is the next bus empty, or packed to the footboard? GPS apps only show a dot. Tourists and newcomers struggle with unwritten routes and local stop nicknames. And private bus owners have no live view of demand — buses bunch up and burn diesel racing each other.",
  },
  {
    title: "Our Solution",
    Component: SolutionSlide,
    seconds: 25,
    speaker: "Krishnapriya",
    notes:
      "Bus Connect is a low-cost, dual-sided platform for private stage-carriage buses. We combine live telemetry, Origin–Destination ticket math and passive cabin radio sensing. Riders get where, how crowded and when seats open. Owners get profitability and spacing insights — with zero change to the crew's work.",
  },
  {
    title: "Novelty",
    Component: NoveltySlide,
    seconds: 25,
    speaker: "Krishnapriya",
    notes:
      "Here's our extra layer. Other apps rely on manual crowd tags — we fuse ticket math with probe density. Nobody forecasts seats — we predict 'Seats Opening Soon'. Instead of route numbers, a landmark-to-landmark planner. And owners finally get real business value.",
  },
  {
    title: "Architecture",
    Component: ArchitectureSlide,
    seconds: 20,
    speaker: "Krishnapriya",
    notes:
      "Architecture in one line: a small edge node on the bus streams GPS, ticket data and anonymised probe counts to our cloud engine, which map-matches, runs the decay math, fuses and scores confidence — and serves two outputs: the rider app and the owner dashboard. Over to Bhavesh.",
  },
  {
    title: "Edge Telemetry",
    Component: EdgeSlide,
    seconds: 20,
    speaker: "Bhavesh",
    notes:
      "The hardware is an ESP32 with GPS and a low-cost cellular module, powered through a fused step-down regulator from the bus line — so it starts with the engine. It sends compact packets every 5–10 seconds, throttles when parked, and buffers data in dead zones.",
  },
  {
    title: "O-D Ticket Decay",
    Component: DecaySlide,
    seconds: 30,
    speaker: "Bhavesh",
    notes:
      "This is our core. Every ticket has a boarding stop, destination and fare. We add riders when a ticket is issued and subtract them as their destination passes. So if a bus is packed at Palarivattom but 18 riders hold tickets to Kaloor, we tell the user at MG Road: seats are opening before you board.",
  },
  {
    title: "Calibration & Confidence",
    Component: CalibrationSlide,
    seconds: 20,
    speaker: "Bhavesh",
    notes:
      "Students and pass holders don't get tickets — so we passively count anonymised phone probes to fill that blind spot, with no personal data. Counts reset at terminals so errors never pile up, and we show simple tiers with a confidence level instead of fake headcounts.",
  },
  {
    title: "Commuter App",
    Component: CommuterSlide,
    seconds: 25,
    speaker: "Bhavesh",
    notes:
      "For riders: a live corridor view with ETA windows and crowd badges, seat-opening alerts, and a From–To planner for tourists — type 'Lulu Mall to Marine Drive' and it says which stop to walk to, which bus to board, and when you'll arrive.",
  },
  {
    title: "Owner Dashboard",
    Component: OwnerSlide,
    seconds: 20,
    speaker: "Bhavesh",
    notes:
      "For owners: demand heatmaps and trip revenue by time slot, anti-bunching cues that stop buses racing each other and save diesel, and flags when cabin density doesn't match tickets issued.",
  },
  {
    title: "Risk Mitigation",
    Component: RiskSlide,
    seconds: 20,
    speaker: "Krishnapriya",
    notes:
      "We planned for the risks: we start with log parsers and POS hooks before any hardware taps, show ETA windows rather than promises, stay separate from statutory AIS 140 hardware, and beat cold-start by launching on one busy corridor.",
  },
  {
    title: "Roadmap",
    Component: RoadmapSlide,
    seconds: 20,
    speaker: "Krishnapriya",
    notes:
      "Our roadmap is lean. Phase 1 is the software and math prototype at zero cost. Phase 2 is a tabletop hardware node for about ₹1,500 to 2,000. Phase 3 is a field pilot with 2–5 buses on one busy route.",
  },
  {
    title: "Thank You",
    Component: ThanksSlide,
    dark: true,
    seconds: 10,
    speaker: "Both",
    notes: "Bus Connect — because every idea counts, and so does every seat. Thank you! We're happy to take your questions.",
  },
];
