import type { Lesson } from "../../lib/types";

export const braceExpansionII: Lesson = {
  question: 1096,
  statement:
    "Given an expression made of lowercase letters, `{`, `}` and `,`, expand it into the set of strings it describes: a group `{...}` is the union of its comma-separated options, and adjacent parts are concatenated (cartesian product). Return every resulting string, sorted and without duplicates.",
  example: {
    input: 'expression = "{a,b}{c,{d,e}}"',
    output: '["ac","ad","ae","bc","bd","be"]',
    explanation: "The first group offers a or b; the second offers c, d or e - six combinations, sorted.",
  },
  tags: ["String", "Stack", "Recursion", "Depth-First Search"],
  approaches: [
    {
      id: "expand-first-group",
      name: "Expand the first group",
      tagline: "Rewrite the expression one brace group at a time and recurse on every option.",
      time: "O(n · p · l)",
      space: "O(p · l)",
      pseudocode: [
        "def expand(expr):",
        '    if "{" not in expr:',
        "        return {expr}",
        '    start = expr.find("{")',
        '    end = matching "}"                # count depth',
        "    result = set()",
        "    for option in split_top_level(expr[start+1:end]):",
        "        result |= expand(expr[:start] + option + expr[end+1:])",
        "    return result",
        "return sorted(expand(expression))",
      ],
      code: `def split_top_level(text):
    parts, depth, start = [], 0, 0
    for i, ch in enumerate(text):
        depth += {"{": 1, "}": -1}.get(ch, 0)
        if ch == "," and depth == 0:
            parts.append(text[start:i])
            start = i + 1
    return parts + [text[start:]]

def expand(expr):
    if "{" not in expr:
        return {expr}
    start = expr.find("{")
    depth = 0
    for end in range(start, len(expr)):
        depth += {"{": 1, "}": -1}.get(expr[end], 0)
        if depth == 0:
            break
    result = set()
    for option in split_top_level(expr[start + 1:end]):
        result |= expand(expr[:start] + option + expr[end + 1:])
    return result

def brace_expansion_ii(expression):
    return sorted(expand(expression))`,
      steps: [
        {
          title: "Rewrite one group, recurse on each option",
          body:
            "`expand(expr)` returns the set of words an expression can produce. If no `{` remains, the expression itself is a word - that is the base case.\n\nOtherwise take the **first** group and, for every option inside it, recurse on the rewritten string. `{a,b}{c,{d,e}}` branches 2 ways, then 2 more inside - 6 words at the leaves. (p = final word count, l = word length.)",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "expand", args: '"{a,b}{c,{d,e}}"', state: "active" }] },
            { kind: "hash", label: "result", entries: [], emptyHint: "nothing yet" },
          ],
        },
        {
          title: "Find the first { at 0",
          body:
            '`expr.find("{")` gives the leftmost opening brace - index 0. Working left to right keeps the rewrite simple: everything before it is a finished prefix.',
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
          ],
        },
        {
          title: "Match it: depth returns to 0 at 4",
          body:
            "Walk forward counting: `{` adds 1, `}` subtracts 1. The depth hits 0 again at index 4 - the matching `}`.\n\nSo the first group is `expr[0:5] = {a,b}` and its inside is `a,b`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 0: "active", 4: "compare" },
              window: { from: 0, to: 4 },
              pointers: [{ name: "end", index: 4 }],
            },
            { kind: "vars", items: [{ name: "start", value: "0" }, { name: "end", value: "4" }, { name: "inner", value: "a,b" }] },
          ],
        },
        {
          title: "Split a,b at top level",
          body:
            "`split_top_level` cuts on commas that are not inside nested braces - here there are none, so `a,b` becomes `[a, b]`.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            { kind: "array", label: "inside {a,b}", chars: true, values: ["a", ",", "b"], states: { 1: "active" } },
            { kind: "array", label: "options", values: ["a", "b"] },
          ],
        },
        {
          title: "Rewrite with a: a{c,{d,e}}",
          body:
            "For the first option, substitute it in place of the group: `expr[:0] + a + expr[5:]` = `a{c,{d,e}}` - and recurse.\n\nThe second option `b{c,{d,e}}` waits on the call stack.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "new expression",
              chars: true,
              values: ["a", "{", "c", ",", "{", "d", ",", "e", "}"],
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "expand", args: '"a{c,{d,e}}"', state: "active" },
                { name: "expand", args: '"b{c,{d,e}}"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Split c,{d,e}: only the outer comma",
          body:
            "The new first group is `{c,{d,e}}` (indices 1..8). Its inside has two commas at different depths: the first at depth 0, the one in `{d,e}` at depth 1.\n\nOnly depth-0 commas separate options, so the options are `[c, {d,e}]` - the nested group stays whole.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "inside {c,{d,e}}",
              chars: true,
              values: ["c", ",", "{", "d", ",", "e", "}"],
              states: { 1: "active", 4: "muted" },
              window: { from: 2, to: 6 },
            },
            { kind: "array", label: "options", values: ["c", "{d,e}"] },
            { kind: "vars", items: [{ name: "depth-0 commas", value: "1" }, { name: "depth-1 commas", value: "1 (ignored)" }] },
          ],
        },
        {
          title: "Base case: expand(ac) = {ac}",
          body:
            "The first option is plain `c`, so we recurse on `ac`. There is no `{` left, so the base case returns `{ac}` immediately.\n\nThe other option `{d,e}` recurses into `ad` and `ae`.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "expand", args: '"ac"', state: "returning" }] },
            { kind: "hash", label: 'expand("ac")', entries: [{ key: "ac", value: "✓", state: "found" }] },
          ],
        },
        {
          title: "Union the branch: {ac, ad, ae}",
          body:
            "`result |= expand(...)` merges whatever each option returned. For `a{c,{d,e}}`: `{ac} ∪ {ad, ae}` = `{ac, ad, ae}`.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            { kind: "hash", label: 'expand("a{c,{d,e}}")', entries: [{ key: "ac", value: "✓" }, { key: "ad", value: "✓" }, { key: "ae", value: "✓" }] },
          ],
        },
        {
          title: "Other branch: {bc, bd, be}",
          body:
            "The waiting call for `b{c,{d,e}}` runs the same procedure: `bc`, plus `bd` and `be` from the nested group.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            { kind: "hash", label: 'expand("b{c,{d,e}}")', entries: [{ key: "bc", value: "✓" }, { key: "bd", value: "✓" }, { key: "be", value: "✓" }] },
          ],
        },
        {
          title: "Union and sort → 6 words",
          body:
            "The top-level union holds all 6 distinct words. Sorting gives `[ac, ad, ae, bc, bd, be]`.\n\nEach group is rewritten once per option and every rewrite copies the string, so the cost grows with the intermediate strings, not just the final output.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [{ kind: "answer", label: "return", value: '["ac","ad","ae","bc","bd","be"]', sub: "6 distinct words" }],
        },
      ],
    },
    {
      id: "recursive-descent",
      name: "Recursive descent parser",
      tagline: "Two mutually recursive functions: words() multiplies items, group() unions the comma options.",
      time: "O(p · l · log(p·l))",
      space: "O(p · l)",
      pseudocode: [
        "pos = 0",
        "def words():",
        '    out = {""}',
        '    while pos < n and expression[pos] not in ",}":',
        '        if expression[pos] == "{":',
        "            pos += 1",
        "            options = group()",
        '            pos += 1                  # skip "}"',
        "        else:",
        "            options = {expression[pos]}",
        "            pos += 1",
        "        out = {a + b for a in out for b in options}",
        "    return out",
        "def group():",
        "    out = set()",
        "    while True:",
        "        out |= words()",
        '        if pos < n and expression[pos] == ",":',
        "            pos += 1",
        "        else:",
        "            return out",
        "return sorted(words())",
      ],
      code: `def brace_expansion_ii(expression):
    pos = 0
    def words():                          # concatenation = product
        nonlocal pos
        out = {""}
        while pos < len(expression) and expression[pos] not in ",}":
            if expression[pos] == "{":
                pos += 1
                options = group()
                pos += 1                  # skip }
            else:
                options = {expression[pos]}
                pos += 1
            out = {a + b for a in out for b in options}
        return out
    def group():                          # { ... } = union of options
        nonlocal pos
        out = set()
        while True:
            out |= words()
            if pos < len(expression) and expression[pos] == ",":
                pos += 1
            else:
                return out
    return sorted(words())`,
      steps: [
        {
          title: "words(): start with the empty word",
          body:
            "`words()` parses one concatenation and returns a **set** of words. It starts with `out = {\"\"}` - the empty word, neutral for concatenation - and multiplies in one item at a time.\n\n`pos = 0` points at the first character, `{`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              pointers: [{ name: "pos", index: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "words()", args: "pos = 0", state: "active" }] },
            { kind: "hash", label: "out", entries: [{ key: "ε", value: "empty word" }] },
          ],
        },
        {
          title: "{ → call group(), pos = 1",
          body:
            "A `{` starts a group item: advance past it and call `group()`, which parses up to the matching `}` and returns the set of options. `words()` waits for that set.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 0: "visited" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "group()", args: "pos = 1", state: "active" },
                { name: "words()", args: "waiting for item", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Read a: out = {a}",
          body:
            "Inside the first option `words()` reads the letter `a` and multiplies: `{\"\"} × {\"a\"} = {\"a\"}`. At `pos = 2` the next character is `,`, so this option ends.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 1: "visited" },
              pointers: [{ name: "pos", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "words()", args: "reading option", state: "active" },
                { name: "group()", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "hash", label: "option", entries: [{ key: "a", value: "✓" }] },
          ],
        },
        {
          title: "group() unions it: {a}, pos = 3",
          body:
            "`group()` does `out |= words()`: the option `{a}` is merged in. Then it sees `,` and consumes it, moving `pos` to 3 for the next option.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 2: "visited" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "hash", label: "group out", entries: [{ key: "a", value: "✓", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "group()", args: "pos = 3", state: "active" },
                { name: "words()", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Second option b → group = {a, b}",
          body:
            "`words()` reads `b` → `{b}`; at `pos = 4` the character is `}`, so it returns. `group()` unions: `{a} ∪ {b} = {a, b}` and returns as well.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "pos", index: 4 }],
            },
            { kind: "hash", label: "group out", entries: [{ key: "a", value: "✓" }, { key: "b", value: "✓", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "group()", args: "returns {a,b}", state: "returning" },
                { name: "words()", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in words: skip the }",
          body:
            "The caller consumes the closing brace (`pos = 5`) and continues its item loop. `out` is still `{\"\"}` - the group result is about to be multiplied in.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 4: "visited" },
              pointers: [{ name: "pos", index: 5 }],
            },
            { kind: "hash", label: "out", entries: [{ key: "ε", value: "empty word" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "words()", args: "pos = 5", state: "active" }] },
          ],
        },
        {
          title: "Multiply: {ε} × {a,b} = {a,b}",
          body:
            "Every word so far (just the empty one) combines with every group option: `{\"\"} × {a,b} = {a,b}`.\n\n`pos = 5` is another `{`, so the next item is the second group.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              pointers: [{ name: "pos", index: 5 }],
            },
            { kind: "hash", label: "out", entries: [{ key: "a", value: "✓" }, { key: "b", value: "✓" }] },
          ],
        },
        {
          title: "Second group: read c, comma",
          body:
            "`pos` advances past `{` to 6 and `group()` starts again. The first option reads `c` → `{c}`; the comma at 7 is consumed and `{c}` is unioned.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "pos", index: 8 }],
            },
            { kind: "hash", label: "group out", entries: [{ key: "c", value: "✓" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "group()", args: "pos = 8", state: "active" },
                { name: "words()", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Nested {d,e} is just another option",
          body:
            "At `pos = 8` the option starts with `{` again - so `words()` calls `group()` recursively. The inner group reads `d`, `,`, `e` and returns `{d, e}`.\n\nThe parser never special-cases nesting: it is the same two functions all the way down.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 8: "active", 9: "visited", 10: "visited", 11: "visited", 12: "compare" },
              window: { from: 8, to: 12 },
              pointers: [{ name: "pos", index: 13 }],
            },
            { kind: "hash", label: "inner group", entries: [{ key: "d", value: "✓" }, { key: "e", value: "✓" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "group() inner", args: "returns {d,e}", state: "returning" },
                { name: "group() outer", args: "waiting", state: "waiting" },
                { name: "words()", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Outer group: {c} ∪ {d,e} = {c,d,e}",
          body:
            "The second option produced `{d, e}`; union it with the `{c}` already collected: `{c, d, e}`. `pos = 13` is `}`, so the outer group returns too.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 13: "active" },
              pointers: [{ name: "pos", index: 13 }],
            },
            { kind: "hash", label: "group out", entries: [{ key: "c", value: "✓" }, { key: "d", value: "✓" }, { key: "e", value: "✓" }] },
          ],
        },
        {
          title: "Multiply: {a,b} × {c,d,e}",
          body:
            "Back in the top-level `words()`: each of `a`, `b` combines with each of `c`, `d`, `e` → 6 words. `pos` reaches the end and the while loop stops.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "out",
              entries: [
                { key: "ac", value: "✓" },
                { key: "ad", value: "✓" },
                { key: "ae", value: "✓" },
                { key: "bc", value: "✓" },
                { key: "bd", value: "✓" },
                { key: "be", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "pos", value: "14 = len(expression)" }] },
          ],
        },
        {
          title: "Sort and return",
          body:
            "`sorted(words())` orders the 6 words. The parser reads every character once and never rebuilds the string - each set operation only touches real words.",
          pseudoLine: 22,
          codeLine: 25,
          visual: [{ kind: "answer", label: "return", value: '["ac","ad","ae","bc","bd","be"]', sub: "O(p · l · log(p·l))" }],
        },
      ],
    },
    {
      id: "stack-parser",
      name: "One-pass stack parser",
      tagline: "No recursion: a stack saves the prefix and outer union when a { opens and restores them at }.",
      time: "O(n + p · l)",
      space: "O(p · l)",
      pseudocode: [
        'stack = []; cur, union = {""}, set()',
        "for ch in expression:",
        '    if ch == "{":',
        "        stack.append((cur, union))",
        '        cur, union = {""}, set()',
        '    elif ch == "}":',
        "        union |= cur",
        "        prefix, outer = stack.pop()",
        "        cur = prefix × union",
        "        union = outer",
        '    elif ch == ",":',
        "        union |= cur",
        '        cur = {""}',
        "    else:",
        "        cur = cur × {ch}",
        "return sorted(union | cur)",
      ],
      code: `def brace_expansion_ii(expression):
    stack = []                    # saved (prefix words, outer union)
    cur, union = {""}, set()
    for ch in expression:
        if ch == "{":
            stack.append((cur, union))
            cur, union = {""}, set()
        elif ch == "}":
            union |= cur
            prefix, outer = stack.pop()
            cur = {p + w for p in prefix for w in union}
            union = outer
        elif ch == ",":
            union |= cur
            cur = {""}
        else:
            cur = {w + ch for w in cur}
    return sorted(union | cur)`,
      steps: [
        {
          title: "{ at 0: save the state, start a group",
          body:
            "The whole parser is one loop over characters with two working sets: `cur` (words of the current term) and `union` (completed options of the current group).\n\nOn `{` the current pair is pushed and both reset - the group starts from scratch, and the saved prefix is restored at `}`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "prefix {ε} · union ∅" }], topLabel: "top" },
            { kind: "hash", label: "cur", entries: [{ key: "ε", value: "empty word" }] },
            { kind: "vars", items: [{ name: "union", value: "∅" }] },
          ],
        },
        {
          title: "Read a,b: union = {a}, cur = {b}",
          body:
            "Letters append to every word in `cur`. At `,` the current term is complete: `union |= cur` (now `{a}`) and `cur` resets. Reading `b` then gives `cur = {b}`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "prefix {ε} · union ∅" }], topLabel: "top" },
            { kind: "hash", label: "union", entries: [{ key: "a", value: "✓" }] },
            { kind: "hash", label: "cur", entries: [{ key: "b", value: "✓" }] },
          ],
        },
        {
          title: "} at 4: union = {a} ∪ {b}",
          body:
            "The group closes: every unfinished term joins the union first. `union = {a} ∪ {b} = {a, b}`.\n\nNothing is popped yet - the prefix has not been applied.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "prefix {ε} · union ∅" }], topLabel: "top" },
            { kind: "hash", label: "union", entries: [{ key: "a", value: "✓" }, { key: "b", value: "✓", state: "new" }] },
            { kind: "hash", label: "cur", entries: [{ key: "b", value: "✓" }] },
          ],
        },
        {
          title: "Then multiply by the prefix",
          body:
            "Only now is the saved prefix used: `cur = prefix × union = {\"\"} × {a,b} = {a,b}`, and the frame is popped. The outer `union` (empty) is restored.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 4: "visited" },
              pointers: [{ name: "ch", index: 4 }],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "hash", label: "cur", entries: [{ key: "a", value: "✓" }, { key: "b", value: "✓" }] },
            { kind: "hash", label: "union (restored)", entries: [], emptyHint: "∅" },
          ],
        },
        {
          title: "{ at 5: push prefix {a,b}",
          body:
            "Another group opens. This time the prefix is `{a,b}` - everything built so far must be prepended to whatever the group returns.\n\nPush and reset again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 5: "active" },
              pointers: [{ name: "ch", index: 5 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "prefix {a,b} · union ∅" }], topLabel: "top" },
            { kind: "hash", label: "cur", entries: [{ key: "ε", value: "empty word" }] },
            { kind: "vars", items: [{ name: "union", value: "∅" }] },
          ],
        },
        {
          title: "Read c,: union = {c}",
          body:
            "`c` joins `cur`; at `,` it moves into `union` and `cur` resets: `union = {c}`, `cur = {\"\"}`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 6: "visited", 7: "active" },
              pointers: [{ name: "ch", index: 7 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "prefix {a,b} · union ∅" }], topLabel: "top" },
            { kind: "hash", label: "union", entries: [{ key: "c", value: "✓" }] },
            { kind: "hash", label: "cur", entries: [{ key: "ε", value: "empty word" }] },
          ],
        },
        {
          title: "{ at 8: a nested group opens",
          body:
            "The next option begins with `{`. Push the current state (prefix `{\"\"}`, union `{c}`) and start fresh - the nested group is parsed exactly like any other.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 8: "active" },
              pointers: [{ name: "ch", index: 8 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "prefix {a,b} · union ∅" }, { value: "prefix {ε} · union {c}" }],
              topLabel: "top",
            },
            { kind: "hash", label: "cur", entries: [{ key: "ε", value: "empty word" }] },
          ],
        },
        {
          title: "Read d,e: union = {d}, cur = {e}",
          body:
            "Same pattern: `d` → `cur = {d}`; comma → `union = {d}`, `cur = {\"\"}`; `e` → `cur = {e}`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 9: "visited", 10: "visited", 11: "active" },
              pointers: [{ name: "ch", index: 11 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "prefix {a,b} · union ∅" }, { value: "prefix {ε} · union {c}" }],
              topLabel: "top",
            },
            { kind: "hash", label: "union", entries: [{ key: "d", value: "✓" }] },
            { kind: "hash", label: "cur", entries: [{ key: "e", value: "✓" }] },
          ],
        },
        {
          title: "} at 12: union = {d, e}",
          body: "Close the nested group: `union = {d} ∪ {e} = {d, e}`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 12: "active" },
              pointers: [{ name: "ch", index: 12 }],
            },
            { kind: "hash", label: "union", entries: [{ key: "d", value: "✓" }, { key: "e", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Nested product: cur = {d,e}, pop",
          body:
            "Multiply by the saved prefix (the empty word): `cur = {\"\"} × {d,e} = {d,e}`, restore the outer union `{c}` and pop the frame.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 12: "visited" },
              pointers: [{ name: "ch", index: 12 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "prefix {a,b} · union ∅" }], topLabel: "top" },
            { kind: "hash", label: "cur", entries: [{ key: "d", value: "✓" }, { key: "e", value: "✓" }] },
            { kind: "hash", label: "union (restored)", entries: [{ key: "c", value: "✓" }] },
          ],
        },
        {
          title: "} at 13: union = {c,d,e}, then × {a,b}",
          body:
            "Close the second group. First the union: `{c} ∪ {d,e} = {c,d,e}`. Then the prefix product: `{a,b} × {c,d,e}` = 6 words. Pop the last frame.\n\nUnion always completes before the product - the order matters.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["{", "a", ",", "b", "}", "{", "c", ",", "{", "d", ",", "e", "}", "}"],
              states: { 13: "active" },
              pointers: [{ name: "ch", index: 13 }],
            },
            {
              kind: "hash",
              label: "union",
              entries: [{ key: "c", value: "✓" }, { key: "d", value: "✓" }, { key: "e", value: "✓" }],
            },
            {
              kind: "hash",
              label: "cur = {a,b} × union",
              entries: [
                { key: "ac", value: "✓", state: "new" },
                { key: "ad", value: "✓", state: "new" },
                { key: "ae", value: "✓", state: "new" },
                { key: "bc", value: "✓", state: "new" },
                { key: "bd", value: "✓", state: "new" },
                { key: "be", value: "✓", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "End: sorted → answer",
          body:
            "The loop is done. `union | cur` holds the 6 words (the top-level union is empty); sort them.\n\nEach character is processed once, and only `{` and `}` touch the stack - an O(n) loop plus the output work.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: '["ac","ad","ae","bc","bd","be"]', sub: "6 words · one pass" }],
        },
      ],
    },
  ],
};
