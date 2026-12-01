//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageSet as storage_set,
  storageGet as storage_get,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

/**
 * The source a newly created drawing starts with.
 */
export const new_drawing_source = "fn draw(shape_slider: Int) -> List(Path) {\n  []\n}\n";

const index_key = "animator-library";

const drawing_key_prefix = "animator-drawing:";

/**
 * The library a browser with nothing saved starts with: the examples, with the
 * first one open.
 */
export function default_library() {
  let _block;
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    _block = "";
  } else {
    let name = $.head[0];
    _block = name;
  }
  let current = _block;
  return new Library($examples.all, current);
}

/**
 * The names of all drawings, in menu order.
 */
export function names(library) {
  return $list.map(library.drawings, (d) => { return d[0]; });
}

/**
 * The source of the open drawing.
 */
export function current_source(library) {
  let _pipe = $list.key_find(library.drawings, library.current);
  return $result.unwrap(_pipe, "");
}

/**
 * Replace the open drawing's source.
 */
export function set_current_source(library, source) {
  return new Library(
    $list.key_set(library.drawings, library.current, source),
    library.current,
  );
}

/**
 * Open the drawing with this name, if there is one.
 */
export function open(library, name) {
  let $ = $list.key_find(library.drawings, name);
  if ($ instanceof Ok) {
    return new Library(library.drawings, name);
  } else {
    return library;
  }
}

/**
 * Add an empty drawing with this name at the end of the menu and open it. If a
 * drawing already has this name, just open that one.
 */
export function add(library, name) {
  let $ = $list.key_find(library.drawings, name);
  if ($ instanceof Ok) {
    return open(library, name);
  } else {
    return new Library(
      $list.append(
        library.drawings,
        listPrepend([name, new_drawing_source], $List$Empty$const),
      ),
      name,
    );
  }
}

/**
 * Write only the menu and which drawing is open (all that switching changes).
 */
export function save_index(library) {
  let _pipe = $json.object(
    listPrepend(
      ["names", $json.array(names(library), $json.string)],
      listPrepend(["current", $json.string(library.current)], $List$Empty$const),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(index_key, _capture); })(_pipe$1);
}

function save_drawing(name, source) {
  return storage_set(drawing_key_prefix + name, source);
}

/**
 * Write the whole library to localStorage.
 */
export function save(library) {
  $list.each(library.drawings, (d) => { return save_drawing(d[0], d[1]); });
  return save_index(library);
}

/**
 * Write only the open drawing's source (all that an edit changes).
 */
export function save_current(library) {
  return save_drawing(library.current, current_source(library));
}

/**
 * Read the library back from localStorage, or the examples if none is saved.
 */
export function load() {
  let decoder = $decode.field(
    "names",
    $decode.list($decode.string),
    (names) => {
      return $decode.field(
        "current",
        $decode.string,
        (current) => { return $decode.success([names, current]); },
      );
    },
  );
  let $ = (() => {
    let _pipe = storage_get(index_key);
    return $result.try$(
      _pipe,
      (text) => {
        let _pipe$1 = $json.parse(text, decoder);
        return $result.replace_error(_pipe$1, undefined);
      },
    );
  })();
  if ($ instanceof Ok) {
    let $1 = $[0][0];
    if ($1 instanceof $Empty) {
      return default_library();
    } else {
      let names$1 = $1;
      let current = $[0][1];
      let first = $1.head;
      let drawings = $list.map(
        names$1,
        (name) => {
          return [
            name,
            (() => {
              let _pipe = storage_get(drawing_key_prefix + name);
              return $result.unwrap(_pipe, "");
            })(),
          ];
        },
      );
      let _block;
      let $2 = $list.contains(names$1, current);
      if ($2) {
        _block = current;
      } else {
        _block = first;
      }
      let current$1 = _block;
      return new Library(drawings, current$1);
    }
  } else {
    return default_library();
  }
}
