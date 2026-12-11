const {
  esc,
  fmt,
  waHref,
  ICONS,
  renderHeader,
  renderFooter,
  renderContactBar,
  renderPhotoGrid,
  renderReviews,
  renderAnalyticsHead,
  renderAnalyticsBody
} = require('./partials');
const { renderWhy } = require('./why');

function renderTourCard(site, tour, { assetPrefix = '', i18n }) {
  const bullets = (tour.card.bullets || [])
    .map((b) => `              <li>${fmt(b)}</li>`)
    .join('\n');
  const wa = waHref(site, tour.waText);

  let mediaHtml;
  if (tour.concert) {
    mediaHtml = `          <div class="journey-art is-concert-art">
            <div class="concert-card-frame">
              <img loading="lazy" src="${esc(assetPrefix)}${esc(tour.concert.image)}" srcset="${esc(assetPrefix)}${esc(tour.concert.image960)} 960w, ${esc(assetPrefix)}${esc(tour.concert.image)} 1600w" sizes="(max-width: 899px) calc(100vw - 68px), 46vw" alt="${esc(tour.concert.alt)}" width="1600" height="900">
              <div class="concert-card-stub">
                <span>${esc(tour.concert.event)}</span>
                <span class="is-gold">${esc(tour.concert.ticket)}</span>
              </div>
            </div>
          </div>`;
  } else {
    const srcset = tour.card.image960
      ? ` srcset="${esc(assetPrefix)}${esc(tour.card.image960)} 960w, ${esc(assetPrefix)}${esc(tour.card.image)} ${tour.card.width}w" sizes="(max-width: 899px) calc(100vw - 48px), 50vw"`
      : '';
    mediaHtml = `          <div class="journey-art">
            <img loading="lazy" src="${esc(assetPrefix)}${esc(tour.card.image)}"${srcset} alt="${esc(tour.card.alt)}" width="${tour.card.width}" height="${tour.card.height}">
          </div>`;
  }

  const tariffsHtml = tour.tariffs && tour.tariffs.length
    ? `\n            <div class="card-tariffs">${tour.tariffs.map((t) => `<span>${esc(t.shortName || t.name)} · ${fmt(t.priceShort)}</span>`).join('')}</div>`
    : '';

  const startAttr = tour.startDate ? ` data-start="${esc(tour.startDate)}"` : '';
  return `        <article class="journey${tour.concert ? ' is-concert' : ''}"${startAttr}>
${mediaHtml}
          <div class="journey-body">
            <span class="date-chip">${fmt(tour.datesShort)}</span>
            <h3>${esc(tour.name)}</h3>
            <p class="card-route">${esc(tour.routeLine)}</p>${tariffsHtml}
            <ul class="meta">
${bullets}
            </ul>
            <div class="actions">
              <a class="btn btn-primary" href="tours/${esc(tour.slug)}.html">${esc(i18n.actions.tourDetails)}</a>
              <a class="btn btn-ghost" data-wa="${esc(tour.waText)}" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </div>
        </article>`;
}

function renderSoonBlock(site, i18n) {
  const soon = site.home.soonTours || [];
  if (!soon.length) return '';
  const items = soon
    .map((s) => `            <li><span>${esc(s.title)}</span><a data-wa="${esc(s.waText)}" href="${esc(waHref(site, s.waText))}" target="_blank" rel="noopener">${esc(i18n.actions.moreArrow)}</a></li>`)
    .join('\n');

  return `        <div class="soon-block" id="soon" aria-labelledby="soon-title">
          <div class="soon-head">
            <div>
              <p class="eyebrow">${esc(i18n.home.soonEyebrow)}</p>
              <h3 id="soon-title">${esc(i18n.home.soonTitle)}</h3>
            </div>
            <p>${esc(i18n.home.soonLead)}</p>
          </div>
          <ul class="soon-list">
${items}
          </ul>
        </div>`;
}

function renderHome(site, tours, opts) {
  const {
    lang = 'ru',
    i18n,
    assetPrefix = '',
    globeScenesFile = 'globe-scenes.js',
    canonicalUrl,
    altUrls,
    altCanonicalUrls
  } = opts;
  const { home, contacts, legal, team, brand } = site;
  const waText = home.defaultWaText;
  const waUrl = waHref(site, waText);
  const baseUrl = brand.baseUrl.replace(/\/$/, '');

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: brand.name,
    url: canonicalUrl,
    telephone: contacts.phone,
    image: `${baseUrl}/${home.ogImage}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contacts.streetAddress,
      addressLocality: contacts.city,
      addressCountry: contacts.country
    },
    openingHours: contacts.openingHoursSchema,
    sameAs: [contacts.instagramUrl]
  });

  const authorTours = tours.filter((t) => t.category !== 'concert');
  const concertTours = tours.filter((t) => t.category === 'concert');
  const tourGroups = [];
  if (authorTours.length) {
    tourGroups.push(`      <div class="tour-group-head">
        <h3>${esc(i18n.home.authorTitle)}</h3>
        <p>${esc(i18n.home.authorLead)}</p>
      </div>
${authorTours.map((t) => renderTourCard(site, t, { assetPrefix, i18n })).join('\n')}`);
  }
  if (concertTours.length) {
    tourGroups.push(`      <div class="tour-group-head">
        <h3>${esc(i18n.home.concertTitle)}</h3>
        <p>${esc(i18n.home.concertLead)}</p>
      </div>
${concertTours.map((t) => renderTourCard(site, t, { assetPrefix, i18n })).join('\n')}`);
  }
  const tourCards = tourGroups.join('\n');
  const soonBlock = renderSoonBlock(site, i18n);

  const galleryEyebrow = home.gallery.eyebrow
    ? `\n        <p class="eyebrow">${esc(home.gallery.eyebrow)}</p>`
    : '';

  const howSteps = home.how.steps.map((step) => {
    if (step.icon && ICONS[step.icon]) {
      return `        <li class="has-icon"><span class="timeline-icon">${ICONS[step.icon]}</span><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></li>`;
    }
    return `        <li><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></li>`;
  }).join('\n');

  const galleryHtml = renderPhotoGrid(home.gallery.photos, assetPrefix);
  const reviewsHtml = renderReviews(home.gallery.reviews);

  const managerCards = team.managers.map((m) => `        <div class="manager">
          <p class="manager-name">${esc(m.name)}</p>
          <p class="small-note">${esc(m.role)}</p>
          <a class="text-link" data-wa="${esc(waText)}" href="${esc(waUrl)}" target="_blank" rel="noopener">${esc(i18n.actions.writeWaArrow)}</a>
        </div>`).join('\n');

  return `<!doctype html>
<html lang="${esc(i18n.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(home.title)}</title>
<meta name="description" content="${esc(home.description)}">
<link rel="canonical" href="${esc(canonicalUrl)}">
<link rel="alternate" hreflang="ru" href="${esc(altCanonicalUrls.ru)}">
<link rel="alternate" hreflang="kk" href="${esc(altCanonicalUrls.kk)}">
<link rel="alternate" hreflang="x-default" href="${esc(altCanonicalUrls.ru)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${esc(i18n.ogLocale)}">
<meta property="og:site_name" content="${esc(brand.name)}">
<meta property="og:url" content="${esc(canonicalUrl)}">
<meta property="og:title" content="${esc(home.title)}">
<meta property="og:description" content="${esc(home.ogDescription)}">
<meta property="og:image" content="${esc(baseUrl)}/${esc(home.ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${esc(brand.themeColor)}">
<link rel="icon" href="${esc(assetPrefix)}assets/icons/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${esc(assetPrefix)}assets/icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${esc(assetPrefix)}assets/icons/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Brygada+1918:ital,wght@0,500;0,700;1,500&family=Golos+Text:wght@400;500;600&display=swap">
<link rel="stylesheet" href="${esc(assetPrefix)}assets/styles.css">
<link rel="stylesheet" href="${esc(assetPrefix)}assets/why.css">
<script type="application/ld+json">
${jsonLd}
</script>${renderAnalyticsHead(site, { pageType: 'home' })}
</head>
<body data-page="home"${site.analytics?.yandexMetricaId ? ` data-ym-id="${esc(site.analytics.yandexMetricaId)}"` : ''}>
${renderAnalyticsBody(site)}<a class="skip" href="#main">${esc(i18n.skipToContent)}</a>

<div class="intro" id="intro">
  <img src="${esc(assetPrefix)}assets/logo/logo-animated-light-bg.svg" alt="" width="520" height="246">
</div>
<script>
  // The logo intro plays at most once a day (in-app browsers often lose sessionStorage between taps).
  // A tap or any key skips it.
  (() => {
    const intro = document.getElementById('intro');
    const DAY = 864e5;
    try {
      if (Date.now() - Number(localStorage.getItem('noorIntroSeen') || 0) < DAY) { intro.remove(); return; }
      localStorage.setItem('noorIntroSeen', String(Date.now()));
    } catch {}
    const skip = () => intro.classList.add('is-skipped');
    intro.addEventListener('click', skip);
    addEventListener('keydown', skip, { once: true });
    intro.addEventListener('animationend', (e) => {
      if (e.target !== intro) return;
      intro.remove();
      document.getElementById('main')?.focus({ preventScroll: true });
    });
  })();
</script>

${renderHeader(site, { assetPrefix, homeHref: 'index.html', navPrefix: '', waText, ctaLabel: i18n.nav.cta, lang, altUrls, i18n })}

<main id="main" tabindex="-1">

  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-text">
        <p class="eyebrow">${esc(home.hero.eyebrow)}</p>
        <h1>${esc(home.hero.title)}</h1>
        <p class="lead">${esc(home.hero.lead)}</p>
        <div class="actions">
          <a class="btn btn-primary" data-wa="${esc(waText)}" href="${esc(waUrl)}" target="_blank" rel="noopener">
            ${ICONS.whatsapp}
            ${esc(i18n.actions.writeWa)}
          </a>
          <a class="btn btn-ghost" href="#tours">${esc(i18n.actions.seeTours)}</a>
        </div>
        <p class="hero-note">${esc(home.hero.note)}</p>
      </div>
      <div class="globe" data-globe="home" data-label="${esc(home.globeLabel)}"></div>
    </div>
  </section>

  <section class="section tight" id="tours" aria-labelledby="tours-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(i18n.home.upcomingEyebrow)}</p>
        <h2 id="tours-title">${esc(i18n.home.upcomingTitle)}</h2>
      </div>
${tourCards}
${soonBlock}
    </div>
  </section>

${renderWhy(site, i18n, { assetPrefix })}

  <section class="section paper" id="how" aria-labelledby="how-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(home.how.eyebrow)}</p>
        <h2 id="how-title">${esc(home.how.title)}</h2>
      </div>
      <ol class="timeline">
${howSteps}
      </ol>
    </div>
  </section>

  <section class="section" aria-labelledby="gallery-title">
    <div class="wrap">
      <div class="section-head">${galleryEyebrow}
        <h2 id="gallery-title" class="gallery-title">${esc(home.gallery.title)}</h2>
      </div>
${galleryHtml}${reviewsHtml}
    </div>
  </section>

  <section class="section on-navy" id="about" aria-labelledby="about-title">
    <div class="wrap trust-grid">
      <div class="section-head" style="margin-bottom:0">
        <p class="eyebrow">${esc(home.about.eyebrow)}</p>
        <h2 id="about-title">${esc(home.about.title)}</h2>
        <p class="about-lead">${esc(home.about.lead)}</p>
        <div class="person">
          <div class="avatar"><img src="${esc(assetPrefix)}${esc(team.founder.photo)}" alt="${esc(team.founder.name)}" width="512" height="512" loading="lazy"></div>
          <div><p class="person-name">${esc(team.founder.name)}</p><p class="person-role">${esc(team.founder.role)}</p></div>
        </div>
      </div>
      <dl class="facts">
        <div><dt>${esc(i18n.facts.company)}</dt><dd>${esc(legal.company)}</dd></div>
        <div><dt>${esc(i18n.facts.iin)}</dt><dd>${esc(legal.iin)}</dd></div>
        <div><dt>${esc(i18n.facts.license)}</dt><dd>${esc(legal.notice)}</dd></div>
        <div><dt>${esc(i18n.facts.office)}</dt><dd>${esc(contacts.address)}</dd></div>
        <div><dt>${esc(i18n.facts.hours)}</dt><dd>${esc(contacts.hours)}</dd></div>
      </dl>
    </div>
  </section>

  <section class="section" id="contacts" aria-labelledby="contacts-title">
    <div class="wrap cta-box">
      <div class="section-head" style="margin-bottom:0">
        <p class="eyebrow">${esc(home.contacts.eyebrow)}</p>
        <h2 id="contacts-title">${esc(home.contacts.title)}</h2>
        <p class="lead">${esc(home.contacts.lead)}</p>
        <div class="actions" style="margin-top:8px">
          <a class="btn btn-primary" data-wa="${esc(waText)}" href="${esc(waUrl)}" target="_blank" rel="noopener">
            ${ICONS.whatsapp}
            ${esc(i18n.actions.writeWa)}
          </a>
          <a class="btn btn-ghost" data-tel href="tel:${esc(contacts.phone)}">
            ${ICONS.phone}
            ${esc(i18n.actions.call)}
          </a>
        </div>
      </div>
      <div class="managers">
${managerCards}
      </div>
    </div>
  </section>

</main>

${renderFooter(site, tours, { assetPrefix, tourPrefix: 'tours/', navPrefix: '', waText, i18n })}

${renderContactBar(site, { waText, i18n })}

<script src="${esc(assetPrefix)}assets/site.js"></script>
<script src="${esc(assetPrefix)}assets/why-list.js"></script>
<script src="${esc(assetPrefix)}assets/${esc(globeScenesFile)}"></script>
<script src="${esc(assetPrefix)}assets/globe.js"></script>
</body>
</html>
`;
}

module.exports = { renderHome };
