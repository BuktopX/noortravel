// True 3D sideways prism presentation controller for "Почему Noor Travel".
// Scrubbed by vertical scroll across 4 cube faces with dynamic directional shading.
(() => {
  const deck = document.querySelector('[data-why-deck]');
  if (!deck) return;

  const sticky = deck.querySelector('.why-sticky');
  const cube = deck.querySelector('[data-why-cube]');
  const faces = [...deck.querySelectorAll('[data-why-face]')];
  const shades = faces.map((f) => f.querySelector('.why-face-shade'));
  const orgCards = [...deck.querySelectorAll('[data-org-card]')];
  const mapRoute = deck.querySelector('[data-map-route]');
  const envDocs = [...deck.querySelectorAll('[data-env-doc]')];
  const docPills = [...deck.querySelectorAll('[data-doc-pill]')];
  const envSeal = deck.querySelector('[data-env-seal]');
  const envHalo = deck.querySelector('[data-env-halo]');
  const tourists = [...deck.querySelectorAll('[data-tourist]')];
  const guide = deck.querySelector('[data-guide]');
  const guideRock = deck.querySelector('[data-guide-rock]');
  const guideStraight = deck.querySelector('[data-guide-straight]');
  const guideLeader = deck.querySelector('[data-guide-leader]');
  const guideTrail = deck.querySelector('[data-guide-trail]');
  const guideStar = deck.querySelector('[data-guide-star]');
  const groupStatus = deck.querySelector('[data-group-status]');
  const progressFill = deck.querySelector('.why-progress-fill');
  const jumpBtns = [...deck.querySelectorAll('[data-why-jump]')];

  const DEFAULT_STATUSES = [
    '1 турист в группе',
    '2 туриста в группе',
    '3 туриста в группе',
    '4 туриста в группе',
    '5 туристов в группе',
    '6 туристов в группе',
    '6 туристов и местный гид',
    'Местный гид ведёт группу →'
  ];
  let groupStatuses = DEFAULT_STATUSES;
  if (groupStatus && groupStatus.dataset.statuses) {
    try {
      const parsed = JSON.parse(groupStatus.dataset.statuses);
      if (Array.isArray(parsed) && parsed.length >= 8) groupStatuses = parsed;
    } catch {}
  }

  const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const range = (p, a, b) => clamp01((p - a) / ((b - a) || 1));

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    deck.classList.add('is-reduced');
    orgCards.forEach((c) => { c.style.setProperty('--lit', '1'); c.classList.add('is-lit'); });
    docPills.forEach((p) => p.classList.add('is-checked'));
    envSeal?.classList.add('is-complete');
    if (groupStatus) groupStatus.textContent = groupStatuses[7];
    return;
  }

  const mapLen = mapRoute && typeof mapRoute.getTotalLength === 'function' ? mapRoute.getTotalLength() : 210;
  if (mapRoute) mapRoute.style.strokeDasharray = `${mapLen} ${mapLen}`;

  const trailLen = guideTrail && typeof guideTrail.getTotalLength === 'function' ? guideTrail.getTotalLength() : 150;
  if (guideTrail) guideTrail.style.strokeDasharray = `${trailLen} ${trailLen}`;

  const ANCHORS = [0.02, 0.40, 0.70, 0.99];
  let halfW = 540;
  let raf = 0;

  function measureCube() {
    if (!cube) return;
    halfW = Math.max(160, cube.offsetWidth / 2);
    faces.forEach((face, i) => {
      face.style.transform = `rotateY(${i * 90}deg) translateZ(${halfW.toFixed(1)}px)`;
    });
  }

  function computeProgress() {
    const deckRect = deck.getBoundingClientRect();
    const stickyTop = sticky ? parseFloat(getComputedStyle(sticky).top) || 0 : 0;
    const stickyHeight = sticky ? sticky.offsetHeight : innerHeight;
    const span = Math.max(1, deck.offsetHeight - stickyHeight);
    return clamp01((stickyTop - deckRect.top) / span);
  }

  function computeCubeState(P) {
    if (P < 0.09) return { angle: 0, turnT: 0, active: 0 };
    if (P < 0.17) {
      const t = easeInOut(range(P, 0.09, 0.17));
      return { angle: t * 90, turnT: t, active: t < 0.5 ? 0 : 1 };
    }
    if (P < 0.42) return { angle: 90, turnT: 0, active: 1 };
    if (P < 0.50) {
      const t = easeInOut(range(P, 0.42, 0.50));
      return { angle: 90 + t * 90, turnT: t, active: t < 0.5 ? 1 : 2 };
    }
    if (P < 0.71) return { angle: 180, turnT: 0, active: 2 };
    if (P < 0.79) {
      const t = easeInOut(range(P, 0.71, 0.79));
      return { angle: 180 + t * 90, turnT: t, active: t < 0.5 ? 2 : 3 };
    }
    return { angle: 270, turnT: 0, active: 3 };
  }

  function updateCube(P) {
    const { angle, turnT, active } = computeCubeState(P);
    const pullBack = Math.sin(Math.PI * turnT) * Math.min(220, halfW * 0.32);

    if (cube) {
      cube.style.transform = `translateZ(${(-(halfW + pullBack)).toFixed(1)}px) rotateY(${(-angle).toFixed(2)}deg)`;
    }

    faces.forEach((face, i) => {
      const delta = angle - i * 90;
      const absD = Math.abs(delta);
      const vis = absD < 94;
      face.style.visibility = vis ? 'visible' : 'hidden';
      face.style.pointerEvents = absD < 25 ? 'auto' : 'none';

      const shade = shades[i];
      if (shade) {
        const amt = clamp01(absD / 90) * 0.24;
        const leftAmt = delta > 0 ? amt * 0.3 : amt;
        const rightAmt = delta > 0 ? amt : amt * 0.3;
        shade.style.setProperty('--shade-l', leftAmt.toFixed(3));
        shade.style.setProperty('--shade-r', rightAmt.toFixed(3));
      }
    });

    jumpBtns.forEach((btn, i) => {
      btn.setAttribute('aria-current', i === active ? 'step' : 'false');
    });
    if (progressFill) {
      progressFill.style.width = `${(P * 100).toFixed(2)}%`;
    }
  }

  function updateOrgCards(P) {
    const wins = [
      [0.18, 0.25],
      [0.25, 0.32],
      [0.32, 0.39]
    ];
    orgCards.forEach((card, i) => {
      const v = easeInOut(range(P, wins[i][0], wins[i][1]));
      card.style.setProperty('--lit', v.toFixed(3));
      card.classList.toggle('is-lit', v >= 0.55);
    });
    if (mapRoute) {
      const rt = easeInOut(range(P, 0.32, 0.40));
      mapRoute.style.strokeDashoffset = (mapLen * (1 - rt)).toFixed(1);
    }
  }

  function updateEnvelope(P) {
    const step = 0.035;
    const base = 0.51;
    envDocs.forEach((doc, i) => {
      const t = easeInOut(range(P, base + i * step, base + (i + 1) * step));
      const dy = (1 - t) * -170;
      const sc = 0.94 + 0.06 * t;
      const op = clamp01(t * 2.6);
      doc.setAttribute('transform', `translate(290 ${(220 + dy).toFixed(1)}) scale(${sc.toFixed(3)}) translate(-290 -220)`);
      doc.style.opacity = op.toFixed(3);
      docPills[i]?.classList.toggle('is-checked', t >= 0.72);
    });

    const st = easeInOut(range(P, 0.685, 0.71));
    if (envSeal) {
      envSeal.style.opacity = (0.38 + 0.62 * st).toFixed(3);
      envSeal.setAttribute('transform', `translate(290 348) scale(${(0.84 + 0.16 * st).toFixed(3)}) translate(-290 -348)`);
      envSeal.classList.toggle('is-complete', st >= 0.55);
    }
    if (envHalo) {
      envHalo.style.opacity = (st * 0.55).toFixed(3);
      envHalo.setAttribute('transform', `translate(290 348) scale(${(0.75 + 0.35 * st).toFixed(3)}) translate(-290 -348)`);
    }
  }

  function updateGroup(P) {
    tourists.forEach((person, i) => {
      if (i === 0) {
        person.style.opacity = '1';
        person.setAttribute('transform', 'translate(0 0)');
        return;
      }
      const start = 0.80 + (i - 1) * 0.017;
      const t = easeInOut(range(P, start, start + 0.017));
      person.style.opacity = t.toFixed(3);
      person.setAttribute('transform', `translate(0 ${((1 - t) * 16).toFixed(1)})`);
    });

    const gAppear = easeInOut(range(P, 0.885, 0.915));
    const gLead = easeInOut(range(P, 0.915, 0.97));
    const trailProg = easeInOut(range(P, 0.945, 0.985));

    if (guide) {
      guide.style.opacity = gAppear.toFixed(3);
      guide.setAttribute('transform', `translate(0 ${((1 - gAppear) * 16).toFixed(1)})`);
    }
    if (guideRock) {
      guideRock.style.opacity = clamp01(gLead * 1.8).toFixed(3);
      guideRock.setAttribute('transform', `translate(0 ${((1 - gLead) * 46).toFixed(1)})`);
    }
    if (guideStraight) {
      guideStraight.style.opacity = clamp01(1 - gLead * 1.75).toFixed(3);
      guideStraight.setAttribute('transform', `translate(${(gLead * 12).toFixed(1)} 0)`);
    }
    if (guideLeader) {
      guideLeader.style.opacity = clamp01((gLead - 0.14) / 0.65).toFixed(3);
    }
    if (guideTrail) {
      guideTrail.style.strokeDashoffset = (trailLen * (1 - trailProg)).toFixed(1);
      guideTrail.style.opacity = trailProg > 0.02 ? '1' : '0';
    }
    if (guideStar) {
      const sOp = clamp01((trailProg - 0.72) / 0.28);
      guideStar.style.opacity = sOp.toFixed(3);
    }

    if (groupStatus) {
      let idx = 0;
      if (P >= 0.93) idx = 7;
      else if (P >= 0.885) idx = 6;
      else if (P >= 0.868) idx = 5;
      else if (P >= 0.851) idx = 4;
      else if (P >= 0.834) idx = 3;
      else if (P >= 0.817) idx = 2;
      else if (P >= 0.803) idx = 1;
      const label = groupStatuses[idx] || DEFAULT_STATUSES[idx];
      if (groupStatus.textContent !== label) groupStatus.textContent = label;
    }
  }

  function renderAt(P) {
    updateCube(P);
    updateOrgCards(P);
    updateEnvelope(P);
    updateGroup(P);
  }

  function render() {
    raf = 0;
    renderAt(computeProgress());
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
      scrollTo({ top: deckAbsTop - stickyTop + ANCHORS[idx] * span, behavior: 'smooth' });
    });
  });

  if (typeof ResizeObserver === 'function' && cube) {
    new ResizeObserver(() => { measureCube(); schedule(); }).observe(cube);
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', () => { measureCube(); schedule(); });
  measureCube();
  render();
})();
