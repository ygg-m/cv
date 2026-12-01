// Tiny rigid-body physics for the whole page.
// Every element listed in TARGETS is a rotated-rectangle body. Grab one and it hangs
// from the pointer like a ragdoll (spring joint at the grab point, so it swings and
// spins). Release it and it falls / flies, bouncing off the walls, ceiling and floor
// of its section and off every other element (a hit wakes sleeping elements up), then
// eases back home once it settles.

const TARGETS = [
  ".hero__letter",
  ".hero__hi",
  ".hero__role",
  ".hero__cta",
  ".title",
  ".personal",
  ".quote",
  ".skill__head",
  ".badge",
  ".profile__photo",
  ".row--stack",
  ".tip",
  ".card",
  ".toggle-btn",
  ".tile",
  ".footer__logo",
  ".footer__tagline",
  ".footer__link",
];

const GRAVITY = 2200; // px/s²
const GRAB_STIFFNESS = 2500; // stiff joint: the grab point tracks the pointer closely
const GRAB_DAMPING = 110;
const GRAB_MASS = 1.5;
const MAX_GRAB_SPEED = 1400; // px/s: how hard a hand can throw // a held element shoves others around
const RESTITUTION = 0.3;
const REST_SPEED = 160; // below this impact speed a bounce is fully absorbed
const FRICTION = 0.4;
const ANGULAR_DAMPING = 2;
const MAX_SPIN = 8; // rad/s
const INERTIA_SCALE = 2.5; // >1 makes off-centre hits spin things less
const LAUNCH_SPEED = 350; // a hit faster than this throws an element into free fall
const HOME_K = 90; // gentler hits just nudge it; it springs back
const HOME_D = 13;
const TOUCH_SPEED = 5; // slower than this is not an impact
const SUBSTEPS = 8;
const CONTACT_INSET = 0.12; // collision boxes are a little smaller than the elements
const CORRECTION = 0.6; // share of an overlap fixed per step
const SLOP = 0.5; // px of overlap tolerated
const LINEAR_DAMPING = 0.6;
const SETTLE_SECONDS = 2; // calm time before an element returns home
const MAX_FREE_SECONDS = 8; // safety net for an element that never settles
const RETURN_RATE = 7;
const DRAG_THRESHOLD = 4; // px of movement before a press becomes a grab
const TAU = Math.PI * 2;

const bodies = new Set(); // active (simulated) bodies
let frameId = 0;
let lastTime = 0;
let frameNo = 0;
let uid = 0;

const rotate = (x, y, a) => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: x * c - y * s, y: x * s + y * c };
};

const unitInertia = (b) => (INERTIA_SCALE * (b.w * b.w + b.h * b.h)) / 12;
const invMass = (b) => (b.grab ? 1 / (b.m * GRAB_MASS) : 1 / b.m);

// Tight box around a single glyph's ink, in the element's own coordinates, so a
// letter collides where it is actually drawn instead of over its whole line box.
let inkCanvas;
const inkOf = (el) => {
  const text = el.textContent.trim();
  if ([...text].length !== 1) return null;
  const cs = getComputedStyle(el);
  const ch = cs.textTransform === "uppercase" ? text.toUpperCase() : text;
  const key = `${cs.font}|${ch}|${el.offsetWidth}|${el.offsetHeight}`;
  if (el.__ink && el.__ink.key === key) return el.__ink;
  inkCanvas ||= document.createElement("canvas").getContext("2d");
  inkCanvas.font = cs.font;
  const m = inkCanvas.measureText(ch);
  if (!m.fontBoundingBoxAscent) return null;
  // line-height centres the font's ascent+descent inside the box
  const baseline =
    (el.offsetHeight - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 +
    m.fontBoundingBoxAscent;
  const x0 = -m.actualBoundingBoxLeft;
  const x1 = m.actualBoundingBoxRight;
  const y0 = baseline - m.actualBoundingBoxAscent;
  const y1 = baseline + m.actualBoundingBoxDescent;
  el.__ink = {
    key,
    cx: (x0 + x1) / 2,
    cy: (y0 + y1) / 2,
    w: Math.max(4, x1 - x0),
    h: Math.max(4, y1 - y0),
  };
  return el.__ink;
};

// Where the body's resting (untransformed) box sits on the page.
const measure = (b) => {
  const r = b.el.getBoundingClientRect();
  const ink = inkOf(b.el);
  b.w = ink ? ink.w : b.el.offsetWidth;
  b.h = ink ? ink.h : b.el.offsetHeight;
  b.m = Math.max(1, Math.min(600, (b.w * b.h) / 600));
  // The body's centre (and the pivot it spins about) is the ink centre.
  const ox = ink ? ink.cx : r.width / 2;
  const oy = ink ? ink.cy : r.height / 2;
  if (ink) b.el.style.transformOrigin = `${ox}px ${oy}px`;
  b.homeX = r.left + ox + window.scrollX;
  b.homeY = r.top + oy + window.scrollY;
  const inset = ink ? 0.04 : CONTACT_INSET;
  b.cw = b.w - 2 * Math.min(6, b.w * inset);
  b.ch = b.h - 2 * Math.min(6, b.h * inset);
  b.measured = frameNo;
};

const activate = (b) => {
  if (b.active) return;
  measure(b);
  b.x = b.y = b.angle = b.vx = b.vy = b.spin = 0;
  b.active = true;
  b.launched = false;
  b.returning = false;
  b.calm = 0;
  b.free = 0;
  bodies.add(b);
  b.el.classList.add("is-active");
  start();
};

const sectionBox = (b) => {
  const r = b.sec.getBoundingClientRect();
  return {
    minX: r.left + window.scrollX,
    maxX: r.right + window.scrollX,
    minY: r.top + window.scrollY,
    maxY: r.bottom + window.scrollY,
  };
};

const wallCollide = (b, sec) => {
  const box = {
    minX: sec.minX - b.homeX,
    maxX: sec.maxX - b.homeX,
    minY: sec.minY - b.homeY,
    maxY: sec.maxY - b.homeY,
  };
  const hw = b.w / 2;
  const hh = b.h / 2;
  const iM = invMass(b);
  const iI = iM / unitInertia(b);

  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const r = rotate(sx * hw, sy * hh, b.angle);
    const walls = [
      { n: { x: 0, y: -1 }, pen: b.y + r.y - box.maxY }, // floor
      { n: { x: 0, y: 1 }, pen: box.minY - (b.y + r.y) }, // ceiling
      { n: { x: 1, y: 0 }, pen: box.minX - (b.x + r.x) }, // left wall
      { n: { x: -1, y: 0 }, pen: b.x + r.x - box.maxX }, // right wall
    ];

    for (const { n, pen } of walls) {
      if (pen <= 0) continue;
      b.x += n.x * pen;
      b.y += n.y * pen;

      const vx = b.vx - b.spin * r.y;
      const vy = b.vy + b.spin * r.x;
      const vn = vx * n.x + vy * n.y;
      if (vn >= 0) continue;

      const e = -vn < REST_SPEED ? 0 : RESTITUTION;
      const rn = r.x * n.y - r.y * n.x;
      const j = (-(1 + e) * vn) / (iM + rn * rn * iI);
      b.vx += j * n.x * iM;
      b.vy += j * n.y * iM;
      b.spin += rn * j * iI;

      // friction along the wall
      const t = { x: -n.y, y: n.x };
      const vt = (b.vx - b.spin * r.y) * t.x + (b.vy + b.spin * r.x) * t.y;
      const rt = r.x * t.y - r.y * t.x;
      let jt = -vt / (iM + rt * rt * iI);
      jt = Math.max(-FRICTION * j, Math.min(FRICTION * j, jt));
      b.vx += jt * t.x * iM;
      b.vy += jt * t.y * iM;
      b.spin += rt * jt * iI;
    }
  }
};

// ---- body vs body (oriented boxes, separating-axis test) ----

const axesOf = (b) => {
  const c = Math.cos(b.angle);
  const s = Math.sin(b.angle);
  return [{ x: c, y: s }, { x: -s, y: c }];
};

const cornersOf = (b, axes) => {
  const cx = b.homeX + b.x;
  const cy = b.homeY + b.y;
  const [u, v] = axes;
  const hw = b.cw / 2;
  const hh = b.ch / 2;
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => ({
    x: cx + u.x * sx * hw + v.x * sy * hh,
    y: cy + u.y * sx * hw + v.y * sy * hh,
  }));
};

const sat = (a, b) => {
  const ax = axesOf(a);
  const bx = axesOf(b);
  const dx = b.homeX + b.x - (a.homeX + a.x);
  const dy = b.homeY + b.y - (a.homeY + a.y);
  let best = null;

  for (const n of [...ax, ...bx]) {
    const ra =
      (a.cw / 2) * Math.abs(n.x * ax[0].x + n.y * ax[0].y) +
      (a.ch / 2) * Math.abs(n.x * ax[1].x + n.y * ax[1].y);
    const rb =
      (b.cw / 2) * Math.abs(n.x * bx[0].x + n.y * bx[0].y) +
      (b.ch / 2) * Math.abs(n.x * bx[1].x + n.y * bx[1].y);
    const d = dx * n.x + dy * n.y;
    const depth = ra + rb - Math.abs(d);
    if (depth <= 0) return null;
    if (!best || depth < best.depth) {
      best = { n: d < 0 ? { x: -n.x, y: -n.y } : n, depth };
    }
  }

  // Contact point: average of the corners that poke into the other box.
  const { n } = best;
  const va = cornersOf(a, ax);
  const vb = cornersOf(b, bx);
  const dot = (p) => p.x * n.x + p.y * n.y;
  const maxA = Math.max(...va.map(dot));
  const minB = Math.min(...vb.map(dot));
  const pts = [...vb.filter((p) => maxA - dot(p) > 0), ...va.filter((p) => dot(p) - minB > 0)];
  best.point = pts.length
    ? {
        x: pts.reduce((s, p) => s + p.x, 0) / pts.length,
        y: pts.reduce((s, p) => s + p.y, 0) / pts.length,
      }
    : { x: a.homeX + a.x + dx / 2, y: a.homeY + a.y + dy / 2 };
  return best;
};

const resolve = (a, b, { n, depth, point }) => {
  const iMa = invMass(a);
  const iMb = invMass(b);
  const iIa = iMa / unitInertia(a);
  const iIb = iMb / unitInertia(b);
  const sum = iMa + iMb;

  // push apart in proportion to how light each body is
  const push = Math.max(0, depth - SLOP) * CORRECTION;
  a.x -= n.x * push * (iMa / sum);
  a.y -= n.y * push * (iMa / sum);
  b.x += n.x * push * (iMb / sum);
  b.y += n.y * push * (iMb / sum);

  const ra = { x: point.x - (a.homeX + a.x), y: point.y - (a.homeY + a.y) };
  const rb = { x: point.x - (b.homeX + b.x), y: point.y - (b.homeY + b.y) };
  const rel = () => ({
    x: b.vx - b.spin * rb.y - (a.vx - a.spin * ra.y),
    y: b.vy + b.spin * rb.x - (a.vy + a.spin * ra.x),
  });

  let v = rel();
  const vn = v.x * n.x + v.y * n.y;
  if (vn >= 0) return;

  const raN = ra.x * n.y - ra.y * n.x;
  const rbN = rb.x * n.y - rb.y * n.x;
  const e = -vn < REST_SPEED ? 0 : RESTITUTION;
  const j = (-(1 + e) * vn) / (sum + raN * raN * iIa + rbN * rbN * iIb);
  a.vx -= j * n.x * iMa;
  a.vy -= j * n.y * iMa;
  a.spin -= raN * j * iIa;
  b.vx += j * n.x * iMb;
  b.vy += j * n.y * iMb;
  b.spin += rbN * j * iIb;

  // friction along the contact
  const t = { x: -n.y, y: n.x };
  v = rel();
  const vt = v.x * t.x + v.y * t.y;
  const raT = ra.x * t.y - ra.y * t.x;
  const rbT = rb.x * t.y - rb.y * t.x;
  let jt = -vt / (sum + raT * raT * iIa + rbT * rbT * iIb);
  jt = Math.max(-FRICTION * j, Math.min(FRICTION * j, jt));
  a.vx -= jt * t.x * iMa;
  a.vy -= jt * t.y * iMa;
  a.spin -= raT * jt * iIa;
  b.vx += jt * t.x * iMb;
  b.vy += jt * t.y * iMb;
  b.spin += rbT * jt * iIb;
};

const isFree = (b) => !(b.returning && !b.grab);

const collideBodies = (a) => {
  for (const c of a.group) {
    if (c === a || !isFree(c)) continue;
    if (c.active && c.id < a.id) continue; // that pair is handled from c's side
    if (!c.active) measure(c);
    const dx = c.homeX + c.x - (a.homeX + a.x);
    const dy = c.homeY + c.y - (a.homeY + a.y);
    const reach = (Math.hypot(a.w, a.h) + Math.hypot(c.w, c.h)) / 2;
    if (dx * dx + dy * dy > reach * reach) continue;
    const hit = sat(a, c);
    if (!hit) continue;
    if (c.active) {
      resolve(a, c, hit);
      continue;
    }
    // c is asleep: only wake it if something is really moving into it.
    if (a.vx * hit.n.x + a.vy * hit.n.y < TOUCH_SPEED) continue;
    activate(c);
    resolve(a, c, hit);
  }
};

// ---- integration ----

const integrate = (b, h) => {
  const inertia = unitInertia(b);
  let ax = 0;
  let ay = 0;
  let alpha = 0;

  if (b.launched) {
    ay = GRAVITY;
  } else if (!b.grab) {
    // nudged, not thrown: a damped spring back to its home spot
    ax = -HOME_K * b.x - HOME_D * b.vx;
    ay = -HOME_K * b.y - HOME_D * b.vy;
    const home = Math.round(b.angle / TAU) * TAU;
    alpha = -HOME_K * (b.angle - home) - HOME_D * b.spin;
  }

  if (b.grab) {
    const r = rotate(b.grab.lx, b.grab.ly, b.angle);
    const avx = b.vx - b.spin * r.y;
    const avy = b.vy + b.spin * r.x;
    const fx = GRAB_STIFFNESS * (b.grab.px - (b.x + r.x)) - GRAB_DAMPING * avx;
    const fy = GRAB_STIFFNESS * (b.grab.py - (b.y + r.y)) - GRAB_DAMPING * avy;
    ax += fx;
    ay += fy;
    alpha = (r.x * fy - r.y * fx) / inertia;
  }

  b.vx += ax * h;
  b.vy += ay * h;
  b.spin += alpha * h;
  b.spin = Math.max(-MAX_SPIN, Math.min(MAX_SPIN, b.spin));
  b.spin *= 1 - ANGULAR_DAMPING * h;
  if (!b.grab) {
    b.vx *= 1 - LINEAR_DAMPING * h;
    b.vy *= 1 - LINEAR_DAMPING * h;
  }

  const speed = Math.hypot(b.vx, b.vy);
  if (b.grab && speed > MAX_GRAB_SPEED) {
    b.vx *= MAX_GRAB_SPEED / speed;
    b.vy *= MAX_GRAB_SPEED / speed;
  }
  b.x += b.vx * h;
  b.y += b.vy * h;
  b.angle += b.spin * h;
  if (!b.launched && Math.hypot(b.vx, b.vy) > LAUNCH_SPEED) b.launched = true;
};

const goHome = (b, dt) => {
  const k = 1 - Math.exp(-RETURN_RATE * dt);
  const target = Math.round(b.angle / TAU) * TAU;
  b.x -= b.x * k;
  b.y -= b.y * k;
  b.angle += (target - b.angle) * k;
  if (Math.abs(b.x) < 0.3 && Math.abs(b.y) < 0.3 && Math.abs(target - b.angle) < 0.01) {
    b.x = b.y = b.angle = 0;
    return true;
  }
  return false;
};

const render = (b) => {
  b.el.style.transform = `translate(${b.x}px, ${b.y}px) rotate(${b.angle}rad)`;
};

const finish = (b) => {
  b.el.style.transform = "";
  b.el.classList.remove("is-active", "is-grabbed");
  b.active = false;
  bodies.delete(b);
};

const frame = (now) => {
  const dt = Math.min((now - lastTime) / 1000, 1 / 30);
  lastTime = now;
  frameNo++;

  for (const b of [...bodies]) {
    if (!b.el.isConnected) {
      bodies.delete(b);
      continue;
    }
    if (b.returning && !b.grab && goHome(b, dt)) finish(b);
  }

  const secs = new Map();
  const box = (b) => {
    if (!secs.has(b.sec)) secs.set(b.sec, sectionBox(b));
    return secs.get(b.sec);
  };

  const h = dt / SUBSTEPS;
  for (let i = 0; i < SUBSTEPS; i++) {
    const live = [...bodies].filter(isFree);
    for (const b of live) integrate(b, h);
    for (const b of live) wallCollide(b, box(b));
    for (const b of live) collideBodies(b);
  }

  for (const b of bodies) {
    if (isFree(b) && !b.grab && !b.launched) {
      const home = Math.round(b.angle / TAU) * TAU;
      if (
        Math.hypot(b.x, b.y) < 0.4 &&
        Math.hypot(b.vx, b.vy) < 8 &&
        Math.abs(b.angle - home) < 0.01 &&
        Math.abs(b.spin) < 0.1
      ) {
        finish(b);
        continue;
      }
    } else if (isFree(b) && !b.grab) {
      b.free += dt;
      const calm = Math.hypot(b.vx, b.vy) < 30 && Math.abs(b.spin) < 1.5;
      b.calm = calm ? b.calm + dt : 0;
      if (b.calm > SETTLE_SECONDS || b.free > MAX_FREE_SECONDS) {
        b.returning = true;
        b.vx = b.vy = b.spin = 0;
      }
    }
    render(b);
  }

  frameId = bodies.size ? requestAnimationFrame(frame) : 0;
};

function start() {
  if (frameId) return;
  lastTime = performance.now();
  frameId = requestAnimationFrame(frame);
}

// ---- pointer handling ----

const makeBody = (el, sec, group) => {
  const b = {
    el,
    sec,
    group,
    id: uid++,
    active: false,
    x: 0, y: 0, angle: 0,
    vx: 0, vy: 0, spin: 0,
    w: 0, h: 0, cw: 0, ch: 0, m: 1,
    homeX: 0, homeY: 0,
    measured: -1,
    grab: null,
    launched: false,
    returning: false,
    calm: 0,
    free: 0,
  };
  group.push(b);

  // Hero letters grab on touch and instantly; everything else needs a real drag
  // (so clicks, links and page scrolling keep working).
  const eager = el.classList.contains("hero__letter");
  let press = null; // { id, x, y } until the pointer has moved far enough
  let dragged = false;

  const grabAt = (e, downX, downY) => {
    activate(b);
    const px = e.pageX - b.homeX;
    const py = e.pageY - b.homeY;
    const local = rotate(downX - b.homeX - b.x, downY - b.homeY - b.y, -b.angle);
    b.grab = { id: e.pointerId, px, py, lx: local.x, ly: local.y };
    b.returning = false;
    b.calm = 0;
    b.free = 0;
    b.launched = true;
    el.classList.add("is-grabbed");
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* synthetic or already-released pointer */
    }
    start();
  };

  const move = (e) => {
    if (press && e.pointerId === press.id) {
      if (Math.hypot(e.pageX - press.x, e.pageY - press.y) < DRAG_THRESHOLD) return;
      grabAt(e, press.x, press.y);
      press = null;
      dragged = true;
    } else if (b.grab && e.pointerId === b.grab.id) {
      b.grab.px = e.pageX - b.homeX;
      b.grab.py = e.pageY - b.homeY;
    }
  };

  const release = (e) => {
    const mine = (press && e.pointerId === press.id) || (b.grab && e.pointerId === b.grab.id);
    if (!mine) return;
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", release);
    window.removeEventListener("pointercancel", release);
    press = null;
    if (!b.grab) return;
    try {
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    } catch {
      /* nothing to release */
    }
    b.grab = null;
    b.free = 0;
    el.classList.remove("is-grabbed");
    // The click that ends a drag must not follow links or toggle tooltips.
    setTimeout(() => (dragged = false), 0);
  };

  el.addEventListener("pointerdown", (e) => {
    if (e.button > 0 || press || b.grab) return;
    if (e.pointerType === "touch" && !eager) return;
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    if (eager) {
      e.preventDefault();
      grabAt(e, e.pageX, e.pageY);
    } else {
      press = { id: e.pointerId, x: e.pageX, y: e.pageY };
    }
  });

  el.addEventListener(
    "click",
    (e) => {
      if (!dragged) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );
  el.addEventListener("dragstart", (e) => e.preventDefault());
  return b;
};

/** Turns the page's elements into grabbable, colliding bodies. Call after every render. */
export const enablePhysics = (root) => {
  cancelAnimationFrame(frameId);
  frameId = 0;
  bodies.clear();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const found = [...root.querySelectorAll(TARGETS.join(","))];
  const targets = found.filter((el) => !found.some((o) => o !== el && o.contains(el)));
  const groups = new Map();

  for (const el of targets) {
    const sec = el.closest(".app > *");
    if (!sec || sec.classList.contains("navbar")) continue;
    if (!groups.has(sec)) groups.set(sec, []);
    if (getComputedStyle(el).display === "inline") el.style.display = "inline-block";
    el.classList.add("phys");
    makeBody(el, sec, groups.get(sec));
  }
};
