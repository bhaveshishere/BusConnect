import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";

afterEach(cleanup);
beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/?app=1");
});

describe("Bus Connect interactive demo", () => {
  it("renders the demo and filters out standing-only buses", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByText("Good journeys start here.")).toBeTruthy();
    expect(screen.getByText("Demo mode")).toBeTruthy();
    expect(screen.getByText("Greenline")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Seats available/ }));
    expect(screen.queryByText("Greenline")).toBeNull();
  });
  it("searches a supported route and validates duplicate and reverse stops", async () => {
    const user = userEvent.setup();
    render(<App />);
    const [origin, destination] = screen.getAllByRole("combobox");
    await user.selectOptions(origin, "Kaloor");
    await user.selectOptions(destination, "Kaloor");
    await user.click(screen.getByRole("button", { name: /Find my bus/ }));
    expect(screen.getByRole("alert").textContent).toContain("different stops");
    await user.selectOptions(destination, "Aluva");
    await user.click(screen.getByRole("button", { name: /Find my bus/ }));
    expect(screen.getByRole("alert").textContent).toContain("Swap your stops");
    await user.click(
      screen.getByRole("button", { name: "Swap origin and destination" }),
    );
    await user.click(screen.getByRole("button", { name: /Find my bus/ }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText("Your matching buses")).toBeTruthy();
  });
  it("saves a trip, restores it on remount, and removes it", async () => {
    const user = userEvent.setup();
    const app = render(<App />);
    await user.click(screen.getByRole("button", { name: "Save journey" }));
    expect(JSON.parse(localStorage.getItem("bc-saved")!)).toEqual([
      { from: "Edappally", to: "Marine Drive" },
    ]);
    app.unmount();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /Saved trips/ }));
    expect(screen.getByText("Edappally → Marine Drive")).toBeTruthy();
    await user.click(
      screen.getByRole("button", { name: "Remove Edappally to Marine Drive" }),
    );
    expect(screen.getByText("Your next favourite is out there.")).toBeTruthy();
  });
  it("selects a bus and opens its trip preview", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole("button", { name: /City Rider.*BC 204/ }),
    );
    await user.click(screen.getByRole("button", { name: /Track this bus/ }));
    expect(screen.getByText(/board BC 204 toward Marine Drive/)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Hide trip details/ }));
    expect(screen.queryByText("You’re on the right route.")).toBeNull();
  });
  it("opens the owner dashboard and fleet navigation", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /Owner dashboard/ }));
    expect(screen.getByText("₹14,280")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Export demo data" }),
    ).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Greenline.*BC 308/ }));
    expect(screen.getByText("Good journeys start here.")).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: /Greenline BC 308/ }),
    ).toBeTruthy();
  });
  it("supports preferences, Escape, and map controls", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Zoom in" }));
    await user.click(screen.getByRole("button", { name: "Reset map view" }));
    await user.click(
      screen.getByRole("button", { name: "Toggle map buildings" }),
    );
    expect(screen.getByText(/ROUTE VIEW/)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "App preferences" }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("recovers safely from malformed saved data", () => {
    localStorage.setItem("bc-saved", '{"invalid":true}');
    render(<App />);
    expect(screen.getByText("Good journeys start here.")).toBeTruthy();
  });
});
