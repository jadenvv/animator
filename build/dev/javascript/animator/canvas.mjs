// The canvas animation loop. The renderer is kept out of Lustre's virtual DOM:
// Gleam computes the full curve of every path once (whenever the code or
// `shape_slider` changes) and pushes it here via `setDrawing`. A single
// requestAnimationFrame loop owns the clock and, each frame, reveals a growing
// prefix of the precomputed points straight to the 2D context. So per frame
// there is no geometry work and no vdom diffing — just canvas strokes — which
// is what lets many paths animate at high frames per second.
//
// Values cross the Gleam/JS boundary directly — no JSON: a Gleam record arrives
// as an object with named fields, and a Gleam list is iterable.


let canvas = null;
let ctx = null;
// { paths: [{ pts: Float64Array [x0,y0,...], thickness, color, start, end }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;

const TENTHS_PER_SECOND = 10;
// How many frames (about 10 seconds' worth) to wait for the canvas to appear
// before reporting that it hasn't.
const MAX_FRAMES_WITHOUT_CANVAS = 600;

// Replace the drawing being animated. `pathList` is the List(RenderPath) built
// by render.gleam; each path's points are packed into a flat Float64Array so
// the per-frame draw loop touches only contiguous numbers.
export function setDrawing(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    for (const q of p.points) flat.push(q.x, q.y);
    const path = {
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      start: p.start,
      end: p.end,
      fall: null,
    };
    if (p.falls) path.fall = makeFall(path, p.bounce, p.spin);
    paths.push(path);
  }
  // Keep the current clock across drawing swaps: dragging the shape slider on an
  // already-finished drawing shows the new shape complete, rather than restarting.
  // `endClock` is the moment the last path finishes drawing, past which the frame
  // loop holds time still (see frame).
  drawing = { paths, endClock: drawingEndClock(paths) };
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

// The clock at which every path has fully drawn — the largest per-path finish
// time (u = 1). A path finishes at its `end` time, or right at `start` when it
// has no positive duration (end ≤ start, an instant path). An empty drawing
// has nothing to finish, so time runs on unbounded (Infinity).
function drawingEndClock(paths) {
  let end = Infinity;
  for (const p of paths) {
    let finish = Math.max(p.start, p.end);
    if (p.fall) finish += p.fall.settle;
    end = end === Infinity ? finish : Math.max(end, finish);
  }
  return end;
}

export function setSpeed(r) {
  rate = r;
}

// Jump the animation back to the start (empty canvas).
export function resetClock() {
  clock = 0;
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  // The clock runs forward, each path drawing in over its window and then
  // staying; there is no loop back to an empty canvas. It is bounded at both
  // ends: reverse rewinds only as far as the start (0), and forward stops the
  // instant the last path has fully drawn (endClock), so time never runs on past
  // a finished drawing.
  clock += dt * rate * TENTHS_PER_SECOND;
  clock = clamp(clock, 0, drawing.endClock);
  render();
  requestAnimationFrame(frame);
}

// Match the backing store to the element's CSS size (× device pixel ratio) so
// the drawing stays crisp; only touched when the size actually changes.
function ensureSize() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
}

// Find the page's canvas, which Lustre can add to the page after the first drawing
// arrives. Returns whether it is there.
function findCanvas() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    framesWithoutCanvas += 1;
    if (framesWithoutCanvas === MAX_FRAMES_WITHOUT_CANVAS) {
      console.error('The page has no <canvas id="animation-canvas"> element to draw on.');
    }
    return false;
  }
  if (el !== canvas) {
    canvas = el;
    ctx = canvas.getContext("2d");
  }
  return true;
}

function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  // Draw functions work in a 0..1000 world centred on the origin: scale it to
  // fill the canvas and translate (0, 0) to the middle, so positive coordinates
  // run toward the bottom-right corner.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const p of drawing.paths) {
    // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
    // rate. A path is complete once u reaches 1.
    const u = penU(p);
    // `u` clamps to 0 both before a path starts and at the very instant it
    // does, so it can't tell "not yet" from "just begun". Gate on the start
    // time instead, so a just-begun path is shown at rest at u = 0
    // rather than staying hidden until the clock advances.
    if (clock >= p.start) {
      if (p.fall) {
        ctx.save();
        applyFall(p);
        drawUpToU(p, u);
        ctx.restore();
      } else {
        drawUpToU(p, u);
      }
    }
  }
}

// How much of a path is revealed now: its parameter u ∈ [0, 1], advancing
// linearly from its start time to its end time — 0 before it starts, 1 once
// done. A path with no positive duration (end ≤ start) appears complete the
// moment it starts.
function penU(p) {
  const duration = p.end - p.start;
  if (duration <= 0) return clock >= p.start ? 1 : 0;
  const u = (clock - p.start) / duration;
  return u < 0 ? 0 : u > 1 ? 1 : u;
}

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

// Stroke the first `u` fraction of a path's polyline, interpolating the final
// partial segment so the curve reveals smoothly rather than a vertex at a time.
function drawUpToU(p, u) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 1; i <= k; i++) ctx.lineTo(pts[2 * i], pts[2 * i + 1]);
  const frac = f - k;
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    ctx.lineTo(ax + (bx - ax) * frac, ay + (by - ay) * frac);
  }
  ctx.lineWidth = p.thickness;
  ctx.strokeStyle = p.color;
  ctx.stroke();
}


// ── Gravity (Falling shapes) ─────────────────────────────────────────────────
//
// A Falling path, once fully drawn, drops toward the floor at the bottom of the
// canvas, turning about its centre. Its motion is a closed-form function of
// the time since it finished — a parabola per bounce, each bounce keeping
// `bounce` percent of the speed — rather than a frame-by-frame simulation, so
// pausing, scrubbing, and playing backward all show the right position.

const FLOOR = 500; // the bottom edge of the 1000-unit world
const GRAVITY = 25; // world units per tenth of a second squared
const MAX_SETTLE = 200; // never let one shape bounce for more than 20 seconds
const MIN_SPEED = 2; // a bounce slower than this counts as coming to rest

// Precompute what a falling path needs: its centre of rotation, how far it
// falls before touching the floor, the speed it hits at, and how long it takes
// to come to rest (`settle`, in tenths of a second).
function makeFall(path, bounce, spin) {
  const pts = path.pts;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < pts.length; i += 2) {
    minX = Math.min(minX, pts[i]);
    maxX = Math.max(maxX, pts[i]);
    minY = Math.min(minY, pts[i + 1]);
    maxY = Math.max(maxY, pts[i + 1]);
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  // The shape turns until it first hits the floor, where friction stops it,
  // so it lands resting on its true lowest point at that angle. The landing
  // angle depends on the fall time, which depends on how far the shape reaches
  // down at that angle, so settle on both by repeated substitution.
  const spinPerTenth = (spin * Math.PI) / 180 / TENTHS_PER_SECOND;
  const lowest = (angle) => {
    const c = Math.cos(angle), s = Math.sin(angle);
    let low = -Infinity;
    for (let i = 0; i < pts.length; i += 2) {
      low = Math.max(low, (pts[i] - cx) * s + (pts[i + 1] - cy) * c);
    }
    return low;
  };
  const dropAt = (angle) =>
    Math.max(0, FLOOR - path.thickness / 2 - (cy + lowest(angle)));
  let landAngle = 0;
  let drop = dropAt(0);
  if (spin !== 0) {
    for (let k = 0; k < 30; k++) {
      landAngle = spinPerTenth * Math.sqrt((2 * drop) / GRAVITY);
      drop = dropAt(landAngle);
    }
  }
  const e = Math.min(Math.max(bounce / 100, 0), 0.95);
  const impactTime = Math.sqrt((2 * drop) / GRAVITY);
  const impactSpeed = GRAVITY * impactTime;
  // Each bounce after the first impact lasts 2v/g with v shrinking by e, a
  // geometric series. Bounces below MIN_SPEED are dropped, so count those.
  let settle = impactTime;
  for (let v = impactSpeed * e; v >= MIN_SPEED; v *= e) {
    settle += (2 * v) / GRAVITY;
    if (settle > MAX_SETTLE) break;
  }
  settle = Math.min(settle, MAX_SETTLE);
  return { cx, cy, drop, e, impactTime, impactSpeed, landAngle, settle };
}

// How far the shape has fallen `t` tenths of a second after it was released.
function fallOffset(f, t) {
  if (t <= 0 || f.drop === 0) return 0;
  if (t >= f.settle) return f.drop;
  if (t < f.impactTime) return 0.5 * GRAVITY * t * t;
  t -= f.impactTime;
  for (let v = f.impactSpeed * f.e; v >= MIN_SPEED; v *= f.e) {
    const flight = (2 * v) / GRAVITY;
    if (t < flight) return f.drop - (v * t - 0.5 * GRAVITY * t * t);
    t -= flight;
  }
  return f.drop;
}

// Move and turn the canvas for a falling path at the current clock.
function applyFall(p) {
  const f = p.fall;
  const t = clock - Math.max(p.start, p.end);
  if (t <= 0) return;
  const dy = fallOffset(f, t);
  // Turn steadily until the first impact, ending exactly at the landing angle.
  const angle =
    f.impactTime > 0 ? f.landAngle * Math.min(t / f.impactTime, 1) : 0;
  ctx.translate(f.cx, f.cy + dy);
  ctx.rotate(angle);
  ctx.translate(-f.cx, -f.cy);
}
