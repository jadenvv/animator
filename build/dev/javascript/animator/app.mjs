//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(library, menu_version, code_open, error, shape_slider, speed, paused) {
    super();
    this.library = library;
    this.menu_version = menu_version;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.paused = paused;
  }
}
export const Model$Model = (library, menu_version, code_open, error, shape_slider, speed, paused) =>
  new Model(library, menu_version, code_open, error, shape_slider, speed, paused);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$menu_version = (value) => value.menu_version;
export const Model$Model$1 = (value) => value.menu_version;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$2 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$3 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$6 = (value) => value.paused;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class TogglePause extends $CustomType {}
export const Msg$TogglePause$const = new TogglePause();
export const Msg$TogglePause = () => Msg$TogglePause$const;
export const Msg$isTogglePause = (value) => value instanceof TogglePause;

export class Restart extends $CustomType {}
export const Msg$Restart$const = new Restart();
export const Msg$Restart = () => Msg$Restart$const;
export const Msg$isRestart = (value) => value instanceof Restart;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const path_color = "#7cc4ff";

const shape_slider_default = 50;

const speed_max = 3.0;

const speed_min = -3.0;

const shape_slider_max = 100;

const shape_slider_min = 0;

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://jadenvv.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "https://drive.google.com/file/d/1TbFbTmu5LrbvS88XQNrRjS7rOWiR0o-L/view";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function draw(paths) {
  return $effect.from(
    (_) => {
      let _pipe = paths;
      let _pipe$1 = $list.map(
        _pipe,
        (_capture) => { return $render.render_path(_capture, path_color); },
      );
      return $render.set_drawing(_pipe$1);
    },
  );
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function open_current(model) {
  let $ = run_source(model.shape_slider, $data.current_source(model.library));
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.library,
        model.menu_version,
        model.code_open,
        "",
        model.shape_slider,
        model.speed,
        model.paused,
      ),
      draw(paths),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.library,
        model.menu_version,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed,
        model.paused,
      ),
      draw($List$Empty$const),
    ];
  }
}

export function init(_) {
  let library = $data.load();
  let model = new Model(library, 0, true, "", shape_slider_default, 1.0, false);
  let $ = open_current(model);
  let model$1 = $[0];
  let show = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(
          $data.current_source(library),
          (var0) => { return new SetCode(var0); },
        ),
        listPrepend(show, $List$Empty$const),
      ),
    ),
  ];
}

function apply_speed(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = 0.0;
  } else {
    _block = model.speed;
  }
  let rate = _block;
  return $effect.from((_) => { return $render.set_speed(rate); });
}

function parse_number(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(text);
    return $result.map(_pipe, $int.to_float);
  }
}

function rerun(model) {
  let $ = run_source(model.shape_slider, $data.current_source(model.library));
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.library,
        model.menu_version,
        model.code_open,
        "",
        model.shape_slider,
        model.speed,
        model.paused,
      ),
      draw(paths),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.library,
        model.menu_version,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed,
        model.paused,
      ),
      $effect.none(),
    ];
  }
}

function switch_to(model, library) {
  $data.save_index(library);
  let $ = open_current(
    new Model(
      library,
      model.menu_version,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.paused,
    ),
  );
  let model$1 = $[0];
  let show = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(
          $data.current_source(library),
          (var0) => { return new SetCode(var0); },
        ),
        listPrepend(
          $effect.from((_) => { return $render.reset_clock(); }),
          listPrepend(show, $List$Empty$const),
        ),
      ),
    ),
  ];
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.set_current_source(model.library, text);
    $data.save_current(library);
    return rerun(
      new Model(
        library,
        model.menu_version,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
      ),
    );
  } else if (msg instanceof SelectDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        new Model(
          model.library,
          model.menu_version + 1,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.paused,
        ),
        $effect.from(
          (dispatch) => {
            let $1 = $data.prompt_drawing_name();
            if ($1 === "") {
              return undefined;
            } else {
              let name = $1;
              return dispatch(new CreateDrawing(name));
            }
          },
        ),
      ];
    } else {
      let name = $;
      return switch_to(model, $data.open(model.library, name));
    }
  } else if (msg instanceof CreateDrawing) {
    let name = msg[0];
    let library = $data.add(model.library, name);
    $data.save(library);
    return switch_to(model, library);
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let n = $[0];
      return rerun(
        new Model(
          model.library,
          model.menu_version,
          model.code_open,
          model.error,
          n,
          model.speed,
          model.paused,
        ),
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = parse_number(value);
    if ($ instanceof Ok) {
      let rate = $[0];
      let model$1 = new Model(
        model.library,
        model.menu_version,
        model.code_open,
        model.error,
        model.shape_slider,
        rate,
        false,
      );
      return [model$1, apply_speed(model$1)];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof TogglePause) {
    let model$1 = new Model(
      model.library,
      model.menu_version,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      !model.paused,
    );
    return [model$1, apply_speed(model$1)];
  } else if (msg instanceof Restart) {
    let model$1 = new Model(
      model.library,
      model.menu_version,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      false,
    );
    return [
      model$1,
      $effect.batch(
        listPrepend(
          $effect.from((_) => { return $render.reset_clock(); }),
          listPrepend(apply_speed(model$1), $List$Empty$const),
        ),
      ),
    ];
  } else {
    return [
      new Model(
        model.library,
        model.menu_version,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
      ),
      $effect.none(),
    ];
  }
}

function view_slider(label, test_id, min, max, step, value, shown, on_input) {
  return $html.label(
    listPrepend($attr.class$("slider"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("slider-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.attribute("data-test-id", test_id),
              listPrepend(
                $attr.min(min),
                listPrepend(
                  $attr.max(max),
                  listPrepend(
                    $attr.step(step),
                    listPrepend(
                      $attr.value(value),
                      listPrepend($event.on_input(on_input), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("slider-value"), $List$Empty$const),
            listPrepend($html.text(shown), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_drawing_menu(model) {
  let current = model.library.current;
  let options = $list.map(
    $data.names(model.library),
    (name) => {
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend($attr.selected(name === current), $List$Empty$const),
        ),
        name,
      );
    },
  );
  return $keyed.fragment(
    listPrepend(
      [
        $int.to_string(model.menu_version),
        $html.select(
          listPrepend(
            $attr.class$("drawing-select"),
            listPrepend(
              $attr.attribute("data-test-id", "drawing-select"),
              listPrepend(
                $attr.attribute("title", "Drawing"),
                listPrepend(
                  $attr.value(current),
                  listPrepend(
                    $event.on_change(
                      (var0) => { return new SelectDrawing(var0); },
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
          $list.append(
            options,
            listPrepend(
              $html.option(
                listPrepend(
                  $attr.value(""),
                  listPrepend($attr.selected(false), $List$Empty$const),
                ),
                "+ New drawing…",
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ],
      $List$Empty$const,
    ),
  );
}

function view_controls(model) {
  let _block;
  let $1 = model.paused;
  if ($1) {
    _block = ["▶", "Play"];
  } else {
    _block = ["⏸", "Pause"];
  }
  let $ = _block;
  let pause_icon = $[0];
  let pause_title = $[1];
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_drawing_menu(model),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("icon-btn"),
            listPrepend(
              $attr.attribute("title", pause_title),
              listPrepend(
                $event.on_click(Msg$TogglePause$const),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend($html.text(pause_icon), $List$Empty$const),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("title", "Restart"),
                listPrepend(
                  $event.on_click(Msg$Restart$const),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend($html.text("⟲"), $List$Empty$const),
          ),
          listPrepend(
            view_slider(
              "shape_slider",
              "shape-slider",
              $int.to_string(shape_slider_min),
              $int.to_string(shape_slider_max),
              "1",
              $int.to_string(model.shape_slider),
              $int.to_string(model.shape_slider),
              (var0) => { return new SetShapeSlider(var0); },
            ),
            listPrepend(
              view_slider(
                "speed",
                "speed-slider",
                $float.to_string(speed_min),
                $float.to_string(speed_max),
                "0.1",
                $float.to_string(model.speed),
                $float.to_string(model.speed) + "×",
                (var0) => { return new SetSpeed(var0); },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.pre(
      listPrepend($attr.class$("error-banner"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("anim-col"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("canvas-area"), $List$Empty$const),
        listPrepend(
          view_reveal_code(model),
          listPrepend(
            $html.canvas(
              listPrepend(
                $attr.id("animation-canvas"),
                listPrepend($attr.class$("canvas"), $List$Empty$const),
              ),
            ),
            listPrepend(view_error(model), $List$Empty$const),
          ),
        ),
      ),
      listPrepend(view_controls(model), $List$Empty$const),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      414,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 13260,
        end: 13309,
        pattern_start: 13271,
        pattern_end: 13276
      }
    )
  }
  return undefined;
}
