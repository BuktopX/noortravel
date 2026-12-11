const fs = require('fs');
const path = require('path');
const { renderHome } = require('../templates/home');
const { renderTour } = require('../templates/tour');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const TOURS_DATA_DIR = path.join(DATA_DIR, 'tours');
const I18N_DIR = path.join(DATA_DIR, 'i18n');

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function deepMerge(base, override) {
  if (!override || typeof override !== 'object' || Array.isArray(override)) {
    return override !== undefined ? override : base;
  }
  const out = { ...base };
  for (const [k, v] of Object.entries(override)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
      out[k] = deepMerge(base[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

function writeIfChanged(filePath, content) {
  const normalized = content.replace(/\r\n/g, '\n');
  if (fs.existsSync(filePath)) {
    const existing = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
    if (existing === normalized) return false;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, normalized, 'utf8');
  return true;
}

function assertCity(cities, id, context) {
  const city = cities[id];
  if (!city) {
    throw new Error(`Unknown city id "${id}" referenced in ${context}. Add it to data/cities.json.`);
  }
  return city;
}

function validateTour(tour, fileName, cities) {
  const required = ['slug', 'name', 'datesShort', 'datesFull', 'departureCity', 'waText', 'seo', 'hero', 'route', 'globe'];
  for (const key of required) {
    if (!tour[key]) {
      throw new Error(`Tour "${fileName}" is missing required field "${key}".`);
    }
  }
  assertCity(cities, tour.departureCity, `${fileName}.departureCity`);
  if (tour.globeHomeCity) assertCity(cities, tour.globeHomeCity, `${fileName}.globeHomeCity`);
  if (tour.globe && tour.globe.flightCity) assertCity(cities, tour.globe.flightCity, `${fileName}.globe.flightCity`);
  (tour.globe?.trainCities || []).forEach((id) => assertCity(cities, id, `${fileName}.globe.trainCities`));
  (tour.globe?.hopCities || []).forEach((id) => assertCity(cities, id, `${fileName}.globe.hopCities`));
}

function defaultTourCamera(from, flight) {
  return {
    startLon: from.lon - 14,
    endLon: flight.lon - 28,
    startLat: Math.max(-45, Math.min(45, from.lat - 12)),
    endLat: Math.max(-45, Math.min(45, flight.lat)),
    panSec: 6,
    finalT: 9
  };
}

function cityName(city, langKey) {
  return langKey === 'kk' ? (city.nameKz || city.name) : city.name;
}

function buildGlobeScenes(site, cities, tours, langKey) {
  const homeFrom = assertCity(cities, site.home.globeDepartureCity, 'site.home.globeDepartureCity');
  const scenes = {
    home: {
      finalT: 9,
      draggable: true,
      camera: { mode: 'sway', lon: 72, ampLon: 46, speed: 0.07, lat: 24 },
      from: { name: cityName(homeFrom, langKey), lat: homeFrom.lat, lon: homeFrom.lon },
      to: [
        ...tours.map((t) => {
          const c = assertCity(cities, t.globeHomeCity || t.globe.flightCity, `tour:${t.slug}`);
          return {
            name: t.globeLabel || t.name,
            lat: c.lat,
            lon: c.lon,
            href: `tours/${t.slug}.html`
          };
        }),
        ...(site.home.globeSoonCities || []).map((id) => {
          const c = assertCity(cities, id, 'site.home.globeSoonCities');
          return { name: cityName(c, langKey), lat: c.lat, lon: c.lon };
        })
      ]
    }
  };

  for (const tour of tours) {
    const from = assertCity(cities, tour.departureCity, `tour:${tour.slug}`);
    const flight = assertCity(cities, tour.globe.flightCity, `tour:${tour.slug}`);
    const cam = tour.globe.camera || defaultTourCamera(from, flight);

    const scene = {
      finalT: cam.finalT ?? 9,
      camera: {
        startLon: cam.startLon,
        endLon: cam.endLon,
        startLat: cam.startLat,
        endLat: cam.endLat ?? cam.startLat,
        panSec: cam.panSec ?? 6
      },
      from: { name: cityName(from, langKey), lat: from.lat, lon: from.lon },
      flight: {
        name: cityName(flight, langKey),
        lat: flight.lat,
        lon: flight.lon,
        ...(tour.globe.flightSide ? { side: tour.globe.flightSide } : {})
      }
    };

    if (tour.globe.trainCities && tour.globe.trainCities.length) {
      scene.train = tour.globe.trainCities.map((id) => {
        const c = assertCity(cities, id, `tour:${tour.slug}`);
        return [c.lat, c.lon];
      });
      scene.trainLabel = tour.globe.trainLabel || '';
    }

    if (tour.globe.hopCities && tour.globe.hopCities.length) {
      scene.hops = tour.globe.hopCities.map((id) => {
        const c = assertCity(cities, id, `tour:${tour.slug}`);
        const side = tour.globe.hopSides && tour.globe.hopSides[id];
        return { name: cityName(c, langKey), lat: c.lat, lon: c.lon, ...(side ? { side } : {}) };
      });
    }

    scenes[tour.slug] = scene;
  }

  return `// Auto-generated by scripts/build.js from data/site.json, data/cities.json, and data/tours/*.json.\nwindow.NOOR_GLOBE_SCENES = ${JSON.stringify(scenes, null, 2)};\n`;
}

function buildSitemap(site, tours) {
  const baseUrl = site.brand.baseUrl.replace(/\/$/, '');
  const urls = [
    `  <url><loc>${baseUrl}/</loc></url>`,
    ...tours.map((t) => `  <url><loc>${baseUrl}/tours/${t.slug}.html</loc></url>`),
    `  <url><loc>${baseUrl}/kz/</loc></url>`,
    ...tours.map((t) => `  <url><loc>${baseUrl}/kz/tours/${t.slug}.html</loc></url>`)
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

function syncSiteJsContacts(site) {
  const siteJsPath = path.join(ROOT, 'assets', 'site.js');
  let js = fs.readFileSync(siteJsPath, 'utf8');
  js = js
    .replace(/const WHATSAPP_NUMBER = '[^']*';/, `const WHATSAPP_NUMBER = '${site.contacts.whatsappNumber}';`)
    .replace(/const PHONE_NUMBER = '[^']*';/, `const PHONE_NUMBER = '${site.contacts.phone}';`);
  return writeIfChanged(siteJsPath, js);
}

// A tour drops out of the lists (home cards, footer) on its departure day; its page stays online for old links.
// site.js repeats this check in the browser, so a card also disappears between builds.
function todayInAlmaty() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Almaty' }).format(new Date());
}
function isListed(tour, today = todayInAlmaty()) {
  return !tour.startDate || tour.startDate > today;
}
// Soonest departure first; tours without fixed dates ("по запросу") go last.
function byDeparture(a, b) {
  if (a.startDate && b.startDate && a.startDate !== b.startDate) return a.startDate < b.startDate ? -1 : 1;
  if (!!a.startDate !== !!b.startDate) return a.startDate ? -1 : 1;
  return (a.order ?? 999) - (b.order ?? 999);
}

function buildLocale({ langKey, site, tours, i18n, outDir, assetPrefixHome, assetPrefixTour, globeScenesFile, cities }) {
  const baseUrl = site.brand.baseUrl.replace(/\/$/, '');
  const homeCanonical = langKey === 'kk' ? `${baseUrl}/kz/` : `${baseUrl}/`;
  const homeAltCanonical = { ru: `${baseUrl}/`, kk: `${baseUrl}/kz/` };
  const homeAltUrls = langKey === 'kk'
    ? { ru: '../index.html', kk: 'index.html' }
    : { ru: 'index.html', kk: 'kz/index.html' };
  const listed = tours.filter((t) => isListed(t));

  writeIfChanged(path.join(outDir, 'index.html'), renderHome(site, listed, {
    lang: langKey,
    i18n,
    assetPrefix: assetPrefixHome,
    globeScenesFile,
    canonicalUrl: homeCanonical,
    altUrls: homeAltUrls,
    altCanonicalUrls: homeAltCanonical
  }));

  const toursOutDir = path.join(outDir, 'tours');
  for (const tour of tours) {
    const tourCanonical = langKey === 'kk'
      ? `${baseUrl}/kz/tours/${tour.slug}.html`
      : `${baseUrl}/tours/${tour.slug}.html`;
    const tourAltCanonical = {
      ru: `${baseUrl}/tours/${tour.slug}.html`,
      kk: `${baseUrl}/kz/tours/${tour.slug}.html`
    };
    const tourAltUrls = langKey === 'kk'
      ? { ru: `../../tours/${tour.slug}.html`, kk: `${tour.slug}.html` }
      : { ru: `${tour.slug}.html`, kk: `../kz/tours/${tour.slug}.html` };

    writeIfChanged(path.join(toursOutDir, `${tour.slug}.html`), renderTour(site, listed, tour, {
      lang: langKey,
      i18n,
      assetPrefix: assetPrefixTour,
      globeScenesFile,
      canonicalUrl: tourCanonical,
      altUrls: tourAltUrls,
      altCanonicalUrls: tourAltCanonical
    }));
  }

  writeIfChanged(path.join(ROOT, 'assets', globeScenesFile), buildGlobeScenes(site, cities, tours, langKey));
}

function main() {
  const ruSite = readJson(path.join(DATA_DIR, 'site.json'));
  const cities = readJson(path.join(DATA_DIR, 'cities.json'));
  const ruI18n = readJson(path.join(I18N_DIR, 'ru.json'));
  const kzI18n = readJson(path.join(I18N_DIR, 'kz.json'));

  const tourFiles = fs.readdirSync(TOURS_DATA_DIR).filter((f) => f.endsWith('.json')).sort();
  const ruTours = tourFiles
    .map((file) => {
      const tour = readJson(path.join(TOURS_DATA_DIR, file));
      validateTour(tour, file, cities);
      return tour;
    })
    .filter((t) => t.published !== false)
    .sort(byDeparture);

  buildLocale({
    langKey: 'ru',
    site: ruSite,
    tours: ruTours,
    i18n: ruI18n,
    outDir: ROOT,
    assetPrefixHome: '',
    assetPrefixTour: '../',
    globeScenesFile: 'globe-scenes.js',
    cities
  });

  const kzSitePath = path.join(DATA_DIR, 'kz', 'site.json');
  const kzToursDir = path.join(DATA_DIR, 'kz', 'tours');
  const kzSite = deepMerge(ruSite, readJson(kzSitePath));
  const kzTours = ruTours.map((baseTour) => {
    const kzFile = `${baseTour.slug}.json`;
    const kzTour = { ...baseTour, ...readJson(path.join(kzToursDir, kzFile)) };
    validateTour(kzTour, `kz/${kzFile}`, cities);
    return kzTour;
  });

  buildLocale({
    langKey: 'kk',
    site: kzSite,
    tours: kzTours,
    i18n: kzI18n,
    outDir: path.join(ROOT, 'kz'),
    assetPrefixHome: '../',
    assetPrefixTour: '../../',
    globeScenesFile: 'globe-scenes-kz.js',
    cities
  });

  writeIfChanged(path.join(ROOT, 'sitemap.xml'), buildSitemap(ruSite, ruTours.filter((t) => isListed(t))));
  syncSiteJsContacts(ruSite);

  console.log(`Built RU (index.html + ${ruTours.length} tours) and KZ (kz/index.html + ${kzTours.length} tours), globe scenes, and sitemap.xml.`);
}

main();
