import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render } from "@testing-library/react";
import App from "../src/App";

afterEach(cleanup);
describe("Presentation hosting and readable fallback", () => {
  it("opens the presentation at the original hash URL, not the app", () => {
    window.history.replaceState(null, "", "/#1");
    const { container } = render(<App />);
    expect(container.querySelector(".bc-app")).toBeNull();
    expect(container.querySelector(".screen-only")).toBeTruthy();
    expect(container.querySelector('a[href="presentation.html"]')).toBeTruthy();
  });
  it("publishes all slides and notes as HTML without JavaScript", () => {
    const doc = new DOMParser().parseFromString(
      readFileSync("docs/presentation.html", "utf8"),
      "text/html",
    );
    expect(doc.querySelectorAll("section").length).toBe(13);
    expect(doc.querySelectorAll("script").length).toBe(0);
    expect(doc.querySelector("#slide-7")?.textContent).toContain(
      "O-D Ticket Decay",
    );
    expect(doc.body.textContent).toContain("Good morning, judges.");
    expect(doc.body.textContent).not.toMatch(/TECHSORTIUM|DHRUVA|IEEE/i);
  });
  it("includes actual slide content and speaker notes in the original page fallback", () => {
    const doc = new DOMParser().parseFromString(
      readFileSync("docs/index.html", "utf8"),
      "text/html",
    );
    expect(doc.querySelectorAll("#root section").length).toBe(13);
    expect(doc.querySelector("#root")?.textContent).toContain("Speaker notes");
    expect(doc.querySelector("#root")?.textContent).toContain(
      "Risk Mitigation",
    );
    const text = readFileSync("docs/presentation.txt", "utf8");
    expect(text).toContain("13. Thank You");
    expect(text).toContain("Good morning, judges.");
    expect(text).not.toContain("<script");
  });
});
