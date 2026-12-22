// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Tommi Haanranta
// Version päivitysmerkki Anti-Backgammonista (src/versiomerkki.mjs) ja DG Androidista
// (VersionBadge.kt). Versio saa purppuran kehyksen, kun se on vaihtunut edellisen käynnin
// jälkeen, ja kehys jää kunnes muutosloki on avattu. Ensikäynti ei näytä merkkiä, koska uudelle
// pelaajalle kaikki on uutta. Palaava pelaaja tunnistetaan muista tallennuksista, jotta merkki
// näkyy jo siinä päivityksessä joka sen tuo.

/** Onko SemVer-versio a uudempi kuin b. */
export function newer(a: string, b: string): boolean {
  const x = a.split(".").map(Number);
  const y = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return (x[i] ?? 0) > (y[i] ?? 0);
  return false;
}

/** Näytetäänkö merkki ja mikä versio tallennetaan heti nähdyksi (null: ei mitään). */
export function badgeState(
  seen: string | null,
  returning: boolean,
  current: string,
): { unseen: boolean; save: string | null } {
  if (seen !== null) return { unseen: newer(current, seen), save: null };
  return returning ? { unseen: true, save: null } : { unseen: false, save: current };
}
