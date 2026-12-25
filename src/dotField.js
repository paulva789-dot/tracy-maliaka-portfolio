/**
 * The one idea of this site: messy data becoming clear.
 *
 * Draws one dot for every point of every skill. "Raw" scatters them; "clean" sorts them into the
 * chart, three dots high, inside the tracks the page has laid out. Positions are read from the
 * page, so the chart follows the layout on every screen.
 */
const HIGH = 3;
const LONG = Math.ceil(100 / HIGH);
export const TRACK_RATIO = LONG + " / " + HIGH;
const TIME = 850;

/** The same scatter on every visit. */
function random(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

export function dotField({ box, canvas, list, tracks, counts }) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { go() {}, stop() {} };
  const rnd = random(11);
  const bell = () => (rnd() + rnd() + rnd()) / 1.5 - 1;
  const clumps = Array.from({ length: 6 }, () => [0.12 + rnd() * 0.76, 0.12 + rnd() * 0.76]);
  const dots = counts.flatMap((n, row) =>
    Array.from({ length: n }, (_, i) => {
      const clump = clumps[Math.floor(rnd() * clumps.length)];
      const loose = rnd() < 0.45;
      return {
        row,
        i,
        u: loose ? rnd() : clump[0] + bell() * 0.2,
        v: loose ? rnd() : clump[1] + bell() * 0.2,
        size: rnd(),
        late: rnd(),
        x: 0,
        y: 0,
        r: 0,
        from: [0, 0, 0],
      };
    }),
  );

  let rects = [];
  let area = { x: 0, y: 0, w: 0, h: 0 };
  let step = 0;
  let clean = false;
  let frame = 0;

  const fit = () => {
    const b = box.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(b.width * dpr);
    canvas.height = Math.round(b.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const measure = () => {
    const b = box.getBoundingClientRect();
    rects = tracks().map((t) => {
      const r = t.getBoundingClientRect();
      return { x: r.left - b.left, y: r.top - b.top + r.height / 2, w: r.width };
    });
    step = rects[0].w / LONG;
    const l = list.getBoundingClientRect();
    const beside = l.left - b.left > b.width * 0.3;
    // Beside the words the mess may fill the hero up to its edge; below them it stays under them.
    area = beside
      ? { x: l.left - b.left - 10, y: 10, w: b.right - l.left, h: l.bottom - b.top - 10 }
      : { x: 0, y: l.top - b.top, w: b.width, h: l.height };
  };

  const inside = (x) => Math.min(1, Math.max(0, x));
  const place = (d) => {
    if (!clean) return [area.x + inside(d.u) * area.w, area.y + inside(d.v) * area.h, step * (0.2 + 0.42 * d.size)];
    const t = rects[d.row];
    return [t.x + (Math.floor(d.i / HIGH) + 0.5) * step, t.y + ((d.i % HIGH) - (HIGH - 1) / 2) * step, step * 0.38];
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = getComputedStyle(canvas).color;
    ctx.beginPath();
    for (const d of dots) {
      ctx.moveTo(d.x + d.r, d.y);
      ctx.arc(d.x, d.y, d.r, 0, 2 * Math.PI);
    }
    ctx.fill();
  };

  const snap = () => {
    for (const d of dots) [d.x, d.y, d.r] = place(d);
    draw();
  };

  /** Moves from wherever the dots are now, so a second press in the middle is answered at once. */
  const go = (toClean, atOnce) => {
    clean = toClean;
    cancelAnimationFrame(frame);
    frame = 0;
    if (atOnce) return snap();
    for (const d of dots) d.from = [d.x, d.y, d.r];
    const wait = (d) => (clean ? d.row * 55 + (d.i / HIGH) * 9 : d.late * 260);
    const t0 = performance.now();
    const tick = (now) => {
      let moving = false;
      measure(); // the words around the chart may still be settling too
      for (const d of dots) {
        const x = Math.min(1, Math.max(0, (now - t0 - wait(d)) / TIME));
        if (x < 1) moving = true;
        const k = x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
        const to = place(d);
        d.x = d.from[0] + (to[0] - d.from[0]) * k;
        d.y = d.from[1] + (to[1] - d.from[1]) * k;
        d.r = d.from[2] + (to[2] - d.from[2]) * k;
      }
      draw();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    frame = requestAnimationFrame(tick);
  };

  const ro = new ResizeObserver(() => {
    fit();
    measure();
    if (frame) draw();
    else snap();
  });
  for (const el of [box, list, list.parentElement]) ro.observe(el);
  const theme = new MutationObserver(() => !frame && draw());
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  fit();
  measure();
  snap();

  return {
    go,
    stop() {
      cancelAnimationFrame(frame);
      ro.disconnect();
      theme.disconnect();
    },
  };
}
