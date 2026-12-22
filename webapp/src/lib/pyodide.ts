/**
 * Lazy Pyodide loader - Python in the browser (WASM), sandboxed.
 * The ~6 MB runtime is fetched from a CDN the first time Run is pressed.
 */
export interface PyodideLike {
  runPythonAsync(code: string): Promise<unknown>;
  setStdout(opts: { batched: (text: string) => void }): void;
  setStderr(opts: { batched: (text: string) => void }): void;
}

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideLike>;
  }
}

const VERSION = "0.27.7";
const INDEX = `https://cdn.jsdelivr.net/pyodide/v${VERSION}/full/`;

let cached: Promise<PyodideLike> | null = null;

export function getPyodide(): Promise<PyodideLike> {
  if (!cached) {
    cached = new Promise<PyodideLike>((resolve, reject) => {
      const start = () => {
        if (!window.loadPyodide) {
          reject(new Error("Pyodide failed to initialise"));
          return;
        }
        window.loadPyodide({ indexURL: INDEX }).then(resolve, reject);
      };
      if (window.loadPyodide) {
        start();
        return;
      }
      const script = document.createElement("script");
      script.src = `${INDEX}pyodide.js`;
      script.onload = start;
      script.onerror = () =>
        reject(new Error("Could not download the Python runtime - check your internet connection and try again."));
      document.head.appendChild(script);
    }).catch((error) => {
      cached = null;
      throw error;
    });
  }
  return cached;
}

/** Split a lesson example like `nums = [2, 7, 11, 15], target = 9` into name/value pairs. */
export function parseExampleInput(input: string): [string, string][] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const ch of input) {
    if ("[({".includes(ch)) depth += 1;
    if ("])}".includes(ch)) depth -= 1;
    if (ch === "," && depth === 0) {
      parts.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  parts.push(current);
  const pairs: [string, string][] = [];
  for (const raw of parts) {
    const m = raw.match(/^\s*([A-Za-z_]\w*)\s*=\s*(.+?)\s*$/);
    if (m) pairs.push([m[1], m[2]]);
  }
  return pairs;
}

/**
 * After the user's code runs, try calling the last defined function (or
 * instantiating the last class) with arguments parsed from the input line.
 * Returns a human-readable trace or null when nothing sensible can be run.
 */
export async function autoCallExample(
  py: PyodideLike,
  example: string
): Promise<string | null> {
  const pairs = parseExampleInput(example);
  if (!pairs.length) return null;
  const literal = pairs.map(([k, v]) => `(${JSON.stringify(k)}, ${JSON.stringify(v)})`).join(", ");
  const driver = `import inspect as _vh_inspect, copy as _vh_copy
_vh_order = [${literal}]
_vh_args = {}
for _vh_k, _vh_v in _vh_order:
    try:
        _vh_args[_vh_k] = eval(_vh_v)
    except Exception:
        pass
_vh_fns = [(n, f) for n, f in list(globals().items())
           if _vh_inspect.isfunction(f) and getattr(f, "__module__", None) == "__main__"
           and not n.startswith("_vh")]
_vh_classes = [(n, f) for n, f in list(globals().items())
               if _vh_inspect.isclass(f) and getattr(f, "__module__", None) == "__main__"
               and not n.startswith("_vh")]
_vh_lines = []
def _vh_bind(params):
    if not params:
        return None
    if all(p in _vh_args for p in params):
        return {p: _vh_args[p] for p in params}
    if len(params) == len(_vh_order):
        return {p: _vh_args[k] for p, (k, _) in zip(params, _vh_order) if k in _vh_args}
    return None
if _vh_fns:
    _vh_name, _vh_fn = _vh_fns[-1]
    _vh_params = list(_vh_inspect.signature(_vh_fn).parameters)
    _vh_vals = _vh_bind(_vh_params)
    if _vh_vals is not None:
        _vh_call = _vh_name + "(" + ", ".join(p + "=" + repr(v) for p, v in _vh_vals.items()) + ")"
        _vh_before = _vh_copy.deepcopy(_vh_vals)
        try:
            _vh_res = _vh_fn(**_vh_vals)
            _vh_lines.append(_vh_call)
            if _vh_res is not None:
                _vh_lines.append("\\u2192 " + repr(_vh_res))
            else:
                _vh_mut = {p: v for p, v in _vh_vals.items() if v != _vh_before[p]}
                if _vh_mut:
                    _vh_lines.append("mutated " + ", ".join(p + " = " + repr(v) for p, v in _vh_mut.items()))
        except Exception as _vh_e:
            _vh_lines.append(_vh_call + " raised " + type(_vh_e).__name__ + ": " + str(_vh_e))
elif _vh_classes:
    _vh_name, _vh_cls = _vh_classes[-1]
    _vh_params = [p for p in _vh_inspect.signature(_vh_cls.__init__).parameters if p != "self"]
    _vh_vals = _vh_bind(_vh_params)
    if _vh_vals is not None:
        try:
            _vh_obj = _vh_cls(**_vh_vals)
            _vh_lines.append(_vh_name + "(" + ", ".join(p + "=" + repr(v) for p, v in _vh_vals.items()) + ")")
            _vh_lines.append("\\u2192 " + repr(_vh_obj))
        except Exception as _vh_e:
            _vh_lines.append(_vh_name + "(...) raised " + type(_vh_e).__name__ + ": " + str(_vh_e))
"\\n".join(_vh_lines) if _vh_lines else None`;
  const result = await py.runPythonAsync(driver);
  return typeof result === "string" ? result : null;
}
