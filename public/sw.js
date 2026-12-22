// Itu service worker — kaksi tehtävää:
//  1) Tekee sovelluksesta desktop-asennettavan (vaatii fetch-käsittelijän).
//  2) Antaa aidon offline-pelin: appishell + sanasto välimuistissa.
//
// Strategia:
//  - navigointi (HTML): network-first → offline-fallback välimuistin '/'.
//  - muut same-origin GET (assetit, sanasto, ikonit): cache-first, täydennä
//    välimuistia onnistuneilla vastauksilla. Kestää hashatut tiedostonimet.
//
// CACHE-versio bumpataan kun offline-logiikka muuttuu → vanhat puhdistetaan.
const CACHE = "itu-v1";
const APP_SHELL = ["/", "/index.html", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"];
// Pelin tarvitsema sanasto. Nimen versio seuraa DAWG_VERSIONia (test/sw.test.ts vartioi).
// Sanapoliisin 10 Mt:n analyysidata tallentuu vasta kun sitä käyttää.
const DICT = ["/dict/sanasto-fi-v2.dawg", "/dict/sanasto-fi-v2.meta.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    precache().then(() => self.skipWaiting())
  );
});

// Ensimmäinen avaus ei kulje SW:n kautta, joten sivun lataamat hashatut assetit jäisivät
// tallentamatta ja offline-avaus olisi tyhjä ruutu toiseen verkkokäyntiin asti (mitattu
// 22.12.2026). Nimet luetaan tallennetusta sivusta, koska ne vaihtuvat joka buildissa.
async function precache() {
  const cache = await caches.open(CACHE);
  await cache.addAll(APP_SHELL);
  const html = await (await cache.match("/index.html")).text();
  await cache.addAll([...new Set(html.match(/\/assets\/[^"']+/g) || [])]);
  // Sanasto ei estä asennusta: jos haku katkeaa, se tallentuu seuraavalla avauksella.
  await cache.addAll(DICT).catch(() => {});
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigointi → network-first, offline-fallback appishelliin.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("/index.html", copy));
          return res;
        })
        .catch(() => caches.match("/index.html").then((r) => r || caches.match("/")))
    );
    return;
  }

  // Sanasto (/dict/*) → network-first: tiedostonimi ei kanna versiota (sanasto-fi-v1.dawg
  // pysyy samana kun sanasto regeneroidaan), joten cache-first jättäisi asennetun PWA:n
  // pysyvästi vanhaan sanastoon eikä dv-haastelinkkitarkistus huomaisi eroa. Offline-fallback
  // vanhaan välimuistiin, jotta peli toimii silti ilman verkkoa.
  if (url.pathname.startsWith("/dict/")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreVary: true }))
    );
    return;
  }

  // Muut resurssit → cache-first (hashatut tiedostonimet, turvallista pitää pysyvästi).
  event.respondWith(
    caches.match(req, { ignoreVary: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
