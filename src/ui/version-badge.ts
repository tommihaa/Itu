// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Tommi Haanranta
import { badgeState } from "../domain/version-badge";

declare const __APP_VERSION__: string;

const SEEN_KEY = "itu:version-seen";

// Luetaan moduulin latauksessa, ennen kuin peli kirjoittaa omia avaimiaan: muuten ensikäynti
// näyttäisi palaavalta pelaajalta. Estetty tallennus (yksityistila) jättää merkin pois.
let unseen = false;
try {
  const returning = Object.keys(localStorage).some((k) => k.startsWith("itu") && k !== SEEN_KEY);
  const b = badgeState(localStorage.getItem(SEEN_KEY), returning, __APP_VERSION__);
  unseen = b.unseen;
  if (b.save) localStorage.setItem(SEEN_KEY, b.save);
} catch {
  /* ei tallennusta, ei merkkiä */
}

const started = Date.now();

/** Merkin luokka ja tyyli. Näkymä piirretään usein uusiksi, joten negatiivinen viive jatkaa
 *  pulssia siitä mihin se jäi eikä aloita sitä alusta. */
export function versionBadgeAttrs(): { cls: string; style: string } {
  return unseen
    ? { cls: " ver-new", style: `animation-delay:-${Date.now() - started}ms` }
    : { cls: "", style: "" };
}

/** Muutosloki avattiin: merkki pois ja versio nähdyksi. */
export function markVersionSeen(): void {
  if (!unseen) return;
  unseen = false;
  try {
    localStorage.setItem(SEEN_KEY, __APP_VERSION__);
  } catch {
    /* merkki palaa seuraavalla käynnillä */
  }
}
