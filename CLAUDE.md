# wesleyvaders.nl

Persoonlijke site en archief van Wesley Vaders, die zijn huis in Den Haag verkocht en naar Spanje vertrekt om daar een finca te kopen en te verbouwen. De site is de thuisbasis van het verhaal. YouTube, Instagram, TikTok en Facebook zijn distributie.

Astro 5, statisch, geen database, geen CMS. Bouwt naar `dist/` en gaat met de hand naar de server met `npm run deploy`; GitHub Actions controleert bij elke push alleen of het bouwt. Alleen het gastenboek draait op een klein PHP-eindpunt.

## Voor je iets aanpast

Deze site praat over een vertrek dat steeds dichterbij komt. Daardoor
veroudert inhoud snel en spreken twee plekken elkaar zomaar tegen. Loop bij
elke inhoudelijke wijziging deze zes na:

1. **Het NU-blok** in `site.js` hoort bij het nieuwste verhaal. Het veld
   `nu.bij` is de bestandsnaam van dat verhaal; klopt die niet meer, dan
   **valt de build om** met de naam die er had moeten staan. Werk dan
   `bij`, `kop`, `tekst`, `logboek` en de twee NU-foto's bovenin
   `index.astro` bij. De datumregel en de logboekregel NU hoef je niet te
   typen, die komen uit `datum` en `locatie` van dat verhaal.
2. **De tijdlijn** op de homepage (`route` in `site.js`): staat `nu` nog op de goede halte, of is die al `gehad`?
3. **De cijferstrook**: spreekt geen enkel cijfer een andere pagina tegen.
   De eerste twee kolommen rekent de site zelf uit: de teller uit
   `vertrek` en `aankomst`, en het aantal verhalen door de collectie te
   tellen. Daar hoef je dus niets aan bij te werken. Wat er met de
   hand bij staat zet je in `cijfers`; dat mag ook leeg zijn, dan toont
   de strook alleen die twee. Het aantal kolommen volgt vanzelf.
4. **`afstand.gereden` en `afstand.waar`** in `site.js`: die bepalen waar
   het gouden punt op de routelijn in de hero staat en welke plaats
   eronder. Werk ze bij na elke etappe, anders blijft de reis stilstaan.
   Ze staan nog alleen in `Routelijn.astro`; uit de cijferstrook zijn ze
   weg, zie hieronder.
5. **De aftelling**: hero, gastenboek, menu en route horen hetzelfde te zeggen.
   Na de vertrekdatum telt de site de dagen **onderweg**. Zodra hij in
   Alfaz del Pi aankomt vul je `aankomst` in `site.js` in; vanaf dan telt
   hij de dagen **in Spanje**. Laat je dat leeg, dan blijft er "onderweg"
   staan terwijl hij er allang is.

   Die teller staat in `dagenTeller()` in `src/lib/tijd.js` en voedt de
   eerste kolom van de cijferstrook, de eyebrow van `/gastenboek/` en de
   aftelregel in de hero. Twee verschillende starts, met opzet:

   - **Onderweg telt de vertrekdag mee.** Je rijdt die dag. Het eerste
     verhaal onderweg is hoofdstuk 01 en het citaatplaatje van die dag
     zegt "Dag 1 · 700 km"; een teller op nul spreekt die allebei tegen.
   - **In Spanje begint de telling de ochtend ná de aankomst.** Hij kwam
     maandagavond uitgeblust binnen; die avond is geen dag in Spanje. De
     eerste dag is de eerste keer wakker worden, precies zoals het
     verhaal het zegt.

   **De afspraak in datums: 21 september 2026 is dag 0, 22 september is
   dag 1.** De aankomstdag zelf telt nog als de laatste dag *onderweg*;
   `dagenTeller()` zegt op 21 september "Dag 2 onderweg" en op de 22e
   "Dag 1 in Spanje". Reken een getal op de site hier altijd tegenaan na.
   Op 25 oktober 2026 is het dag 34.

   **De zomertijd doet er niets aan af, en dat is geen toeval.**
   `dagenTot()` trekt twee *lokale* middernachten van elkaar af en haalt
   er `Math.round` overheen. Over de nacht waarin de klok verzet wordt is
   het verschil geen heel aantal dagen maar 35,0417 — precies dat ene
   uur. Round vangt dat op; **`Math.floor` of `Math.ceil` zou hier een
   dag verspringen** en mag er dus nooit voor in de plaats komen.
   Hetzelfde geldt voor het browserscript in `Base.astro`, dat dezelfde
   som nog eens maakt.

   Nagerekend over 100 dagen in Europe/Madrid, Europe/Amsterdam, UTC en
   America/Los_Angeles, inclusief de nacht van 24 op 25 oktober 2026
   waarin Spanje van UTC+2 naar UTC+1 ging: geen enkel dagnummer
   overgeslagen of herhaald, en de omslag valt overal op lokale
   middernacht. In de browser nagemeten met een vastgezette klok:
   33 · 34 · 35 op 24, 25 en 26 oktober.

   Staat er live een dag minder dan je verwacht, kijk dan **niet** naar
   de rekensom maar naar de laatste deploy. In de uitgeleverde HTML staat
   de stand van het moment dat je voor het laatst `npm run deploy` hebt
   gedraaid; er bouwt niets meer vanzelf bij. De browser rekent het wel
   meteen bij, dus dit zie je alleen zonder JavaScript of op een
   schermafdruk. **Het deelplaatje van het gastenboek corrigeert zich
   niet**, want dat is een afbeelding; zie Deploy.

   Let op het verschil met `data-dagen`: dat is het aantal dagen tót het vertrek en
   dat blijft daarna op nul staan. De teller zelf hangt aan
   `data-reisteller`, met `-l` voor het label en `-e` voor de eyebrow.
   Niet `data-teller` gebruiken, dat is de tekenteller van de formulieren.
6. **Bij een nieuw verhaal: bestaat de og:image echt?** De verhaalpagina
   leidt hem af van de hoofdfoto, dus een nieuwe foto betekent een nieuw
   bestand in `public/og/`. Staat het er niet, draai dan `scripts/og.py`.
   Controleer de URL uit de `og:image`-tag met een 200 en `image/jpeg`.
   Dit valt niet op in de browser: je ziet het pas als iemand de link al
   gedeeld heeft, en dan hangt het lege plaatje ook nog in hun cache.

**Alles wat de huidige stand beschrijft moet berekend zijn en niet
ingetypt:** de aftelling, het NU-blok, de cijferstrook, de tijdlijn. Dat
komt uit `vertrek` in `site.js` via `src/lib/tijd.js` en wordt in de
browser bijgewerkt via `data-dagen`, `data-weken`, `data-tijd` en `data-aftel` in
`Base.astro`. Schrijf dus `{weken}` in de tekst, geen "drie weken".

**Een getal op de homepage wordt geteld of uitgerekend, nooit ingetypt.
Kun je het niet berekenen, dan hoort het er niet als teller te staan.**

Twee gevallen die dat op 3 november 2026 hebben bewezen, allebei waar op
de dag dat ze getypt werden en allebei fout een maand later:

- **"Oktober · Prio 2 · Even terug naar Nederland. Ik word oom."** stond
  in de tijdlijn. Levi werd op 18 oktober geboren, dus "ik word oom"
  klopte niet meer, en oktober ging voorbij zonder dat die reis er was.
  Die halte is eruit; gaat hij in december alsnog, dan wordt dat een
  verhaal en geen etappe in de verhuizing.
- **`1.950` kilometer gereden** stond als tweede kolom in de
  cijferstrook. Dat getal verandert nooit meer, en het stond naast een
  teller die elke dag oploopt. Nu staat daar het aantal gepubliceerde
  verhalen, geteld uit de collectie in `index.astro`.

  Het label daarbij is **Verhalen** en niet Hoofdstukken, al telt dat
  getal wel alle hoofdstukken. Elf berichten van vóór het vertrek staan
  namelijk allemaal op hoofdstuk `00`, dus er zijn twintig verhalen en
  tien verschillende hoofdstuknummers. "20 Hoofdstukken" zou de hero
  tegenspreken, waar "Hoofdstuk 09" staat. Tel dus wat je telt en noem
  het zo.

De vuistregel die daaruit volgt: een cijfer naast een lopende teller
moet zelf ook lopen. Een vast getal hoort in de tekst van een verhaal,
waar het bevriest bij de datum, en niet op een pagina die de huidige
stand beschrijft.

**Zet geen "Nog" vóór `{weken}`.** Onder de veertien dagen levert de
plaatshouder zelf al "nog acht dagen" op, en dan staat er "Nog nog acht
dagen". Boven de veertien dagen valt dat niet op, want dan komt er
"drie weken" uit. Schrijf de zin dus zo dat de plaatshouder het woordje
zelf meebrengt, bijvoorbeeld "het is {weken} tot ik vertrek".

In het NU-blok kun je `{weken}` schrijven voor "Nog twaalf dagen" en
`{tijd}` voor "Twaalf dagen", dat laatste voor de logboekregel waar het
woordje Nog al in de kop staat. Beide mogen in de kop, de tekst en het
logboek, en boven de veertien dagen slaan ze vanzelf om naar weken.

**Tekst die vóór, tijdens en ná de reis anders moet luiden kiest zijn
stand met `fase()`.** Die staat in `src/lib/tijd.js` en is de enige bron
voor "waar is hij nu": `aftellen`, `onderweg` of `aangekomen`, gerekend
uit `vertrek` en `aankomst`. `dagenTeller()` gebruikt dezelfde grens, dus
de teller en de tekst kunnen niet uiteenlopen.

Schrijf zo'n tekst met `kies()` en zet alle drie de standen erin:

```js
const kop = kies(fase(vertrek, aankomst), {
  aftellen: 'Voordat ik ga',
  onderweg: 'Onderweg',
  aangekomen: 'Nu ik hier zit'
});
```

Ontbreekt er een stand, dan valt de build om. Dat is met opzet: hiervoor
had elke plek zijn eigen `dagen > 0`-schakelaar met maar twee standen, en
toen de derde kwam bleef op zes plekken de tekst van onderweg staan. Het
gastenboek zei zichtbaar "ik ben onderweg naar het zuiden" terwijl de
meta-omschrijving van diezelfde pagina al "nu ik in Spanje zit" zei.

**Soms is de betere oplossing geen derde stand maar een zin zonder
houdbaarheidsdatum.** "De aankondiging staat er al op" bij TikTok en
"Volg onderweg mee" boven de socials sloegen op één moment in de tijd;
die zijn herschreven naar iets dat blijft kloppen. Een schakelaar die je
moet onderhouden is alleen de moeite waard als het verschil er echt toe
doet.

**Vergeet de `<head>` niet.** De meta-omschrijving en `og:description`
zijn twee weken blijven zeggen "ik vertrek naar Spanje" terwijl de pagina
er zelf al "1 dag in Spanje" boven had staan. Die tags worden nooit door
het browserscript bijgewerkt, dus daar valt niets vanzelf recht. Ze
komen nu uit dezelfde drietrap, bovenin `Base.astro`.

**Verhalen en korte berichten zijn momentopnamen en bevriezen.** Daarin mag
"nog 22 dagen" blijven staan, ook als dat er inmiddels 18 zijn. Dat was wat
er op die datum gold en het hoort bij het bericht.

## Commando's

```bash
npm run dev      # lokaal op http://localhost:4321
npm run build    # naar dist/, inclusief versie.txt
npm run preview  # dist/ lokaal bekijken
npm run controle # de controles over dist/; zie hieronder

npm run deploy:kijken  # handmatig deployen: eerst kijken
npm run deploy         # en daarna uploaden; zie Handmatig deployen
```

**`npm run controle`** loopt elke pagina in `dist/` na. Hij wil een
server op poort 8899:

```bash
npm run build
npx serve dist -l 8899     # in een ander venster
npm run controle
```

Zonder server kan ook, dan blijven de browsercontroles achter:
`npm run controle -- --alleen-bestanden`.

Wat hij nakijkt:

- **de apostrof** in Nederlandse samentrekkingen, zie hieronder;
- per pagina op 1440 en 390 px: afbeeldingen zonder `alt`, lege `alt`
  buiten `aria-hidden`, aanraakvlakken onder 44 px, precies één `h1`, en
  interne links die nergens heen gaan;
- **het contrast van tekst die over een foto staat**, op het zwakste
  stukje van de regel. Zie hieronder.

### Contrast meten gaat altijd mis, dus dat doet het script nu

Vier keer op rij wees een handmatige meting een foto af die prima was,
en elke keer zat de fout in de meting en niet in het beeld. Daarom zit
het in `scripts/controle.cjs` en niet meer in een los scriptje, mét de
vier valkuilen als harde stap:

1. **De cookiebalk eruit en de reveal-animaties bevriezen**, vóór er
   gemeten wordt. `maakMeetbaar()` doet dat en **controleert daarna of
   het gelukt is**; zo niet, dan gooit hij een fout in plaats van een
   getal. De terracotta PRIMA-knop stond een keer precies in het meetvak.
2. **De tekst gaat op onzichtbaar voordat het plaatje gemaakt wordt.**
   Contrast meet je nooit op een beeld waar letters op staan.
3. **`scrollIntoView` krijgt `behavior:'instant'`** mee, want
   `global.css` zet `scroll-behavior:smooth` en anders meet je halverwege
   de animatie. Daarna 900 ms wachten: boven het citaat staan luie
   afbeeldingen die nog een paar pixels verschuiven.
4. **De clip van `tab.screenshot` rekent vanaf de linkerbovenhoek van
   het DOCUMENT, niet van het venster**, en `captureBeyondViewport` moet
   expliciet op `true`. Met venstercoördinaten maakte hij een plaatje
   van de hero en stond er bij elke build hetzelfde cijfer, wat de foto
   ook was. Daar zijn drie builds aan opgegaan en bijna een verzwaard
   verloop dat nergens voor nodig was.

De eis volgt de tekstgrootte: 3,0:1 vanaf 24 px (of 18,66 px vet),
anders 4,5:1. De dekking van het element en van alles erboven wordt
meegerekend, want de naamregel onder het citaat staat op 0,7.

Hij eindigt met exitcode 1 als er iets mis is. De grens voor
aanraakvlakken ligt op 43,5 en niet op 44: een knop die precies 44 px is
komt er op subpixels soms net onder, en dat kostte een keer een halve
avond zoeken naar een fout die er niet was.

## Waar staat wat

| Pad | Wat |
|---|---|
| `src/data/site.js` | Alle terugkerende content: NU-blok, route, stappen, cijfers, socials, navigatie, vertrekdatum. Dit bestand pas je het vaakst aan. |
| `src/content/verhalen/` | Losse verhalen. Eén markdown per verhaal. |
| `src/content.config.js` | De velden die een verhaal of bericht mag hebben. |
| `src/styles/global.css` | Alle styling en alle merktokens. Ook de stijlen van dingen die JavaScript aanmaakt, want scoped CSS pakt die niet. |
| `src/components/` | Nav, Footer, Merkteken, Routelijn, Gastenboek, Reacties, Video, VideoInsluiten, Analytics, Cookiebanner. |
| `bewaard/` | Tekst die van de site af is maar bewaard blijft. Staat buiten de build en wordt niet gepubliceerd. |
| `src/lib/gastenboek.js` | Haalt bij de build het aantal berichten op voor de hero, en het aantal per bron voor de verhalenpagina. Faalt dat, dan blijven die stukjes leeg. |
| `public/fotos/` | Gegradeerde foto's. |
| `public/og/` | Deelplaatjes, 1200x630. |
| `public/video/` | Posterafbeeldingen van de eigen video's. Zelf gehost, zodat er bij het laden geen verzoek naar i.ytimg.com gaat. |
| `public/fonts/` | De vier woff2-bestanden. Zelf gehost, latin-subset. |
| `public/api/` | Het gastenboek: `gastenboek.php` (lezen en plaatsen), `gastenboek-beheer.php` (wijzigen en weggooien), `gastenboek-pad.php` (waar de data staat). |
| `public/.htaccess` | 58 redirects van de oude site naar burovaders.nl, plus eigen URL's die veranderd zijn, caching en headers. |
| `src/lib/opvulling.js` | Maakt bij de build een piepkleine vervaagde versie van een foto als base64, voor achter de hero. Zo staat er niet eerst een egaal vlak. |
| `scripts/versiestempel.cjs` | Schrijft `dist/versie.txt` bij elke build, als `postbuild`. Zet `VUILE-WERKBOOM` achter het stempel als er niet-gecommitte wijzigingen zijn. |
| `scripts/deploy.cjs` | De FTPS-deploy; zo komt de site live. Draaien via `npm run deploy:kijken` en `npm run deploy`, in die volgorde. Verwijdert nooit iets. |
| `scripts/controle.cjs` | De controles over `dist/`: apostrof, alt-teksten, aanraakvlakken, h1, kapotte links. Draaien met `npm run controle`. |
| `src/lib/apostrof.mjs` | Zet de Nederlandse apostrof in samentrekkingen terug die smartypants kapot maakt. |
| `scripts/grade.py` | Fotogrades. Draaien vóór upload, niet tijdens de build. |
| `scripts/og.py` | Deelplaatjes van de hoofdfoto's. Handmatig draaien. |
| `scripts/og-gastenboek.py` | Het deelplaatje van het gastenboek. Loopt mee bij elke build, zodat de aftelling klopt. |
| `scripts/citaatplaatje.py` | Citaatplaatjes voor Instagram, 1080x1350. Instellingen staan in één blok onderin. Schrijft naar de map van het verhaal, niet naar de site. |
| `scripts/kenteken.py` | Maakt een kenteken onleesbaar in het beeldbestand zelf: de bus, en met `--wit` ook de Spaanse platen van anderen. Draaien vóór upload, daarna `og.py`. |
| `scripts/carrousel.py` | De slides ná de eerste van een carrousel: kale foto's zonder tekst, 1080x1350. Instellingen in één blok onderin. Schrijft naast de bronfoto. |
| `scripts/contrast.py` | Meet het contrast van het citaatplaatje dat op dat moment in `citaatplaatje.py` staat ingesteld. Tekent zelf geen enkele letter en schrijft de meetgebieden weg als losse uitsnedes om te bekijken. |
| `scripts/gastenboek-pdf.py` | De berichten als A5-boekje. Voor Wesley zelf, schrijft niet naar de site. |

## Een verhaal toevoegen

Nieuw bestand in `src/content/verhalen/`, naam wordt de URL:

```markdown
---
titel: Prio 1
datum: 2026-09-18
locatie: Ergens in Frankrijk
hoofdstuk: "01"
categorie: De reis
klimaat: ES
kort: Bus doet raar geluid. Negeren voelt goed.
foto: ../../../public/fotos/bus-vol.webp
fotoAlt: De bus volgeladen op een Franse parkeerplaats
---

De tekst.
```

`concept: true` houdt hem uit de build. Datum, locatie, hoofdstuk en categorie sturen automatisch de route, de tijdlijn en de filters. Nooit dezelfde informatie op twee plekken invoeren.

**De omslagfoto moet zijn onderwerp in de middenstrook hebben**, want de
hero snijdt af op 70svh. Van een liggende foto blijft ruim de helft over,
van een staande maar een derde: de onder- en bovenkant vallen weg en wat
er toevallig naast het onderwerp staat gaat het beeld bepalen.

**Liggend ongeveer 4:3 voldoet daar bijna altijd aan en is de veilige
keuze.** Een staande foto mag, maar alleen als je hebt gerenderd op 1440
en 390 en hebt vastgesteld dat het onderwerp in beeld blijft. **Noteer
die meting erbij.**

Voorbeeld, de parasolden van Coll de Sacarest uit hoofdstuk 09:

| | |
|---|---|
| 1440 | toont 1440x630 van 1440x1919 |
| 390 | toont de hele foto |

Daar zit het onderwerp, de kroon tegen de wolken, precies in die strook.
Dat is de uitzondering en niet de regel: bij twijfel een liggende foto,
en de staande in de lopende tekst, want daar worden ze helemaal getoond.

Wil je een ander deelplaatje dan dat van de hoofdfoto, zet dan `deelplaatje: route.jpg` erbij (een bestandsnaam uit `public/og/`), eventueel met `deelplaatjeAlt`.

## Video bij een verhaal

Hoort er een eigen video bij het verhaal, zet dan de links in de
frontmatter:

```yaml
video:
  youtube: https://www.youtube.com/watch?v=4uw5UkVBWxU
  tiktok: https://www.tiktok.com/@wesleyvaders/video/7687691087204420886
```

De knoppen komen automatisch op een vaste plek: na de tekst en vóór het
reactieblok. **De knopteksten staan in `src/components/Video.astro`, niet
in de frontmatter**, want ze hangen af van de volgorde. De eerste knop
nodigt uit ("Bekijk de video op YouTube"), de rest verwijst terug ("Of op
TikTok"). Staat TikTok alleen, dan wordt het vanzelf "Bekijk de video op
TikTok". YouTube staat altijd voorop; dat is het kanaal voor de volledige
afleveringen.

Zet je een verkeerd domein in een sleutel, dan valt de build om met
"Dit is geen YouTube-URL". Dat is opzet: liever een bouwfout dan een knop
die naar het verkeerde platform wijst.

**Nooit insluiten, altijd linken.** Een YouTube- of TikTok-speler zet
cookies van derden. Daar is sinds 25 oktober 2026 één uitzondering op, en
alleen deze ene: `VideoInsluiten` hieronder, die pas na een klik laadt.
TikTok, Instagram en Facebook worden nooit ingesloten.

### `video:` of een losse knop in de tekst

Die twee zijn niet hetzelfde en bestaan naast elkaar.

- **`video:` in de frontmatter** is de video *van* dit verhaal. Vaste
  plek onderaan, vaste tekst.
- **Een `knop-los` midden in de tekst** is een link die bij díe alinea
  hoort. Bijvoorbeeld "Zie de rupsen aan het werk" bij de mislukte
  bloemkool in *Wat een pech, planten weg*, en "Het bewijs staat op
  TikTok" bij het nerfpistool in *Yamas*. Dat zijn oude filmpjes die een
  zin bewijzen, geen video van het verhaal.

Zo'n losse knop schrijf je als HTML in de markdown:

```html
<p class="knop-los"><a class="deel-knop mono" href="..." target="_blank" rel="noopener">Zie de rupsen aan het werk</a></p>
```

### De video middenin de tekst

Sinds 25 oktober 2026 kan een video ook ín het verhaal staan, met
`src/components/VideoInsluiten.astro`. Dat is iets anders dan `video:`
hierboven: dat blijven knoppen onderaan.

Bij het laden staat er alleen een eigen posterafbeelding uit
`public/video/` met een afspeelknop erop. **Er gaat dan geen enkel
verzoek naar Google.** Pas bij een klik komt de speler, via
`youtube-nocookie.com`. De poster komt bewust niet van `i.ytimg.com`,
want dan stond dat verzoek er bij het laden alsnog. Haal hem één keer op
en zet hem in de repo.

**Bij een Short deugt `maxresdefault.jpg` niet.** Dat is daar een
liggende 1280x720 met het beeld in het midden en wazige balken ernaast.
`oardefault.jpg` is wel staand (1080x1920), maar komt nog steeds van
i.ytimg.com. Neem dus een staand frame uit de video zelf of een van zijn
eigen foto's uit dat verhaal, bijgesneden naar 9:16 en door `grade.py`
heen. Bij hoofdstuk 08 is dat de kajakfoto geworden, uit de sectie waar
de video ook staat.

De gegevens staan in `insluiting:` in de frontmatter en worden op twee
plekken gebruikt: de knop in de tekst en de VideoObject-structuurdata op
de verhaalpagina. Eén bron, dus die twee kunnen niet uiteenlopen.

```yaml
insluiting:
  youtubeId: WQCi-ZBlOe8
  titel: Ik vond een plek in Spanje waar NIEMAND komt
  omschrijving: Weg van de kust, weg van de drukte.
  duur: PT8M59S          # ISO 8601, valt om bij een andere notatie
  uploadDatum: 2026-10-24T21:11:05Z
  poster: ../../../public/video/els-arcs-video.jpg
  verhouding: 9/16       # alleen bij een Short; standaard is 16/9
```

**Een Short is staand.** Zet dan `verhouding: 9/16` erbij, anders krijgt
hij het liggende kader van een gewone vlog en staan er zwarte balken
naast. De waarde gaat als custom property naar de CSS, zodat de poster
en de speler die er na de klik voor in de plaats komt precies even
breed zijn; anders springt het beeld op het moment dat je afspeelt.
Een staande video krijgt bovendien een smaller vlak (22rem,
gecentreerd), want op de volle kolombreedte wordt hij bijna 900 px hoog
en duwt hij de tekst van het scherm.

**Zoek `duur` en `uploadDatum` op de videopagina zelf op, gok ze niet.**
Ze staan in `ytInitialPlayerResponse`: `microformat.playerMicroformatRenderer.publishDate`
en `videoDetails.lengthSeconds`. Loop je in de browser tegen de
toestemmingsmuur van YouTube aan, klik die dan **niet** weg maar haal de
pagina met `curl` op en lees er hetzelfde blok uit; dat werkt zonder
cookies. YouTube noteert die datum in zijn eigen
tijdzone; reken hem om naar UTC en zet de oorspronkelijke notatie als
commentaar erbij. Het afspelervenster toont 8:58 waar de video 8:59
duurt, dus neem die weergave niet over.

Zonder JavaScript blijft er een gewone link naar YouTube staan; het
scriptje maakt daar een echte button van met de videotitel in zijn naam.
**Die kant op, net als bij "Lees verder" in het gastenboek**: faalt het
script, dan heb je een link in plaats van een speler, en niet een plaatje
waar niets achter zit.

**`.mdx` alleen als een verhaal echt een component in de lopende tekst
nodig heeft. Anders gewoon `.md`.** Op dit moment is dat één verhaal, en
alleen vanwege de videoknop. Foto's, koppen, citaten en losse knoppen
kunnen allemaal in markdown, dus daar is `.mdx` geen reden voor: het
kost een extra bouwstap en JSX-regels in een bestand waar Wesley zelf in
schrijft. Twijfel je, neem dan `.md`.

MDX erft smartypants en de apostrof-plugin, dus de typografie klopt er
net zo goed (nagerekend op dit verhaal: nul U+2018).

Nagelopen welke plekken op de extensie filteren, en dat zijn er maar
drie: `scripts/og.py` (twee globs, nu `*.md*`), de twee collecties in
`src/content.config.js` (nu `**/*.{md,mdx}`, ook die van afleveringen)
en het vangnet in `src/lib/nu.js` (nu `/\.mdx?$/`). Het archief, de
sitemap, "Lees ook" en `scripts/controle.cjs` kijken naar de collectie
of naar de gebouwde pagina's en hebben er dus geen last van; een
RSS-feed is er niet. De build-guard is nagetest met het `.mdx`-verhaal:
die valt nog gewoon om, met de juiste naam zonder extensie.

**Sluit je hier ooit iets anders in, dan moeten `/privacy-policy/` en
`/cookies/` mee.** Dat is bij deze speler gebeurd: de cookietabel heeft
een rij "Cookies van YouTube" en beide pagina's leggen uit dat er pas na
een klik iets geladen wordt.

Optionele velden die nu al bestaan en later gebruikt worden: `coordinaten` ([lat, lng] voor de kaart), `aflevering`, `onderdeel` (De Finca), `budget`, `voorNa`, `galerij`, `tags`. **Vul `coordinaten` altijd in.** Later terugkomen op vijftig verhalen om er coördinaten bij te zoeken is een middag werk, nu is het tien seconden.

## Foto's

**Verkleinen geldt niet als het onleesbaar maken van gegevens.** Staat er
op een foto iets dat niet gedeeld mag worden, dan gaat die foto er niet
op, of hij wordt opnieuw gemaakt. Niet vertrouwen op de uitleverbreedte.

**Het kenteken van de bus staat nergens leesbaar op.** Een Nederlands
kenteken is via de RDW te herleiden tot het voertuig. Op
`transporter.webp` is het sinds 25 oktober 2026 overschreven met een
dichte vulling in het geel van de plaat, ingebakken in het bestand; zie
`scripts/kenteken.py`. **Geen blur**, want een zwakke blur over een
kenteken is terug te rekenen, en geen laagje in CSS, want alles in
`public/fotos/` is rechtstreeks op te halen. Dezelfde redenering als bij
de NIE-brief.

Wordt die foto ooit opnieuw gegradeerd vanaf het origineel, dan is de
afdekking weg. Draai dan `scripts/kenteken.py` opnieuw, en daarna
`scripts/og.py`, anders houdt het deelplaatje het oude kenteken.

**Dat geldt net zo goed voor auto's van anderen.** Sinds de bezichtigingen
staan er Spaanse platen op de foto's: van verkopers, van makelaars, van
mensen die er verder niets mee te maken hebben. Een Spaans kenteken is via
de DGT te herleiden, dus die gaan er ook af. `scripts/kenteken.py --wit`
doet dat; zonder `--wit` zoekt hij alleen geel en vindt hij een witte plaat
niet. Meestal moet je het vak er met de hand bij geven, want wit is op
zichzelf te weinig onderscheidend om op te zoeken.

Twee dingen die dat op 13 november 2026 hebben bepaald, bij
`voorkant-veranda.webp`:

- **Staat de auto in de hoek en voegt hij niets toe, snijd hem er dan af.**
  Een Golf stond met alleen zijn neus linksonder in beeld. 10% van de
  breedte eraf en hij is uit het bestand, wat schoner is dan een vulling
  over een scheve plaat heen leggen.
- **Meet leesbaarheid op het bestand en niet op het scherm.** Het kenteken
  van de 2CV was op ware grootte een veeg van 34 px breed. Op acht keer
  vergroot las je er `1052` in, en het bestand staat rechtstreeks op
  `/fotos/<naam>.webp`. Dus overschrijven.

**Een gezicht gaat anders dicht dan een nummer, en die twee zijn niet
uitwisselbaar.**

Cijfers en documenten, dus een kenteken, de NIE-brief, een serienummer,
een QR-code of een streepjescode, gaan dicht met een effen vlak. Niet
verkleinen en nooit blurren. Bijsnijden mag, maar alleen als het hele
object eraf kan. De reden: zo'n veld heeft een klein alfabet en een vast
formaat, dus uit een restje vorm valt de rest te raden.

Een gezicht gaat dicht met een mozaïek dat daarna pas verzacht wordt:

1. het vak met `Image.BOX` terugbrengen tot ongeveer negen blokken over
   de breedte van het vak, zodat elk blok het echte gemiddelde van zijn
   gebied is;
2. met `NEAREST` terug naar het oorspronkelijke formaat;
3. pas dan een gaussiaanse verzachting met straal ongeveer de halve
   blokbreedte, dus vakbreedte / 9 / 2, alleen om de blokranden weg te
   halen.

**Stap 1 gooit de informatie weg. Een gaussiaanse blur alleen smeert hem
uit en laat hem er dus in zitten.** Dat is de zwakke variant, en het is
dezelfde reden waarom hierboven bij het kenteken "geen blur" staat.

Verder bij een gezicht:

- **Door een ovaal masker over het hele hoofd, niet door een rechthoek.**
  Een vierkant blok ziet eruit als een storing, een ovaal als een keuze.
- **Met een zachte rand op dat masker.** Die rand loopt over haar en
  achtergrond, nooit over trekken.
- **Controleren met eigen ogen**, op ware grootte en op de kleinste
  variant die wordt uitgeleverd. Een meting zegt hier niets, kijken wel.
- **Het onbewerkte bestand komt de repo niet in**, ook niet onder een
  andere naam.

Waarom dat verschil: bij een gezicht kost een effen vlak de hele foto, en
uit een gemiddelde valt niets te raden. Bij een nummer kost een effen
vlak niets, en valt er wel wat te raden.

**Schrijf die getallen niet over als vaste waarden voor elke foto.**
Negen blokken en straal 11,4 golden voor een vak van 206 px breed, op de
omslag van hoofdstuk 11. Bij een ander formaat volgen ze uit de formule
hierboven.

**Wordt een foto afgekeurd of bewerkt om iets wat erop staat, zoek
datzelfde ding dan op alle andere foto's uit die set voordat je verder
gaat.** Een kenteken, een kassabon, een etiket met een serienummer of een
lijstje met een gezicht staat zelden maar op één foto. Dat ene ding is een
eigenschap van de plek, niet van de foto.

Dat is drie keer misgegaan voordat het hier stond: de kassabon op de
Carrefour-foto, het etiket op de Starlink-doos, en op 8 december de
lijstjes op de kast. Die laatste waren de reden dat `prive spullen` eruit
ging, en stonden daarna gewoon op `rotzooi` uit dezelfde set, waar ze pas
bij de tweede ronde opvielen.

Dat die breedte nu op 1300 en 1600 ligt is een ontwerpkeuze, geen slot:
het bestand in `public/fotos/` staat rechtstreeks op `/fotos/<naam>.webp`
en is te downloaden, niet alleen te bekijken. Wil je weten wat er echt
uitgeleverd wordt, kijk dan naar wat `grade.py` wegschrijft en niet naar
de `widths` in een `<Image>`-tag: Astro schaalt nooit op, dus het
bronbestand is altijd het plafond.

Alle beelden gaan eerst door `scripts/grade.py`. Twee profielen:

- **NL** koel, grijs, ontladen. Voor Nederland.
- **ES** warm, stoffig, goud. Voor Spanje.

Dat is opzet: het merk warmt op naarmate het verhaal naar het zuiden gaat. Nooit een ongegradeerde foto in `public/fotos/` zetten, en nooit een extra filter over de grade heen.

Astro maakt zelf de responsive varianten. Gebruik altijd `<Image>` uit `astro:assets`, nooit een kale `<img>` voor content.

## Deelplaatjes

Posts voor Instagram, WhatsApp en Facebook zijn **altijd 1080x1350**. Nooit liggend: Instagram snijdt dan de zijkanten weg en de tekst valt eraf.

De enige uitzondering is de **og:image**, het plaatje dat automatisch bij een gedeelde link verschijnt. Die is 1200x630. `scripts/og.py` maakt ze van de hoofdfoto van een verhaal; `scripts/og-gastenboek.py` maakt die van het gastenboek bij elke build opnieuw, zodat de aftelling erop klopt.

Tekst blijft altijd binnen **13,5% marge boven en onder**. Dan blijft een vierkante uitsnede ook leesbaar.

### Carrousels

**Een carrousel neemt de verhouding van de eerste slide over.** Die is
1080x1350, dus elke volgende slide moet dat ook zijn. Lever je er een
vierkante of liggende bij, dan snijdt Instagram hem er alsnog naar toe
en bepaalt hij zelf wat eraf valt.

**Past het onderwerp van een volgende slide niet in die uitsnede, dan
vullen we aan met het crème van het tekstblok** (`#F3ECDE`, dezelfde
kleur als slide 1). Niet strakker snijden. **Nooit een logo, een gezicht
of tekst aansnijden om een verhouding te halen** — dan is het beeld zijn
onderwerp kwijt en heeft de slide geen werk meer te doen.

Dat crème is bovendien geen noodverband: slide 1 heeft dezelfde kleur
onder de foto, dus de twee staan in de feed op één ondergrond in plaats
van naast elkaar als losse plaatjes.

`scripts/carrousel.py` doet dit. Hij snijdt alleen van de breedte af,
nooit van de hoogte, en hij heeft een harde ondergrens: de breedte
waarop de foto het doek precies vult. Vraag je om minder, dan blijft hij
op die grens staan, want daaronder snijd je inhoud weg én hou je crème
over. Een staande foto laat hij met rust en zegt hij "niets afgesneden".

Gemeten aan het Kruidvat-tasje van hoofdstuk 07: een rechtstreekse
4:5-uitsnede houdt 60% van de breedte over terwijl de logobalk er 75%
van beslaat. De eerste poging hakte de t van Kruidvat eraf, precies het
woord waar die slide om draait. Vierkant uitsnijden en aanvullen met 135
px crème boven en onder houdt het logo heel en de tas groot.

**Beide deelplaatjes komen uit de scripts in deze repo**, ook als er al
een kant-en-klaar bestand klaarstaat: `scripts/og.py` voor de og:image en
`scripts/citaatplaatje.py` voor het socialbeeld. Buiten de repo om gemaakte
plaatjes wijken af van de huisstijl.

Wil een verhaal een andere og:image dan die van de hoofdfoto, zet dan
`deelplaatje: spaanse-grens.jpg` in de frontmatter. Staat er een
gegradeerde foto met die naam in `public/fotos/`, dan maakt `og.py` hem
er vanzelf bij; staat die er niet, dan laat het script het bestand met
rust, want dan is het met de hand gemaakt.

### Waar de deelplaatjes terechtkomen

**Bij de foto's van dat verhaal, niet in één verzamelmap.** Dus
`~/Downloads/verhaal-2-november/el-mundo-instagram.jpg`, naast de
bronfoto's en het md-bestand waar je die week toch al in werkt. Dat
geldt voor `citaatplaatje.py`, voor de meetvakken van `contrast.py` en
voor `carrousel.py`.

`~/Downloads/citaat/` is het archief van alles van vóór 3 november
2026. Daar wordt niets meer bij geschreven en er is niets uit
weggehaald; het stond daar met tweeëntwintig bestanden door elkaar en
dat was precies het probleem.

De twee scripts leiden die map op hun eigen manier af, en allebei uit
iets dat er toch al stond:

- **`carrousel.py` schrijft naast `BRON`.** Dat pad wijst al in de map
  van het verhaal, dus er valt niets af te leiden en niets uit de pas
  te lopen.
- **`citaatplaatje.py` leidt hem af uit `LABEL`.** "2 NOVEMBER 2026"
  wordt `~/Downloads/verhaal-2-november`. Die datum typ je per verhaal
  toch in, dus er is geen tweede plek die mee moet veranderen.
  `contrast.py` vraagt die map op via `uitmap()` en rekent hem niet
  zelf nog eens uit.

**Klopt de afleiding niet, dan stopt het script**, met de naam van de
map die het zocht. Het maakt die map niet aan: dan zou het plaatje
ergens belanden waar je het niet zoekt. Heet de map anders dan
`verhaal-<dag>-<maand>`, zet dan `MAP` bovenin het instellingenblok met
de hand.

**De onderregel van het deelplaatje is een verplicht veld bij elk
verhaal.** Hij staat als `ONDER` in het instellingenblok van
`citaatplaatje.py` en hoort uit de briefing te komen, net als de titel
en de foto. Ontbreekt hij, zeg dat dan en vraag erom; verzin er geen
stilletjes bij. Dat is één keer misgegaan bij hoofdstuk 06, waar een
zelfbedachte regel achteraf vervangen moest worden.

`scripts/citaatplaatje.py` maakt de citaatplaatjes. Alle instellingen
staan in één blok bovenin: foto, label, titel, onderregel, URL en
bestandsnaam. Het
merkteken en de onderste regel worden vastgezet op een deel van de
hoogte, dus je stuurt zelf wat er in de vierkante uitsnede overeind
blijft. De aftelling wordt berekend uit `vertrek`, nooit ingetypt.

**Een foto die al los op social media is geplaatst wordt geen deelplaatje
meer.** Hij is als deelbeeld op: wie hem daar zonder link voorbij zag
scrollen herkent hem, en dan doet het plaatje bij de gedeelde link geen
werk meer. In het verhaal zelf mag hij gewoon staan.

**Contrast meet je nooit op een beeld waar tekst op staat.** Dat gebeurde
twee keer met een verkeerde conclusie: één keer door te meten op het
opgeslagen plaatje, één keer door te meten op een "lege" achtergrond
waarin het merkteken, de onderregel en de URL nog werden getekend.

Werkwijze: draai `scripts/contrast.py` na `citaatplaatje.py`. Die tekent
zelf geen enkele letter en kan de fout dus niet maken. Hij zet de drie
meetgebieden als losse uitsnedes in dezelfde verhaalmap als het plaatje:
bekijk die met eigen ogen voordat je een cijfer gelooft. Zie je een letter, dan is de
meting ongeldig. Hij meet het zwakste stukje van een regel en niet het
gemiddelde, want een enkel woord boven een fel raam verdwijnt terwijl de
rest donker genoeg is.

Als een meting je tot de conclusie brengt dat een foto onbruikbaar is,
controleer dan eerst de meting. Twee keer bleek de meting fout en de
foto goed.

**Het deelplaatje is vanaf Spanje licht en zonnig:** de foto op volle
kleur bovenaan, de tekst gecentreerd op crème eronder. Dat de feed er
anders uitziet dan vóór september is geen fout, dat is het nieuwe
hoofdstuk. `SJABLOON` bovenin `citaatplaatje.py` staat op `licht`;
`donker` is het oude ontwerp met de tekst over de foto.

**Tekst nooit links uitlijnen en nooit over de foto.** Het raster van
Instagram snijdt vierkant, en dan valt er tekst af: bij links uitlijnen
viel de D van *Donde* eraf. Gecentreerd verliest links en rechts evenveel
en blijft heel. **Houd de tekst binnen 90% van de hoogte**, want daar
eindigt de midden-uitsnede.

**Kies een foto met kleur, niet met een donkere helft.** Het sjabloon
hoeft hem niet meer te verduisteren, want de tekst raakt hem niet.

Maatvoering van het lichte sjabloon:

| | |
|---|---|
| foto | 744 px van 1350, tot 55,1% |
| tekst | gecentreerd, eindigt op 88,7% |
| merkteken | inkt `#17140F` — niet terracotta, anders plakt het aan de datum |
| datum | terracotta `#A4441F` |
| kop | inkt `#17140F` |
| onderregel | zacht `#4A4135` |
| url | diep `#8C3A1B` |

Gemeten: 15,62 · 5,22 · 15,62 · 8,51 · 6,53.

**Het is krap.** Tussen de foto en het merkteken zit 10 px. De vijf
regels vullen de 453 px die er tussen 744 en 88,7% overblijft bijna
helemaal, dus de tussenruimtes zijn kleiner dan op het donkere sjabloon.
Komt er een derde titelregel bij, dan valt de build om met de melding dat
de foto korter moet. Verschuif liever de foto dan de ondergrens van 90%.

**Goud kan niet op crème**, 1,72:1. Het accent is daar terracotta
`#A4441F`; de gewone `#B0573A` haalt 4,18 en is te krap voor kleine
tekst. `contrast.py` zet die twee als waarschuwing onder de meting.

**Het label staat altijd in zand, niet in terracotta.** Terracotta is de
eyebrow-kleur op papier, maar op een foto zakt hij weg zodra er iets
lichts achter zit. Gemeten over vier plaatjes, zwakste stukje:

| Plaatje | terracotta | zand |
|---|---|---|
| De laatste keer | 2,41 | 7,09 |
| Yamas | 1,73 | 5,10 |
| Wat een pech | 2,86 | 8,41 |
| De laatste loodjes | 2,05 | 6,02 |

Terracotta blijft overal onder de 3:1, zand haalt overal ruim de 5. Zand
past bovendien bij de URL-regel onderin. Meet bij een nieuwe foto opnieuw
en houd het label boven de 4:1.

**Het verloop krijgt geen extra demping in de middenband.** Dat is
overwogen omdat de kop daar in het lichtste deel van het verloop staat,
maar de kop haalt over dezelfde vier plaatjes 6,63 · 5,42 · 5,88 · 5,39,
allemaal ruim boven de 4:1. Een demping van 95 tilde dat naar 8,60 · 7,75
· 9,29 · 7,71 en maakte alle vier de foto's zichtbaar vlakker, vooral de
groenen. Niet doen dus, tenzij een nieuwe foto de kop wel onder de 4
drukt; meet dat eerst.

## Regels die niet gebroken worden

**Kleur.** Inkt `#141412`, papier `#F5F1E8`, terracotta `#B0573A`, bos `#2C4739`, zand `#D9C6A5`, goud `#DFAF4A`. Ongeveer 60% papier, 25% inkt, 8% terracotta, 5% zand, 2% goud. **Goud is uitsluitend het NU-punt.** Zie je het vaker dan één keer per scherm, dan is het fout.

**De apostrof in samentrekkingen.** Smartypants ziet de apostrof aan het
begin van `'s avonds` en denkt dat er een citaat opent: het maakt er
U+2018 van, het openende enkele aanhalingsteken. Binnen een woord gaat
het wel goed, vandaar dat `zo'n` klopt en `'s avonds` niet. Het stond op
elf plekken in zeven verhalen fout.

Niet met de hand corrigeren in de markdown, want dan is het de volgende
zondag terug. `src/lib/apostrof.mjs` draait als rehype-plugin ná
smartypants en zet alleen dit geval om: **U+2018 gevolgd door s, t, n, k
of m en daarna een spatie of koppelteken.** Een echt openend
aanhalingsteken wordt nooit zo gevolgd, dus `hij zei 'dat is mooi'`
blijft heel. Getest, inclusief dat laatste.

Smartypants blijft dus gewoon aan; de rest van de typografie klopt.
`npm run controle` bewaakt het.

**Typografie.** Instrument Serif voor koppen, regelafstand onder 1, altijd zinsvorm en nooit kapitalen. Instrument Sans voor lopende tekst, regelafstand 1.7, maximaal 44ch breed. JetBrains Mono voor alle data en labels, altijd kapitalen, `letter-spacing: .15em`, nooit groter dan 12px. Cursief is alleen voor quotes.

**Vorm.** Hoekradius 0 tot 4px, niets pil-vormig. Randen zijn haarlijnen, schaduwen bestaan niet. Geen enkele sectie krijgt twee even brede kolommen: gebruik de bestaande `.g-intro`, `.g-nu`, `.g-bus`, `.g-gb` verhoudingen of maak een nieuwe ongelijke. Wissel het verticale ritme af met `.sec`, `.sec-ruim` en `.sec-krap`. Diepte komt van fotografie, achtergrondtinten en witruimte, nooit van een verloop.

**Toon.** Nederlands, Haags, nuchter, droog. Woorden mogen wegvallen, het mag plat. Me en mijn wisselen af: terloops "me vader", op zware momenten "mijn vader". Niet gladstrijken en niet corrigeren.

**Getallen blijven cijfers.** Schrijf 100 km/u en niet honderd kilometer
per uur, 200 km en niet tweehonderd kilometer, 1250 km en niet
twaalfhonderdvijftig. Alleen uitschrijven als het echt beter leest in een
lopende zin.

**"Vroegah" is de Haagse schrijfwijze van vroeger en blijft staan, net als "rustaghhh".** Dit soort klankschrijfwijzen zijn geen typefouten en worden nooit gecorrigeerd. Twijfel je of iets een verschrijving is of de spreektaal: laat het staan en vraag het.

Verboden woorden: ontdek, discover, learn more, get started, stap voor stap, steen voor steen, authentiek, transformatie, journey, mindset, reis als metafoor, en alles met een uitroepteken.

Wesley is een Hagenees en communiceert zo. **Den Haag gebruiken bij afkomst en identiteit**: de hero, Mijn verhaal, de routelijn, de footer. Dat verandert nooit, waar hij ook woont.

**De feitelijke locatie verhuist mee.** Die staat bij een datum: korte berichten, verhalen, locatiebadges, het NU-blok. Monster tot 12 september 2026, Hoeven tot de 20e, Tournus op de 20e, en sinds 21 september 2026 **Alfaz del Pi**. Daar woont hij nu. Werk bij elke verhuizing de locatie in het NU-blok bij.

Verhalen van vóór een verhuizing houden hun eigen locatie; die bevriezen, net als de rest van een verhaal. Alleen wat de huidige stand beschrijft gaat mee. Nooit Westland gebruiken.

**Over zijn ouders.** Zijn vader Leo en zijn moeder zijn overleden, zijn oude hond Bo ook. Daar wordt over geschreven zoals hij erover praat: gewoon, tussen de dagelijkse dingen door. Geen kader, geen zwart-witfilter, geen plechtige typografie, nooit als opener en nooit als verkoopargument. Dit gaat over vooruit kijken, niet over verdriet. Schrijf er nooit omheen, maar maak er ook nooit een verhaal op zich van.

**Geen verzonnen content.** Nooit volgersaantallen, kosten, aantallen bekeken finca's, testimonials of data verzinnen. Bestaat het nog niet, bouw het dan niet. Lege modules maken deze site kapot.

**Mowgli** heet Mowgli in koppen en Mo in bijschriften.

## Gastenboek en tips

Het enige dynamische deel van de site. De berichten staan **niet** in de repo maar op de server, naast `public_html`:

```
/home/cm32678/domains/wesleyvaders.nl/gastenboek-data/
```

Dat pad wordt in `gastenboek-pad.php` afgeleid van het eindpunt zelf, dus er staat nergens een accountnaam in. Buiten `public_html`, want de FTP-deploy gooit alles weg wat niet in `dist/` zit.

**Tot 27 augustus 2026 stond het in `/home/cm32678/gastenboek-data/`, buiten de domeinmap. Daar kwam je in DirectAdmin niet bij, en dat is precies waarom het verhuisd is.** Die oude map is geen terugvaloptie meer; het script kijkt er niet meer naar. Kopieer je daar ooit uit, dan krijg je of niets, of een stand van vóór die verhuizing die er compleet uitziet en maanden oud is. Welke map er echt gebruikt wordt staat onderaan de beheerpagina.

Vier bestanden horen daar: `berichten.json`, `ips.json` (de rem per IP, alleen hashes), `token.txt` (jouw wachtwoord voor `/beheer/`, mag een zin zijn die je onthoudt) en `geheim.txt` (ondertekent het tijdstempel van het formulier).

**`berichten.json` bevat alle bronnen door elkaar**, dus zowel het gastenboek als de reacties onder de verhalen en de tips. Een telling die op het aantal gastenboekberichten uitkomt is dus onvolledig. Op 7 november 2026: **105 berichten in totaal, waarvan 47 met bron `gastenboek`** en 58 reacties verdeeld over vijftien verhalen. Wil je weten hoe de verdeling nu is, vraag dan `?tellen=1` op het eindpunt; dat geeft het aantal per bron.

Bij een back-up: `berichten.json` is het enige dat niet opnieuw te maken is. `token.txt` en `geheim.txt` zijn wachtwoorden en horen niet in een gewone back-upmap; die maak je desnoods opnieuw aan.

Elk bericht heeft een **bron**: `gastenboek`, `route:03-dune-du-pilat` voor een tip bij een etappe, of `verhaal:2026-09-05-de-laatste-zaterdagnacht` voor een reactie onder een verhaal. Berichten zonder bron tellen als gastenboek. De filters zijn voor alle drie gelijk: honeypot, minstens vier seconden tussen laden en versturen, geen links, maximaal 3000 tekens. Dat was 1200, maar dit is een
afscheidsgastenboek en daar hoort een lange brief bij: het eerste echt
lange bericht liep vast op 2334 tekens en de schrijver kon er niets mee.
Wie vastloopt schrijft je dat meestal niet, die klikt weg. De rem per IP verschilt en elk soort heeft een eigen teller: drie gastenboekberichten per uur, tien tips en tien reacties. Zo eet een reactie onder een verhaal je tips voor de route niet op.

`?tellen=1` op het eindpunt geeft het aantal per bron. Dat gebruikt de verhalenpagina bij de build om bij elk verhaal het aantal reacties te tonen. Lukt dat niet, dan komt er simpelweg geen teller.

Beheren gaat via **`/beheer/`**: inloggen met het token, dan lezen, aanpassen en weggooien, met een filter per bron. Nooit handmatig in `berichten.json` rommelen als het via die pagina kan.

**Het dubbele bericht van Nel onder `2026-09-09-planten-weg` blijft
bewust staan. Geen openstaand punt.**

**Op de homepage staan alleen de zes nieuwste berichten**, via
`<Gastenboek toon={6} />`. Op `/gastenboek/` staan ze allemaal, in
stappen van tien met een knop eronder. Zonder die grens werd dat blok
het zwaartepunt van de homepage: 46 berichten in hun geheel, waarvan
eentje van tien alinea's, en dan scrol je minutenlang langs
afscheidsberichten voordat je bij de verhalen bent. De homepage gaat
over de reis, het gastenboek blijft het gastenboek.

Op de homepage staat onder die zes geen "Laat meer zien" maar de link
naar `/gastenboek/`. Het getal daarin is het **totaal**, niet zes;
`zetAantal()` vult alle `[data-uit-aantal]` met wat de server teruggeeft.

De lijst staat daar in `columns: 2` en niet in een raster. In een raster
bepaalt het langste bericht de hoogte van zijn hele rij, en met zes
berichten die enorm in lengte verschillen stond er naast elke lange
brief een gat. De versprongen even-berichten horen bij dat raster en
staan in de kolommen uit, anders schuift een kader tegen zijn buurman.

**Op de homepage worden lange berichten afgekapt op twaalf regels**, met
`-webkit-line-clamp`. Minder berichten tonen lost dit niet op: dan hangt
de hoogte van de pagina ervan af wie er toevallig als laatste schreef.
Eén brief van tien alinea's bepaalt anders het hele blok.

Geen `max-height` met een verloop eroverheen: line-clamp kapt af op een
regelgrens met een beletselteken, in plaats van halverwege een woord of
achter een waas. Dat scheelt ook contrast meten over leesbare tekst.

**De link "Lees verder" staat standaard bij elk bericht; het script
haalt hem weg waar niets is afgekapt.** Of er echt afgekapt is weet
alleen de browser, dus `haalWegWaarHeel()` vergelijkt `scrollHeight` met
`clientHeight`. De link wijst naar `/gastenboek/`, waar het hele bericht
staat; er is geen uitklapper in de pagina.

**Dat is met opzet die kant op.** *Als een scriptje iets toevoegt dat
nodig is om de inhoud te kunnen lezen, hoort het er standaard te staan en
moet het script het juist weghalen. Niet andersom.* Zette het scriptje de
link erbij en faalde het, dan stond de tekst wél afgekapt maar kon niemand
verder lezen. Nu is de slechtste uitkomst een overbodige link onder een
kort bericht.

Gemeten na invoering, met 46 berichten in het gastenboek:

| | berichten | afgekapt | de lijst |
|---|---|---|---|
| homepage 1440 | 6 | 2 | 1.057px |
| homepage 390 | 6 | 3 | 2.012px |
| /gastenboek/ | 10 | 0 | ongewijzigd |

## Vindbaarheid op zijn eigen naam

Op "wesley vaders" hoort hij bovenaan te staan, en daar concurreert hij
met anderen met een vergelijkbare naam. Twee dingen dragen dat:

**De Person-schema in `Base.astro`, op elke pagina.** `sameAs` bevat de
vier socialprofielen; dat is het sterkste signaal om een persoon te
onderscheiden. Haal daar niets uit.

burovaders.nl staat in `worksFor` en **niet** in `sameAs`. Dat laatste is
voor andere profielen van dezelfde persoon, niet voor een bedrijf.

**Zijn volledige naam staat in de lopende tekst van `/mijn-verhaal/`**,
in de eerste zin van hoofdstuk 01. Daarvoor stond hij alleen in de
`<title>` en in het merkteken in de nav en de footer, en dat telt niet
als tekst op de pagina. De h1 daar heet "Waarom ik dit doe" en dat blijft
zo; de naam hoort in de zin eronder.

## Analytics

Staat aan, GA4 met meet-id `G-7Q2453G8J1`. Ingesteld in `src/data/site.js`.

GA4 zet cookies, dus draait het via **Consent Mode v2**: alles staat standaard op `denied` en gaat pas naar `granted` als de bezoeker in de balk op Prima klikt. De keuze staat in `localStorage` onder `wv-consent`. Zonder toestemming stuurt GA4 alleen geanonimiseerde pings zonder cookies.

De cookiebalk (`src/components/Cookiebanner.astro`) verschijnt pas na 1,2 seconde, is een smalle balk onderin en nooit een popup over de hero. Tekst en knoplabels staan in `site.js`.

Stap je ooit over naar `cloudflare`, `plausible` of `umami`, dan verdwijnt de balk automatisch, want die zijn cookieloos.

## Nav en kapotte links

`src/data/site.js` heeft `navAlles` met een `klaar`-vlag per item. Alleen items met `klaar: true` verschijnen in de navigatie en de footer. **Bouw je een nieuwe pagina, zet dan pas daarna de vlag om.** Zo staan er nooit links naar pagina's die nog niet bestaan.

Nu klaar: Mijn verhaal, Het avontuur, Verhalen, Gastenboek, Privacy, Cookies, Contact.
Nog niet: Afleveringen, Spanje.

`/beheer/` staat bewust niet in de navigatie; die is alleen voor Wesley en staat op noindex.

**`/hierennu/` bestaat niet meer, sinds 18 oktober 2026.** De losse korte
berichten kwamen er niet meer van en de wekelijkse verhalen doen dat werk
nu. De pagina's, de collectie en het schema zijn weg; de zeven berichten
staan in `bewaard/hierennu-zeven-berichten.md` en de URL gaat met een 301
naar `/verhalen/`, ook de genummerde pagina's.

Daarmee is `navExtra` leeg. Dat is geen fout: Nav en Footer slaan de
lijst dan gewoon over. Komt er ooit weer een pagina bij die niet in de
hoofdnavigatie hoort, dan zet je hem daar terug.

**`/route/` bestaat niet meer, sinds 1 oktober 2026.** Die pagina
beschreef de mooie weg langs Mont-Saint-Michel en de Bardenas, en die is
er niet van gekomen: de bus ging over de snelweg. De pagina, de kaart,
de etappelijst en `src/data/route.js` zijn weg; de tekst staat in
`bewaard/route-zeven-etappes.md` en de URL gaat met een 301 naar
`/verhalen/`, want hij stond in de sitemap en is gedeeld.

De gastenboekberichten met bron `route:<etappe>` zijn blijven staan. Dat
kan veilig: `/beheer/` zet een bron om in leesbare tekst en bouwt er geen
link van, en `geldige_bron()` in `gastenboek.php` toetst met een regex en
niet tegen een lijst etappes. Ze blijven dus te lezen en te filteren.

**De routelijn in de hero is iets anders en blijft.** Die loopt van
Monster via Hoeven naar Alfaz del Pi en komt uit `afstand` in `site.js`.

## Juridische pagina's

`privacy-policy.astro` en `cookies.astro` zijn geschreven op de huidige situatie: GA4 met Consent Mode, hosting bij CloudMonsters, Bunny CDN, zelf gehoste lettertypen, de YouTube-speler die pas na een klik laadt, en drie formulieren die naam en bericht openbaar op de site zetten (het gastenboek, de tips per etappe en de reacties onder een verhaal). **Verandert een van die dingen, dan moeten deze pagina's mee.** Vooral bij het insluiten van nog iets van een ander platform, want dan komen er cookies van derden bij en moet de cookietabel worden aangevuld.

Het e-mailadres staat in `site.js` onder `contact.email`.

## Caching

`public/.htaccess` zet beeld, CSS en JS op een jaar: die hebben een hash
in hun naam, dus een nieuwe versie is een nieuwe URL.

**HTML en `versie.txt` staan op `no-cache`.** Dat betekent niet "niet
bewaren" maar "altijd even navragen": de browser houdt de kopie en krijgt
een 304 terug als er niets veranderd is. Geen verouderde pagina's, en
nauwelijks trager, want bij een 304 komt er geen inhoud overheen.

Dat is er niet voor niets. HTML stond op tien minuten, en `versie.txt`
had helemaal geen regel — en zonder regel mag een cache zelf een
houdbaarheid verzinnen. Gevolg: na een deploy stond de oude homepage er
nog, en één keer beweerde `versie.txt` een oudere commit dan er
daadwerkelijk live stond. Juist dat bestand is de snelle waarheid over
wat er draait, dus dat mag nooit.

**Controleer na een wijziging hieraan de headers echt**, want er zit een
nginx-laag voor Apache (zichtbaar aan `x-accel-version`):

```bash
curl -sI https://wesleyvaders.nl/ | grep -i cache-control
```

## Redirects

De oude therapeutencontent van wesleyvaders.nl is verwijderd. Er is geen inhoudelijke tegenhanger, dus alle 58 oude URL's gaan met een 301 naar `https://burovaders.nl/`.

**Vier paden staan er bewust niet tussen: `/`, `/contact/`, `/cookies/` en `/privacy-policy/`.** Die bestonden op de oude site én bestaan op de nieuwe. Zou je ze doorsturen, dan worden de nieuwe pagina's onbereikbaar.

Voeg nooit een redirect toe voor een pad dat op deze site bestaat of gaat bestaan. Controleer bij twijfel tegen de pagina's in `src/pages/` en tegen `navAlles` in `site.js`.

## Wat er nog niet is

De finca, de verbouwing, before-after, het budget, de plattegrond, de afleveringen en het Spanje-dossier bestaan nog niet. De architectuur is erop voorbereid, maar bouw ze pas als er echte inhoud is.

## Deploy

**Publiceren gaat met de hand, met `npm run deploy`. Dat is de
werkwijze en geen noodoplossing.** Zie Handmatig deployen hieronder.

GitHub Actions (`.github/workflows/deploy.yml`) bouwt bij elke push naar
`main`, maar publiceert niets meer. Dat is dus een bouwcontrole: valt de build om of struikelt een guard in de
content, dan zie je dat daar. **Een rood kruis betekent daarom weer
iets**, en dat was de reden om het zo te doen: de uploadstap faalde bij
elke push en elke nacht, en die mislukte runs kwamen in de mailbox
terecht.

CloudMonsters heeft de beheerpoorten als beleid dichtgezet en whitelist
per IP. Het IP van Wesley's Mac staat erop, dat van een GitHub-runner
wisselt per run en kan er niet op. **Er loopt geen ticket en dit gaat
niet overwaaien**; hun eigen antwoord op geautomatiseerd deployen is een
eigen VPS met een self-hosted runner. Wat er nodig is om de uploadstap
ooit terug te zetten staat in de kop van `deploy.yml`; de drie secrets
`FTP_HOST`, `FTP_USER` en `FTP_PASSWORD` blijven in GitHub staan zodat
dat later niet opnieuw ingevoerd hoeft te worden.

**De nachtelijke herbouw op 04:00 UTC is weg, en definitief.** Die
bestond om de berekende datums vers te houden voor de deploy die
erachteraan kwam; zonder die deploy bouwde hij elke nacht dezelfde commit
opnieuw en faalde hij opnieuw.

Dat heeft één echt gevolg, en daar moet je bij een deploy aan denken. De
teller, de cijferstrook en het label op `og/gastenboek.jpg` worden bij de
build vastgelegd. In de browser worden de eerste twee bijgewerkt, maar
**een deelplaatje is een afbeelding en corrigeert zich niet**: op
`og/gastenboek.jpg` staat de stand van je laatste handmatige deploy. Het
wordt bij elke lokale build opnieuw getekend door `prebuild`, dus
`npm run build` gevolgd door `npm run deploy` zet hem goed. Wie op een
gedeelde link een aftelling van vorige week ziet staan, ziet dus geen
fout in de rekensom maar een deploy van vorige week.

**Het versiestempel hoort bij de build, niet bij het publiceren.**
`scripts/versiestempel.cjs` draait als `postbuild`, dus `npm run build`
levert altijd een complete `dist/` op, inclusief `versie.txt`, en het
maakt niet uit wie hem daarna uploadt of hoe. Dat is met schade geleerd:
het stempel hing aan de uploadstap van de workflow, en toen die eruit
ging leverde de build opeens een `dist/` zonder `versie.txt` op. Omdat de
deploy nooit verwijdert bleef het oude bestand op de server staan en
meldde dat dagen later nog een commit die er niet meer draaide.

**Gebruik de Git Deploy plugin in DirectAdmin niet meer.** Die schrijft naar dezelfde map en overschrijft dan wat je er net zelf hebt neergezet.

Het doelpad op de server is `/home/cm32678/domains/wesleyvaders.nl/public_html/`
en **niet** `/home/cm32678/public_html/`; dat tweede wijst naar een ander
domein en daar is al eens een andere site mee overschreven. Dat geldt
als je met SSH of rsync werkt. Via FTP bestaat geen van beide paden;
zie hieronder.

## Handmatig deployen

**Dit is sinds november 2026 de manier waarop de site live komt.** Niet
een omweg voor als Actions het laat liggen: Actions publiceert niet meer,
zie Deploy hierboven. Draait dit niet, dan verandert er niets aan de
site, hoeveel je ook pusht.

Het moet van de Mac van Wesley, of van een andere machine waarvan het IP
bij CloudMonsters op de whitelist staat. **De volgorde staat vast: eerst
kijken, dan deployen.**

```bash
npm run build
npm run deploy:kijken    # verbinden en controleren, schrijft niets
npm run deploy           # kijken en daarna uploaden
```

Die twee staan als npm-script in `package.json` en roepen
`scripts/deploy.cjs` aan met `kijken` of `uploaden`. `npm run deploy`
doet dezelfde drie controles nog een keer en begint pas aan de upload als
die alle drie slagen, dus je kunt hem niet per ongeluk overslaan.
`npm run deploy:kijken` is er om vooraf te kijken zonder dat er iets
geschreven wordt.

Inloggegevens in `~/.config/wesleyvaders/deploy.env` met rechten 600,
buiten de repo: `FTP_HOST`, `FTP_USER`, `FTP_PASSWORD`, dezelfde drie
als de GitHub-secrets. Het wachtwoord gaat nooit over de opdrachtregel.

**Draai altijd eerst `kijken`, en de eerste controle daarin is deze:
haal het `versie.txt` op dat in de doelmap ligt en vergelijk het byte
voor byte met wat `https://wesleyvaders.nl/versie.txt` teruggeeft.**

Dat is het hele punt. Je controleert niet of het pad er goed uitziet,
je bewijst dat die map en dat domein bij elkaar horen. Een pad kan er
kloppend uitzien en toch naar een ander domein wijzen; dat is vroeg in
dit project al een keer gebeurd en er is toen een andere site mee
overschreven. Een pad dat je herkent is geen bewijs. Twee identieke
`versie.txt`-regels wel, want die kunnen alleen gelijk zijn als de
webserver uitserveert wat jij daar ziet liggen.

Komen ze niet overeen, dan stopt het script. Niet doorduwen.

**Het FTP-account is gechroot in de `public_html` van dit domein.** De
login komt uit in `/`, en die `/` *is*
`/home/cm32678/domains/wesleyvaders.nl/public_html`. Daarom staat er
`server-dir: ./` in de workflow. Over FTP bestaat geen van beide
absolute paden:

```
/domains/wesleyvaders.nl/public_html   ->  550 Can't check for file existence
/public_html                           ->  550 Can't check for file existence
```

De waarschuwing hieronder over het juiste en het verkeerde absolute pad
gaat dus over SSH en rsync, niet over FTP. Via FTP kun je dit account
niet uit zijn eigen map krijgen; die chroot is strenger dan welke
controle je zelf ook inbouwt.

**Verbind op `theems.cloudmonsters.nl`, niet op `ftp.wesleyvaders.nl`.**
Het certificaat van de server staat alleen op die eerste naam:

```
Host: ftp.wesleyvaders.nl is not in the cert's altnames:
DNS:theems.cloudmonsters.nl
```

Op de juiste naam slaagt de verificatie wel, en dan kan de
certificaatcontrole aan blijven staan in plaats van uit. Beide namen
wijzen naar hetzelfde IP, 185.79.153.198.

`scripts/deploy.cjs` verbindt al op die naam en houdt de
certificaatcontrole dus aan. In de workflow speelt dit niet meer, want
daar staat geen uploadstap; komt die er ooit terug, dan hoort
`FTP_HOST` in GitHub Secrets ook op `theems.cloudmonsters.nl` te staan
en kan `security: loose` eruit.

**Het script verwijdert niets, alleen toevoegen en overschrijven.** Dat
is geen voorzichtigheid om de voorzichtigheid: in de doelmap staan
dingen die niet uit `dist/` komen, zoals `.well-known` voor de
certificaten en het toestandsbestand `.ftp-deploy-sync-state.json` van
de oude action. Een deploy die opruimt wat hij niet zelf heeft
neergezet, gooit die weg.

### Wat er in versie.txt staat

Eén regel: de commit-sha en het tijdstip van de build in ISO, UTC.

```
eb0d0acb1b5f07abe2df85fa17fc2d23193e14f8 2026-11-10T11:02:19Z
```

**Staat er `VUILE-WERKBOOM` achter, dan is de live site niet exact die
commit.** Er is dan gebouwd met wijzigingen die nog niet waren
ingediend, dus er zit in `dist/` iets dat in die commit niet te vinden
is. Dat mag: soms zet je even snel iets recht. Maar dan moet het stempel
het zeggen in plaats van een commit te noemen die het niet is. Tijdens de
build staat die waarschuwing ook in beeld, met de bestanden erbij.

`public/og/gastenboek.jpg` telt daarbij niet mee. Dat wordt door
`prebuild` bij elke build opnieuw getekend met de aftelling van die dag,
dus het wijkt van de commit af zodra je op een andere dag bouwt. Zou dat
meetellen, dan stond de markering er altijd en zei hij niets meer.

`GEEN-GIT` betekent dat er geen git beschikbaar was en de commit dus niet
vast te stellen; dan staat er `onbekende-commit` in plaats van een sha.

### versie.txt van buitenaf is geen bewijs

**Een `curl` van `https://wesleyvaders.nl/versie.txt` kan een verouderde
kopie teruggeven terwijl andere bestanden op diezelfde server wel
actueel zijn.** Dat is gebeurd op 25 oktober 2026 en opnieuw op
7 november.

Dat is gekmakend, want dit bestand is juist bedoeld als de snelle
waarheid over wat er draait, en het staat met opzet op `no-cache` in
`public/.htaccess`. Maar tussen jou en Apache zitten nog een
nginx-laag (zichtbaar aan `x-accel-version`) en een CDN, en één
tussenstation dat zich niet aan die header houdt is genoeg. Welk
antwoord je krijgt kan dan per netwerk en per moment verschillen: de
een ziet de nieuwe regel, de ander nog de oude.

Dus na een deploy:

- **Controleer de inhoud die daadwerkelijk veranderd is**, niet alleen
  het versienummer. Is de cijferstrook bijgewerkt, staat de nieuwe
  alinea erin, is die halte verdwenen. Dat zijn de pagina's waar het om
  gaat en daar is geen twijfel over mogelijk.
- **Vertrouw `versie.txt` alleen als je hem rechtstreeks van de server
  leest**, zoals `npm run deploy:kijken` doet: dat haalt hem over FTP op
  uit de map zelf en kijkt dus langs elke cache heen.

De vergelijking in dat script blijft overigens wel kloppen, juist omdat
hij beide kanten ophaalt: komt de HTTP-kant verouderd terug terwijl de
FTP-kant nieuw is, dan stopt hij, en dat is precies het gedrag dat je
wilt. Alleen moet je de uitslag dan lezen als "de cache loopt achter"
en niet als "de upload is mislukt".
