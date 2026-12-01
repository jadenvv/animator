//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class Spirograph extends $CustomType {
  constructor(center, outer, inner, pen) {
    super();
    this.center = center;
    this.outer = outer;
    this.inner = inner;
    this.pen = pen;
  }
}
export const Shape$Spirograph = (center, outer, inner, pen) =>
  new Spirograph(center, outer, inner, pen);
export const Shape$isSpirograph = (value) => value instanceof Spirograph;
export const Shape$Spirograph$center = (value) => value.center;
export const Shape$Spirograph$0 = (value) => value.center;
export const Shape$Spirograph$outer = (value) => value.outer;
export const Shape$Spirograph$1 = (value) => value.outer;
export const Shape$Spirograph$inner = (value) => value.inner;
export const Shape$Spirograph$2 = (value) => value.inner;
export const Shape$Spirograph$pen = (value) => value.pen;
export const Shape$Spirograph$3 = (value) => value.pen;

export class Harmonograph extends $CustomType {
  constructor(center, size, freq_x, freq_y, phase, decay) {
    super();
    this.center = center;
    this.size = size;
    this.freq_x = freq_x;
    this.freq_y = freq_y;
    this.phase = phase;
    this.decay = decay;
  }
}
export const Shape$Harmonograph = (center, size, freq_x, freq_y, phase, decay) =>
  new Harmonograph(center, size, freq_x, freq_y, phase, decay);
export const Shape$isHarmonograph = (value) => value instanceof Harmonograph;
export const Shape$Harmonograph$center = (value) => value.center;
export const Shape$Harmonograph$0 = (value) => value.center;
export const Shape$Harmonograph$size = (value) => value.size;
export const Shape$Harmonograph$1 = (value) => value.size;
export const Shape$Harmonograph$freq_x = (value) => value.freq_x;
export const Shape$Harmonograph$2 = (value) => value.freq_x;
export const Shape$Harmonograph$freq_y = (value) => value.freq_y;
export const Shape$Harmonograph$3 = (value) => value.freq_y;
export const Shape$Harmonograph$phase = (value) => value.phase;
export const Shape$Harmonograph$4 = (value) => value.phase;
export const Shape$Harmonograph$decay = (value) => value.decay;
export const Shape$Harmonograph$5 = (value) => value.decay;

export class Falling extends $CustomType {
  constructor(shape, bounce, spin) {
    super();
    this.shape = shape;
    this.bounce = bounce;
    this.spin = spin;
  }
}
export const Shape$Falling = (shape, bounce, spin) =>
  new Falling(shape, bounce, spin);
export const Shape$isFalling = (value) => value instanceof Falling;
export const Shape$Falling$shape = (value) => value.shape;
export const Shape$Falling$0 = (value) => value.shape;
export const Shape$Falling$bounce = (value) => value.bounce;
export const Shape$Falling$1 = (value) => value.bounce;
export const Shape$Falling$spin = (value) => value.spin;
export const Shape$Falling$2 = (value) => value.spin;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
