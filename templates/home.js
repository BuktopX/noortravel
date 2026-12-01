const {
  esc,
  fmt,
  waHref,
  ICONS,
  renderHeader,
  renderFooter,
  renderContactBar,
  renderPhotoGrid,
  renderReviews
} = require('./partials');

function renderTourCard(site, tour) {
  const bullets = (tour.card.bullets || [])
    .map((b) => `              <li>${fmt(b)}</li>`)
    .join('\n');
  const wa = waHref(site, tour.waText);

  let mediaHtml;
  if (tour.concert) {
    mediaHtml = `          <div class="journey-art is-concert-art">
            <div class="concert-card-frame">
              <img loading="lazy" src="${esc(tour.concert.image)}" srcset="${esc(tour.concert.image960)} 960w, ${esc(tour.concert.image)} 1600w" sizes="(max-width: 899px) calc(100vw - 68px), 46vw" alt="${esc(tour.concert.alt)}" width="1600" height="900">
              <div class="concert-card-stub">
                <span>${esc(tour.concert.event)}</span>
                <span class="is-gold">${esc(tour.concert.ticket)}</span>
              </div>
            </div>
          </div>`;
  } else {
    const srcset = tour.card.image960
      ? ` srcset="${esc(tour.card.image960)} 960w, ${esc(tour.card.image)} ${tour.card.width}w" sizes="(max-width: 899px) calc(100vw - 48px), 50vw"`
      : '';
    mediaHtml = `          <div class="journey-art">
            <img loading="lazy" src="${esc(tour.card.image)}"${srcset} alt="${esc(tour.card.alt)}" width="${tour.card.width}" height="${tour.card.height}">
          </div>`;
  }

  return `        <article class="journey${tour.concert ? ' is-concert' : ''}">
${mediaHtml}
          <div class="journey-body">
            <span class="date-chip">${fmt(tour.datesShort)}</span>
            <h3>${esc(tour.name)}</h3>
            <p class="card-route">${esc(tour.routeLine)}</p>
            <ul class="meta">
${bullets}
            </ul>
            <div class="actions">
              <a class="btn btn-primary" href="tours/${esc(tour.slug)}.html">Подробнее о туре</a>
              <a class="btn btn-ghost" data-wa="${esc(tour.waText)}" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>
            </div>
          </div>
        </article>`;
}

function renderSoonBlock(site) {
  const soon = site.home.soonTours || [];
  if (!soon.length) return '';
  const items = soon
    .map((s) => `            <li><span>${esc(s.title)}</span><a data-wa="${esc(s.waText)}" href="${esc(waHref(site, s.waText))}" target="_blank" rel="noopener">Подробнее →</a></li>`)
    .join('\n');

  return `        <div class="soon-block" id="soon" aria-labelledby="soon-title">
          <div class="soon-head">
            <div>
              <p class="eyebrow">Скоро</p>
              <h3 id="soon-title">Готовим новые туры</h3>
            </div>
            <p>Даты и программы появятся здесь. Напишите нам — сообщим первыми.</p>
          </div>
          <ul class="soon-list">
${items}
          </ul>
        </div>`;
}

function renderHome(site, tours) {
  const { home, contacts, legal, team, brand } = site;
  const waText = home.defaultWaText;
  const waUrl = waHref(site, waText);
  const baseUrl = brand.baseUrl.replace(/\/$/, '');

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: brand.name,
    url: `${baseUrl}/`,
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
        <h3>Авторские маршруты</h3>
        <p>Небольшие группы, продуманная логистика и местные гиды.</p>
      </div>
${authorTours.map((t) => renderTourCard(site, t)).join('\n')}`);
  }
  if (concertTours.length) {
    tourGroups.push(`      <div class="tour-group-head">
        <h3>Концертные туры</h3>
        <p>Живые выступления BTS и Stray Kids, билет на концерт и путешествие в одной программе.</p>
      </div>
${concertTours.map((t) => renderTourCard(site, t)).join('\n')}`);
  }
  const tourCards = tourGroups.join('\n');
  const soonBlock = renderSoonBlock(site);

  const whySvgHotel = `<svg viewBox="0 0 240 170" fill="none" stroke="#13203A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M22 146H218" stroke-opacity=".35"/>
    <path class="wash" d="M54 52H186V146H54Z" fill="#F6EFE2" stroke="none"/>
    <path class="wash" d="M68 32L120 18L172 32V52H68Z" fill="#ECE1CC" stroke="none"/>
    <rect x="54" y="52" width="132" height="94" rx="2"/>
    <path d="M48 52L120 16L192 52"/>
    <rect x="70" y="66" width="22" height="26" rx="11 11 0 0" class="wash-gold" fill="#F2DEC0"/>
    <rect x="109" y="66" width="22" height="26" rx="11 11 0 0" class="wash-gold" fill="#F2DEC0"/>
    <rect x="148" y="66" width="22" height="26" rx="11 11 0 0" class="wash-gold" fill="#F2DEC0"/>
    <path d="M98 146V110C98 100 107 95 120 95C133 95 142 100 142 110V146" class="wash-gold" fill="#E9D3B0"/>
    <path d="M92 106H148L142 118H98Z" fill="#A9834C"/>
    <path d="M120 118V146M70 112H86V130H70ZM154 112H170V130H154Z"/>
    <path d="M96 38L99 31L102 38L109 40L102 42L99 49L96 42L89 40Z" fill="#A9834C" stroke="none"/>
    <path d="M117 34L120 26L123 34L131 36L123 38L120 46L117 38L109 36Z" fill="#A9834C" stroke="none"/>
    <path d="M138 38L141 31L144 38L151 40L144 42L141 49L138 42L131 40Z" fill="#A9834C" stroke="none"/>
    <path d="M36 146V128C32 126 30 120 35 117C38 110 47 112 48 120C52 123 50 130 44 131V146" fill="#DCE4D5"/>
    <path d="M202 146V128C208 126 210 120 205 117C202 110 193 112 192 120C188 123 190 130 196 131V146" fill="#DCE4D5"/>
  </svg>`;

  const whySvgTickets = `<svg viewBox="0 0 240 170" fill="none" stroke="#13203A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M28 118C74 72 152 52 212 36" stroke="#A9834C" stroke-dasharray="4 6"/>
    <g transform="rotate(-7 110 92)">
      <path d="M36 56H170C173 63 180 65 186 58V122C180 115 173 117 170 124H36V56Z" fill="#FBF8F2"/>
      <path d="M36 56H170C170 60 172 64 176 66H36V56Z" class="wash-gold" fill="#E8D2AC" stroke="none"/>
      <path d="M144 58V122" stroke-dasharray="3 4" stroke-opacity=".5"/>
      <path d="M52 80H108M52 94H96M52 108H80" stroke-opacity=".6"/>
      <path d="M126 88L114 82L117 88L108 91L117 94L114 100L126 94H136L126 88Z" fill="#A9834C" stroke="none"/>
    </g>
    <g transform="rotate(6 146 106)">
      <rect x="86" y="74" width="122" height="58" rx="6" fill="#F4ECE0"/>
      <path d="M100 92H144M100 104H136M100 116H122" stroke-opacity=".65"/>
      <rect x="160" y="88" width="32" height="28" rx="3" class="wash-gold" fill="#DCE6EE"/>
      <path d="M167 104C167 98 171 95 176 95C181 95 185 98 185 104V111H167V104Z"/>
      <path d="M169 115L173 111M183 115L179 111"/>
    </g>
    <path d="M198 30L214 34L204 45L203 37Z" fill="#13203A"/>
  </svg>`;

  const whySvgRoute = `<svg viewBox="0 0 240 170" fill="none" stroke="#13203A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M28 42L88 30L152 44L212 32V132L152 144L88 130L28 142Z" fill="#FBF8F2"/>
    <path d="M88 30V130M152 44V144" stroke-opacity=".3"/>
    <path d="M40 94C62 72 78 68 98 86C116 102 134 102 150 78C164 58 184 62 198 76" stroke="#A9834C" stroke-width="2.2" stroke-dasharray="5 5"/>
    <circle cx="48" cy="87" r="7" fill="#E8D2AC"/>
    <circle cx="118" cy="96" r="7" fill="#D5E2EC"/>
    <circle cx="188" cy="70" r="8" fill="#A9834C"/>
    <circle cx="188" cy="70" r="3" fill="#FBF8F2" stroke="none"/>
    <g transform="translate(58 52)">
      <circle cx="0" cy="0" r="14" fill="#F6EFE2"/>
      <path d="M0 -10L3 -2L10 0L3 2L0 10L-3 2L-10 0L-3 -2Z" fill="#A9834C" stroke="none"/>
    </g>
    <path d="M160 112H198M160 122H190" stroke-opacity=".5"/>
  </svg>`;

  const whyOrgSvg = [whySvgHotel, whySvgTickets, whySvgRoute];
  const whyOrgTitles = [
    { sub: 'Отели', desc: 'Проживание в проверенных отелях с удобным расположением.' },
    { sub: 'Билеты и перелёты', desc: 'Авиарейсы, поезда и входные билеты оформлены заранее.' },
    { sub: 'Программа по дням', desc: 'Продуманный маршрут, трансферы и баланс отдыха.' }
  ];

  const whyOrgCards = whyOrgTitles.map((c, idx) => `          <article class="why-org-card" data-org-card="${idx}">
            <div class="why-org-art">${whyOrgSvg[idx]}</div>
            <h4>${esc(c.sub)}</h4>
            <p>${esc(c.desc)}</p>
          </article>`).join('\n');

  const docLabels = ['Загранпаспорт', 'Анкета', 'Авиа и отели', 'Справки', 'Страховка'];
  const docPillsHtml = docLabels.map((lbl, idx) => `          <span class="why-doc-pill" data-doc-pill="${idx}">${ICONS.check}${esc(lbl)}</span>`).join('\n');

  const whyEnvSvg = `<svg class="why-env-svg" viewBox="0 0 560 440" fill="none" stroke="#13203A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <!-- Back of open envelope -->
    <g class="env-back">
      <path d="M70 198L280 74L490 198L490 392C490 403 481 412 470 412H90C79 412 70 403 70 392Z" fill="#E8DEC8"/>
      <path d="M84 198L280 86L476 198V338H84Z" fill="#DDD0B6" stroke="none"/>
    </g>
    <!-- Documents tucked sequentially into the envelope pocket -->
    <g class="env-docs">
      <!-- 0: Загранпаспорт -->
      <g class="env-doc" data-env-doc="0">
        <g transform="rotate(-8 158 245)">
          <rect x="114" y="136" width="88" height="148" rx="8" fill="#1C2E52"/>
          <circle cx="158" cy="180" r="15" stroke="#D6B47A" stroke-width="1.5"/>
          <path d="M148 180H168M158 170V190" stroke="#D6B47A" stroke-width="1.2"/>
          <path d="M134 214H182M140 225H176" stroke="#D6B47A" stroke-width="1.5"/>
        </g>
      </g>
      <!-- 1: Анкета -->
      <g class="env-doc" data-env-doc="1">
        <g transform="rotate(-3 218 240)">
          <rect x="166" y="120" width="106" height="162" rx="6" fill="#FBF8F2"/>
          <rect x="180" y="138" width="26" height="32" rx="3" fill="#E5EDF5"/>
          <path d="M216 144H254M216 156H246M180 188H254M180 202H248M180 216H232" stroke-opacity=".55"/>
          <path d="M236 226L244 234L256 218" stroke="#A9834C" stroke-width="2.2"/>
        </g>
      </g>
      <!-- 2: Авиа и отели -->
      <g class="env-doc" data-env-doc="2">
        <g>
          <rect x="224" y="108" width="114" height="172" rx="6" fill="#FFFDF9"/>
          <rect x="224" y="108" width="114" height="22" rx="6 6 0 0" fill="#EAD7B7" stroke="none"/>
          <path d="M224 130H338" stroke-opacity=".35"/>
          <path d="M244 152L258 148L252 158L264 162L244 164L238 156Z" fill="#A9834C" stroke="none"/>
          <path d="M272 152H318M272 162H306M242 184H318M242 198H304M242 212H286" stroke-opacity=".6"/>
          <path d="M242 232H318" stroke-dasharray="4 4" stroke-opacity=".4"/>
        </g>
      </g>
      <!-- 3: Справки -->
      <g class="env-doc" data-env-doc="3">
        <g transform="rotate(4 342 240)">
          <rect x="288" y="124" width="106" height="158" rx="6" fill="#F8F2E7"/>
          <path d="M304 148H376M304 162H366M304 176H372M304 190H350" stroke-opacity=".6"/>
          <circle cx="358" cy="216" r="14" stroke="#B8432F" stroke-width="1.5" stroke-dasharray="2 2"/>
          <path d="M352 216H364" stroke="#B8432F" stroke-width="1.4"/>
        </g>
      </g>
      <!-- 4: Страховка -->
      <g class="env-doc" data-env-doc="4">
        <g transform="rotate(8 402 248)">
          <rect x="348" y="138" width="96" height="148" rx="6" fill="#EFF4F8"/>
          <path d="M396 160L416 168V184C416 198 407 208 396 214C385 208 376 198 376 184V168Z" fill="#FBF8F2" stroke="#13203A"/>
          <path d="M396 174V196M385 185H407" stroke="#A9834C" stroke-width="2.2"/>
          <path d="M366 226H424M374 238H416" stroke-opacity=".55"/>
        </g>
      </g>
    </g>
    <!-- Front pocket of the envelope (covers bottom of tucked documents) -->
    <g class="env-front">
      <path d="M70 202L252 320C269 331 291 331 308 320L490 202V392C490 403 481 412 470 412H90C79 412 70 403 70 392Z" fill="#FBF8F2"/>
      <path d="M70 396L220 296M490 396L340 296" stroke-opacity=".22"/>
      <path d="M70 202L252 320C269 331 291 331 308 320L490 202" stroke-width="1.8"/>
      <!-- Wax / foil seal -->
      <g class="env-seal" data-env-seal transform-origin="280 326">
        <circle cx="280" cy="326" r="26" fill="#E8D2AC" stroke="#A9834C" stroke-width="1.8"/>
        <circle cx="280" cy="326" r="19" stroke="#7A5A2C" stroke-width="1.2" stroke-dasharray="2 3"/>
        <path d="M273 334V318L287 334V318" stroke="#13203A" stroke-width="2"/>
      </g>
    </g>
  </svg>`;

  const whyGroupSvg = `<svg class="why-group-svg" viewBox="0 0 920 336" fill="none" stroke="#13203A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <!-- Subtle horizon & trail floor -->
    <path d="M24 294H896" stroke-opacity=".22" stroke-width="1.5"/>
    <path d="M52 294C180 288 390 290 612 294" stroke="#A9834C" stroke-opacity=".28" stroke-dasharray="3 7"/>
    <!-- 6 Tourists in one horizontal line -->
    <!-- Tourist 0 (starts visible) -->
    <g data-tourist="0">
      <ellipse cx="86" cy="296" rx="19" ry="4.5" fill="#DDD2BF" stroke="none"/>
      <path d="M80 242V291M92 242V291" stroke-width="2.4"/>
      <path d="M70 190C70 182 77 177 86 177C95 177 102 182 102 190L105 244H67Z" fill="#DCE4EE"/>
      <path d="M68 192L58 228M104 192L112 224"/>
      <circle cx="86" cy="158" r="14" fill="#F5DFC9"/>
      <path d="M72 156C72 146 79 141 86 141C94 141 100 146 100 156C95 151 77 151 72 156Z" fill="#2A344D"/>
      <rect x="61" y="188" width="9" height="28" rx="4" fill="#A9834C"/>
    </g>
    <!-- Tourist 1 -->
    <g data-tourist="1">
      <ellipse cx="172" cy="296" rx="19" ry="4.5" fill="#DDD2BF" stroke="none"/>
      <path d="M166 244V291M178 244V291" stroke-width="2.4"/>
      <path d="M156 188C156 180 163 175 172 175C181 175 188 180 188 188L192 246H152Z" fill="#E9D6BE"/>
      <path d="M155 190L148 226M189 190L196 226"/>
      <circle cx="172" cy="156" r="14" fill="#F5DFC9"/>
      <path d="M154 150C162 145 182 145 190 150C186 140 158 140 154 150Z" fill="#C89E68"/>
      <rect x="163" y="206" width="18" height="14" rx="2" fill="#13203A"/>
      <circle cx="172" cy="213" r="4" fill="#E8D2AC"/>
    </g>
    <!-- Tourist 2 -->
    <g data-tourist="2">
      <ellipse cx="258" cy="296" rx="19" ry="4.5" fill="#DDD2BF" stroke="none"/>
      <path d="M252 240V291M264 240V291" stroke-width="2.4"/>
      <path d="M242 184C242 176 249 171 258 171C267 171 274 176 274 184L276 240H240Z" fill="#D5E0D3"/>
      <path d="M242 186L235 224M274 186L282 224"/>
      <circle cx="258" cy="152" r="14" fill="#F5DFC9"/>
      <path d="M244 151C245 140 252 135 259 135C267 135 273 141 272 152C266 147 250 147 244 151Z" fill="#5D473A"/>
      <path d="M249 175C255 181 261 181 267 175" stroke="#B8432F" stroke-width="3"/>
    </g>
    <!-- Tourist 3 -->
    <g data-tourist="3">
      <ellipse cx="344" cy="296" rx="19" ry="4.5" fill="#DDD2BF" stroke="none"/>
      <path d="M338 242V291M350 242V291" stroke-width="2.4"/>
      <path d="M328 188C328 180 335 175 344 175C353 175 360 180 360 188L364 244H324Z" fill="#E8CFC4"/>
      <path d="M327 190L320 226M361 190L368 226"/>
      <circle cx="344" cy="156" r="14" fill="#F5DFC9"/>
      <path d="M330 154C330 142 337 138 344 138C351 138 358 143 358 155" fill="#1F2940"/>
      <circle cx="358" cy="144" r="6" fill="#1F2940"/>
    </g>
    <!-- Tourist 4 -->
    <g data-tourist="4">
      <ellipse cx="430" cy="296" rx="19" ry="4.5" fill="#DDD2BF" stroke="none"/>
      <path d="M424 240V291M436 240V291" stroke-width="2.4"/>
      <path d="M414 185C414 177 421 172 430 172C439 172 446 177 446 185L448 240H412Z" fill="#CDD8E4"/>
      <path d="M414 188L407 224M446 188L453 222"/>
      <circle cx="430" cy="153" r="14" fill="#F5DFC9"/>
      <path d="M416 147C420 137 440 137 444 147Z" fill="#13203A"/>
      <rect x="444" y="218" width="12" height="16" rx="3" fill="#7A5A2C"/>
    </g>
    <!-- Tourist 5 -->
    <g data-tourist="5">
      <ellipse cx="516" cy="296" rx="19" ry="4.5" fill="#DDD2BF" stroke="none"/>
      <path d="M510 242V291M522 242V291" stroke-width="2.4"/>
      <path d="M500 189C500 181 507 176 516 176C525 176 532 181 532 189L535 244H497Z" fill="#EADCBF"/>
      <path d="M499 191L492 226M533 191L541 224"/>
      <circle cx="516" cy="157" r="14" fill="#F5DFC9"/>
      <path d="M502 155C502 144 509 139 516 139C524 139 530 144 530 155C524 150 508 150 502 155Z" fill="#6F4C38"/>
    </g>

    <!-- Rock rising under the leader's forward foot -->
    <g data-guide-rock>
      <path d="M664 294L680 262L708 252L748 256L774 276L786 294Z" fill="#DDD2BF"/>
      <path d="M680 262L710 268L748 256M710 268L716 294" stroke-opacity=".45"/>
    </g>

    <!-- Guide: starts standing straight, then transforms into stepping on rock with raised flag & pointing -->
    <g data-guide>
      <!-- Straight idle guide pose -->
      <g data-guide-straight>
        <ellipse cx="648" cy="296" rx="22" ry="5" fill="#DDD2BF" stroke="none"/>
        <path d="M641 240V291M655 240V291" stroke-width="2.6"/>
        <path d="M630 182C630 173 638 168 648 168C658 168 666 173 666 182L670 242H626Z" fill="#1B2B4B"/>
        <path d="M630 185L622 226M666 185L674 224"/>
        <path d="M641 171L648 186L655 171" fill="#F6EFE2"/>
        <circle cx="648" cy="149" r="15" fill="#F5DFC9"/>
        <path d="M633 147C633 135 641 130 649 130C657 130 663 136 663 148C656 142 640 142 633 147Z" fill="#13203A"/>
        <!-- Flag held straight vertically at his side -->
        <path d="M675 112V291" stroke="#7A5A2C" stroke-width="2.4"/>
        <path d="M675 114L704 123L675 134Z" fill="#A9834C"/>
      </g>

      <!-- Leader hero pose: foot stepped onto rock, flag raised, pointing ahead -->
      <g data-guide-leader>
        <ellipse cx="662" cy="296" rx="24" ry="5" fill="#DDD2BF" stroke="none"/>
        <!-- Back braced leg -->
        <path d="M656 238L640 291" stroke-width="2.8"/>
        <!-- Front stepped-up leg planted on the rock -->
        <path d="M672 236L704 238L706 254" stroke-width="2.8"/>
        <path d="M700 254H716" stroke-width="3.2"/>
        <!-- Jacket leaning forward heroically -->
        <path d="M650 176C652 167 662 162 672 164C682 166 688 174 686 184L682 238H646Z" fill="#1B2B4B"/>
        <path d="M663 166L669 182L676 167" fill="#F6EFE2"/>
        <!-- Back arm holding tall staff aloft -->
        <path d="M652 178L624 148" stroke-width="2.4"/>
        <!-- Front arm pointing forward along route -->
        <path d="M684 176L736 154" stroke-width="2.5"/>
        <circle cx="740" cy="152" r="3.5" fill="#F5DFC9"/>
        <!-- Head turned forward -->
        <circle cx="670" cy="144" r="15" fill="#F5DFC9"/>
        <path d="M655 142C656 130 664 125 672 126C680 127 686 133 685 144C678 138 662 138 655 142Z" fill="#13203A"/>
        <!-- Tall brass staff with flowing Noor gold flag -->
        <path d="M614 291L632 82" stroke="#7A5A2C" stroke-width="2.6"/>
        <path d="M632 84C652 78 668 92 692 86C682 100 684 106 692 116C668 122 650 108 629 114Z" fill="#D6B47A" stroke="#7A5A2C"/>
        <circle cx="632" cy="82" r="3" fill="#A9834C"/>
      </g>
    </g>

    <!-- Forward adventure trail emerging from his pointing hand -->
    <g>
      <path data-guide-trail d="M748 152C792 146 826 168 876 150" stroke="#A9834C" stroke-width="2.4" stroke-dasharray="5 6"/>
      <path d="M884 146L892 149L883 155" stroke="#A9834C" stroke-width="2" opacity=".7"/>
    </g>
  </svg>`;

  const galleryEyebrow = home.gallery.eyebrow
    ? `\n        <p class="eyebrow">${esc(home.gallery.eyebrow)}</p>`
    : '';

  const howSteps = home.how.steps.map((step) => {
    if (step.icon && ICONS[step.icon]) {
      return `        <li class="has-icon"><span class="timeline-icon">${ICONS[step.icon]}</span><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></li>`;
    }
    return `        <li><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></li>`;
  }).join('\n');

  const galleryHtml = renderPhotoGrid(home.gallery.photos, '');
  const reviewsHtml = renderReviews(home.gallery.reviews);

  const managerCards = team.managers.map((m) => `        <div class="manager">
          <p class="manager-name">${esc(m.name)}</p>
          <p class="small-note">${esc(m.role)}</p>
          <a class="text-link" data-wa="${esc(waText)}" href="${esc(waUrl)}" target="_blank" rel="noopener">Написать в WhatsApp →</a>
        </div>`).join('\n');

  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(home.title)}</title>
<meta name="description" content="${esc(home.description)}">
<link rel="canonical" href="${esc(baseUrl)}/">
<meta property="og:type" content="website">
<meta property="og:locale" content="ru_RU">
<meta property="og:site_name" content="${esc(brand.name)}">
<meta property="og:url" content="${esc(baseUrl)}/">
<meta property="og:title" content="${esc(home.title)}">
<meta property="og:description" content="${esc(home.ogDescription)}">
<meta property="og:image" content="${esc(baseUrl)}/${esc(home.ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${esc(brand.themeColor)}">
<link rel="icon" href="assets/icons/favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Brygada+1918:ital,wght@0,500;0,700;1,500&family=Golos+Text:wght@400;500;600&display=swap">
<link rel="stylesheet" href="assets/styles.css">
<script type="application/ld+json">
${jsonLd}
</script>
</head>
<body>
<a class="skip" href="#main">Перейти к содержанию</a>

<div class="intro" id="intro">
  <img src="assets/logo/logo-animated-light-bg.svg" alt="" width="520" height="246">
  <button class="intro-skip" type="button">Пропустить</button>
</div>
<script>
  // The logo intro plays at most once a day (in-app browsers often lose sessionStorage between taps).
  // A tap, any key or the button skips it.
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

${renderHeader(site, { isTour: false, waText, ctaLabel: 'WhatsApp' })}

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
            Написать в WhatsApp
          </a>
          <a class="btn btn-ghost" href="#tours">Смотреть туры</a>
        </div>
        <p class="hero-note">${esc(home.hero.note)}</p>
      </div>
      <div class="globe" data-globe="home" data-label="${esc(home.globeLabel)}"></div>
    </div>
  </section>

  <section class="section tight" id="tours" aria-labelledby="tours-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">Ближайшие выезды</p>
        <h2 id="tours-title">Куда едем</h2>
      </div>
${tourCards}
${soonBlock}
    </div>
  </section>

  <section class="why-deck" id="why" data-why-deck aria-labelledby="why-title">
    <div class="why-sticky">
      <div class="wrap why-viewport">
        <div class="why-stage">
          <article class="why-slide why-slide-intro" data-why-slide="0">
            <div class="why-intro-panel">
              <p class="eyebrow">${esc(home.why.eyebrow)}</p>
              <h2 id="why-title">${esc(home.why.title)}</h2>
              <p class="lead">Три вещи, благодаря которым вы просто собираете чемодан — а остальное работает само.</p>
              <hr class="rule">
              <p class="why-scroll-cue"><span aria-hidden="true"></span>Листайте вниз — презентация повернётся</p>
            </div>
          </article>

          <article class="why-slide" data-why-slide="1">
            <div class="why-slide-head">
              <p class="eyebrow">01 · Организация</p>
              <h3>${esc(home.why.items[0].title)}</h3>
              <p class="lead">${esc(home.why.items[0].text)}</p>
            </div>
            <div class="why-org-grid">
${whyOrgCards}
            </div>
          </article>

          <article class="why-slide" data-why-slide="2">
            <div class="why-docs-grid">
              <div class="why-slide-head">
                <p class="eyebrow">02 · Документы</p>
                <h3>${esc(home.why.items[1].title)}</h3>
                <p class="lead">${esc(home.why.items[1].text)}</p>
                ${home.why.items[1].note ? `<p class="small-note">${esc(home.why.items[1].note)}</p>` : ''}
                <div class="why-doc-pills">
${docPillsHtml}
                </div>
              </div>
              <div class="why-env-wrap">
${whyEnvSvg}
              </div>
            </div>
          </article>

          <article class="why-slide" data-why-slide="3">
            <div class="why-group-head">
              <div class="why-slide-head">
                <p class="eyebrow">03 · Группа и гид</p>
                <h3>${esc(home.why.items[2].title)}</h3>
                <p class="lead">${esc(home.why.items[2].text)}</p>
              </div>
              <span class="why-group-status" data-group-status>1 турист в группе</span>
            </div>
            <div class="why-group-stage">
${whyGroupSvg}
            </div>
          </article>
        </div>

        <div class="why-controls" aria-label="Слайды презентации">
          <div class="why-progress" aria-hidden="true"><div class="why-progress-fill"></div></div>
          <div class="why-nav">
            <button type="button" data-why-jump="0" aria-current="step">Вступление</button>
            <button type="button" data-why-jump="1">Организация</button>
            <button type="button" data-why-jump="2">Документы</button>
            <button type="button" data-why-jump="3">Группа и гид</button>
          </div>
        </div>
      </div>
    </div>
  </section>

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
          <div class="avatar"><img src="${esc(team.founder.photo)}" alt="${esc(team.founder.name)}" width="512" height="512" loading="lazy"></div>
          <div><p class="person-name">${esc(team.founder.name)}</p><p class="person-role">${esc(team.founder.role)}</p></div>
        </div>
      </div>
      <dl class="facts">
        <div><dt>Компания</dt><dd>${esc(legal.company)}</dd></div>
        <div><dt>ИИН</dt><dd>${esc(legal.iin)}</dd></div>
        <div><dt>Турагентская деятельность</dt><dd>${esc(legal.notice)}</dd></div>
        <div><dt>Офис</dt><dd>${esc(contacts.address)}</dd></div>
        <div><dt>Часы работы</dt><dd>${esc(contacts.hours)}</dd></div>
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
            Написать в WhatsApp
          </a>
          <a class="btn btn-ghost" data-tel href="tel:${esc(contacts.phone)}">
            ${ICONS.phone}
            Позвонить
          </a>
        </div>
      </div>
      <div class="managers">
${managerCards}
      </div>
    </div>
  </section>

</main>

${renderFooter(site, tours, { isTour: false, waText })}

${renderContactBar(site, { waText })}

<script src="assets/site.js"></script>
<script src="assets/why-deck.js"></script>
<script src="assets/globe-scenes.js"></script>
<script src="assets/globe.js"></script>
</body>
</html>
`;
}

module.exports = { renderHome };
