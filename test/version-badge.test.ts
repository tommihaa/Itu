import { describe, expect, it } from "vitest";
import { badgeState, newer } from "../src/domain/version-badge";

describe("version päivitysmerkki", () => {
  it("vertaa versiot numeroina", () => {
    expect(newer("0.10.0", "0.9.1")).toBe(true);
    expect(newer("0.9.1", "0.9.1")).toBe(false);
    expect(newer("0.9.0", "0.10.0")).toBe(false);
  });
  it("ei näy ensikäynnillä", () => {
    expect(badgeState(null, false, "0.20.0")).toEqual({ unseen: false, save: "0.20.0" });
  });
  it("näkyy palaavalle pelaajalle ja vain uudemmasta versiosta", () => {
    expect(badgeState(null, true, "0.20.0")).toEqual({ unseen: true, save: null });
    expect(badgeState("0.19.0", true, "0.20.0").unseen).toBe(true);
    expect(badgeState("0.20.0", true, "0.20.0").unseen).toBe(false);
  });
});
