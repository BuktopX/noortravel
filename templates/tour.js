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

function renderTrainSvg() {
  return `
      <!-- Shinkansen seen from above: three cars, each placed on the track behind the one in front.
           Cars point right; data-offset = distance behind the lead car. -->
      <g id="train">
        <g class="car is-hidden" data-offset="0">
          <path class="car-body" d="M-26-7H0C12-7 22-4 26 0 22 4 12 7 0 7H-26Z"/>
          <path class="car-stripe" d="M-26-5H5M-26 5H5"/>
          <path class="car-glass" d="M5-3.6C11-3.6 15-2 17 0 15 2 11 3.6 5 3.6Z"/>
        </g>
        <g class="car is-hidden" data-offset="47">
          <rect class="car-body" x="-18" y="-7" width="36" height="14" rx="2.5"/>
          <path class="car-stripe" d="M-18-5H18M-18 5H18"/>
          <path class="car-panto" d="M-5-3.4 5 3.4M-5 3.4 5-3.4M-7 0H7"/>
        </g>
        <g class="car is-hidden" data-offset="94" data-flip="1">
          <path class="car-body" d="M-26-7H0C12-7 22-4 26 0 22 4 12 7 0 7H-26Z"/>
          <path class="car-stripe" d="M-26-5H5M-26 5H5"/>
          <path class="car-glass" d="M5-3.6C11-3.6 15-2 17 0 15 2 11 3.6 5 3.6Z"/>
        </g>
      </g>`;
}

function renderRouteStop(site, tour, stop, { assetPrefix, i18n }) {
  const wa = waHref(site, tour.waText);
  if (stop.type === 'scenery') {
    return `      <li class="scenery ${esc(stop.side)}">
        <figure class="stop-art" data-kanji="${esc(stop.code)}">
          <img src="${esc(assetPrefix)}${esc(stop.image)}" alt="" loading="lazy" onerror="this.parentElement.classList.add('no-art'); this.remove()">
        </figure>
        <div class="stop-text">
          <p class="eyebrow">${esc(stop.eyebrow)}</p>
          <p>${esc(stop.text)}</p>
        </div>
      </li>`;
  }

  if (stop.type === 'landing') {
    return `      <li class="stop ${esc(stop.side)} landing">
        <div class="stop-dot"></div>
        <div class="landing-art">
          <figure class="stop-art" data-kanji="${esc(stop.code)}">
            <img src="${esc(assetPrefix)}${esc(stop.image)}" alt="" loading="lazy" onerror="this.parentElement.classList.add('no-art'); this.remove()">
          </figure>
          <a class="btn btn-primary landing-cta" data-wa="${esc(tour.waText)}" href="${esc(wa)}" target="_blank" rel="noopener">
            ${ICONS.whatsapp}
            ${esc(stop.ctaText || i18n.actions.getProgramWa)}
          </a>
        </div>
        <div class="stop-text">
          <p class="eyebrow">${esc(stop.eyebrow)}</p>
          <h2>${esc(stop.title)}</h2>
          <p>${esc(stop.text)}</p>
        </div>
      </li>`;
  }

  const subtitle = stop.subtitleCode ? `<small aria-hidden="true">${esc(stop.subtitleCode)}</small>` : '';
  const tariffBadge = stop.tariffBadge ? ` <span class="stop-tariff-badge">${esc(stop.tariffBadge)}</span>` : '';
  const metaLine = stop.meta ? `\n          <p class="meta-line">${fmt(stop.meta)}</p>` : '';
  const tags = stop.tags && stop.tags.length
    ? `\n          <ul class="tags">${stop.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`
    : '';
  const vAfter = stop.vehicleAfter ? ` data-vehicle-after="${esc(stop.vehicleAfter)}"` : '';

  return `      <li class="stop ${esc(stop.side)}"${vAfter}>
        <div class="stop-dot"></div>
        <figure class="stop-art" data-kanji="${esc(stop.code)}">
          <img src="${esc(assetPrefix)}${esc(stop.image)}" alt="" loading="lazy" onerror="this.parentElement.classList.add('no-art'); this.remove()">
        </figure>
        <div class="stop-text">
          <p class="eyebrow">${esc(stop.eyebrow)}${tariffBadge}</p>
          <h2>${esc(stop.title)}${subtitle}</h2>${metaLine}
          <p>${esc(stop.text)}</p>${tags}
        </div>
      </li>`;
}

function renderTariffs(site, tour, i18n) {
  if (!tour.tariffs || !tour.tariffs.length) return '';
  const cards = tour.tariffs.map((t, idx) => {
    const wa = waHref(site, t.waText || tour.waText);
    const hasLists = (t.included && t.included.length) || (t.excluded && t.excluded.length);
    const incList = (t.included || []).length
      ? `            <ul class="checklist yes tariff-list">\n${t.included.map((b) => `              <li>${ICONS.check}<span>${fmt(b)}</span></li>`).join('\n')}\n            </ul>`
      : '';
    const excList = (t.excluded || []).length
      ? `            <ul class="checklist no tariff-list">\n${t.excluded.map((b) => `              <li>${ICONS.minus}<span>${fmt(b)}</span></li>`).join('\n')}\n            </ul>`
      : '';
    const listsHtml = hasLists
      ? `          <div class="tariff-lists">\n${[incList, excList].filter(Boolean).join('\n')}\n          </div>`
      : `          <ul class="meta">\n${(t.bullets || []).map((b) => `            <li>${fmt(b)}</li>`).join('\n')}\n          </ul>`;
    const pillName = `${t.shortName || t.name} · ${t.datesShort}`;
    const pillMeta = `${t.priceShort} · ${t.ticketLabel || tour.groupLabel}`;
    return `        <article class="tariff-card${idx === 0 ? ' is-selected' : ''}" data-tariff-id="${esc(t.id)}" data-pill-name="${esc(pillName)}" data-pill-meta="${esc(pillMeta)}" data-wa="${esc(t.waText || tour.waText)}">
          <div class="tariff-head">
            <span class="tariff-badge">${esc(t.badge)}</span>
            <h3>${esc(t.name)}</h3>
            <p class="tariff-dates">${fmt(t.datesFull)} · ${esc(t.routeLine)}</p>
            <p class="tariff-price">${fmt(t.priceLabel)}</p>
          </div>
${listsHtml}
          <div class="actions">
            <a class="btn btn-primary" data-wa="${esc(t.waText || tour.waText)}" href="${esc(wa)}" target="_blank" rel="noopener">${ICONS.whatsapp}${esc(i18n.actions.chooseTariff)}</a>
            <button type="button" class="btn btn-ghost tariff-select">${esc(i18n.actions.markTariff)}</button>
          </div>
        </article>`;
  }).join('\n');

  return `  <!-- Tariffs -->
  <section class="section paper tariffs-section" id="tariffs" aria-labelledby="tariffs-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(i18n.tour.tariffsEyebrow)}</p>
        <h2 id="tariffs-title">${esc(tour.tariffsTitle || i18n.tour.tariffsDefaultTitle)}</h2>
        ${tour.tariffsLead ? `<p class="lead">${esc(tour.tariffsLead)}</p>` : ''}
      </div>
      <div class="tariffs-grid">
${cards}
      </div>
    </div>
  </section>\n\n`;
}

function renderHotels(tour, i18n) {
  if (!tour.hotels || !tour.hotels.items || !tour.hotels.items.length) return '';
  const cards = tour.hotels.items.map((h) => {
    const nights = h.nights ? `<p class="small-note">${fmt(h.nights)}</p>` : '';
    return `        <div class="hotel"><p class="hotel-city">${esc(h.city)}</p><p>${esc(h.name)}</p>${nights}</div>`;
  }).join('\n');

  return `  <!-- Hotels -->
  <section class="section paper" aria-labelledby="hotels-title">
    <div class="wrap">
      <div class="split-head">
        <div class="section-head" style="margin-bottom:0">
          <p class="eyebrow">${esc(i18n.tour.hotelsEyebrow)}</p>
          <h2 id="hotels-title">${esc(i18n.tour.hotelsTitle)}</h2>
        </div>
        <p class="lead">${esc(tour.hotels.lead)}</p>
      </div>
      <div class="hotels">
${cards}
      </div>
    </div>
  </section>\n\n`;
}

function renderDocuments(tour, i18n) {
  if (!tour.documents) return '';
  const stepsHtml = tour.documents.steps && tour.documents.steps.length
    ? `\n      <ol class="timeline">\n${tour.documents.steps.map((s) => `        <li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('\n')}\n      </ol>`
    : '';
  const docsList = tour.documents.list
    ? `\n      <p class="docs-list">${esc(i18n.tour.docsNeeded)} ${esc(tour.documents.list)}</p>`
    : '';

  return `  <!-- Documents -->
  <section class="section" aria-labelledby="docs-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(i18n.tour.docsEyebrow)}</p>
        <h2 id="docs-title">${esc(tour.documents.title)}</h2>
        <p class="lead">${esc(tour.documents.lead)}</p>
      </div>${stepsHtml}${docsList}
    </div>
  </section>\n\n`;
}

function renderTour(site, tours, tour, opts) {
  const {
    lang = 'ru',
    i18n,
    assetPrefix = '../',
    globeScenesFile = 'globe-scenes.js',
    canonicalUrl,
    altUrls,
    altCanonicalUrls
  } = opts;
  const { brand, contacts, team } = site;
  const wa = waHref(site, tour.waText);
  const baseUrl = brand.baseUrl.replace(/\/$/, '');

  const stopsHtml = tour.route.stops.map((s) => renderRouteStop(site, tour, s, { assetPrefix, i18n })).join('\n\n');
  const trainSvg = tour.route.hasTrain ? renderTrainSvg() : '';

  const yesList = (tour.included.yes || [])
    .map((item) => `            <li>${ICONS.check}<span>${fmt(item)}</span></li>`)
    .join('\n');
  const noList = (tour.included.no || [])
    .map((item) => `            <li>${ICONS.minus}<span>${fmt(item)}</span></li>`)
    .join('\n');

  const fitYes = (tour.fit.yes || []).map((item) => `            <li>${fmt(item)}</li>`).join('\n');
  const fitConsider = (tour.fit.consider || []).map((item) => `            <li>${fmt(item)}</li>`).join('\n');

  const spotsHtml = tour.spotsLeft !== null && tour.spotsLeft !== undefined && tour.spotsLeft !== ''
    ? `\n        <div><span>${esc(i18n.tour.spotsLeft)}</span><strong>${fmt(tour.spotsLeft)}</strong></div>`
    : '';
  const termsHtml = tour.paymentTerms
    ? `\n      <p class="departure-terms">${fmt(tour.paymentTerms)}</p>`
    : '';

  const teamPhotos = tour.team && tour.team.photos && tour.team.photos.length
    ? `\n${renderPhotoGrid(tour.team.photos, assetPrefix, 'team-photos')}${tour.team.photosNote ? `\n      <p class="small-note" style="margin-top:14px">${esc(tour.team.photosNote)}</p>` : ''}`
    : '';
  const teamReviews = tour.team && tour.team.reviews && tour.team.reviews.length
    ? renderReviews(tour.team.reviews, { singleCardBg: true })
    : '';

  const faqHtml = (tour.faq || []).map((item, idx) => `        <details${idx === 0 ? ' open' : ''}>
          <summary>${esc(item.q)}</summary>
          <div><p>${fmt(item.a)}</p></div>
        </details>`).join('\n');

  const heroVisual = tour.concert
    ? `        <figure class="concert-pass">
          <div class="concert-pass-media">
            <img src="${esc(assetPrefix)}${esc(tour.concert.image)}" srcset="${esc(assetPrefix)}${esc(tour.concert.image960)} 960w, ${esc(assetPrefix)}${esc(tour.concert.image)} 1600w" sizes="(max-width: 899px) calc(100vw - 48px), 56vw" alt="${esc(tour.concert.alt)}" width="1600" height="900">
          </div>
          <figcaption class="concert-pass-stub">
            <div><span>${esc(i18n.tour.concertEvent)}</span><strong>${esc(tour.concert.event)}</strong></div>
            <div><span>${esc(i18n.tour.concertVenue)}</span><strong>${esc(tour.concert.venue)}</strong></div>
            <div><span>${esc(i18n.tour.concertTicket)}</span><strong class="is-gold">${esc(tour.concert.ticket)}</strong></div>
          </figcaption>
        </figure>`
    : `        <div class="globe" data-globe="${esc(tour.slug)}" data-label="${esc(tour.hero.globeAriaLabel)}"></div>`;

  const routeIntro = tour.concert
    ? `  <!-- Scroll route + 3D globe -->
  <div class="wrap route-globe-band">
    <div class="route-globe-copy">
      <p class="eyebrow">${esc(i18n.tour.routeEyebrow)}</p>
      <h2>${esc(tour.route.title)}</h2>
      <p class="lead route-lead">${esc(tour.route.lead)}</p>
      <p class="scroll-hint" aria-hidden="true"><span></span>${esc(i18n.tour.scrollHint)}</p>
    </div>
    <div class="globe" data-globe="${esc(tour.slug)}" data-label="${esc(tour.hero.globeAriaLabel)}"></div>
  </div>`
    : `  <!-- Scroll route -->
  <div class="wrap route-head">
    <p class="eyebrow">${esc(i18n.tour.routeEyebrow)}</p>
    <h2>${esc(tour.route.title)}</h2>
    <p class="lead route-lead">${esc(tour.route.lead)}</p>
    <p class="scroll-hint" aria-hidden="true"><span></span>${esc(i18n.tour.scrollHint)}</p>
  </div>`;

  const departureRows = tour.tariffs && tour.tariffs.length
    ? tour.tariffs.map((t) => `      <div class="departure">
        <div><span>${esc(i18n.tour.tariffPrefix)}${esc(t.shortName || t.name)}</span><strong class="departure-date">${fmt(t.datesShort)}</strong></div>
        <div><span>${esc(i18n.tour.keyDeparture)}</span><strong>${esc(t.departureLabel || tour.departureLabel)}</strong></div>
        <div><span>${esc(i18n.tour.keyPrice)}</span><strong>${fmt(t.priceLabel)}</strong></div>
        <a class="btn btn-primary" data-wa="${esc(t.waText || tour.waText)}" href="${esc(waHref(site, t.waText || tour.waText))}" target="_blank" rel="noopener">${esc(i18n.actions.getProgram)}</a>
      </div>`).join('\n')
    : `      <div class="departure">
        <div><span>${esc(i18n.tour.keyDates)}</span><strong class="departure-date">${fmt(tour.datesFull)}</strong></div>
        <div><span>${esc(i18n.tour.keyDeparture)}</span><strong>${esc(tour.departureLabel)}</strong></div>
        <div><span>${esc(i18n.tour.keyPrice)}</span><strong>${fmt(tour.priceLabel)}</strong></div>${spotsHtml}
        <a class="btn btn-primary" data-wa="${esc(tour.waText)}" href="${esc(wa)}" target="_blank" rel="noopener">${esc(i18n.actions.getProgram)}</a>
      </div>`;

  return `<!doctype html>
<html lang="${esc(i18n.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(tour.seo.title)}</title>
<meta name="description" content="${esc(tour.seo.description)}">
<link rel="canonical" href="${esc(canonicalUrl)}">
<link rel="alternate" hreflang="ru" href="${esc(altCanonicalUrls.ru)}">
<link rel="alternate" hreflang="kk" href="${esc(altCanonicalUrls.kk)}">
<link rel="alternate" hreflang="x-default" href="${esc(altCanonicalUrls.ru)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${esc(i18n.ogLocale)}">
<meta property="og:site_name" content="${esc(brand.name)}">
<meta property="og:url" content="${esc(canonicalUrl)}">
<meta property="og:title" content="${esc(tour.seo.ogTitle)}">
<meta property="og:description" content="${esc(tour.seo.ogDescription)}">
<meta property="og:image" content="${esc(baseUrl)}/${esc(tour.seo.ogImage)}">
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
<link rel="stylesheet" href="${esc(assetPrefix)}assets/tour.css">${renderAnalyticsHead(site, { pageType: 'tour', tour })}
</head>
<body data-page="${esc(tour.slug)}" data-tour-name="${esc(tour.name)}"${site.analytics?.yandexMetricaId ? ` data-ym-id="${esc(site.analytics.yandexMetricaId)}"` : ''}>
${renderAnalyticsBody(site)}<a class="skip" href="#main">${esc(i18n.skipToContent)}</a>

${renderHeader(site, { assetPrefix, homeHref: '../index.html', navPrefix: '../index.html', waText: tour.waText, ctaLabel: i18n.nav.cta, lang, altUrls, i18n })}

<main id="main">

  <div class="wrap">
    <p class="crumbs"><a href="../index.html">${esc(i18n.tour.crumbHome)}</a> / <a href="../index.html#tours">${esc(i18n.tour.crumbTours)}</a> / ${esc(tour.name)}</p>
  </div>

  <!-- Hero -->
  <section class="tour-hero${tour.concert ? ' is-concert' : ''}">
    <div class="wrap" style="display:grid;gap:40px">
      <div class="hero-grid">
        <div class="hero-text">
          <p class="eyebrow">${esc(tour.hero.eyebrow)}</p>
          <h1>${esc(tour.hero.title)}</h1>
          <p class="lead">${esc(tour.hero.lead)}</p>
          <div class="actions">
            <a class="btn btn-primary" data-wa="${esc(tour.waText)}" href="${esc(wa)}" target="_blank" rel="noopener">
              ${ICONS.whatsapp}
              ${esc(i18n.actions.getProgram)}
            </a>
            <a class="btn btn-ghost" href="${tour.tariffs && tour.tariffs.length ? '#tariffs' : '#route'}">${esc(tour.tariffs && tour.tariffs.length ? i18n.actions.compareTariffs : i18n.actions.seeRoute)}</a>
          </div>
          <p class="hero-note">${esc(tour.hero.note)}</p>
        </div>
${heroVisual}
      </div>

      <dl class="keyfacts">
        <div><dt>${esc(i18n.tour.keyDates)}</dt><dd>${fmt(tour.datesFull)}</dd></div>
        <div><dt>${esc(i18n.tour.keyDeparture)}</dt><dd>${esc(tour.departureLabel)}</dd></div>
        <div><dt>${esc(i18n.tour.keyGroup)}</dt><dd>${fmt(tour.groupLabel)}</dd></div>
        <div><dt>${esc(i18n.tour.keyPrice)}</dt><dd>${fmt(tour.priceLabel)}</dd></div>
        <div><dt>${esc(i18n.tour.keyGuide)}</dt><dd>${esc(tour.guideShort)}</dd></div>
      </dl>
    </div>
  </section>

${renderTariffs(site, tour, i18n)}${routeIntro}

  <section class="route wrap" id="route" aria-label="${esc(i18n.tour.routeAria)}">
    <svg class="route-svg" aria-hidden="true">
      <path class="route-base" id="routeBase"/>
      <path class="route-done" id="routeDone"/>
      <g class="rails">
        <path id="railTies"/>
        <path id="railOuter"/>
        <path id="railOuterDone"/>
        <path id="railInner"/>
      </g>
    </svg>
    <svg class="vehicle-svg" aria-hidden="true">
      <g id="vehicleWrap">
        <g class="vehicle" id="plane">
          <circle r="30" fill="#F6F1E8" opacity=".9"/>
          <path fill="#13203A" d="M22 0C22-2 20-3 17-3H4L-6-16H-11L-5-3H-14L-18-8H-21L-19 0-21 8H-18L-14 3H-5L-11 16H-6L4 3H17C20 3 22 2 22 0Z"/>
        </g>
      </g>${trainSvg}
    </svg>

    <ol class="stops">
${stopsHtml}
    </ol>
  </section>

${renderHotels(tour, i18n)}  <!-- What's included -->
  <section class="section" aria-labelledby="included-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(i18n.tour.includedEyebrow)}</p>
        <h2 id="included-title">${esc(tour.included.title)}</h2>
      </div>
      <div class="included">
        <div>
          <h3>${esc(i18n.tour.includedYes)}</h3>
          <ul class="checklist yes">
${yesList}
          </ul>
        </div>
        <div>
          <h3>${esc(i18n.tour.includedNo)}</h3>
          <ul class="checklist no">
${noList}
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Is this tour for you? -->
  <section class="section" aria-labelledby="fit-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(i18n.tour.fitEyebrow)}</p>
        <h2 id="fit-title">${esc(i18n.tour.fitTitle)}</h2>
      </div>
      <div class="fit">
        <div>
          <h3>${esc(i18n.tour.fitYes)}</h3>
          <ul class="fit-list">
${fitYes}
          </ul>
        </div>
        <div>
          <h3>${esc(i18n.tour.fitConsider)}</h3>
          <ul class="fit-list">
${fitConsider}
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Next departure -->
  <section class="section on-navy" aria-labelledby="dates-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(i18n.tour.datesEyebrow)}</p>
        <h2 id="dates-title">${esc(i18n.tour.datesTitle)}</h2>
      </div>
${departureRows}${termsHtml}
    </div>
  </section>

${renderDocuments(tour, i18n)}  <!-- Who organises -->
  <section class="section paper" aria-labelledby="team-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(i18n.tour.teamEyebrow)}</p>
        <h2 id="team-title">${esc(i18n.tour.teamTitle)}</h2>
      </div>
      <div class="team">
        <div class="person team-card">
          <div class="avatar"><img src="${esc(assetPrefix)}${esc(team.founder.photo)}" alt="${esc(team.founder.name)}" width="512" height="512" loading="lazy"></div>
          <div><p class="person-name">${esc(team.founder.name)}</p><p class="person-role">${esc(team.founder.tourRole)}</p></div>
        </div>
        <div class="person team-card">
          <div><p class="person-name">${esc(team.managersCombined.name)}</p><p class="person-role">${esc(team.managersCombined.role)}</p><a class="text-link" data-wa="${esc(tour.waText)}" href="${esc(wa)}" target="_blank" rel="noopener">${esc(i18n.actions.writeWaArrow)}</a></div>
        </div>
      </div>${teamPhotos}${teamReviews}
    </div>
  </section>

  <!-- FAQ -->
  <section class="section tight" aria-labelledby="faq-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(i18n.tour.faqEyebrow)}</p>
        <h2 id="faq-title">${esc(i18n.tour.faqTitle)}</h2>
      </div>
      <div class="faq">
${faqHtml}
      </div>
    </div>
  </section>

  <!-- Final call to action -->
  <section class="section tight on-navy" id="contacts" aria-labelledby="contacts-title">
    <div class="wrap cta-box">
      <div class="section-head" style="margin-bottom:0">
        <p class="eyebrow">${esc(tour.finalCta.eyebrow)}</p>
        <h2 id="contacts-title">${esc(tour.finalCta.title)}</h2>
        <p class="lead">${esc(tour.finalCta.lead)}</p>
      </div>
      <div class="actions">
        <a class="btn btn-primary" data-wa="${esc(tour.waText)}" href="${esc(wa)}" target="_blank" rel="noopener">
          ${ICONS.whatsapp}
          ${esc(i18n.actions.getProgram)}
        </a>
        <a class="btn btn-ghost" data-tel href="tel:${esc(contacts.phone)}">
          ${ICONS.phone}
          ${esc(i18n.actions.call)}
        </a>
      </div>
    </div>
  </section>

</main>

${renderFooter(site, tours, { assetPrefix, tourPrefix: '', navPrefix: '../index.html', waText: tour.waText, i18n })}

<aside class="tour-pill" aria-label="${esc(i18n.tour.pillAriaPrefix)}${esc(tour.name)}">
  <span class="tour-pill-name">${esc(tour.pill.name)}</span>
  <span class="tour-pill-meta">${fmt(tour.pill.meta)}</span>
  <a class="btn btn-primary" data-wa="${esc(tour.waText)}" href="${esc(wa)}" target="_blank" rel="noopener">${esc(i18n.actions.getProgram)}</a>
</aside>

${renderContactBar(site, { waText: tour.waText, i18n })}

<script src="${esc(assetPrefix)}assets/site.js"></script>
<script src="${esc(assetPrefix)}assets/route.js"></script>
<script src="${esc(assetPrefix)}assets/${esc(globeScenesFile)}"></script>
<script src="${esc(assetPrefix)}assets/globe.js"></script>
</body>
</html>
`;
}

module.exports = { renderTour };
