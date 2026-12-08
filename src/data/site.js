// Alles wat op meerdere plekken terugkomt staat hier.
// Eén plek aanpassen is genoeg. Dit is het bestand dat je het vaakst opent.

export const site = {
  naam: 'Wesley Vaders',
  serie: 'De Spaanse Droom',
  domein: 'https://wesleyvaders.nl',
  // Drie varianten: tot het vertrek, onderweg, en aangekomen. Welke
  // er staat rekent index.astro uit uit vertrek en aankomst; nooit met
  // de hand omzetten.
  omschrijving:
    'Ik vertrek naar Spanje en wil daar mijn droom uit laten komen. Hoe dat uitpakt, geen idee. Maar ik ga ervoor.',
  omschrijvingOnderweg:
    'Ik ben onderweg naar Spanje om daar mijn droom uit te laten komen. Hoe dat uitpakt, geen idee. Maar ik ga ervoor.',
  omschrijvingAangekomen:
    'Ik ben in Spanje om hier mijn droom uit te laten komen. Hoe dat uitpakt, geen idee. Maar ik ga ervoor.',
  slotzin: ['Alles komt goed.', 'Alles is al goed.']
};

// Analytics.
// ga4      = Google Analytics 4. Zet cookies, dus de banner verschijnt.
// cloudflare / plausible / umami = cookieloos, dan blijft de banner weg.
export const analytics = {
  aan: true,
  provider: 'ga4',
  ga4Id: 'G-7Q2453G8J1',
  token: '',
  domein: 'wesleyvaders.nl',
  umamiUrl: '',
  umamiId: ''
};

// Zet op false als je ooit naar een cookieloze provider overstapt.
export const cookiebanner = {
  aan: true,
  tekst: 'Ik meet met Google Analytics hoeveel mensen hier komen en wat ze lezen. Meer niet.',
  ja: 'Prima',
  nee: 'Liever niet'
};

// klaar: false = de pagina bestaat nog niet en wordt niet getoond.
// Zet op true zodra je hem gebouwd hebt. Zo geen kapotte links in de nav.
//
// /beheer/ staat hier bewust niet in, dat is alleen voor Wesley.
//
// /route/ bestaat niet meer. Die pagina beschreef de mooie weg langs
// Mont-Saint-Michel en de Bardenas, en die is er niet van gekomen; de
// bus is over de snelweg gegaan. De tekst staat in
// bewaard/route-zeven-etappes.md en de URL gaat met een 301 naar
// /verhalen/, want hij is gedeeld. De routelijn in de hero is iets
// anders en blijft.
export const navAlles = [
  { titel: 'Mijn verhaal', href: '/mijn-verhaal/', klaar: true },
  { titel: 'Afleveringen', href: '/afleveringen/', klaar: false },
  { titel: 'Verhalen', href: '/verhalen/', klaar: true },
  { titel: 'Spanje', href: '/spanje/', klaar: false },
  { titel: 'Gastenboek', href: '/gastenboek/', klaar: true }
];
export const nav = navAlles.filter(i => i.klaar);

// Pagina's die er wel zijn maar niet in de hoofdnavigatie horen. Ze
// staan onderaan het mobiele menu en in de footer, zodat ze niet
// alleen via een link in de tekst te vinden zijn.
//
// Leeg sinds /hierennu/ eruit is; Nav en Footer slaan de lijst dan over.
export const navExtra = [];

export const contact = {
  email: 'info@wesleyvaders.nl',
  plaats: 'Den Haag'
};

export const socials = [
  { naam: 'YouTube', omschrijving: 'De volledige afleveringen', actie: 'Abonneer', href: 'https://www.youtube.com/@wesleyvaders9102' },
  { naam: 'Instagram', omschrijving: "Foto's en dagelijkse dingen", actie: 'Volgen', href: 'https://www.instagram.com/wesleyvaders/' },
  { naam: 'TikTok', omschrijving: 'De korte dingen, tussendoor', actie: 'Volgen', href: 'https://www.tiktok.com/@wesleyvaders' },
  { naam: 'Facebook', omschrijving: 'Voor iedereen die daar zit', actie: 'Volgen', href: 'https://www.facebook.com/wesleyvaders' }
];

// De vertrekdatum naar Spanje. De aftelling in de hero en het
// gastenboek rekenen hiermee. Losstaand van de sleuteloverdracht
// van het huis, die is op 17 september.
export const vertrek = '2026-09-20';

// De dag dat hij in Alfaz del Pi aankomt. Zolang die leeg is telt de
// site de dagen ónderweg; staat hij ingevuld, dan telt hij de dagen in
// Spanje. Zonder dit veld zou de hero vanaf 21 september beweren dat hij
// al een dag in Spanje is terwijl hij dan in Frankrijk staat.
export const aankomst = '2026-09-21';

// Hoeveel kilometer er gereden is en hoeveel de hele rit telt. Voedt de
// stand van het gouden punt op de routelijn in de hero en de tweede
// cijferkolom. Werk gereden bij na elke etappe; bij aankomst zet je hem
// op totaal en staat het punt vanzelf op 100%.
export const afstand = {
  gereden: 1950,
  totaal: 1950,
  waar: 'Orxeta'   // het punt van nu, als label onder de lijn
};

// De cijferstrook op de homepage. Het eerste cijfer (dagen tot
// vertrek) rekent de site zelf uit; deze twee zijn met de hand.
// De cijferstrook. De eerste twee kolommen rekent index.astro zelf uit
// (de teller en de gereden kilometers); deze staat er met de hand bij.
// Cijfers die er met de hand bij staan. De eerste twee kolommen van de
// strook rekent index.astro zelf uit; wat hier staat komt erachteraan.
// Leeg is prima, dan toont de strook alleen die twee.
export const cijfers = [];

// Het NU-blok. Dit is het enige dat je echt vaak aanpast.
// {weken} wordt berekend uit vertrek, niet ingetypt. Zie src/lib/tijd.js.
// Let op: onder de veertien dagen levert {weken} zelf al "nog acht dagen".
// Schrijf er dus geen tweede "Nog" voor, anders staat er "Nog nog acht
// dagen" zodra de teller onder de veertien zakt.
// Het NU-blok hoort bij het nieuwste verhaal en schuift daarmee mee.
//
// `bij` is de bestandsnaam van dat verhaal, zonder .md. Klopt die niet
// meer met het nieuwste verhaal, dan valt de build om met de naam die
// er had moeten staan. Dat is met opzet: het blok bleef anders stil op
// 22 september staan terwijl er al een verhaal van 1 oktober stond, en
// in de browser valt zoiets niet op.
//
// De datumregel en de logboekregel NU worden uit dat verhaal afgeleid,
// uit `datum` en `locatie`. Die typ je hier dus niet.
export const nu = {
  bij: '2026-12-08-poco-a-poco',
  kop: 'Ik woon op de finca.',
  tekst:
    'Sinds 3 december slaap ik in Orxeta. Geen wateraansluiting en geen stroom die het houdt: flessen op het aanrecht, koud douchen, en licht uit een aggregaat. Mijn buurman gaat het zonnesysteem fixen en er komen twee zonneboilers van 80 en 100 liter. Poco a poco.',
  logboek: [
    ['Sinds', '21 september in Spanje'],
    ['Van mij', 'Bijna 10.000 m² in Orxeta, sinds 27 november'],
    ['Hier sinds', '3 december, de eerste nacht'],
    ['Eerst', 'Het zonnesysteem, daarna de twee zonneboilers']
  ]
};

// De route. Nieuwe halte toevoegen? Regel erbij en klaar.
// status: 'nu' geeft het gouden punt, 'komt' is een open cirkel, 'gehad' is gevuld.
// href is optioneel: staat er een pagina over die halte, dan wordt hij klikbaar.
export const route = [
  { wanneer: 'Monster', titel: 'Inpakken', tekst: 'Kasten gesloopt, drie ritten naar de stort, de rest weggegeven.', status: 'gehad' },
  { wanneer: 'Hoeven', titel: 'Tussenstop', tekst: 'Huis overgedragen, bus vol. Hier wachtte ik zondag af.', status: 'gehad' },
  { wanneer: '20 september', titel: 'Prio 1', tekst: 'In één rechte lijn naar Spanje, over de snelweg. De mooie route is er niet van gekomen.', status: 'gehad' },
  { wanneer: '21 september', titel: 'Alfaz del Pi', tekst: 'Aangekomen bij Pat en Sori. Tijdelijk onderdak, en van hieruit gezocht.', status: 'gehad' },
  // Eén halte voor dit huis, en de datum is die van de verhuizing, niet
  // die van de akte. Elke halte hier is een plek waar hij is aangekomen;
  // Alfaz del Pi draagt ook de dag dat hij er aankwam en niet elke
  // mijlpaal daarna. De akte staat in de regel zelf en heeft hoofdstuk 11.
  //
  // Wat nog moet gebeuren hoort niet hier maar in het NU-blok, het enige
  // blok dat ontworpen is om te verlopen. Deze zin liep al twee keer
  // achter toen hij een belofte bevatte ('voor de kerst', daarna 'de
  // volgende stap'); hou hem bij wat er gebeurd is.
  { wanneer: '3 december', titel: 'De finca', tekst: 'Op 27 november getekend, op 3 december de eerste nacht. Bijna 10.000 m² in Orxeta, een rood huisje en een ruïne.', status: 'nu' }
];

// De drie stappen. Het gouden puntje hangt aan nu: true, dus die vlag
// schuift mee. Vertrekken is gehad sinds 20 september 2026, zoeken sinds
// 27 november 2026, de dag dat de akte van de finca getekend werd.
export const stappen = [
  { n: '01 / Gehad', titel: 'Vertrekken', tekst: 'Het huis uit, de bus vol, en in twee dagen naar het zuiden.', gehad: true },
  { n: '02 / Gehad', titel: 'Zoeken', tekst: 'De juiste streek, de juiste plek, en uiteindelijk een finca.', gehad: true },
  { n: '03 / Nu', titel: 'Bouwen', tekst: 'Van een Spaans huis iets maken wat echt van mij is.', nu: true }
];

