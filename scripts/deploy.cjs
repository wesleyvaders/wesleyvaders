/**
 * FTPS-deploy van wesleyvaders.nl. Dit is de manier waarop de site live
 * komt; GitHub Actions bouwt alleen en publiceert niet meer. Zie de kop
 * van .github/workflows/deploy.yml en het kopje Deploy in CLAUDE.md.
 *
 * Draaien moet van een machine waarvan het IP bij CloudMonsters op de
 * whitelist staat. Die whitelist is beleid en geen storing: het IP van
 * een GitHub-runner wisselt per run en komt er dus niet op.
 *
 * Zelfde bibliotheek en instellingen als SamKirkland/FTP-Deploy-Action,
 * die hier eerder het werk deed: basic-ftp, expliciete FTPS op poort 21,
 * dezelfde exclude-lijst.
 *
 * VERWIJDERT NIETS. Alleen toevoegen en overschrijven. In de doelmap
 * staan dingen die niet uit dist/ komen, zoals .well-known voor de
 * certificaten en het oude .ftp-deploy-sync-state.json.
 *
 * Inloggegevens in ~/.config/wesleyvaders/deploy.env, rechten 600,
 * buiten de repo. Drie regels: FTP_HOST, FTP_USER, FTP_PASSWORD.
 * Het wachtwoord gaat nooit over de opdrachtregel.
 *
 *   npm run build
 *   npm run deploy:kijken   verbinden en controleren, schrijft niets
 *   npm run deploy          idem, en daarna pas uploaden
 *
 * Die twee npm-scripts zijn de manier om dit te draaien; ze roepen dit
 * bestand aan met `kijken` of `uploaden`.
 *
 * Draai altijd eerst `kijken`. Die bewijst dat je in de goede map zit
 * door het versie.txt dat daar ligt te vergelijken met wat de site
 * teruggeeft; zie de uitleg in CLAUDE.md.
 *
 * Verbind op theems.cloudmonsters.nl en niet op ftp.wesleyvaders.nl:
 * het certificaat staat op die eerste naam, en dan kan de controle
 * erop aan blijven staan.
 */
const ftp = require('basic-ftp');
const fs = require('fs');
const path = require('path');
const https = require('https');


const REPO = path.join(__dirname, '..');
const LOKAAL = path.join(REPO, 'dist');
// Het FTP-account is gechroot in public_html van dit domein: zijn '/'
// IS /home/cm32678/domains/wesleyvaders.nl/public_html. Vandaar ook
// server-dir: ./ in de workflow. Het absolute pad bestaat over FTP niet.
const DOEL = '';   // de wortel van de FTP-login
const DOEL_ECHT = '/home/cm32678/domains/wesleyvaders.nl/public_html';
const ENV = path.join(process.env.HOME, '.config/wesleyvaders/deploy.env');

// Zelfde lijst als in deploy.yml
const OVERSLAAN = (rel) =>
  /(^|\/)\.git/.test(rel) || /(^|\/)node_modules(\/|$)/.test(rel) || /^\.well-known(\/|$)/.test(rel);

function lees(bestand) {
  const uit = {};
  for (const regel of fs.readFileSync(bestand, 'utf8').split('\n')) {
    const m = /^\s*([A-Z_]+)\s*=\s*(.*)$/.exec(regel);
    if (m) uit[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  return uit;
}

const haal = (url) => new Promise((ok, fout) => {
  https.get(url, (r) => { let d = ''; r.on('data', c => d += c); r.on('end', () => ok(d)); }).on('error', fout);
});

function bestanden(map, voorvoegsel = '') {
  const uit = [];
  for (const item of fs.readdirSync(map, { withFileTypes: true })) {
    const rel = voorvoegsel + item.name;
    if (OVERSLAAN(rel)) continue;
    if (item.isDirectory()) uit.push(...bestanden(path.join(map, item.name), rel + '/'));
    else uit.push(rel);
  }
  return uit;
}

(async () => {
  const doen = process.argv[2];
  if (!['kijken', 'uploaden'].includes(doen)) {
    console.error('Gebruik: npm run deploy:kijken  of  npm run deploy'); process.exit(2);
  }
  const g = lees(ENV);
  // Een host uit de omgeving wint, om te kunnen proberen of het
  // certificaat wel klopt op de echte servernaam.
  if (process.env.FTP_HOST) g.FTP_HOST = process.env.FTP_HOST;
  for (const k of ['FTP_HOST', 'FTP_USER', 'FTP_PASSWORD']) {
    if (!g[k]) { console.error(`${k} is niet ingevuld in ${ENV}.`); process.exit(2); }
  }

  const c = new ftp.Client(30000);
  c.ftp.verbose = false;
  // expliciete FTPS op 21, net als protocol: ftps in de action.
  // Als functie, omdat de upload hieronder opnieuw moet kunnen
  // verbinden als de controleverbinding onderweg wegvalt. basic-ftp
  // heropent een dichte client met access(), zie de uitleg bij de
  // closed-getter in FtpContext.js.
  const verbinden = async () => {
    await c.access({
      host: g.FTP_HOST, user: g.FTP_USER, password: g.FTP_PASSWORD,
      port: 21, secure: true,
      secureOptions: { rejectUnauthorized: process.env.STRIKT === '1' }
    });
  };
  try {
    await verbinden();
    console.log('verbonden, TLS actief');

    const hier = await c.pwd();
    console.log('login komt uit in:', hier, ' (= ' + DOEL_ECHT + ')');
    if (hier !== '/') throw new Error(`Sta in ${hier}, verwachtte de wortel van de chroot. Gestopt.`);

    const lijst = await c.list();
    console.log(`\n${lijst.length} items in deze map. Eerste vijftien:`);
    for (const f of lijst.slice(0, 15)) {
      console.log(`  ${f.isDirectory ? 'd' : '-'} ${String(f.size).padStart(9)}  ${f.name}`);
    }

    // Is dit echt de map die wesleyvaders.nl uitserveert? Bewijs: het
    // versie.txt dat hier ligt moet gelijk zijn aan wat de site teruggeeft.
    const tmp = '/tmp/versie-server.txt';
    await c.downloadTo(tmp, 'versie.txt');
    const opServer = fs.readFileSync(tmp, 'utf8').trim();
    const opSite = (await haal('https://wesleyvaders.nl/versie.txt')).trim();
    console.log('\nversie.txt in deze map :', opServer);
    console.log('versie.txt op de site  :', opSite);
    if (opServer !== opSite) throw new Error('Die twee verschillen. Dit is niet de map achter wesleyvaders.nl. Gestopt.');
    console.log('gelijk, dus dit is de map achter wesleyvaders.nl');

    const namen = new Set(lijst.map(f => f.name));
    const missen = ['index.html', 'verhalen', 'og', 'api', 'fotos'].filter(n => !namen.has(n));
    if (missen.length) throw new Error(`Mis hier: ${missen.join(', ')}. Gestopt.`);
    console.log('index.html, verhalen, og, api en fotos staan er');

    if (doen === 'kijken') { console.log('\nAlleen gekeken, niets geschreven.'); return; }

    const alles = bestanden(LOKAAL);
    console.log(`\n${alles.length} bestanden uploaden uit dist/. Niets verwijderen.`);
    let n = 0, mislukt = [], herverbonden = 0;
    for (const rel of alles) {
      // Drie pogingen per bestand, en opnieuw verbinden als de
      // verbinding dicht is. Zonder dat sleept een enkele weggevallen
      // controleverbinding alles mee wat erna komt: op 8 december
      // strandde de deploy zo bij bestand 483 van 676 en bleven juist
      // index.html en versie.txt achter, de twee die de site bijwerken.
      // Opnieuw verbinden mag hier zonder de map opnieuw te bewijzen:
      // het account is gechroot, dus een nieuwe login komt uit in
      // dezelfde wortel, en die is hierboven al bewezen met versie.txt.
      // De pwd-controle blijft staan voor het geval dat ooit verandert.
      let laatste = null;
      for (let poging = 1; poging <= 3; poging++) {
        try {
          if (c.closed) {
            await verbinden();
            const waar = await c.pwd();
            if (waar !== '/') throw new Error(`na opnieuw verbinden in ${waar} en niet in de wortel`);
            herverbonden++;
          }
          const map = path.dirname(rel);
          if (map !== '.') await c.ensureDir('/' + map);
          else await c.cd('/');
          await c.uploadFrom(path.join(LOKAAL, rel), '/' + rel);
          laatste = null;
          break;
        } catch (e) { laatste = e; }
      }
      if (laatste) mislukt.push(`${rel}: ${laatste.message}`);
      else if (++n % 50 === 0) console.log(`  ${n}/${alles.length}`);
    }
    console.log(`\nklaar: ${n} van ${alles.length} geüpload`);
    if (herverbonden) console.log(`onderweg ${herverbonden} keer opnieuw verbonden.`);
    if (mislukt.length) { console.log('mislukt:'); mislukt.forEach(r => console.log('  ' + r)); process.exitCode = 1; }
  } catch (e) {
    console.error('\nFOUT:', e.message);
    process.exitCode = 1;
  } finally {
    c.close();
  }
})();
