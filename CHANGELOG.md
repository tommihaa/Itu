# Muutosloki

Kaikki merkittävät muutokset kirjataan tähän. Muoto noudattaa löyhästi
[Keep a Changelog](https://keepachangelog.com/) -periaatetta. Versiointi: [SemVer](https://semver.org/).

> **Takautuva rekonstruktio.** Itu kehitettiin 17.6.2026 alkaen ilman muutoslokia, ja
> `package.json` jäi lukemaan `0.4.0` vaikka sen jälkeen ilmestyivät muun muassa ääniteema,
> Tietoja-välilehti ja ajatusviivapassi. Alla olevat versionumerot on annettu 26.7.2026
> takautuvasti **git-historian perusteella**, ei muistista: kukin versio vastaa yhtä
> ajallisesti ja aiheellisesti yhtenäistä committiryhmää. Vain 0.7.1 on julkaistu tällä
> numerolla, aiemmat numerot ovat jälkikäteisiä nimilappuja jo tuotannossa olevalle
> koodille. Tästä eteenpäin versio bumpataan ennen pushia, kuten Superjatsissa.

## [0.15.0] – 2026-12-22

### Lisätty
- **Versionumero avaa muutoslokin.** Versio näkyy nyt pelin nimen vieressä. Kun peli on päivittynyt,
  version ympärillä on purppura kehys, kunnes loki on avattu. Sama tapa kuin
  Anti-Backgammonissa ja DG Androidissa.

## [0.14.1] – 2026-12-22

### Korjattu
- **Offline toimii heti ensimmäisen avauksen jälkeen.** Sovellus tallentui kokonaan vasta
  toisella verkkokäynnillä, ja sitä ennen offline-avaus oli tyhjä ruutu.

## [0.14.0] – 2026-12-22

### Lisätty
- **ℹ️ Tietoja omana nappinaan.** Esittely, palaute, Ko-fi-linkki, asennusohje ja sanaston
  lähde olivat vain Sääntöjen välilehdellä. Nappi on leveällä näytöllä yläpalkissa ja
  puhelimessa ☰ Lisää -valikossa.

### Muutettu
- Sääntöjen välilehti *Esittely* on nyt *Tietoja*, sama nimi kuin sisarpeleissä.

## [0.13.3] – 2026-10-20

### Muutettu
- **Säännöt kertovat, miten Tilanne toimii NVDA:lla.** NVDA:n selaustilassa Vaihto+H on
  NVDA:n oma otsikkonäppäin eikä mene pelille. Silloin tilanne kuuluu Tilanne-napista
  Enterillä, ja kohdistustilassa (NVDA+välilyönti) Vaihto+H toimii. Tommin mittaus NVDA:lla
  20.10.2026 Jaossa ja Superjatsissa.

## [0.13.2] – 2026-10-15

### Korjattu
- **Telineen noppa nousee ruudunlukijan kaksoisnapautuksella.** TalkBackin kaksoisnapautus
  lähettää selaimelle pelkän napsautuksen ilman kosketustapahtumia, ja noppa kuunteli vain
  kosketusta, joten nosto ei toiminut. Löytyi Tommin TalkBack-kuuntelussa Pixelillä
  (`docs/AUDITOINTI-RUUDUNLUKIJA.md` › I-7).

## [0.13.1] – 2026-10-14

### Muutettu
- **Telineen nopat ovat näppäimistön nappeja.** Sarkain pysähtyy jokaiseen telineen noppaan,
  ja Enter tai välilyönti nostaa sen. Laudalla Enter asettaa nostetun nopan kirjoituskohtaan
  ja lukitsee kierroksen vain kun mitään ei ole nostettu. Ennen noppa oli ruudunlukijalle
  painike, johon ei päässyt näppäimistöllä (`docs/AUDITOINTI-RUUDUNLUKIJA.md` › I-3, Tommin
  valinta 14.10.2026). Säännöt › Ohjaus päivitettiin.
- Säännöt-, Ennätykset- ja telineen järjestysnapit kertovat ruudunlukijalle mikä on valittu
  (`aria-pressed`, I-4). Napit on ryhmitelty nimettyihin ryhmiin, ja Opi-moodin teemarivin
  sekä pistemoodin kerroinselitteen nimi kuuluu nyt (I-5).

## [0.13.0] – 2026-10-14

### Lisätty
- **Kierroksen kesto: Ei aikarajaa** (ITU.md › Ydinmekaniikka, Tommin päätös 14.10.2026).
  Kierros päättyy vasta lukitsemalla. Syy on ruudunlukija: ristikon rakentaminen kuulemalla
  vie moninkertaisen ajan. Valinta on kaikille. Aikabonusta ei makseta, ennätyksillä on oma
  välilehti, Pistettä/min jättää ajattomat kierrokset pois ja haastelinkki lukitsee
  ajattomuuden.
- **Ruudunlukijatuki** (Näkövammaisten liiton Ville Lammisen neljä kohtaa,
  `DGAndroid/docs/YHTEYDENOTTO_NKL.md` › Grillaus 14.10.2026). Peli ilmoittaa itse uuden
  heiton, asetetun kirjaimen ruutuineen, valmiit sanat pisteineen, ajan loppumisen (60, 30
  ja 10 s) ja kierroksen tuloksen. Ruudut nimetään shakin tapaan (keskiruutu K11), ja
  sijainti sanotaan ennen sisältöä. Tilanne-nappi (näkyy vain ruudunlukijalle ja
  näppäinkohdistuksella) tai Vaihto+H kertoo telineen, laudan sanat ja pisteet kerralla.
  Telineen ja laudan nopilla on puhuttava nimi. Säännöt › Ohjaus sai Ruudunlukija-osion.
- **Lauta on ruudunlukijalle taulukko** (WAI-ARIA:n grid-malli). Jokaisella ruudulla on
  nimi, myös tyhjällä, joten kosketusruudunlukijalla voi nostaa nopan ja valita ruudun.
  Pistemoodissa tyhjä ruutu kertoo kertoimensa. Kohdistus pysyy laudassa kirjoitettaessa.

### Muutettu
- **Sarkain siirtää kohdistusta** eikä enää vaihda kirjoitussuuntaa. Ennen näppäimistöllä ei
  päässyt pelinäkymässä sarkaimella yhteenkään nappiin. Suunnan vaihtaa välilyönti.
- **☰ Lisää -valikko on oikea nappi.** Kapealla ruudulla Säännöt, Sanapoliisi, Ennätykset,
  Asetukset ja Haaste ovat valikon takana, eikä valikko auennut ruudunlukijalla eikä
  näppäimistöllä. Nyt nappi kertoo onko valikko auki, ja Esc sulkee sen.

### Korjattu
- Ennätys kirjataan pelatun keston mukaan. Ennen kesken kierroksen vaihdettu asetus
  siirsi tuloksen väärän keston listalle.
- Aikabonuksen selite lupasi *"voit pohtia rauhassa"*, vaikka kierros päättyy ajan
  loputtua myös bonuksen ollessa pois. Selite ohjaa nyt valintaan Ei aikarajaa.

## [0.12.0] – 2026-08-31

### Lisätty
- **Pituuspalkinto perusmoodiin** (ITU.md › Pisteytys › Pituuspalkinto, vahvistettu
  31.8.2026): vähintään 8 noppaa kattava sana antaa +5 lisäpistettä ja vähintään 11
  noppaa kattava +15. Lasketaan sanan kattamien noppien määrästä, joten ilmaiskirjaimet
  eivät kartuta porrasta; jokeri on noppa ja kartuttaa. Scrabble-pistemoodissa porrasta
  ei lasketa, koska sanakertoimet ja bingo ovat siellä jo pituuden vastapaino.
  Loppunäytön erittelyyn oma rivi joka nimeää sanan ja noppamäärän, ja Termit-välilehdelle
  termi *pituuspalkinto*. **Perustelu ja miksi suora muutos ilman asetusta:** perusmoodi
  palkitsi rakenteellisesti pituutta vastaan (risteysnoppa lasketaan kahdesti, joten samat
  nopat tuottivat enemmän moneksi lyhyeksi sanaksi järjestettynä), vaikka Esittely lupaa
  pisteitä pitkistä sanoista. Suora peruspisteytyksen muutos on Tommin päätös 30.8.2026:
  suojattavaa ennätyskantaa ei ole, ja vanhat ennätykset jäävät voimaan vaikka ne on
  tehty ilman porrasta.

### Korjattu
- Sanat-välilehden pituusväite päivitetty: sana on 2–15 kirjainta (nopilla 13,
  ilmaiskirjaimilla kaksi pidemmälle); teksti sanoi yhä 2–13 vaikka ilmaiskirjaimet
  toteutuivat 0.11.0:ssa.

## [0.11.1] – 2026-08-30

### Muutettu
- **Huutomerkit pois seitsemästä UI-tekstistä** (Tommin kirjoitustyylilinjaus 30.8.2026,
  `Kaanon/TYÖTAVAT.md`: Clauden kirjoittama käskylause tai kehote ei pääty huutomerkkiin).
  Kohteet: tilarivin bingo-merkki, ennätysbanneri, ennätyslistojen kaksi tyhjätekstiä,
  kaksi Kopioitu-nappia ja teemahaastebanneri. Piste tai ei välimerkkiä tilalle.

## [0.11.0] – 2026-08-27

### Lisätty
- **Ilmaiskirjaimet: sanaa saa jatkaa telineen yli sen lopusta** (ITU.md › Pisteytys ›
  Ilmaiskirjaimet, vahvistettu ja toteutettu 27.8.2026). Sanan perään saa lisätä enintään
  2 kirjainta joille ei ole noppaa; ne eivät tuo pisteitä eikä niiden ruutubonuksia
  lasketa, sana validoidaan kokonaisena. Ilmaiskirjain ei saa olla risteyksessä, sanan
  alussa tai keskellä eikä irrallaan. Syöttö näppäimistöllä kirjoittamalla (kun sopivaa
  noppaa tai jokeria ei ole) tai kursoriruudun ＋-napista aukeavalla kirjainvalitsimella.
  Perustelut: pois jäänyt sanaston puolisko painottuu opettavimpiin johdoksiin ja
  partisiippeihin, ja pitkien sanojen salliminen antaa telineen tyhjentyä.

### Muutettu
- **Sanasto `sanasto-fi-v2`**: pituuskatto 13 → 15 (13 noppaa + 2 ilmaiskirjainta),
  3 367 044 muotoa (ennen 2 314 984). Katon 13 osajoukko on todennetusti sama kuin v1.
  Analyysipaketti `forms-fi-v2.bin.gz` 9,76 Mt (ennen 6,22 Mt), DAWG 1 065 kt (ennen
  895 kt). Vanhat haastelinkit saavat pehmeän versioerohuomautuksen kuten ennenkin.

## [0.10.1] – 2026-08-27

### Muutettu
- **Lisenssi valittu: GNU GPL v3 tai myöhempi** ([LICENSE](LICENSE)). Repo oli tähän asti
  julkinen mutta lisenssitön, mikä tarkoittaa oletuksena kaikkien oikeuksien pidättämistä.
  Tila oli tietoinen: pelin sanasto generoidaan omorfi-morfologialla (GNU GPLv3), eikä
  generoidun aineiston asema ollut tekijöiltä kysymättä ratkaistavissa. Kysymys esitettiin
  omorfin tekijöille 25.8.2026 ja vastaus tuli 27.8.2026: lähtökohta on GPL:n hengen
  mukainen käyttö, ja toivottavaa on että omorfia hyödyntävät sovellukset ovat samalla
  lisenssillä ja että parannukset dataan palaavat GPL:n alle. Lisenssi valittiin sen mukaisesti.
- Lähdetiedostoihin (46 kpl) lisätty SPDX-merkintä ja tekijänoikeusrivi. README:n
  lisenssiosio ja `package.json`in `license`-kenttä vastaavat nyt LICENSE-tiedostoa.
  Pelin toiminta ei muutu.

## [0.10.0] – 2026-08-25

### Lisätty
- **Ennätysten vienti ja tuonti** (Asetukset › 🏆 Ennätysten vienti ja tuonti). Ennätykset
  ovat laitekohtaisia, koska ne asuvat selaimen `localStorage`issa; nyt koko listan voi viedä
  JSON-tiedostoksi ja tuoda toisella laitteella. Tuonti **yhdistää eikä pyyhi**: laitteen omat
  ennätykset säilyvät, kaksoiskappaleet karsitaan ja kukin (pistemoodi × kesto) leikataan
  takaisin top-10:een. Peli ei lähetä mitään mihinkään, eli offline-pelirauha säilyy: se
  yhteinen paikka on tiedosto, jota pelaaja itse siirtää. Tausta: `ITU.md` › Ennätysten vienti
  ja tuonti.

## [0.9.0] – 2026-08-23

### Lisätty
- **Sanaston lähde näkyy pelaajalle** (Säännöt › Esittely › Sanaston lähde). Kotuksen
  nykysuomen sanalistan CC BY 4.0 -nimeäminen on tähän asti asunut vain `SANASTO.md`:ssä,
  eli repon dokumentissa jota jaettava sovellus ei kuljeta mukanaan. Nyt näkyvissä ovat
  aineisto ja sen linkki, oikeudenhaltija, lisenssi linkkinä sekä ilmoitus siitä että
  listaa on muutettu. Peruste ja lisenssin luenta: `Kaanon/docs/clearance-tarkistuslista.md`,
  liite 23.8.2026. Samalla nimetään käytetty morfologia (omorfi, GNU GPLv3).

## [0.8.0] – 2026-08-17

### Muutettu
- **Näkymän tila ja pelaajan valinnat omiin moduuleihinsa.** `src/ui/game.ts` piti sisällään
  53 moduulitason muuttujaa, joissa näkymän tila, syöttötila, pelaajan asetukset ja pelin
  oma tila olivat samassa kasassa. Uusi `src/ui/viewstate.ts` omistaa sen mikä katoaa sivun
  uudelleenlatauksessa (avoin paneeli, välilehtivalinnat, kursori, nosto, raahaus, kehystys
  ja vieritys) ja uusi `src/ui/settings.ts` sen mikä ei katoa (pistemoodi, aikabonus, kesto,
  Opi-moodin kytkin, äänet, telineen järjestys, nimimerkki) levytallennuksineen. Muuttujia
  jäi 23. Pelaajalle ei näy mitään muutosta: sama peli, samat asetukset, samat tallennukset.
- **Neljä paneelilippua yhdeksi kentäksi.** Säännöt, Ennätykset, Sanapoliisi ja Asetukset
  olivat neljä erillistä totuusarvoa, vaikka vain yksi voi olla auki kerrallaan. Nyt
  poissulkevuus on tyypissä, joten kahta paneelia ei voi enää vahingossa avata yhtä aikaa.

## [0.7.3] – 2026-07-26

### Korjattu
- **Ajatusviiva `index.html`:n meta-kuvauksesta.** "Itu: suomenkielinen sananmuodostuspeli"
  → "Itu on suomenkielinen sananmuodostuspeli". Kuvaus näkyy hakutuloksissa ja linkin
  esikatselussa, joten se on käyttäjälle näkyvää tekstiä. Ohitus 25.7. passista: haku oli
  rajattu nimettyihin polkuihin. `ajatusviivat`-skill hakee nyt koko reposta.

## [0.7.2] – 2026-07-26

### Korjattu
- **Loppunäytön "Lisäksi osuit:" -rivi jäi teemalistan alle.** Teemojen kuvauslistalla
  (`.sm-learn-desc`) on negatiivinen ylämarginaali, jotta se tarttuu kiinni pelipalkin
  ⓘ-nappiin. Loppunäytössä sama lista seuraa otsikkoa tai "Lisäksi osuit:" -riviä, joten
  marginaali veti listan reunuksen ja taustan 4,8 px tekstin päälle. Päällekkäisyys näkyi
  vasta kun bonusosumia oli, koska vain osumarivillä on taustaväri. Korjaus rajattu
  loppunäyttöön (`.sm-learn-result .sm-learn-desc`), pelipalkin kiinnitys säilyy.
  Löytyi pelitestissä (Opi-moodi päällä).

## [0.7.1] – 2026-07-25

### Korjattu
- Ajatusviivapassi: ajatusviivat pois UI-teksteistä, termiponnahduksen erotin välipisteeksi
  (selaintodennuksen löydös) ja `manifest.webmanifest`in nimen ajatusviiva välipisteeksi.
  Mukana kaksi selkokielikorjausta.
- Termimoduulin speksiviittaus osoittaa Kaanon-repoon.

### Huom
- Tämän version numero on takautuva. Tuotannon versioleima näytti vielä `v0.4.0`.

## [0.7.0] – 2026-07-16

### Lisätty
- **Esittely/Tietoja-välilehti:** intro, palaute- ja Ko-fi-linkit, PWA-asennusohje,
  "muut pelit" -nosto ja **näkyvä versioleima** (`Itu v… · päiväys`). Leima tulee
  build-aikaisista vakioista (`vite.config.ts` → `__APP_VERSION__`, `__BUILD_DATE__`).
- `judge`- ja `morph`-testit; haastekoodaus refaktoroitu domainiin.

### Muutettu
- Opi-moodin status dokumenteissa: vaiheet 1 ja 2 deployattu ja todennettu.

## [0.6.0] – 2026-07-06

### Lisätty
- **Valinnainen ääniteema "Torvi & kantele"** (`itu:sound:v1`, oletus POIS) ja
  `efektit.html`-kuuntelutyökalu.

### Muutettu
- Äänet siirtyivät oskillaattorisynteesistä oikeisiin CC0-ääninäytteisiin. Synteesi
  kuulosti retropeliltä eikä istunut pelin sävyyn.

## [0.5.0] – 2026-07-03

### Lisätty
- **Termimoduuli:** jaettu termiskeema Lahja-kokoelmalle (`TERMIMODUULI.md` v1). Mekanismi
  jaetaan sisarprojektien kesken, data ei.
- `README.md` repon julkisivuksi ja `CLAUDE.md` projektiohjeeksi (rakenne, invariantit,
  komennot, julkaisu).
- Muodollinen CC BY 4.0 -attribuutio Kotuksen sanalistalle.

### Korjattu
- **Haastelinkki kiinnittää sanastoversion.** Ilman kiinnitystä sama siemen olisi voinut
  tuottaa eri tuloksen eri sanastoversiolla, mikä rikkoisi asynkronisen haasteen.
- Opi-moodin päivän teemat jäädytetään koko päiväksi.
- Syväkatselmoinnin löydökset ennen repon kääntämistä julkiseksi.
- Konekohtainen `.claude`-konfiguraatio pois versionhallinnasta.

## [0.4.0] – 2026-06-28

### Lisätty
- **Opi-moodi, vaiheet 1 ja 2** (asetus, oletus POIS): adaptiivinen kielioppihaaste,
  aikasuhde-normalisointi (pistettä/min) ennätyksiin, kaveri-teemahaaste ja
  ryhmätasapaino, teemojen kuvailu ennen peliä (ⓘ-toggle + esimerkit) sekä
  Opi-kuvaukset loppunäytölle.
- **Asennettava PWA:** manifest, service worker ja taimi-ikonit.
- Kierroksen kesto asetukseksi; ennätykset eroteltu per (pistemoodi × kesto).
- Per-sana-pisteet Lopputulos- ja Ennätykset-näyttöihin.

### Muutettu
- Mobiililayout: näkymänapit ☰-valikkoon, jolloin palkki kutistui 210 px → 77 px ja lauta
  kasvoi kolminkertaiseksi. Teline, nopat ja yleisilme hiottiin samalla.
- Noppatakuu 4 → 5, konsonanttitakuu.

### Korjattu
- Työpöydän kadonneet napit; teline kahdelle riville.

## [0.3.0] – 2026-06-24

### Lisätty
- **Scrabble-pistemoodi** (asetus, oletus POIS): premium-ruudut, bingo ja keskusankkuri.
  Kerros nykypelin päällä, ei muuta sanastoa, lautaa eikä perus-ennätyksiä.
- Aikabonus: kirjainkynnys (≥11/13 käytettyä) aikaportin tilalle.
- Perusmuodon sanakirjalinkit; sääntöperustelu liite- ja omistusliitteiden hylkäämiselle.

### Muutettu
- UI-erä: nappipalkin ryhmittely, emojit, sarkain-vihje, kosketusohje, Lukitse-emoji ja
  aloitusopaste väistyy kun ruutu valitaan. "Tarkastaja" nimettiin "Sanapoliisiksi".

### Korjattu
- Lighthouse-parannukset (a11y, SEO, best practices, mobiiliperffi).
- `-minen`-teonnimi kuvataan täysin, kaikki 326 koodia katettu.
- `SANASTO.md`: Scrabble-väite koski listaa vastaan generaattoria, ei perusmuotoa vastaan
  taivutusmuotoa.

## [0.2.0] – 2026-06-22

### Lisätty
- **Sanantarkistin:** pelin ulkopuolinen "käykö tämä sana" -haku.
- **Monikierroshaaste:** ottelu (1/3/5/10 kierrosta) ja kaksisuuntainen tulosvertailu.
- Näppäimistösyöttö: sanat voi kirjoittaa kursorilla (saavutettavuus).
- Opettavuus: muoto → lemma ja hyväksymissyyt (perusmuoto vai taivutusmuoto).
- Tarkastaja-morfologia ja konditionaali sanakirjaan; monilaitekäyttö ja ohje.

### Korjattu
- Verbien infinitiivit (`+Act`): perusmuoto takaisin.
- Zoomin vakaus, zoom pois käytöstä siellä missä se sotki laudan.

## [0.1.0] – 2026-06-17

Ensimmäinen pelattava versio. Peli sai nimen **Itu** (työnimi oli "13 kirjainta sanoiksi";
repo-kansio on yhä `SanaMix`, vielä vanhempi työnimi).

### Lisätty
- Ydinpeli: kirjainnopista muodostetaan ristikko aikarajassa, pisteet kirjaimista.
- Ennätyslista (localStorage).
- Jokeri: auto-päättely ja inline-kirjainvalitsin `window.prompt`in tilalle.
- Offline-haaste: jaa siemen / pelaa siemenellä.
- Säännöt listaavat kaikki kirjaimet (pelissä / ei pelissä) ja perustelevat miksi
  b, c, f, q, w, x, z ja å jäivät pois.

### Muutettu
- Telinenapin nimi "Sointu" → "Vokaalisointu": selvä kieli, ei musiikkikytköstä.

### Korjattu
- Pisteytys: laudalle jääneet ei-sanat sakotetaan.
