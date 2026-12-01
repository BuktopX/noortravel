// 4D sideways-rotating presentation for the "Почему Noor Travel" section on the home page.
// Scrubbed smoothly by vertical page scroll across 4 slides with interactive chapter jumps.
(() => {
  const deck = document.querySelector('[data-why-deck]');
  if (!deck) return;

  const sticky = deck.querySelector('.why-sticky');
  const slides = [...deck.querySelectorAll('[data-why-slide]')];
  const orgCards = [...deck.querySelectorAll('[data-org-card]')];
  const envDocs = [...deck.querySelectorAll('[data-env-doc]')];
  const docPills = [...deck.querySelectorAll('[data-doc-pill]')];
  const envSeal = deck.querySelector('[data-env-seal]');
  const tourists = [...deck.querySelectorAll('[data-tourist]')];
  const guide = deck.querySelector('[data-guide]');
  const guideRock = deck.querySelector('[data-guide-rock]');
  const guideStraight = deck.querySelector('[data-guide-straight]');
  const guideLeader = deck.querySelector('[data-guide-leader]');
  const guideTrail = deck.querySelector('[data-guide-trail]');
  const groupStatus = deck.querySelector('[data-group-status]');
  const progressFill = deck.querySelector('.why-progress-fill');
  const jumpBtns = [...deck.querySelectorAll('[data-why-jump]')];

  const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const range = (p, a, b) => clamp01((p - a) / ((b - a) || 1));

  // Complete static fallback when the user prefers reduced motion
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    deck.classList.add('is-reduced');
    orgCards.forEach((c) => { c.style.setProperty('--lit', '1'); c.classList.add('is-lit'); });
    docPills.forEach((p) => p.classList.add('is-checked'));
    envSeal?.classList.add('is-complete');
    if (groupStatus) groupStatus.textContent = 'Местный гид ведёт группу →';
    return;
  }

  const trailLen = guideTrail && typeof guideTrail.getTotalLength === 'function' ? guideTrail.getTotalLength() : 210;
  if (guideTrail) {
    guideTrail.style.strokeDasharray = `${trailLen} ${trailLen}`;
  }

  // [enterStart, enterEnd, exitStart, exitEnd] across scroll progress P in [0, 1]
  const WINDOWS = [
    [-1, 0, 0.10, 0.18],
    [0.10, 0.18, 0.42, 0.50],
    [0.42, 0.50, 0.70, 0.78],
    [0.70, 0.78, 2, 3]
  ];
  const ANCHORS = [0.02, 0.39, 0.69, 0.98];

  let raf = 0;

  function computeProgress() {
    const deckRect = deck.getBoundingClientRect();
    const stickyTop = sticky ? parseFloat(getComputedStyle(sticky).top) || 0 : 0;
    const stickyHeight = sticky ? sticky.offsetHeight : innerHeight;
    const span = Math.max(1, deck.offsetHeight - stickyHeight);
    return clamp01((stickyTop - deckRect.top) / span);
  }

  function updateSlides(P) {
    let activeIdx = 0;
    slides.forEach((slide, i) => {
      const [inA, inB, outA, outB] = WINDOWS[i];
      let ry = 0;
      let tx = 0;
      let tz = 0;
      let op = 1;
      let vis = true;

      if (i > 0 && P < inA) {
        ry = -62; tx = 58; tz = -180; op = 0; vis = false;
      } else if (i > 0 && P < inB) {
        const t = easeInOut(range(P, inA, inB));
        ry = (1 - t) * -62;
        tx = (1 - t) * 58;
        tz = (1 - t) * -180;
        op = t;
      } else if (P >= outB) {
        ry = 62; tx = -58; tz = -180; op = 0; vis = false;
      } else if (P > outA) {
        const t = easeInOut(range(P, outA, outB));
        ry = t * 62;
        tx = -t * 58;
        tz = -t * 180;
        op = 1 - t;
      }

      slide.style.transform = `translate3d(${tx.toFixed(2)}%, 0, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg)`;
      slide.style.opacity = op.toFixed(3);
      slide.style.visibility = vis ? 'visible' : 'hidden';
      slide.style.pointerEvents = op > 0.65 ? 'auto' : 'none';
      if (op >= 0.5) activeIdx = i;
    });

    jumpBtns.forEach((btn, i) => {
      btn.setAttribute('aria-current', i === activeIdx ? 'step' : 'false');
    });
    if (progressFill) {
      progressFill.style.width = `${(P * 100).toFixed(2)}%`;
    }
  }

  function updateOrgCards(P) {
    const wins = [
      [0.19, 0.26],
      [0.26, 0.33],
      [0.33, 0.40]
    ];
    orgCards.forEach((card, i) => {
      const v = easeInOut(range(P, wins[i][0], wins[i][1]));
      card.style.setProperty('--lit', v.toFixed(3));
      card.classList.toggle('is-lit', v >= 0.55);
    });
  }

  function updateEnvelope(P) {
    const step = 0.035;
    const base = 0.51;
    envDocs.forEach((doc, i) => {
      const t = easeInOut(range(P, base + i * step, base + (i + 1) * step));
      const dy = (1 - t) * -165;
      const sc = 0.94 + 0.06 * t;
      const op = clamp01(t * 2.8);
      doc.setAttribute('transform', `translate(280 ${(220 + dy).toFixed(1)}) scale(${sc.toFixed(3)}) translate(-280 -220)`);
      doc.style.opacity = op.toFixed(3);
      docPills[i]?.classList.toggle('is-checked', t >= 0.7);
    });

    if (envSeal) {
      const st = easeInOut(range(P, 0.685, 0.70));
      envSeal.style.opacity = (0.35 + 0.65 * st).toFixed(3);
      envSeal.setAttribute('transform', `translate(280 326) scale(${(0.84 + 0.16 * st).toFixed(3)}) translate(-280 -326)`);
      envSeal.classList.toggle('is-complete', st >= 0.55);
    }
  }

  function updateGroup(P) {
    tourists.forEach((person, i) => {
      if (i === 0) {
        person.style.opacity = '1';
        person.setAttribute('transform', 'translate(0 0)');
        return;
      }
      const start = 0.79 + (i - 1) * 0.017;
      const t = easeInOut(range(P, start, start + 0.017));
      person.style.opacity = t.toFixed(3);
      person.setAttribute('transform', `translate(0 ${((1 - t) * 16).toFixed(1)})`);
    });

    const gAppear = easeInOut(range(P, 0.875, 0.905));
    const gLead = easeInOut(range(P, 0.905, 0.965));
    const trailProg = easeInOut(range(P, 0.935, 0.975));

    if (guide) {
      guide.style.opacity = gAppear.toFixed(3);
      guide.setAttribute('transform', `translate(0 ${((1 - gAppear) * 16).toFixed(1)})`);
    }
    if (guideRock) {
      const rOp = clamp01(gLead * 1.6);
      guideRock.style.opacity = rOp.toFixed(3);
      guideRock.setAttribute('transform', `translate(0 ${((1 - gLead) * 24).toFixed(1)})`);
    }
    if (guideStraight) {
      guideStraight.style.opacity = clamp01(1 - gLead * 1.7).toFixed(3);
      guideStraight.setAttribute('transform', `translate(${(gLead * 10).toFixed(1)} 0)`);
    }
    if (guideLeader) {
      guideLeader.style.opacity = clamp01((gLead - 0.12) / 0.68).toFixed(3);
    }
    if (guideTrail) {
      guideTrail.style.strokeDashoffset = (trailLen * (1 - trailProg)).toFixed(1);
      guideTrail.style.opacity = trailProg > 0.02 ? '1' : '0';
    }

    if (groupStatus) {
      let label = '1 турист в группе';
      if (P >= 0.92) label = 'Местный гид ведёт группу →';
      else if (P >= 0.875) label = '6 туристов и местный гид';
      else if (P >= 0.858) label = '6 туристов в группе';
      else if (P >= 0.841) label = '5 туристов в группе';
      else if (P >= 0.824) label = '4 туриста в группе';
      else if (P >= 0.807) label = '3 туриста в группе';
      else if (P >= 0.795) label = '2 туриста в группе';
      if (groupStatus.textContent !== label) groupStatus.textContent = label;
    }
  }

  function render() {
    raf = 0;
    const P = computeProgress();
    updateSlides(P);
    updateOrgCards(P);
    updateEnvelope(P);
    updateGroup(P);
  }

  function schedule() {
    if (!raf) raf = requestAnimationFrame(render);
  }

  jumpBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const stickyTop = sticky ? parseFloat(getComputedStyle(sticky).top) || 0 : 0;
      const stickyHeight = sticky ? sticky.offsetHeight : innerHeight;
      const span = Math.max(1, deck.offsetHeight - stickyHeight);
      const deckAbsTop = deck.getBoundingClientRect().top + scrollY;
      const targetY = deckAbsTop - stickyTop + ANCHORS[idx] * span;
      scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  render();
})();
