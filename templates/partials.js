function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmt(str) {
  return esc(str)
    .replace(/(\d) (?=\d{3}\b)/g, '$1&nbsp;')
    .replace(/(\d) (?=[₸$₽€])/g, '$1&nbsp;');
}

function waHref(site, text) {
  return `https://wa.me/${site.contacts.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

const ICONS = {
  whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z"/><path d="M9 3v15M15 6v15"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  plane: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>'
};

function renderHeader(site, {
  assetPrefix = '',
  homeHref = 'index.html',
  navPrefix = '',
  waText,
  ctaLabel,
  lang = 'ru',
  altUrls,
  i18n
}) {
  const nav = i18n.nav;
  const label = ctaLabel || nav.cta;
  const switcher = lang === 'kk'
    ? `<a href="${esc(altUrls.ru)}" hreflang="ru" lang="ru">RU</a>\n        <span aria-current="true">KZ</span>`
    : `<span aria-current="true">RU</span>\n        <a href="${esc(altUrls.kk)}" hreflang="kk" lang="kk">KZ</a>`;

  return `<header class="site-header">
  <div class="wrap header-row">
    <a class="logo" href="${esc(homeHref)}" aria-label="${esc(site.brand.name)} ${esc(nav.homeAria)}">
      <img src="${esc(assetPrefix)}assets/logo/logo-light-bg.svg" alt="${esc(site.brand.name)}" width="128" height="60">
    </a>
    <nav class="main-nav" aria-label="${esc(nav.aria)}">
      <a href="${esc(navPrefix)}#tours">${esc(nav.tours)}</a>
      <a href="${esc(navPrefix)}#how">${esc(nav.how)}</a>
      <a href="${esc(navPrefix)}#about">${esc(nav.about)}</a>
      <a href="${esc(navPrefix)}#contacts">${esc(nav.contacts)}</a>
    </nav>
    <div class="header-tools">
      <a class="phone-link" data-tel href="tel:${esc(site.contacts.phone)}">${esc(site.contacts.phoneDisplay)}</a>
      <div class="lang" role="group" aria-label="${esc(nav.langAria)}">
        ${switcher}
      </div>
      <a class="btn btn-primary header-cta" data-wa="${esc(waText)}" href="${esc(waHref(site, waText))}" target="_blank" rel="noopener">
        ${ICONS.whatsapp}
        ${esc(label)}
      </a>
    </div>
  </div>
</header>`;
}

function renderFooter(site, tours, { assetPrefix = '', tourPrefix = 'tours/', navPrefix = '', waText, i18n }) {
  const tourLinks = tours
    .map((t) => `          <li${t.startDate ? ` data-start="${esc(t.startDate)}"` : ''}><a href="${esc(tourPrefix)}${esc(t.slug)}.html">${esc(t.name)}, ${esc(t.datesShort)}</a></li>`)
    .join('\n');
  const soonItem = site.home.footerSoonLabel
    ? `\n          <li><a href="${esc(navPrefix)}#soon">${esc(site.home.footerSoonLabel)}</a></li>`
    : '';

  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <img src="${esc(assetPrefix)}assets/logo/logo-dark-bg.svg" alt="${esc(site.brand.name)}" width="152" height="72">
        <p>${esc(site.brand.tagline)}</p>
      </div>
      <div>
        <h3>${esc(i18n.footer.tours)}</h3>
        <ul>
${tourLinks}${soonItem}
        </ul>
      </div>
      <div>
        <h3>${esc(i18n.footer.contact)}</h3>
        <ul>
          <li><a data-wa="${esc(waText)}" href="${esc(waHref(site, waText))}" target="_blank" rel="noopener">WhatsApp</a></li>
          <li><a data-tel href="tel:${esc(site.contacts.phone)}">${esc(site.contacts.phoneDisplay)}</a></li>
          <li><a href="${esc(site.contacts.instagramUrl)}" target="_blank" rel="noopener">Instagram ${esc(site.contacts.instagramHandle)}</a></li>
          <li>${esc(site.contacts.address)} · ${esc(site.contacts.hoursCompact)}</li>
        </ul>
      </div>
    </div>
    <p class="footer-bottom">© ${site.brand.year} ${esc(site.brand.name)} · ${esc(site.brand.domain)}</p>
  </div>
</footer>`;
}

function renderContactBar(site, { waText, i18n }) {
  return `<nav class="contact-bar" aria-label="${esc(i18n.actions.contactBarAria)}">
  <a class="btn btn-primary" data-wa="${esc(waText)}" href="${esc(waHref(site, waText))}" target="_blank" rel="noopener">
    ${ICONS.whatsapp}
    WhatsApp
  </a>
  <a class="btn btn-ghost" data-tel href="tel:${esc(site.contacts.phone)}">
    ${ICONS.phone}
    ${esc(i18n.actions.call)}
  </a>
</nav>`;
}

function renderPhotoGrid(photos, prefix, extraClass = '') {
  const cls = extraClass ? `photo-grid ${extraClass}` : 'photo-grid';
  const items = photos.map((p) => {
    const pos = p.objectPosition ? ` style="object-position: ${esc(p.objectPosition)}"` : '';
    return `        <figure><img src="${prefix}${esc(p.src)}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}" loading="lazy"${pos}><figcaption><strong>${esc(p.city)}</strong> · ${esc(p.caption)}</figcaption></figure>`;
  }).join('\n');
  return `      <div class="${cls}">\n${items}\n      </div>`;
}

function renderReviews(reviews, { singleCardBg = false } = {}) {
  if (!reviews || !reviews.length) return '';
  const gridStyle = singleCardBg ? ' style="grid-template-columns:minmax(0, 760px)"' : '';
  const cardStyle = singleCardBg ? ' style="background:var(--ivory)"' : '';
  const items = reviews.map((r) => `        <figure class="review"${cardStyle}>
          <blockquote>${esc(r.text)}</blockquote>
          <figcaption>${esc(r.author)}${r.tour ? `, ${esc(r.tour)}` : ''}</figcaption>
        </figure>`).join('\n');
  return `\n      <div class="reviews"${gridStyle}>\n${items}\n      </div>`;
}

function renderAnalyticsHead(site, { pageType = 'home', tour = null } = {}) {
  const a = site.analytics || {};
  const blocks = [];

  if (a.metaDomainVerification) {
    blocks.push(`<meta name="facebook-domain-verification" content="${esc(a.metaDomainVerification)}">`);
  }

  const ymId = Number(a.yandexMetricaId || 0);
  if (ymId) {
    blocks.push(`<!-- Yandex.Metrika counter -->
<script type="text/javascript">
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${ymId}', 'ym');

    ym(${ymId}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
</script>
<!-- /Yandex.Metrika counter -->`);
  }

  const pxId = String(a.metaPixelId || '').trim();
  if (pxId) {
    const viewContent = pageType === 'tour' && tour
      ? `\n  fbq('track', 'ViewContent', ${JSON.stringify({ content_name: tour.name, content_category: tour.category || 'tour' })});`
      : '';
    blocks.push(`<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${JSON.stringify(pxId)});
fbq('track', 'PageView');${viewContent}
</script>
<!-- End Meta Pixel Code -->`);
  }

  return blocks.length ? `\n${blocks.join('\n')}` : '';
}

function renderAnalyticsBody(site) {
  const a = site.analytics || {};
  const blocks = [];
  const ymId = Number(a.yandexMetricaId || 0);
  if (ymId) {
    blocks.push(`<noscript><div><img src="https://mc.yandex.ru/watch/${ymId}" style="position:absolute; left:-9999px;" alt="" /></div></noscript>`);
  }
  const pxId = String(a.metaPixelId || '').trim();
  if (pxId) {
    blocks.push(`<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${esc(pxId)}&ev=PageView&noscript=1" alt=""></noscript>`);
  }
  return blocks.length ? `${blocks.join('\n')}\n` : '';
}

module.exports = {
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
};
