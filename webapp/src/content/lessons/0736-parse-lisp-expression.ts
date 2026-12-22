import type { Lesson } from "../../lib/types";

export const parseLispExpression: Lesson = {
  question: 736,
  statement:
    "Given a string `expression` representing a Lisp-like expression, evaluate it and return its integer value. The expression is an integer literal, `(add e1 e2)`, `(mult e1 e2)`, or `(let v1 e1 v2 e2 ... vn en expr)`. In a `let`, values are assigned in order and each binding can see the earlier ones; a nested `let` may shadow an outer variable.",
  example: {
    input: 'expression = "(let x 2 (mult x (let x 3 y 4 (add x y))))"',
    output: "14",
    explanation:
      "The inner let shadows x = 3 and binds y = 4, so (add x y) = 7; mult then computes 2 × 7 = 14 with the outer x.",
  },
  tags: ["String", "Recursion", "Hash Table"],
  approaches: [
    {
      id: "copy-scope",
      name: "Copy the scope at every let",
      tagline: "Recursively parse the expression; each let works on its own copy of the environment.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        'tokens = expression with "(" and ")" split off',
        "pos = 0",
        "def parse(env):",
        "    tok = tokens[pos]; pos += 1",
        '    if tok is not "(": return env[tok] if known else int(tok)',
        "    op = tokens[pos]; pos += 1",
        '    if op is "add" or "mult":',
        "        a = parse(env)",
        "        b = parse(env); value = a + b (or a * b)",
        "    else:  # let",
        "        inner = dict(env)              # private copy",
        "        while tokens[pos] is not the final expression:",
        "            name = tokens[pos]; pos += 1",
        "            inner[name] = parse(inner)",
        "        value = parse(inner)",
        '    pos += 1                           # skip ")"',
        "    return value",
        "return parse({})",
      ],
      code: `def evaluate(expression):
    tokens = expression.replace("(", "( ").replace(")", " )").split()
    pos = 0

    def parse(env):
        nonlocal pos
        tok = tokens[pos]; pos += 1
        if tok != "(":
            return env[tok] if tok in env else int(tok)
        op = tokens[pos]; pos += 1
        if op in ("add", "mult"):
            a, b = parse(env), parse(env)
            value = a + b if op == "add" else a * b
        else:
            inner = dict(env)
            while not (tokens[pos] == "(" or tokens[pos].lstrip("-").isdigit() or tokens[pos + 1] == ")"):
                name = tokens[pos]; pos += 1
                inner[name] = parse(inner)
            value = parse(inner)
        pos += 1
        return value

    return parse({})`,
      steps: [
        {
          title: "Tokenize once, parse from the left",
          body:
            "The whole string becomes one flat list of tokens - parentheses included - and `pos` walks it without ever re-scanning. `parse(env)` reads exactly one expression and returns its value. A literal like `1` is the base case, so `(add 1 2)` simply returns `1 + 2 = 3`.\n\nWe start with an empty scope. The first token is `(`, so the next token decides the kind: `let`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "let", "x", "2", "(", "mult", "x", "(", "let", "x", "3", "y", "4", "(", "add", "x", "y", ")", ")", ")", ")"],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            { kind: "hash", label: "env", entries: [], emptyHint: "empty scope" },
            { kind: "vars", items: [{ name: "pos", value: "0" }] },
          ],
        },
        {
          title: "let → private copy of the scope",
          body:
            "Every `let` gets its own dictionary: `inner = dict(env)`. Bindings written there are invisible to the caller - which is exactly what makes shadowing safe.\n\nRight now both are empty.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "parts of the outer let",
              values: ["let", "x", "2", "(mult x (let x 3 y 4 (add x y)))"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "env (caller)", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "inner (copy)", entries: [], emptyHint: "{} - copy of empty" },
            { kind: "frames", label: "call stack", frames: [{ name: "parse(let)", args: "pos = 2", state: "active" }] },
          ],
        },
        {
          title: "x is followed by 2 → bind x = 2",
          body:
            "The parser reads `x`, then peeks: the next token is `2`, not `)`, so `x` is a binding, not the final expression. Parse its value and store it: `inner['x'] = 2`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parts of the outer let",
              values: ["let", "x", "2", "(mult x (let x 3 y 4 (add x y)))"],
              states: { 1: "active", 2: "compare" },
            },
            { kind: "hash", label: "env (caller)", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "inner", entries: [{ key: "x", value: "2", state: "new" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "parse(let)", args: "pos = 4", state: "active" }] },
          ],
        },
        {
          title: "mult: first factor x → 2",
          body:
            "After the binding the next token is `(` - so the let's final expression is `(mult x ...)`. The parser enters it: `op = mult`, and the first factor is the variable `x`. Look it up in the scope: `x → 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parts of (mult ...)",
              values: ["mult", "x", "(let x 3 y 4 (add x y))"],
              states: { 1: "active" },
            },
            { kind: "hash", label: "inner", entries: [{ key: "x", value: "2", state: "found" }] },
            { kind: "vars", items: [{ name: "a", value: "2", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(mult)", args: "reading factor 1", state: "active" },
                { name: "parse(let)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Second factor is a nested let → copy again",
          body:
            "The second factor starts with `(` `let` ..., so a new let begins - and it copies the scope it sees: `{x: 2}`. A second dictionary is born.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "parts of the inner let",
              values: ["let", "x", "3", "y", "4", "(add x y)"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "inner (outer let)", entries: [{ key: "x", value: "2" }] },
            { kind: "hash", label: "inner2 (copy)", entries: [{ key: "x", value: "2", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(let)", args: "pos = 8", state: "active" },
                { name: "parse(mult)", args: "", state: "waiting" },
                { name: "parse(let)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "x = 3 shadows the outer x",
          body:
            "Bind `x = 3` inside the copy. The outer dictionary still says 2 - a shadow, not an overwrite.\n\nThat is the point of copying: when this let ends, the outer `x` is untouched.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parts of the inner let",
              values: ["let", "x", "3", "y", "4", "(add x y)"],
              states: { 1: "active", 2: "compare" },
            },
            { kind: "hash", label: "inner (outer let)", entries: [{ key: "x", value: "2", state: "muted" }] },
            { kind: "hash", label: "inner2", entries: [{ key: "x", value: "3", state: "active" }] },
          ],
        },
        {
          title: "y = 4",
          body: "Next binding: `y` is followed by `4`, so `inner2['y'] = 4`. The inner scope now holds `{x: 3, y: 4}`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parts of the inner let",
              values: ["let", "x", "3", "y", "4", "(add x y)"],
              states: { 3: "active", 4: "compare" },
            },
            { kind: "hash", label: "inner (outer let)", entries: [{ key: "x", value: "2", state: "muted" }] },
            { kind: "hash", label: "inner2", entries: [{ key: "x", value: "3" }, { key: "y", value: "4", state: "new" }] },
          ],
        },
        {
          title: "add: 3 + 4 = 7",
          body:
            "The final expression of the inner let is `(add x y)`. Resolve both variables in the inner scope - `x = 3`, `y = 4` - then add: `3 + 4 = 7`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "parts of (add ...)", values: ["add", "x", "y"], states: { 0: "active" } },
            { kind: "hash", label: "inner2", entries: [{ key: "x", value: "3", state: "found" }, { key: "y", value: "4", state: "found" }] },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(add)", args: "returns 7", state: "active" },
                { name: "parse(let)", args: "", state: "waiting" },
                { name: "parse(mult)", args: "", state: "waiting" },
                { name: "parse(let)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "mult: 2 × 7 = 14",
          body:
            "The inner let returns 7 and its dictionary is thrown away. Back in `mult`, the first factor was read as the outer `x = 2`, so `2 × 7 = 14`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "parts of (mult ...)",
              values: ["mult", "x", "(let x 3 y 4 (add x y))"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "scope seen by mult", entries: [{ key: "x", value: "2", state: "found" }] },
            { kind: "calc", left: "2", op: "×", right: "7", result: "14" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(mult)", args: "returns 14", state: "active" },
                { name: "parse(let)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 14",
          body:
            "The outer let returns the value of its body and the whole expression is done: `14`.\n\nThe cost: each let copies every visible binding, so deeply nested lets copy more and more - O(n²) in the worst case.",
          pseudoLine: 18,
          codeLine: 23,
          visual: [{ kind: "answer", label: "return", value: "14", sub: "inner add = 7 · mult = 2 × 7" }],
        },
      ],
    },
    {
      id: "save-restore",
      name: "One scope, save and restore",
      tagline: "Share a single environment: a let records the values it overwrites and puts them back when it ends.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'tokens = expression with "(" and ")" split off',
        "pos = 0",
        "def parse(env):",
        "    tok = tokens[pos]; pos += 1",
        '    if tok is not "(": return env[tok] if known else int(tok)',
        "    op = tokens[pos]; pos += 1",
        '    if op is "add" or "mult":',
        "        a = parse(env)",
        "        b = parse(env); value = a + b (or a * b)",
        "    else:  # let",
        "        saved = []                     # undo log",
        "        while tokens[pos] is not the final expression:",
        "            name = tokens[pos]; pos += 1",
        "            saved.append((name, env.get(name)))",
        "            env[name] = parse(env)",
        "        value = parse(env)",
        "        for name, old in reversed(saved):",
        "            restore env[name] (or delete it)",
        '    pos += 1                           # skip ")"',
        "    return value",
        "return parse({})",
      ],
      code: `def evaluate(expression):
    tokens = expression.replace("(", "( ").replace(")", " )").split()
    pos = 0

    def parse(env):
        nonlocal pos
        tok = tokens[pos]; pos += 1
        if tok != "(":
            return env[tok] if tok in env else int(tok)
        op = tokens[pos]; pos += 1
        if op in ("add", "mult"):
            a, b = parse(env), parse(env)
            value = a + b if op == "add" else a * b
        else:
            saved = []
            while not (tokens[pos] == "(" or tokens[pos].lstrip("-").isdigit() or tokens[pos + 1] == ")"):
                name = tokens[pos]; pos += 1
                saved.append((name, env.get(name)))
                env[name] = parse(env)
            value = parse(env)
            for name, old in reversed(saved):
                env[name] = old if old is not None else env.pop(name)
        pos += 1
        return value

    return parse({})`,
      steps: [
        {
          title: "Tokenize once, parse from the left",
          body:
            "Same token stream and same recursive parser - but now **one** `env` dictionary is shared by every call. Instead of copying, each `let` records what it overwrites and undoes it on the way out.\n\nStart with an empty scope and `pos = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["(", "let", "x", "2", "(", "mult", "x", "(", "let", "x", "3", "y", "4", "(", "add", "x", "y", ")", ")", ")", ")"],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            { kind: "hash", label: "env", entries: [], emptyHint: "empty scope" },
            { kind: "vars", items: [{ name: "pos", value: "0" }] },
          ],
        },
        {
          title: "Outer let: bind x = 2",
          body:
            "Before writing a binding, push its old value onto the `saved` log: `x` has no value yet, so `env.get('x')` is `None`. Then assign `env['x'] = 2`.\n\nOne dictionary, plus a small undo log - each let call keeps its own log.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "parts of the outer let",
              values: ["let", "x", "2", "(mult x (let x 3 y 4 (add x y)))"],
              states: { 1: "active", 2: "compare" },
            },
            { kind: "hash", label: "env", entries: [{ key: "x", value: "2", state: "active" }] },
            { kind: "stack", label: "saved (this let)", items: [{ value: "x ← absent" }], topLabel: "undo log" },
            { kind: "frames", label: "call stack", frames: [{ name: "parse(let)", args: "pos = 4", state: "active" }] },
          ],
        },
        {
          title: "mult: read x → 2",
          body: "The let's body is `(mult x ...)`. Its first factor is `x`, and the shared scope answers `2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parts of (mult ...)",
              values: ["mult", "x", "(let x 3 y 4 (add x y))"],
              states: { 1: "active" },
            },
            { kind: "hash", label: "env", entries: [{ key: "x", value: "2", state: "found" }] },
            { kind: "vars", items: [{ name: "a", value: "2", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(mult)", args: "reading factor 1", state: "active" },
                { name: "parse(let)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inner let: save x = 2 before shadowing",
          body:
            "The inner let binds `x` too. Before overwriting, read the value being hidden - `env['x']` is `2` - and push it on the log. Nothing is lost.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parts of the inner let",
              values: ["let", "x", "3", "y", "4", "(add x y)"],
              states: { 1: "active" },
            },
            { kind: "hash", label: "env", entries: [{ key: "x", value: "2", state: "new" }] },
            { kind: "stack", label: "saved (inner let)", items: [{ value: "x ← 2" }], topLabel: "undo log" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(let)", args: "pos = 9", state: "active" },
                { name: "parse(mult)", args: "", state: "waiting" },
                { name: "parse(let)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Overwrite x = 3",
          body: "Now write the shadowing value: `env['x'] = 3`. Lookups inside this let see 3; the `2` is safe in the log.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "env", entries: [{ key: "x", value: "3", state: "active" }] },
            { kind: "stack", label: "saved (inner let)", items: [{ value: "x ← 2" }], topLabel: "restore later" },
          ],
        },
        {
          title: "Bind y = 4 (saved as absent)",
          body: "`y` is new: its saved old value is `None`, then `env['y'] = 4`. The log grows to two entries, newest on top.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "parts of the inner let",
              values: ["let", "x", "3", "y", "4", "(add x y)"],
              states: { 3: "active", 4: "compare" },
            },
            { kind: "hash", label: "env", entries: [{ key: "x", value: "3" }, { key: "y", value: "4", state: "new" }] },
            {
              kind: "stack",
              label: "saved (inner let)",
              items: [{ value: "x ← 2" }, { value: "y ← absent" }],
              topLabel: "undo order",
            },
          ],
        },
        {
          title: "add: 3 + 4 = 7",
          body: "The inner let's body is `(add x y)`. Both variables resolve in the shared scope: `3 + 4 = 7`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "parts of (add ...)", values: ["add", "x", "y"], states: { 0: "active" } },
            { kind: "hash", label: "env", entries: [{ key: "x", value: "3", state: "found" }, { key: "y", value: "4", state: "found" }] },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(add)", args: "returns 7", state: "active" },
                { name: "parse(let)", args: "", state: "waiting" },
                { name: "parse(mult)", args: "", state: "waiting" },
                { name: "parse(let)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "let ends → undo in reverse",
          body:
            "The let's value is 7. Now replay the log from the top: `y` had no old value, so delete it; `x` had `2`, so write it back. The scope is exactly what it was before the inner let - with zero copying.",
          pseudoLine: 18,
          codeLine: 22,
          visual: [
            { kind: "hash", label: "env (restored)", entries: [{ key: "x", value: "2", state: "found" }] },
            { kind: "stack", label: "saved (inner let)", items: [] },
            { kind: "vars", items: [{ name: "value", value: "7", state: "active" }] },
          ],
        },
        {
          title: "mult: 2 × 7 = 14",
          body:
            "Back in `mult`, the second factor is 7 and the first was `x` - and `x` is 2 again, not 3. Multiply: `2 × 7 = 14`.\n\nWithout the restore it would have been `3 × 7 = 21`, silently wrong.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "parts of (mult ...)",
              values: ["mult", "x", "(let x 3 y 4 (add x y))"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "env", entries: [{ key: "x", value: "2", state: "found" }] },
            { kind: "calc", left: "2", op: "×", right: "7", result: "14" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(mult)", args: "returns 14", state: "active" },
                { name: "parse(let)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 14",
          body:
            "The outer let finishes and returns `14`. Every token is read once, every lookup is O(1), and each binding is saved and restored once: O(n) time, O(n) space.",
          pseudoLine: 21,
          codeLine: 26,
          visual: [{ kind: "answer", label: "return", value: "14", sub: "one shared scope · saved then restored" }],
        },
      ],
    },
  ],
};
