// Contact details live here so they change in one place.
const WHATSAPP_NUMBER = '77073398432';
const PHONE_NUMBER = '+77073398432';

// Every link with data-wa opens WhatsApp with that message already typed,
// so the manager sees which tour (and which page) the person came from.
document.querySelectorAll('[data-wa]').forEach((link) => {
  const text = link.dataset.wa;
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  link.target = '_blank';
  link.rel = 'noopener';
});

document.querySelectorAll('[data-tel]').forEach((link) => {
  link.href = `tel:${PHONE_NUMBER}`;
});

// Hide tours from the lists on their departure day (Almaty time), even if the site hasn't been rebuilt since.
{
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Almaty' }).format(new Date());
  document.querySelectorAll('[data-start]').forEach((el) => {
    if (el.dataset.start <= today) el.hidden = true;
  });
}

// Tour pill (desktop): appears once the hero has scrolled away, hides again at the final call to action and footer
const pill = document.querySelector('.tour-pill');
if (pill) {
  const watched = [document.querySelector('.tour-hero'), document.getElementById('contacts'), document.querySelector('.site-footer')].filter(Boolean);
  const inView = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    pill.classList.toggle('is-shown', inView.size === 0);
  });
  watched.forEach((el) => io.observe(el));
}

// Photo carousels: native swipe/scroll with snap; arrows move one photo, the counter follows the scroll.
document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('.carousel-track');
  const slides = [...track.children];
  const prev = carousel.querySelector('[data-prev]');
  const next = carousel.querySelector('[data-next]');
  const count = carousel.querySelector('.carousel-count');
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const pad = (n) => String(n).padStart(2, '0');

  const current = () => {
    const step = (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : 0) || 1;
    return Math.min(slides.length - 1, Math.round(track.scrollLeft / step));
  };
  const atEnd = () => track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  let shown = -1;
  const refresh = () => {
    // The last photo can't scroll to the left edge, so at the very end count it as current
    const i = atEnd() ? slides.length - 1 : current();
    // Only touch the (aria-live) counter when the photo changes, so screen readers announce it once
    if (count && i !== shown) {
      count.textContent = `${pad(i + 1)} / ${pad(slides.length)}`;
      const ariaTxt = document.documentElement.lang === 'kk'
        ? `${slides.length} фотоның ${i + 1}-сі`
        : `Фото ${i + 1} из ${slides.length}`;
      count.setAttribute('aria-label', ariaTxt);
      shown = i;
    }
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = atEnd();
  };
  const go = (dir) => {
    const target = slides[Math.max(0, Math.min(slides.length - 1, current() + dir))];
    track.scrollTo({ left: target.offsetLeft - slides[0].offsetLeft, behavior: smooth });
  };

  prev?.addEventListener('click', () => go(-1));
  next?.addEventListener('click', () => go(1));
  track.addEventListener('scroll', refresh, { passive: true });
  addEventListener('resize', refresh);
  refresh();
});

const ymId = Number(document.body?.dataset?.ymId || 0);
const pageId = document.body?.dataset?.page || 'home';
const tourName = document.body?.dataset?.tourName || 'Home';
const pageLang = document.documentElement.lang || 'ru';

function trackGoal(goal, params) {
  if (ymId && typeof window.ym === 'function') {
    try { window.ym(ymId, 'reachGoal', goal, params); } catch {}
  }
  if ((goal === 'whatsapp_click' || goal === 'phone_click') && typeof window.fbq === 'function') {
    try {
      window.fbq('track', 'Contact', {
        content_name: tourName,
        content_category: goal === 'whatsapp_click' ? 'whatsapp' : 'phone'
      });
    } catch {}
  }
}

// Tariff selection on multi-tariff tour pages updates the floating summary pill and highlights the chosen card
const tariffCards = [...document.querySelectorAll('.tariff-card')];
if (tariffCards.length && pill) {
  const pillName = pill.querySelector('.tour-pill-name');
  const pillMeta = pill.querySelector('.tour-pill-meta');
  const pillBtn = pill.querySelector('.btn');
  tariffCards.forEach((card) => {
    const pick = card.querySelector('.tariff-select');
    if (!pick) return;
    pick.addEventListener('click', () => {
      tariffCards.forEach((c) => c.classList.toggle('is-selected', c === card));
      if (pillName && card.dataset.pillName) pillName.textContent = card.dataset.pillName;
      if (pillMeta && card.dataset.pillMeta) pillMeta.textContent = card.dataset.pillMeta;
      if (pillBtn && card.dataset.wa) {
        pillBtn.dataset.wa = card.dataset.wa;
        pillBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(card.dataset.wa)}`;
      }
      trackGoal('tariff_select', { page: pageId, lang: pageLang, tariff: card.dataset.tariffId || '' });
    });
  });
}

document.querySelectorAll('[data-wa]').forEach((link) => {
  link.addEventListener('click', () => {
    trackGoal('whatsapp_click', { page: pageId, lang: pageLang, tour: tourName });
  });
});

document.querySelectorAll('[data-tel]').forEach((link) => {
  link.addEventListener('click', () => {
    trackGoal('phone_click', { page: pageId, lang: pageLang, tour: tourName });
  });
});
