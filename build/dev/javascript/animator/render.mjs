//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  remainderInt,
  divideFloat,
  divideInt,
} from "./gleam.mjs";
import { sin, exp, log, cos } from "./math_ffi.mjs";
import * as $shape from "./shape.mjs";
import { Falling, Harmonograph, Line, Point, Spirograph } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end, falls, bounce, spin) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
    this.falls = falls;
    this.bounce = bounce;
    this.spin = spin;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end, falls, bounce, spin) =>
  new RenderPath(points, thickness, color, start, end, falls, bounce, spin);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;
export const RenderPath$RenderPath$falls = (value) => value.falls;
export const RenderPath$RenderPath$5 = (value) => value.falls;
export const RenderPath$RenderPath$bounce = (value) => value.bounce;
export const RenderPath$RenderPath$6 = (value) => value.bounce;
export const RenderPath$RenderPath$spin = (value) => value.spin;
export const RenderPath$RenderPath$7 = (value) => value.spin;

const pi = 3.141592653589793;

/**
 * The most points any one curve is sampled at, to keep each frame fast.
 * 
 * @ignore
 */
const max_points = 8000;

/**
 * f at steps + 1 evenly spaced times from 0 to t_max.
 * 
 * @ignore
 */
function sample(steps, t_max, f) {
  let n = $int.max(steps, 1);
  return $int.range(
    n,
    -1,
    $List$Empty$const,
    (acc, i) => {
      return listPrepend(
        f(divideFloat((t_max * $int.to_float(i)), $int.to_float(n))),
        acc,
      );
    },
  );
}

/**
 * Two damped pendulums. With no decay, one full period closes the Lissajous
 * figure; otherwise the pen runs until the swing has shrunk to 2% of its size.
 * 
 * @ignore
 */
function harmonograph(c, size, fx, fy, phase, decay) {
  let d = decay / 1000.0;
  let _block;
  let $ = d > 0.0;
  if ($) {
    _block = $float.min(divideFloat(log(50.0), d), (2.0 * pi) * 80.0);
  } else {
    _block = 2.0 * pi;
  }
  let t_max = _block;
  let per_radian = 12.0 * $float.max(fx, fy);
  let steps = $int.min($float.round(t_max * per_radian), max_points);
  let ph = ((phase * pi)) / 180.0;
  return sample(
    steps,
    t_max,
    (t) => {
      let amp = size * exp(0.0 - (d * t));
      return new Point(
        c.x + (amp * sin((fx * t) + ph)),
        c.y + (amp * sin(fy * t)),
      );
    },
  );
}

function gcd(loop$a, loop$b) {
  while (true) {
    let a = loop$a;
    let b = loop$b;
    if (b === 0) {
      return $int.max(a, 1);
    } else {
      loop$a = b;
      loop$b = remainderInt(a, b);
    }
  }
}

/**
 * A hypotrochoid, sampled until it closes: after |inner| / gcd(outer, inner)
 * laps of the ring.
 * 
 * @ignore
 */
function spirograph(c, outer, inner, pen) {
  let r_out = $float.round($float.absolute_value(outer));
  let r_in = $float.round($float.absolute_value(inner));
  let laps = $int.min(divideInt(r_in, gcd(r_out, r_in)), 60);
  let ratio = divideFloat((outer - inner), inner);
  let petals = $float.round($float.absolute_value(ratio)) + 1;
  let steps = $int.min(laps * $int.max(120, petals * 32), max_points);
  let t_max = (2.0 * pi) * $int.to_float(laps);
  return sample(
    steps,
    t_max,
    (t) => {
      return new Point(
        (c.x + ((outer - inner) * cos(t))) + (pen * cos(ratio * t)),
        (c.y + ((outer - inner) * sin(t))) - (pen * sin(ratio * t)),
      );
    },
  );
}

/**
 * The polyline that the pen traces for a shape, in drawing order.
 * 
 * @ignore
 */
function shape_points(loop$s) {
  while (true) {
    let s = loop$s;
    if (s instanceof Line) {
      let a = s.start;
      let b = s.end;
      return listPrepend(a, listPrepend(b, $List$Empty$const));
    } else if (s instanceof Spirograph) {
      let c = s.center;
      let outer = s.outer;
      let inner = s.inner;
      let pen = s.pen;
      return spirograph(c, outer, inner, pen);
    } else if (s instanceof Harmonograph) {
      let c = s.center;
      let size = s.size;
      let fx = s.freq_x;
      let fy = s.freq_y;
      let phase = s.phase;
      let decay = s.decay;
      return harmonograph(c, size, fx, fy, phase, decay);
    } else {
      let inner = s.shape;
      loop$s = inner;
    }
  }
}

export function render_path(path, color) {
  let points = shape_points(path.shape);
  let base = new RenderPath(
    points,
    path.thickness,
    color,
    path.start,
    path.end,
    false,
    0.0,
    0.0,
  );
  let $ = path.shape;
  if ($ instanceof Falling) {
    let bounce = $.bounce;
    let spin = $.spin;
    return new RenderPath(
      base.points,
      base.thickness,
      base.color,
      base.start,
      base.end,
      true,
      bounce,
      spin,
    );
  } else {
    return base;
  }
}
