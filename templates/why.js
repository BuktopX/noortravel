const { esc, ICONS } = require('./partials');

// "Почему Noor Travel": a travel to-do list. Each task the agency takes over gets crossed out,
// until only "Собрать чемодан" is left. Copy lives in site.home.why, UI labels in i18n.why.
// Without JavaScript (and before it runs) the list shows the finished state, so the point is never lost.
function renderWhy(site, i18n, { assetPrefix = '' } = {}) {
  const why = site.home.why;
  const ui = i18n.why;

  const taskRows = why.tasks.map((t) => `          <li class="why-task is-done" data-why-task>
            <button type="button" class="why-task-btn" aria-pressed="true">
              <span class="why-check" aria-hidden="true">${ICONS.check}</span>
              <span class="why-thumb"><img src="${esc(assetPrefix)}${esc(t.image)}" alt="" width="240" height="240" loading="lazy" decoding="async"></span>
              <span class="why-task-text">
                <span class="why-task-title">${esc(t.title)}</span>
                <span class="why-task-self">${esc(t.self)}</span>
                <span class="why-task-noor">${esc(t.noor)}</span>
              </span>
            </button>
          </li>`).join('\n');

  const last = why.lastTask;
  const lastRow = `          <li class="why-task is-yours">
            <div class="why-task-btn">
              <span class="why-check" aria-hidden="true"></span>
              <span class="why-thumb"><img src="${esc(assetPrefix)}${esc(last.image)}" alt="" width="240" height="240" loading="lazy" decoding="async"></span>
              <span class="why-task-text">
                <span class="why-task-title">${esc(last.title)}</span>
                <span class="why-task-yours">${esc(last.text)}</span>
              </span>
            </div>
          </li>`;

  const proofs = why.proofs.map((p) => `        <li><strong>${esc(p.title)}</strong><span>${esc(p.text)}</span></li>`).join('\n');

  return `  <section class="section why" id="why" data-why aria-labelledby="why-title">
    <div class="wrap why-grid">
      <div class="why-intro">
        <p class="eyebrow">${esc(why.eyebrow)}</p>
        <h2 id="why-title">${esc(why.title)}</h2>
        <p class="lead">${esc(why.lead)}</p>
        <div class="why-switch" role="group" aria-label="${esc(ui.switchAria)}">
          <button type="button" data-why-mode="self" aria-pressed="false">${esc(ui.modeSelf)}</button>
          <button type="button" data-why-mode="noor" aria-pressed="true">${esc(ui.modeNoor)}</button>
        </div>
        <p class="why-count" aria-live="polite"><span>${esc(ui.countLabel)}</span> <strong data-why-count>1</strong></p>
      </div>
      <div class="why-pad">
        <ol class="why-list">
${taskRows}
${lastRow}
        </ol>
      </div>
      <ul class="why-proofs">
${proofs}
      </ul>
    </div>
  </section>`;
}

module.exports = { renderWhy };
