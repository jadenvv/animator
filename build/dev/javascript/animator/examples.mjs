//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "spirograph",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let pen = 40 + shape_slider\n  [\n    Path(Spirograph(Point(0, 0), 300, 105, pen), 0, 60, 2),\n    Path(Spirograph(Point(0, 0), 300, 63, pen / 2), 60, 120, 2),\n    Path(Spirograph(Point(0, 0), 120, -40, 60), 120, 150, 3),\n  ]\n}\n",
          ],
          listPrepend(
            [
              "harmonograph",
              "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Harmonograph(Point(0, 0), 420, 3, 2, shape_slider, 4), 0, 200, 1)]\n}\n",
            ],
            listPrepend(
              [
                "lissajous_family",
                "fn draw(shape_slider: Int) -> List(Path) {\n  rows(1, shape_slider)\n}\n\nfn rows(a: Int, phase: Int) -> List(Path) {\n  case a > 4 {\n    True -> []\n    False -> list.append(cols(a, 1, phase), rows(a + 1, phase))\n  }\n}\n\nfn cols(a: Int, b: Int, phase: Int) -> List(Path) {\n  case b > 4 {\n    True -> []\n    False -> {\n      let c = Point(a * 220 - 550, b * 220 - 550)\n      let t = { a * 4 + b } * 4\n      [Path(Harmonograph(c, 90, a, b, phase, 0), t, t + 20, 2), ..cols(a, b + 1, phase)]\n    }\n  }\n}\n",
              ],
              listPrepend(
                [
                  "collapse",
                  "fn draw(shape_slider: Int) -> List(Path) {\n  let bounce = shape_slider * 9 / 10\n  list.append(\n    bars(0, bounce),\n    [Path(Falling(Spirograph(Point(0, -250), 150, 55, 90), bounce, 90), 40, 80, 2)],\n  )\n}\n\nfn bars(i: Int, bounce: Int) -> List(Path) {\n  case i > 9 {\n    True -> []\n    False -> {\n      let x = i * 90 - 405\n      let top = Point(x, -100 + i * 20)\n      let bottom = Point(x + 60, 100 - i * 15)\n      [\n        Path(Falling(Line(top, bottom), bounce, i * 40 - 180), i * 3, i * 3 + 6, 6),\n        ..bars(i + 1, bounce)\n      ]\n    }\n  }\n}\n",
                ],
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  ),
);
