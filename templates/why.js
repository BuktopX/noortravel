const { esc, ICONS } = require('./partials');

function renderWhy(site) {
  const { home } = site;
  const items = (home.why && home.why.items) || [];
  const orgItem = items[0] || {
    title: 'Мы берём организацию на себя',
    text: 'Отели, билеты, пересадки и программа продуманы заранее.'
  };
  const docsItem = items[1] || {
    title: 'Помогаем с документами',
    text: 'Подскажем, что собрать, и подадим документы за вас.',
    note: 'Решение по визе принимает консульство.'
  };
  const groupItem = items[2] || {
    title: 'Небольшая группа 6–8 человек',
    text: 'Местный гид встречает вас и ведёт по маршруту.'
  };

  const coverArtSvg = `<svg class="why-cover-art" viewBox="0 0 420 420" fill="none" stroke="#13203A" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <defs>
      <radialGradient id="whyCoverGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#EBD7B4" stop-opacity=".55"/>
        <stop offset="65%" stop-color="#EBD7B4" stop-opacity=".14"/>
        <stop offset="100%" stop-color="#EBD7B4" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="210" cy="210" r="196" fill="url(#whyCoverGlow)" stroke="none"/>
    <circle cx="210" cy="210" r="176" stroke-width="1" stroke-dasharray="2 6" opacity=".36"/>
    <circle cx="210" cy="210" r="154" stroke-width="1.2" opacity=".28"/>
    <circle cx="210" cy="210" r="118" stroke="#A9834C" stroke-width="1" stroke-dasharray="4 5" opacity=".45"/>
    <ellipse cx="210" cy="210" rx="68" ry="154" stroke-width="1" opacity=".22"/>
    <ellipse cx="210" cy="210" rx="154" ry="68" stroke-width="1" opacity=".22"/>
    <path d="M210 34V62M210 358V386M34 210H62M358 210H386" stroke="#A9834C" stroke-width="1.5" opacity=".7"/>
    <path d="M210 66L228 192L354 210L228 228L210 354L192 228L66 210L192 192Z" stroke="#A9834C" stroke-width="1.3" fill="#E9D3AD" fill-opacity=".24"/>
    <path d="M210 104L220 200L316 210L220 220L210 316L200 220L104 210L200 200Z" stroke="#13203A" stroke-width=".9" opacity=".32"/>
    <circle cx="210" cy="210" r="18" fill="#FBF8F2" stroke="#A9834C" stroke-width="1.4"/>
    <circle cx="210" cy="210" r="5" fill="#A9834C" stroke="none"/>
    <!-- Decorative flight arc & plane -->
    <path d="M96 312C150 250 232 162 320 112" stroke="#A9834C" stroke-width="1.5" stroke-dasharray="4 6" opacity=".7"/>
    <g transform="translate(324 110) rotate(-28)">
      <path d="M-12 0L5 -2.5L15 0L5 2.5Z" fill="#13203A" stroke="none"/>
      <path d="M-2 -1.5L-8 -10L-3 -10L3 -1.5ZM-2 1.5L-8 10L-3 10L3 1.5Z" fill="#13203A" stroke="none"/>
    </g>
  </svg>`;

  const hotelSvg = `<svg viewBox="0 0 320 220" fill="none" stroke="#13203A" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="whySkyHotel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F7EBD5"/>
        <stop offset="72%" stop-color="#FBF7EE"/>
        <stop offset="100%" stop-color="#FBF7EE" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="whyRoofSlate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#536885"/>
        <stop offset="100%" stop-color="#374B67"/>
      </linearGradient>
    </defs>
    <ellipse cx="160" cy="112" rx="138" ry="88" fill="url(#whySkyHotel)" stroke="none"/>
    <g fill="#A9834C" stroke="none">
      <path d="M126 24l2.2 5.2 5.4.6-4.1 3.7 1.2 5.3-4.7-2.8-4.7 2.8 1.2-5.3-4.1-3.7 5.4-.6z"/>
      <path d="M148 18l2.5 5.8 6.1.7-4.6 4.1 1.3 6-5.3-3.1-5.3 3.1 1.3-6-4.6-4.1 6.1-.7z"/>
      <path d="M172 18l2.5 5.8 6.1.7-4.6 4.1 1.3 6-5.3-3.1-5.3 3.1 1.3-6-4.6-4.1 6.1-.7z"/>
      <path d="M194 24l2.2 5.2 5.4.6-4.1 3.7 1.2 5.3-4.7-2.8-4.7 2.8 1.2-5.3-4.1-3.7 5.4-.6z"/>
    </g>
    <ellipse cx="160" cy="196" rx="128" ry="9" fill="#E3D7C3" stroke="none"/>
    <path d="M28 195H292" stroke-width="1.4" stroke-opacity=".45"/>
    <g stroke-width="1.2">
      <path d="M48 173L54 195H68L74 173Z" fill="#C97A57"/>
      <path d="M46 173H76" stroke-width="1.6"/>
      <path d="M61 173V144" stroke-width="1.4"/>
      <path d="M61 120C50 132 47 154 54 169C58 171 64 171 68 169C75 154 72 132 61 120Z" fill="#95AE8A"/>
      <path d="M246 173L252 195H266L272 173Z" fill="#C97A57"/>
      <path d="M244 173H274" stroke-width="1.6"/>
      <path d="M259 173V144" stroke-width="1.4"/>
      <path d="M259 120C248 132 245 154 252 169C256 171 262 171 266 169C273 154 270 132 259 120Z" fill="#95AE8A"/>
    </g>
    <rect x="78" y="76" width="164" height="119" fill="#FBF8F2" stroke-width="1.6"/>
    <path d="M78 144H242" stroke-width="1.3"/>
    <path d="M78 156H122M198 156H242M78 169H122M198 169H242M78 182H122M198 182H242" stroke-width=".9" stroke-opacity=".28"/>
    <path d="M70 76L88 45H232L250 76Z" fill="url(#whyRoofSlate)" stroke-width="1.6"/>
    <path d="M88 45H232M96 40V45M128 40V45M160 40V45M192 40V45M224 40V45M92 40H228" stroke-width="1.1"/>
    <g stroke-width="1.2">
      <path d="M100 69V56C100 50 116 50 116 56V69Z" fill="#FBF8F2"/>
      <path d="M108 52V69M100 61H116" stroke-width=".9"/>
      <path d="M152 69V54C152 47 168 47 168 54V69Z" fill="#FBF8F2"/>
      <path d="M160 49V69M152 60H168" stroke-width=".9"/>
      <path d="M204 69V56C204 50 220 50 220 56V69Z" fill="#FBF8F2"/>
      <path d="M212 52V69M204 61H220" stroke-width=".9"/>
    </g>
    <rect x="74" y="76" width="172" height="7" fill="#ECE2CE" stroke-width="1.2"/>
    <g stroke-width="1.3">
      <path d="M94 128V99C94 90 118 90 118 99V128Z" fill="#DFC8A2"/>
      <path class="org-win-glow" d="M96 126V100C96 92 116 92 116 100V126Z" fill="#FBE1A2" stroke="none"/>
      <path d="M106 92V128M94 111H118" stroke-width=".9"/>
      <path d="M148 128V99C148 90 172 90 172 99V128Z" fill="#DFC8A2"/>
      <path class="org-win-glow" d="M150 126V100C150 92 170 92 170 100V126Z" fill="#FBE1A2" stroke="none"/>
      <path d="M160 92V128M148 111H172" stroke-width=".9"/>
      <path d="M202 128V99C202 90 226 90 226 99V128Z" fill="#DFC8A2"/>
      <path class="org-win-glow" d="M204 126V100C204 92 224 92 224 100V126Z" fill="#FBE1A2" stroke="none"/>
      <path d="M214 92V128M202 111H226" stroke-width=".9"/>
    </g>
    <g stroke-width="1">
      <rect x="91" y="121" width="30" height="10" fill="none"/>
      <path d="M97 121V131M103 121V131M109 121V131M115 121V131"/>
      <rect x="145" y="121" width="30" height="10" fill="none"/>
      <path d="M151 121V131M157 121V131M163 121V131M169 121V131"/>
      <rect x="199" y="121" width="30" height="10" fill="none"/>
      <path d="M205 121V131M211 121V131M217 121V131M223 121V131"/>
    </g>
    <g stroke-width="1.2">
      <rect x="92" y="153" width="22" height="27" rx="2" fill="#E8DCC6"/>
      <rect class="org-win-glow" x="94" y="155" width="18" height="23" rx="1" fill="#FAD994" stroke="none"/>
      <path d="M103 153V180M92 167H114" stroke-width=".9"/>
      <rect x="206" y="153" width="22" height="27" rx="2" fill="#E8DCC6"/>
      <rect class="org-win-glow" x="208" y="155" width="18" height="23" rx="1" fill="#FAD994" stroke="none"/>
      <path d="M217 153V180M206 167H228" stroke-width=".9"/>
    </g>
    <path d="M132 195V155C132 142 145 136 160 136C175 136 188 142 188 155V195" fill="#ECE2CE" stroke-width="1.5"/>
    <path class="org-win-glow" d="M142 191V157C142 149 150 145 160 145C170 145 178 149 178 157V191Z" fill="#FCE2A6" stroke="none"/>
    <path d="M142 191V157C142 149 150 145 160 145C170 145 178 149 178 157V191" stroke-width="1.2"/>
    <path d="M160 145V191" stroke-width="1.1"/>
    <path d="M126 146H194L199 157H121Z" fill="#A9834C" stroke-width="1.3"/>
    <path d="M136 146L134 157M148 146L147 157M160 146V157M172 146L173 157M184 146L186 157" stroke="#FBF8F2" stroke-width="2.2"/>
    <path d="M126 146H194L199 157H121Z" fill="none" stroke="#13203A" stroke-width="1.3"/>
    <circle class="org-win-glow" cx="127" cy="160" r="8" fill="#FAD78B" stroke="none" opacity=".7"/>
    <circle class="org-win-glow" cx="193" cy="160" r="8" fill="#FAD78B" stroke="none" opacity=".7"/>
    <path d="M124 156H130L129 164H125ZM190 156H196L195 164H191Z" fill="#D6B47A" stroke-width="1"/>
    <rect x="128" y="190" width="64" height="5" fill="#DFD4C0" stroke-width="1"/>
  </svg>`;

  const ticketsSvg = `<svg viewBox="0 0 320 220" fill="none" stroke="#13203A" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="whySkyPlane" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#E7EFF6"/>
        <stop offset="100%" stop-color="#FBF7EE"/>
      </linearGradient>
    </defs>
    <ellipse cx="162" cy="112" rx="136" ry="86" fill="url(#whySkyPlane)" stroke="none"/>
    <path d="M36 106C88 52 176 34 268 38" stroke="#A9834C" stroke-width="1.6" stroke-dasharray="4 6"/>
    <g transform="translate(262 38) rotate(-8)">
      <path d="M-14 0L6 -3L18 0L6 3Z" fill="#13203A" stroke="none"/>
      <path d="M-3 -2L-10 -12L-4 -12L4 -2ZM-3 2L-10 12L-4 12L4 2Z" fill="#13203A" stroke="none"/>
      <path d="M-12 -1L-17 -7L-13 -7L-9 -1Z" fill="#A9834C" stroke="none"/>
    </g>
    <g transform="rotate(-14 102 126)">
      <rect x="44" y="68" width="96" height="122" rx="8" fill="#1D2F53" stroke-width="1.5"/>
      <rect x="52" y="76" width="80" height="106" rx="5" stroke="#D6B47A" stroke-width=".9" stroke-opacity=".75"/>
      <circle cx="92" cy="118" r="14" stroke="#D6B47A" stroke-width="1.1"/>
      <ellipse cx="92" cy="118" rx="6" ry="14" stroke="#D6B47A" stroke-width=".9"/>
      <path d="M78 118H106" stroke="#D6B47A" stroke-width=".9"/>
    </g>
    <g transform="rotate(-4 148 112)">
      <path d="M56 72H214C217 79 224 81 230 74V142C224 135 217 137 214 144H56V72Z" fill="#FFFDF9" stroke-width="1.6"/>
      <path d="M56 72H214C215 76 218 79 222 80V88H56Z" fill="#E9D3AD" stroke="none"/>
      <path d="M56 88H229" stroke-width="1"/>
      <path d="M188 73V143" stroke-dasharray="3 4" stroke-width="1.1" stroke-opacity=".55"/>
      <text x="68" y="83" fill="#13203A" stroke="none" font-family="Golos Text,sans-serif" font-size="8" font-weight="700" letter-spacing="1.4">NOOR PASS</text>
      <text x="68" y="109" fill="#13203A" stroke="none" font-family="Brygada 1918,serif" font-size="16" font-weight="700">ALA</text>
      <path d="M108 103H128M124 100L128 103L124 106" stroke="#A9834C" stroke-width="1.5"/>
      <text x="136" y="109" fill="#13203A" stroke="none" font-family="Brygada 1918,serif" font-size="16" font-weight="700">TYO</text>
      <g fill="#13203A" stroke="none" opacity=".75">
        <rect x="68" y="122" width="2" height="12"/><rect x="72" y="122" width="1" height="12"/>
        <rect x="75" y="122" width="3" height="12"/><rect x="80" y="122" width="1" height="12"/>
        <rect x="83" y="122" width="2" height="12"/><rect x="88" y="122" width="3" height="12"/>
        <rect x="93" y="122" width="1" height="12"/><rect x="96" y="122" width="2" height="12"/>
        <rect x="101" y="122" width="1" height="12"/><rect x="104" y="122" width="3" height="12"/>
      </g>
      <circle class="org-win-glow" cx="158" cy="126" r="11" stroke="#B8432F" stroke-width="1" stroke-dasharray="2 1.5"/>
      <text x="195" y="106" fill="#7A5A2C" stroke="none" font-family="Golos Text,sans-serif" font-size="7" font-weight="700">SEAT 14A</text>
      <text x="195" y="120" fill="#4E5568" stroke="none" font-family="Golos Text,sans-serif" font-size="7">GATE B4</text>
    </g>
    <g transform="rotate(6 202 152)">
      <rect x="116" y="114" width="160" height="72" rx="9" fill="#F6EFE2" stroke-width="1.6"/>
      <rect x="116" y="114" width="160" height="16" rx="9 9 0 0" fill="#D5E3EE" stroke="none"/>
      <path d="M116 130H276" stroke-width="1.1"/>
      <text x="128" y="125" fill="#13203A" stroke="none" font-family="Golos Text,sans-serif" font-size="7.5" font-weight="700" letter-spacing="1">EXPRESS RAIL</text>
      <path d="M128 146H188M128 158H176M128 170H162" stroke-width="1.2" stroke-opacity=".6"/>
      <rect x="200" y="138" width="64" height="38" rx="5" fill="#FFFDF9" stroke-width="1.2"/>
      <path d="M210 163C210 153 217 148 232 148C246 148 253 153 255 163H210Z" fill="#ECE4D5" stroke-width="1.2"/>
      <path d="M218 154H244" stroke="#1F3F86" stroke-width="2"/>
      <path d="M206 168H258" stroke="#A9834C" stroke-width="1.2"/>
    </g>
  </svg>`;

  const routeSvg = `<svg viewBox="0 0 320 220" fill="none" stroke="#13203A" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="whyMapPaper" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFDF8"/>
        <stop offset="100%" stop-color="#F2E9D8"/>
      </linearGradient>
    </defs>
    <path d="M34 52L96 36L158 50L220 36L282 52V178L220 164L158 178L96 164L34 178Z" fill="#DDD2BF" stroke="none" transform="translate(4 6)"/>
    <path d="M34 50L96 34L158 48L220 34L282 50V176L220 162L158 176L96 162L34 176Z" fill="url(#whyMapPaper)" stroke-width="1.6"/>
    <path d="M40 120C68 112 88 128 118 118C144 109 166 132 198 118C228 104 252 122 276 114V169L220 156L158 170L96 156L40 169Z" fill="#DDE9F1" stroke="none"/>
    <path d="M126 52C152 60 184 44 218 56C240 64 258 54 276 62V104C244 108 214 96 178 102C148 107 132 88 126 52Z" fill="#E3ECD9" stroke="none"/>
    <path d="M96 34V162M220 34V162" stroke-width="1.1" stroke-opacity=".25"/>
    <path d="M158 48V176" stroke-width="1.2" stroke-opacity=".35"/>
    <path d="M172 72C188 64 206 76 218 68" stroke-width=".9" stroke-opacity=".35"/>
    <path d="M50 82C66 76 80 86 92 80" stroke-width=".9" stroke-opacity=".35"/>
    <path d="M176 92L188 72L200 92Z" fill="#ECE4D5" stroke-width="1.1"/>
    <path d="M188 72L193 80L183 80Z" fill="#FFFDF8" stroke="none"/>
    <path d="M210 66H230M214 70H226M216 66V80M224 66V80" stroke="#B8432F" stroke-width="1.4"/>
    <path data-map-route d="M72 132C98 106 122 102 146 118C168 132 192 98 220 96C236 95 246 106 254 114" stroke="#A9834C" stroke-width="2.5" stroke-dasharray="5 5"/>
    <g>
      <path d="M72 132C72 132 61 117 61 109C61 103 66 98 72 98C78 98 83 103 83 109C83 117 72 132 72 132Z" fill="#E8D2AC" stroke-width="1.3"/>
      <circle cx="72" cy="109" r="3.5" fill="#13203A" stroke="none"/>
      <path d="M148 118C148 118 137 103 137 95C137 89 142 84 148 84C154 84 159 89 159 95C159 103 148 118 148 118Z" fill="#C97A57" stroke-width="1.3"/>
      <circle cx="148" cy="95" r="3.5" fill="#FFFDF8" stroke="none"/>
      <path d="M254 114C254 114 242 97 242 89C242 82 247 77 254 77C261 77 266 82 266 89C266 97 254 114 254 114Z" fill="#A9834C" stroke-width="1.3"/>
      <circle cx="254" cy="89" r="4" fill="#FFFDF8" stroke="none"/>
    </g>
    <g transform="translate(64 66)">
      <circle cx="0" cy="0" r="16" fill="#FBF8F2" stroke-width="1.2"/>
      <circle cx="0" cy="0" r="12" stroke-width=".8" stroke-opacity=".4"/>
      <path d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" fill="#A9834C" stroke-width=".9"/>
    </g>
    <g transform="translate(242 152) rotate(-32)">
      <rect x="-42" y="-5" width="70" height="10" rx="3" fill="#1D2F53" stroke-width="1.2"/>
      <path d="M28 -4L44 0L28 4Z" fill="#D6B47A" stroke-width="1.1"/>
      <path d="M34 0H42" stroke="#13203A" stroke-width=".9"/>
      <rect x="20" y="-5" width="6" height="10" fill="#A9834C" stroke-width="1"/>
    </g>
  </svg>`;

  const orgCards = [
    { title: 'Отели', desc: 'Проверенные отели с удобным расположением и завтраками.', svg: hotelSvg },
    { title: 'Билеты и перелёты', desc: 'Авиарейсы, поезда и входные билеты оформлены заранее.', svg: ticketsSvg },
    { title: 'Программа по дням', desc: 'Выверенный маршрут, трансферы и комфортный темп.', svg: routeSvg }
  ].map((card, i) => `              <article class="why-org-card" data-org-card="${i}">
                <div class="why-org-art">${card.svg}</div>
                <div class="why-org-copy">
                  <span class="why-org-num">0${i + 1}</span>
                  <h4>${esc(card.title)}</h4>
                  <p>${esc(card.desc)}</p>
                </div>
              </article>`).join('\n');

  const docLabels = ['Загранпаспорт', 'Анкета', 'Авиа и отели', 'Справки', 'Страховка'];
  const docPills = docLabels.map((lbl, i) => `              <span class="why-doc-pill" data-doc-pill="${i}">${ICONS.check}${esc(lbl)}</span>`).join('\n');

  const envelopeSvg = `<svg class="why-env-svg" viewBox="0 0 580 460" fill="none" stroke="#13203A" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <defs>
      <linearGradient id="whyEnvBackGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D7C9AE"/>
        <stop offset="100%" stop-color="#EADFC9"/>
      </linearGradient>
      <linearGradient id="whyEnvFrontGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFDF8"/>
        <stop offset="100%" stop-color="#F5EDE0"/>
      </linearGradient>
      <pattern id="whyEnvLining" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M9 0L18 9L9 18L0 9Z" fill="none" stroke="#A9834C" stroke-width=".6" stroke-opacity=".28"/>
      </pattern>
    </defs>
    <ellipse cx="290" cy="426" rx="224" ry="14" fill="#DDD2BF" stroke="none" opacity=".75"/>
    <g class="env-back">
      <path d="M68 202L290 52L512 202V402C512 414 502 424 490 424H90C78 424 68 414 68 402Z" fill="#EFE5D2" stroke-width="1.8"/>
      <path d="M78 202L290 62L502 202Z" fill="url(#whyEnvLining)" stroke="none"/>
      <path d="M80 202L290 86L500 202V350H80Z" fill="url(#whyEnvBackGrad)" stroke="none"/>
    </g>
    <g class="env-docs">
      <!-- 0: Passport -->
      <g data-env-doc="0">
        <g transform="rotate(-11 168 256)">
          <rect x="118" y="136" width="100" height="158" rx="9" fill="#1C2E52" stroke-width="1.6"/>
          <rect x="125" y="143" width="86" height="144" rx="5" stroke="#D6B47A" stroke-width="1" stroke-opacity=".8"/>
          <circle cx="168" cy="188" r="18" stroke="#D6B47A" stroke-width="1.4"/>
          <ellipse cx="168" cy="188" rx="8" ry="18" stroke="#D6B47A" stroke-width="1"/>
          <path d="M150 188H186" stroke="#D6B47A" stroke-width="1"/>
          <text x="168" y="228" text-anchor="middle" fill="#D6B47A" stroke="none" font-family="Golos Text,sans-serif" font-size="8" font-weight="600" letter-spacing="1.4">PASSPORT</text>
        </g>
      </g>
      <!-- 1: Application form -->
      <g data-env-doc="1">
        <g transform="rotate(-5 228 242)">
          <rect x="172" y="118" width="112" height="172" rx="6" fill="#FFFDF8" stroke-width="1.6"/>
          <rect x="172" y="118" width="112" height="22" rx="6 6 0 0" fill="#ECE2CE" stroke="none"/>
          <path d="M172 140H284" stroke-width="1"/>
          <text x="228" y="132" text-anchor="middle" fill="#13203A" stroke="none" font-family="Golos Text,sans-serif" font-size="6.8" font-weight="700" letter-spacing=".7">ВИЗОВАЯ АНКЕТА</text>
          <rect x="184" y="150" width="28" height="36" rx="3" fill="#DDE8F2" stroke-width="1.1"/>
          <circle cx="198" cy="164" r="5" fill="#13203A" stroke="none" opacity=".3"/>
          <path d="M190 182C190 175 206 175 206 182" fill="#13203A" stroke="none" opacity=".3"/>
          <path d="M222 154H270M222 165H262M222 176H268M184 200H270M184 212H258M184 224H242" stroke-width="1.2" stroke-opacity=".55"/>
          <rect x="184" y="236" width="9" height="9" rx="2" fill="#E8D2AC" stroke-width="1"/>
          <rect x="200" y="236" width="9" height="9" rx="2" fill="#E8D2AC" stroke-width="1"/>
          <path d="M244 234L253 243L268 225" stroke="#A9834C" stroke-width="2.4"/>
        </g>
      </g>
      <!-- 2: Flight & hotel voucher -->
      <g data-env-doc="2">
        <g>
          <rect x="232" y="106" width="116" height="182" rx="7" fill="#FFFDF9" stroke-width="1.7"/>
          <rect x="232" y="106" width="116" height="26" rx="7 7 0 0" fill="#1D2F53" stroke="none"/>
          <text x="290" y="122" text-anchor="middle" fill="#FBF8F2" stroke="none" font-family="Golos Text,sans-serif" font-size="7.5" font-weight="600" letter-spacing="1.2">NOOR VOUCHER</text>
          <path d="M248 152L264 147L257 159L270 163L248 166L242 157Z" fill="#A9834C" stroke="none"/>
          <path d="M276 152H330M276 163H318M246 184H332M246 197H320M246 210H298" stroke-width="1.3" stroke-opacity=".6"/>
          <path d="M244 226H336" stroke-dasharray="3 4" stroke-width="1" stroke-opacity=".45"/>
          <rect x="252" y="234" width="76" height="20" rx="10" stroke="#7A5A2C" stroke-width="1.2" fill="#F7EBD5"/>
          <text x="290" y="247" text-anchor="middle" fill="#7A5A2C" stroke="none" font-family="Golos Text,sans-serif" font-size="7.2" font-weight="700" letter-spacing=".9">CONFIRMED</text>
        </g>
      </g>
      <!-- 3: Bank & work certificate -->
      <g data-env-doc="3">
        <g transform="rotate(5 352 242)">
          <rect x="296" y="120" width="112" height="170" rx="6" fill="#F9F4EA" stroke-width="1.6"/>
          <path d="M312 142H392" stroke="#A9834C" stroke-width="2.2"/>
          <path d="M312 156H388M312 169H376M312 182H384M312 195H364M312 208H378" stroke-width="1.2" stroke-opacity=".55"/>
          <circle cx="370" cy="232" r="16" stroke="#B8432F" stroke-width="1.4" stroke-dasharray="2 1.5"/>
          <circle cx="370" cy="232" r="10" stroke="#B8432F" stroke-width=".9"/>
          <path d="M314 236C324 226 332 242 344 230" stroke="#13203A" stroke-width="1.4"/>
        </g>
      </g>
      <!-- 4: Travel insurance -->
      <g data-env-doc="4">
        <g transform="rotate(11 412 256)">
          <rect x="358" y="138" width="104" height="156" rx="7" fill="#EBF2F7" stroke-width="1.6"/>
          <path d="M410 158L434 167V186C434 202 423 214 410 221C397 214 386 202 386 186V167Z" fill="#FFFDF8" stroke-width="1.5"/>
          <path d="M410 175V201M397 188H423" stroke="#A9834C" stroke-width="2.6"/>
          <path d="M376 236H442M384 248H432" stroke-width="1.2" stroke-opacity=".55"/>
        </g>
      </g>
    </g>
    <g class="env-front">
      <path d="M68 202L254 328L68 416Z" fill="#EFE5D2" stroke-width="1.4"/>
      <path d="M512 202L326 328L512 416Z" fill="#E9DEC8" stroke-width="1.4"/>
      <path d="M68 202L258 326C277 339 303 339 322 326L512 202V402C512 414 502 424 490 424H90C78 424 68 414 68 402Z" fill="url(#whyEnvFrontGrad)" stroke-width="1.8"/>
      <path d="M74 414L228 310M506 414L352 310" stroke-width="1.2" stroke-opacity=".2"/>
      <path d="M84 218L260 334C278 346 302 346 320 334L496 218" stroke="#A9834C" stroke-width="1.1" stroke-dasharray="3 4" stroke-opacity=".65"/>
      <circle class="env-halo" data-env-halo cx="290" cy="348" r="38" fill="#F4DFAF" stroke="none" opacity="0"/>
      <g class="env-seal" data-env-seal>
        <circle cx="290" cy="348" r="27" fill="#E8D2AC" stroke="#A9834C" stroke-width="2"/>
        <circle cx="290" cy="348" r="21" stroke="#7A5A2C" stroke-width="1.1" stroke-dasharray="2.2 2.8"/>
        <path d="M282 357V339L298 357V339" stroke="#13203A" stroke-width="2.2"/>
      </g>
    </g>
  </svg>`;

  const groupSvg = `<svg class="why-group-svg" viewBox="0 0 960 356" fill="none" stroke="#13203A" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <defs>
      <clipPath id="whyGroundClip">
        <rect x="0" y="0" width="960" height="298"/>
      </clipPath>
      <linearGradient id="whySkyGroup" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F7ECDA" stop-opacity=".85"/>
        <stop offset="100%" stop-color="#FBF8F2" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="whyRockSun" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#EDE2CE"/>
        <stop offset="100%" stop-color="#D4C5AC"/>
      </linearGradient>
    </defs>
    <!-- Watercolor morning horizon sky, mountain ridge & trail ground -->
    <rect x="14" y="14" width="932" height="284" rx="16" fill="url(#whySkyGroup)" stroke="none"/>
    <path d="M18 264C98 228 176 244 264 222C344 202 426 242 522 218C616 194 714 232 820 206C868 194 908 212 942 222V296H18Z" fill="#ECE3D2" stroke="none" opacity=".78"/>
    <path d="M18 278C140 256 260 272 390 256C510 242 640 264 780 248C850 240 906 250 942 256V296H18Z" fill="#E3D8C4" stroke="none" opacity=".55"/>
    <path d="M28 297H932" stroke-width="1.5" stroke-opacity=".3"/>
    <path d="M56 297C240 295 430 295 628 297" stroke="#A9834C" stroke-width="1.3" stroke-dasharray="4 7" stroke-opacity=".36"/>

    <!-- 6 Stylish Tailored Travelers in One Exact Horizontal Line (baseline y = 297) -->
    <!-- 0: Camel belted trench coat, crimson beret, crossbody camera (starts visible) -->
    <g data-tourist="0" stroke-width="1.45">
      <ellipse cx="78" cy="298" rx="19" ry="4" fill="#CFC4AF" stroke="none"/>
      <!-- Tailored trousers & leather boots -->
      <path d="M68 242H77L75 291H66Z" fill="#2A3A57"/>
      <path d="M79 242H88L90 291H81Z" fill="#22304A"/>
      <path d="M65 291H76V295C76 297 73 297 65 297Z" fill="#13203A"/>
      <path d="M80 291H92V295C92 297 89 297 80 297Z" fill="#13203A"/>
      <!-- Belted camel trench + lapels + sleeves -->
      <path d="M64 176C67 169 72 167 78 167C84 167 89 169 92 176L98 244H58Z" fill="#DFC098"/>
      <path d="M72 168L78 184L84 168" fill="#FBF8F2"/>
      <path d="M62 204H94" stroke="#7A5A2C" stroke-width="2"/>
      <path d="M64 178L55 218L61 220L66 192" fill="#DFC098"/>
      <path d="M92 178L101 218L95 220L90 192" fill="#DFC098"/>
      <!-- Hands -->
      <circle cx="58" cy="221" r="3" fill="#F3D8BF"/>
      <circle cx="98" cy="221" r="3" fill="#F3D8BF"/>
      <!-- Crossbody camera strap & camera -->
      <path d="M88 172L62 218" stroke-width="1.2"/>
      <rect x="55" y="216" width="14" height="10" rx="2" fill="#1D2F53"/>
      <circle cx="62" cy="221" r="2.6" fill="#E8D2AC"/>
      <!-- Neck & head + soft shoulder-length hair + crimson beret -->
      <path d="M64 146C62 158 63 170 67 174L89 174C93 170 94 158 92 146Z" fill="#5D4438"/>
      <rect x="74.5" y="159" width="7" height="9" fill="#F3D8BF" stroke="none"/>
      <ellipse cx="78" cy="148" rx="9.5" ry="11.5" fill="#F3D8BF"/>
      <path d="M74 148C75 147 76 147 76 148M80 148C81 147 82 147 82 148" stroke-width="1.1"/>
      <path d="M76 153C77 154 79 154 80 153" stroke-width="1"/>
      <path d="M65 142C66 132 73 128 82 129C89 130 93 135 91 142Z" fill="#B8432F"/>
    </g>

    <!-- 1: Navy overshirt, cream knit, pleated cream chinos, slate rolling suitcase -->
    <g data-tourist="1" stroke-width="1.45">
      <ellipse cx="164" cy="298" rx="22" ry="4" fill="#CFC4AF" stroke="none"/>
      <!-- Rolling carry-on -->
      <rect x="184" y="232" width="24" height="54" rx="4" fill="#7D95B0"/>
      <path d="M189 242H203M189 254H203" stroke="#FBF8F2" stroke-width=".9" stroke-opacity=".55"/>
      <path d="M196 204V232" stroke-width="1.6"/>
      <circle cx="190" cy="291" r="3" fill="#13203A"/><circle cx="202" cy="291" r="3" fill="#13203A"/>
      <!-- Cream chinos & brown leather shoes -->
      <path d="M153 226H163L161 291H151Z" fill="#E8DEC9"/>
      <path d="M165 226H175L177 291H167Z" fill="#DFD3BC"/>
      <path d="M150 291H162V295C162 297 158 297 150 297Z" fill="#5D4438"/>
      <path d="M166 291H179V295C179 297 175 297 166 297Z" fill="#5D4438"/>
      <!-- Navy overshirt + cream shirt underneath + sleeves -->
      <path d="M148 172C150 164 157 161 164 161C171 161 178 164 180 172L182 228H146Z" fill="#2A4066"/>
      <path d="M160 162H168V200H160Z" fill="#FBF8F2" stroke="none"/>
      <path d="M160 162V228M168 162V228" stroke-width=".9" stroke-opacity=".5"/>
      <path d="M148 174L140 218L146 220L151 190" fill="#2A4066"/>
      <path d="M180 174L189 216L183 218L177 190" fill="#2A4066"/>
      <circle cx="143" cy="221" r="3" fill="#F3D8BF"/>
      <circle cx="187" cy="218" r="3" fill="#F3D8BF"/>
      <!-- Neck & head -->
      <rect x="160.5" y="153" width="7" height="9" fill="#F3D8BF" stroke="none"/>
      <ellipse cx="164" cy="143" rx="9.5" ry="11.5" fill="#F3D8BF"/>
      <path d="M153 141C154 130 160 127 166 127C172 127 176 132 175 142C169 137 159 137 153 141Z" fill="#1D2638"/>
      <path d="M160 144H162M166 144H168" stroke-width="1.1"/>
      <path d="M162 149C163 150 165 150 166 149" stroke-width="1"/>
    </g>

    <!-- 2: Slate blue wool coat, sunhat, terracotta scarf, cognac crossbody bag -->
    <g data-tourist="2" stroke-width="1.45">
      <ellipse cx="250" cy="298" rx="19" ry="4" fill="#CFC4AF" stroke="none"/>
      <path d="M240 242H249L247 291H238Z" fill="#23324D"/>
      <path d="M251 242H260L262 291H253Z" fill="#1B273E"/>
      <path d="M237 291H248V295C248 297 244 297 237 297Z" fill="#6D4B3A"/>
      <path d="M252 291H264V295C264 297 260 297 252 297Z" fill="#6D4B3A"/>
      <!-- Cognac saddle bag -->
      <rect x="266" y="214" width="14" height="17" rx="3" fill="#A9834C"/>
      <!-- Slate coat + sleeves -->
      <path d="M235 174C237 167 243 164 250 164C257 164 263 167 265 174L271 244H229Z" fill="#8DA4BA"/>
      <path d="M235 176L226 218L232 220L237 192" fill="#8DA4BA"/>
      <path d="M265 176L273 216L267 218L262 192" fill="#8DA4BA"/>
      <circle cx="229" cy="221" r="3" fill="#F3D8BF"/>
      <circle cx="270" cy="218" r="3" fill="#F3D8BF"/>
      <path d="M236 144C233 158 234 168 238 172L262 172C266 168 267 158 264 144Z" fill="#6D4B3A"/>
      <!-- Warm terracotta scarf -->
      <path d="M240 165C246 175 254 175 260 165L256 178L244 178Z" fill="#C97A57"/>
      <rect x="246.5" y="156" width="7" height="10" fill="#F3D8BF" stroke="none"/>
      <ellipse cx="250" cy="146" rx="9.5" ry="11" fill="#F3D8BF"/>
      <path d="M246 146H248M252 146H254" stroke-width="1.1"/>
      <path d="M248 151C249 152 251 152 252 151" stroke-width="1"/>
      <!-- Wide brim straw travel hat -->
      <path d="M229 140C240 136 260 136 271 140" stroke="#7A5A2C" stroke-width="2.2"/>
      <path d="M237 139C240 129 260 129 263 139Z" fill="#E8D2AC"/>
      <path d="M238 137H262" stroke="#B8432F" stroke-width="1.4"/>
    </g>

    <!-- 3: Sage explorer parka, dark chinos, leather weekender duffle -->
    <g data-tourist="3" stroke-width="1.45">
      <ellipse cx="336" cy="298" rx="20" ry="4" fill="#CFC4AF" stroke="none"/>
      <path d="M325 228H335L333 291H323Z" fill="#323C4B"/>
      <path d="M337 228H347L349 291H339Z" fill="#27303D"/>
      <path d="M322 291H334V295C334 297 330 297 322 297Z" fill="#FBF8F2"/>
      <path d="M338 291H351V295C351 297 347 297 338 297Z" fill="#FBF8F2"/>
      <!-- Weekender bag -->
      <rect x="351" y="216" width="24" height="16" rx="5" fill="#7A5A2C"/>
      <path d="M357 216C357 210 369 210 369 216" stroke-width="1.2"/>
      <!-- Sage parka + cream knit collar + sleeves -->
      <path d="M320 174C322 165 329 162 336 162C343 162 350 165 352 174L354 230H318Z" fill="#9FB59A"/>
      <path d="M336 163V230" stroke-width="1" stroke-opacity=".45"/>
      <path d="M320 176L312 218L318 220L323 190" fill="#9FB59A"/>
      <path d="M352 176L360 214L354 216L349 190" fill="#9FB59A"/>
      <circle cx="315" cy="221" r="3" fill="#F3D8BF"/>
      <circle cx="357" cy="216" r="3" fill="#F3D8BF"/>
      <rect x="332.5" y="154" width="7" height="9" fill="#F3D8BF" stroke="none"/>
      <ellipse cx="336" cy="144" rx="9.5" ry="11.5" fill="#F3D8BF"/>
      <path d="M325 142C326 131 332 128 338 128C344 128 348 133 347 143C341 138 331 138 325 142Z" fill="#634535"/>
      <path d="M332 145H334M338 145H340" stroke-width="1.1"/>
      <path d="M334 150C335 151 337 151 338 150" stroke-width="1"/>
    </g>

    <!-- 4: Ivory cashmere sweater, pleated midnight skirt, tall boots, folded itinerary -->
    <g data-tourist="4" stroke-width="1.45">
      <ellipse cx="422" cy="298" rx="19" ry="4" fill="#CFC4AF" stroke="none"/>
      <path d="M412 248H420L419 291H411Z" fill="#F3D8BF"/>
      <path d="M424 248H432L433 291H425Z" fill="#F3D8BF"/>
      <path d="M410 272H420L421 296H409Z" fill="#3A2D28"/>
      <path d="M424 272H434L435 296H423Z" fill="#3A2D28"/>
      <!-- Pleated navy midi skirt -->
      <path d="M407 208H437L444 252H400Z" fill="#23375A"/>
      <path d="M414 210L410 251M422 210V251M430 210L434 251" stroke="#FBF8F2" stroke-width=".85" stroke-opacity=".35"/>
      <!-- Ivory sweater + sleeves + folded map -->
      <path d="M406 177C408 169 415 166 422 166C429 166 436 169 438 177L437 210H407Z" fill="#F8F0E2"/>
      <path d="M406 179L398 216L404 218L409 190" fill="#F8F0E2"/>
      <path d="M438 179L447 212L441 214L435 190" fill="#F8F0E2"/>
      <circle cx="401" cy="219" r="3" fill="#F3D8BF"/>
      <path d="M443 204L455 200V218L443 222Z" fill="#E8D2AC" stroke-width="1.1"/>
      <circle cx="444" cy="214" r="3" fill="#F3D8BF"/>
      <rect x="418.5" y="157" width="7" height="10" fill="#F3D8BF" stroke="none"/>
      <ellipse cx="422" cy="147" rx="9.5" ry="11" fill="#F3D8BF"/>
      <path d="M411 144C411 134 416 131 422 131C428 131 433 135 433 144" fill="#2A2422"/>
      <circle cx="435" cy="139" r="5" fill="#2A2422"/>
      <path d="M418 147H420M424 147H426" stroke-width="1.1"/>
      <path d="M420 152C421 153 423 153 424 152" stroke-width="1"/>
    </g>

    <!-- 5: Charcoal wool jacket, champagne scarf, olive backpack -->
    <g data-tourist="5" stroke-width="1.45">
      <ellipse cx="508" cy="298" rx="19" ry="4" fill="#CFC4AF" stroke="none"/>
      <rect x="486" y="176" width="14" height="36" rx="5" fill="#A9834C"/>
      <path d="M497 228H507L505 291H495Z" fill="#2C3545"/>
      <path d="M509 228H519L521 291H511Z" fill="#212836"/>
      <path d="M494 291H506V295C506 297 502 297 494 297Z" fill="#13203A"/>
      <path d="M510 291H523V295C523 297 519 297 510 297Z" fill="#13203A"/>
      <path d="M492 174C494 165 501 162 508 162C515 162 522 165 524 174L526 230H490Z" fill="#465164"/>
      <path d="M499 163C505 174 511 174 517 163L513 179H503Z" fill="#E8D2AC"/>
      <path d="M492 176L484 218L490 220L495 190" fill="#465164"/>
      <path d="M524 176L532 218L526 220L521 190" fill="#465164"/>
      <circle cx="487" cy="221" r="3" fill="#F3D8BF"/>
      <circle cx="529" cy="221" r="3" fill="#F3D8BF"/>
      <rect x="504.5" y="154" width="7" height="9" fill="#F3D8BF" stroke="none"/>
      <ellipse cx="508" cy="144" rx="9.5" ry="11.5" fill="#F3D8BF"/>
      <path d="M497 142C498 131 504 128 510 128C516 128 520 133 519 143C513 138 503 138 497 142Z" fill="#5D4438"/>
      <path d="M504 145H506M510 145H512" stroke-width="1.1"/>
      <path d="M506 150C507 151 509 151 510 150" stroke-width="1"/>
    </g>

    <!-- Sculpted Sandstone Rock Ledge rising cleanly inside ground clip -->
    <g clip-path="url(#whyGroundClip)">
      <g data-guide-rock stroke-width="1.5">
        <path d="M674 297L692 258L724 246L768 252L798 274L812 297Z" fill="url(#whyRockSun)"/>
        <path d="M724 246L736 266L798 274L768 252Z" fill="#F4ECDC" stroke="none"/>
        <path d="M674 297L692 258L724 246L736 266L732 297Z" fill="#C9BA9F" stroke="none"/>
        <path d="M674 297L692 258L724 246L768 252L798 274L812 297Z" fill="none"/>
        <path d="M692 258L736 266L768 252M736 266L732 297M756 262L774 297" stroke-width="1" stroke-opacity=".45"/>
        <path d="M664 297L670 285M670 297L676 287M810 297L816 287" stroke="#7E9670" stroke-width="1.4"/>
      </g>
    </g>

    <!-- Local Guide (appears 7th/last): Straight neutral pose -> Heroic Leader stepped onto rock, flag raised, pointing ahead -->
    <g data-guide stroke-width="1.55">
      <!-- Straight composed guide pose -->
      <g data-guide-straight>
        <ellipse cx="644" cy="298" rx="24" ry="4.5" fill="#CFC4AF" stroke="none"/>
        <!-- Tailored navy-charcoal trousers & leather boots -->
        <path d="M631 232H643L641 291H629Z" fill="#23304A"/>
        <path d="M645 232H657L659 291H647Z" fill="#1A2438"/>
        <path d="M627 291H642V295C642 297 638 297 627 297Z" fill="#4A362C"/>
        <path d="M646 291H662V295C662 297 658 297 646 297Z" fill="#4A362C"/>
        <!-- Tailored midnight-navy overcoat + lapels + champagne scarf -->
        <path d="M624 168C627 159 635 156 644 156C653 156 661 159 664 168L670 240H618Z" fill="#182745"/>
        <path d="M635 157L644 180L653 157" fill="#FBF8F2"/>
        <path d="M638 159L644 175L650 159" stroke="#D6B47A" stroke-width="3"/>
        <path d="M644 180V240" stroke="#A9834C" stroke-width="1" stroke-opacity=".45"/>
        <!-- Sleeved arms -->
        <path d="M624 170L614 218L621 220L627 188" fill="#182745"/>
        <path d="M664 170L675 216L668 218L661 188" fill="#182745"/>
        <circle cx="617" cy="221" r="3.4" fill="#F3D8BF"/>
        <circle cx="674" cy="218" r="3.4" fill="#F3D8BF"/>
        <!-- Neck & charismatic face -->
        <rect x="640" y="147" width="8" height="10" fill="#F3D8BF" stroke="none"/>
        <ellipse cx="644" cy="136" rx="10.5" ry="12.5" fill="#F3D8BF"/>
        <path d="M632 134C633 122 640 118 647 118C653 118 657 124 656 135C649 129 638 129 632 134Z" fill="#13203A"/>
        <path d="M639 136H642M646 136H649" stroke-width="1.2"/>
        <path d="M641 142C643 143.5 645 143.5 647 142" stroke-width="1.1"/>
        <!-- Vertical brass staff & resting pennant held at right hand -->
        <path d="M676 102V293" stroke="#7A5A2C" stroke-width="2.5"/>
        <circle cx="676" cy="100" r="3.5" fill="#A9834C"/>
        <path d="M676 104L706 116L676 131Z" fill="#D6B47A" stroke="#7A5A2C" stroke-width="1.3"/>
      </g>

      <!-- Leader heroic pose: foot stepped UP firmly on rock, tall raised flag, pointing ahead -->
      <g data-guide-leader>
        <ellipse cx="656" cy="298" rx="26" ry="4.5" fill="#CFC4AF" stroke="none"/>
        <!-- Back braced leg (proper filled trousers + leather boot at y=297) -->
        <path d="M645 224L628 291H639L658 228Z" fill="#1A2438"/>
        <path d="M625 291H641V295C641 297 636 297 625 297Z" fill="#4A362C"/>
        <!-- Front leg stepped UP with knee forward and boot planted squarely atop the sandstone rock (y=248) -->
        <path d="M664 218L706 218L716 245H702L692 232L664 234Z" fill="#23304A"/>
        <path d="M700 245H722L723 249C723 250 718 250 700 250Z" fill="#4A362C"/>
        <!-- Tailored navy explorer coat sweeping forward + cream lapels -->
        <path d="M642 164C645 155 655 152 666 154C676 156 683 163 682 175L676 234H636Z" fill="#182745"/>
        <path d="M656 155L665 178L674 158" fill="#FBF8F2"/>
        <!-- Flowing golden scarf in the breeze -->
        <path d="M654 156C640 162 624 156 610 165C619 172 637 171 655 166Z" fill="#D6B47A" stroke="#7A5A2C" stroke-width="1.2"/>
        <!-- Left sleeved arm reaching up to hold tall flagstaff -->
        <path d="M644 166L614 134L620 128L650 158Z" fill="#182745"/>
        <circle cx="615" cy="130" r="3.5" fill="#F3D8BF"/>
        <!-- Right sleeved arm pointing straight forward along route -->
        <path d="M679 164L746 142L748 150L679 176Z" fill="#182745"/>
        <path d="M747 144L761 141L760 147L748 148Z" fill="#F3D8BF"/>
        <!-- Neck & determined head looking forward -->
        <rect x="660" y="143" width="8" height="11" fill="#F3D8BF" stroke="none"/>
        <ellipse cx="666" cy="133" rx="10.5" ry="12.5" fill="#F3D8BF"/>
        <path d="M654 131C655 119 662 115 669 115C675 115 679 121 678 132C671 126 660 126 654 131Z" fill="#13203A"/>
        <path d="M663 133H666M670 133H673" stroke-width="1.2"/>
        <path d="M665 139C667 140.5 670 140.5 672 139" stroke-width="1.1"/>
        <!-- Tall brass staff with flowing champagne-gold Noor banner flag -->
        <path d="M602 293L627 64" stroke="#7A5A2C" stroke-width="2.7"/>
        <circle cx="627" cy="62" r="3.8" fill="#A9834C"/>
        <path d="M626 67C653 58 674 78 704 68C691 86 693 95 704 108C674 118 651 98 622 107Z" fill="#D6B47A" stroke="#7A5A2C" stroke-width="1.4"/>
        <path d="M645 94V79L659 94V79" stroke="#13203A" stroke-width="1.8"/>
      </g>
    </g>

    <!-- Forward adventure trail emerging from his pointing hand -->
    <g>
      <path data-guide-trail d="M768 142C814 134 850 156 902 136" stroke="#A9834C" stroke-width="2.5" stroke-dasharray="5 6"/>
      <g data-guide-star transform="translate(912 132)">
        <path d="M0 -12L3.5 -3.5L12 0L3.5 3.5L0 12L-3.5 3.5L-12 0L-3.5 -3.5Z" fill="#A9834C" stroke="none"/>
      </g>
    </g>
  </svg>`;

  return `  <section class="why-deck" id="why" data-why-deck aria-labelledby="why-title">
    <div class="why-sticky">
      <div class="wrap why-viewport">
        <div class="why-cube-scene">
          <div class="why-cube" data-why-cube>
            <!-- Face 0: Opening title -->
            <div class="why-face" data-why-face="0">
              <article class="why-face-card why-face-cover">
                ${coverArtSvg}
                <div class="why-cover-copy">
                  <p class="eyebrow">${esc(home.why.eyebrow)}</p>
                  <h2 id="why-title">${esc(home.why.title)}</h2>
                  <p class="lead">От отелей и билетов до подачи документов и сопровождения на месте — каждый этап собран так, чтобы вы отдыхали.</p>
                  <hr class="rule">
                  <div class="why-cover-chapters">
                    <span>01 Организация</span>
                    <span>02 Документы</span>
                    <span>03 Группа и гид</span>
                  </div>
                  <p class="why-scroll-cue"><span aria-hidden="true"></span>Листайте вниз — грань повернётся</p>
                </div>
                <div class="why-face-shade" aria-hidden="true"></div>
              </article>
            </div>

            <!-- Face 1: Organization (Hotel + Tickets + Itinerary light up sequentially) -->
            <div class="why-face" data-why-face="1">
              <article class="why-face-card">
                <div class="why-slide-head">
                  <p class="eyebrow">01 · Организация</p>
                  <h3>${esc(orgItem.title)}</h3>
                  <p class="lead">${esc(orgItem.text)}</p>
                </div>
                <div class="why-org-grid">
${orgCards}
                </div>
                <div class="why-face-shade" aria-hidden="true"></div>
              </article>
            </div>

            <!-- Face 2: Documents (Open envelope fills sequentially with 5 documents) -->
            <div class="why-face" data-why-face="2">
              <article class="why-face-card">
                <div class="why-docs-grid">
                  <div class="why-slide-head">
                    <p class="eyebrow">02 · Документы</p>
                    <h3>${esc(docsItem.title)}</h3>
                    <p class="lead">${esc(docsItem.text)}</p>
                    ${docsItem.note ? `<p class="small-note">${esc(docsItem.note)}</p>` : ''}
                    <div class="why-doc-pills">
${docPills}
                    </div>
                  </div>
                  <div class="why-env-wrap">
                    ${envelopeSvg}
                  </div>
                </div>
                <div class="why-face-shade" aria-hidden="true"></div>
              </article>
            </div>

            <!-- Face 3: Small group (1 -> 6 tourists + Guide stepping on rock with flag & pointing) -->
            <div class="why-face" data-why-face="3">
              <article class="why-face-card">
                <div class="why-group-head">
                  <div class="why-slide-head">
                    <p class="eyebrow">03 · Группа и гид</p>
                    <h3>${esc(groupItem.title)}</h3>
                    <p class="lead">${esc(groupItem.text)}</p>
                  </div>
                  <span class="why-group-status" data-group-status>1 турист в группе</span>
                </div>
                <div class="why-group-stage">
                  ${groupSvg}
                </div>
                <div class="why-face-shade" aria-hidden="true"></div>
              </article>
            </div>
          </div>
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
  </section>`;
}

module.exports = { renderWhy };
