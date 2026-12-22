import { describe, expect, it } from "vitest";
import { DAWG_VERSION } from "../src/dict/builder";
import swJs from "../public/sw.js?raw";

// Ensimmäinen avaus ei kulje service workerin kautta, joten asennuksen on tallennettava
// sivun assetit itse. Ilman tätä offline-avaus oli tyhjä ruutu yhden käynnin jälkeen.
describe("service worker", () => {
  it("poimii sivun hashatut assetit esitallennukseen", () => {
    const source = swJs.match(/html\.match\(\/(.+?)\/g\)/)?.[1];
    expect(source).toBeDefined();
    const html = '<script src="/assets/index-AbC_1-2.js"></script><link href="/assets/index-x.css">';
    expect(html.match(new RegExp(source!, "g"))).toEqual(["/assets/index-AbC_1-2.js", "/assets/index-x.css"]);
  });

  it("esitallentaa saman sanastoversion jota peli käyttää", () => {
    expect(swJs).toContain(`"/dict/${DAWG_VERSION}.dawg"`);
    expect(swJs).toContain(`"/dict/${DAWG_VERSION}.meta.json"`);
  });
});
