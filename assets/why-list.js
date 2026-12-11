// "Почему Noor Travel" to-do list.
// The page is rendered with every task crossed out (the point, for no-JS readers). Here we reset the list to
// "doing it yourself", then, the first time the list scrolls into view, cross the tasks out one by one.
// The switch flips all tasks at once; each task can also be tapped on its own.
(() => {
  const root = document.querySelector('[data-why]');
  if (!root) return;

  const tasks = [...root.querySelectorAll('[data-why-task]')];
  const modeBtns = [...root.querySelectorAll('[data-why-mode]')];
  const countEl = root.querySelector('[data-why-count]');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEP_MS = 260;
  let timers = [];

  const isDone = (task) => task.classList.contains('is-done');
  const cancelPlay = () => { timers.forEach(clearTimeout); timers = []; };

  function refresh() {
    const done = tasks.filter(isDone).length;
    // +1: "Собрать чемодан" always stays on the list
    const left = String(tasks.length - done + 1);
    if (countEl && countEl.textContent !== left) {
      countEl.textContent = left;
      if (!reduceMotion) {
        countEl.classList.remove('is-bump');
        void countEl.offsetWidth; // restart the bump animation
        countEl.classList.add('is-bump');
      }
    }
    modeBtns.forEach((btn) => {
      const pressed = btn.dataset.whyMode === 'noor' ? done === tasks.length : done === 0;
      btn.setAttribute('aria-pressed', String(pressed));
    });
  }

  function setTask(task, done) {
    task.classList.toggle('is-done', done);
    task.querySelector('button')?.setAttribute('aria-pressed', String(done));
  }

  function setAll(done, { animate = !reduceMotion } = {}) {
    cancelPlay();
    const todo = tasks.filter((t) => isDone(t) !== done);
    if (!animate) {
      todo.forEach((t) => setTask(t, done));
      refresh();
      return;
    }
    // Undoing goes quicker than crossing out, and from the bottom up
    const order = done ? todo : todo.reverse();
    const step = done ? STEP_MS : STEP_MS / 3;
    order.forEach((t, i) => {
      timers.push(setTimeout(() => { setTask(t, done); refresh(); }, i * step));
    });
  }

  tasks.forEach((task) => {
    task.querySelector('button')?.addEventListener('click', () => {
      cancelPlay();
      setTask(task, !isDone(task));
      refresh();
    });
  });
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setAll(btn.dataset.whyMode === 'noor'));
  });

  // Start from "doing it yourself" and play the crossing-out once, when the list is properly in view.
  // With reduced motion the finished list stays as rendered.
  if (reduceMotion || typeof IntersectionObserver !== 'function') {
    refresh();
    return;
  }
  setAll(false, { animate: false });
  const list = root.querySelector('.why-list');
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    timers.push(setTimeout(() => setAll(true), 400));
  }, { threshold: 0.35 });
  io.observe(list);
  // Any tap before the list comes into view means the visitor has taken over: no autoplay
  root.addEventListener('click', () => io.disconnect(), { once: true });
})();
