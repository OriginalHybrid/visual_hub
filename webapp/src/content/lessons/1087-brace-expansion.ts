import type { Lesson } from "../../lib/types";

export const braceExpansion: Lesson = {
  question: 1087,
  statement:
    "Given a string `s` of lowercase letters, commas and curly brackets, expand it into every word it can represent and return the words in lexicographic order. A `{a,b}` group offers each of its comma-separated options for that position; a letter stands for itself.",
  example: {
    input: 's = "{a,b}c{d,e}"',
    output: '["acd","ace","bcd","bce"]',
    explanation:
      "The group {a,b} offers a or b, then the literal c, then {d,e} offers d or e: 2 × 1 × 2 = 4 words.",
  },
  tags: ["String", "Backtracking", "Breadth-First Search"],
  approaches: [
    {
      id: "first-brace",
      name: "Expand the first brace",
      tagline: "Keep a stack of unfinished strings; replace one brace at a time until none is left, then sort.",
      time: "O(p · l · log(p · l))",
      space: "O(p · l)",
      pseudocode: [
        "pending = [s]",
        "fin = []",
        "while pending:",
        "    cur = pending.pop()",
        '    i = cur.find("{")',
        "    if i == -1:",
        "        fin.append(cur); continue",
        '    j = cur.find("}", i)',
        '    for opt in cur[i+1:j].split(","):',
        "        pending.append(cur[:i] + opt + cur[j+1:])",
        "fin.sort()",
        "return fin",
      ],
      code: `def expand(s):
    pending = [s]
    fin = []
    while pending:
        cur = pending.pop()
        i = cur.find("{")
        if i == -1:
            fin.append(cur)
            continue
        j = cur.find("}", i)
        for opt in cur[i+1:j].split(","):
            pending.append(cur[:i] + opt + cur[j+1:])
    fin.sort()
    return fin`,
      steps: [
        {
          title: "Pending starts as the whole expression",
          body:
            "`pending` holds strings that may still contain braces; `fin` collects the fully expanded words.\n\nInitially `pending = [\"{a,b}c{d,e}\"]` and `fin = []`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              caption: "11 characters",
            },
            { kind: "stack", label: "pending", items: [{ value: "{a,b}c{d,e}" }], topLabel: "next" },
            { kind: "vars", items: [{ name: "fin", value: "0 words" }] },
          ],
        },
        {
          title: "Pop one string, look for a brace",
          body:
            "`pending.pop()` takes the last string: `{a,b}c{d,e}`. Then `find(\"{\")` scans left to right and stops at index 0.\n\nBecause `i != -1`, this string is not finished yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "pending", items: [], topLabel: "next" },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "{a,b}c{d,e}" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Closing brace at 4 → options a, b",
          body:
            "`find(\"}\", 0)` returns 4, so the group is `cur[1:4] = \"a,b\"`. Splitting on commas gives the options `[\"a\", \"b\"]`.\n\nThe options are computed first - they decide what gets appended next.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              states: { 0: "compare", 1: "found", 3: "found", 4: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "4" },
                { name: "cur[1:4]", value: "a,b" },
                { name: "options", value: "a, b", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Append both replacements",
          body:
            "For each option, cut the brace out and paste the option in: `cur[:0] + opt + cur[5:]`.\n\n`a` → `ac{d,e}`, `b` → `bc{d,e}`. Both join `pending`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "ac{d,e}" },
                { name: "b", value: "bc{d,e}" },
              ],
            },
            {
              kind: "stack",
              label: "pending",
              items: [
                { value: "ac{d,e}", state: "muted" },
                { value: "bc{d,e}", state: "found" },
              ],
              topLabel: "next",
            },
          ],
        },
        {
          title: "Pop bc{d,e}",
          body:
            "The next pop is `bc{d,e}`. Scan it: `i = 2`, the position of its `{`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["b", "c", "{", "d", ",", "e", "}"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "pending", items: [{ value: "ac{d,e}", state: "muted" }], topLabel: "next" },
          ],
        },
        {
          title: "Brace at 2..6 → options d, e",
          body:
            "`find(\"}\", 2)` returns 6, so the group is `cur[3:6] = \"d,e\"` and the options are `d` and `e`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["b", "c", "{", "d", ",", "e", "}"],
              states: { 2: "compare", 3: "found", 5: "found", 6: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "6" },
                { name: "options", value: "d, e", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Append bcd and bce",
          body:
            "Paste each option in: `bcd` and `bce`. `pending` now holds three strings, with `bce` on top.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "pending",
              items: [
                { value: "ac{d,e}", state: "muted" },
                { value: "bcd", state: "found" },
                { value: "bce", state: "found" },
              ],
              topLabel: "next",
            },
          ],
        },
        {
          title: "Pop bce → no brace left",
          body:
            "`pending.pop()` gives `bce` and `find(\"{\")` returns -1. Every group is resolved, so this is a real word: `fin.append(\"bce\")` and `continue` skips the rest of the loop.\n\n`fin = [\"bce\"]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "cur", chars: true, values: ["b", "c", "e"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "fin", values: ["bce"], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "find(\"{\")", value: "-1", state: "muted" },
                { name: "len(fin)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop bcd → fin grows",
          body:
            "Same story: `bcd` contains no brace, so it is appended. `fin = [\"bce\", \"bcd\"]` - arrival order, not alphabetical.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "fin", values: ["bce", "bcd"], states: { 0: "muted", 1: "found" } },
            { kind: "vars", items: [{ name: "len(fin)", value: "2" }] },
          ],
        },
        {
          title: "ac{d,e} expands to acd, ace",
          body:
            "Pop `ac{d,e}`: brace at 2..6, options `d` and `e`, so `acd` and `ace` are pushed. Popping them finishes both too.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "options", value: "d, e", state: "new" }] },
            {
              kind: "stack",
              label: "pending",
              items: [
                { value: "acd", state: "found" },
                { value: "ace", state: "found" },
              ],
              topLabel: "next",
            },
          ],
        },
        {
          title: "Sort → [acd, ace, bcd, bce]",
          body:
            "`fin` arrived as `[bce, bcd, ace, acd]`; `fin.sort()` puts it in lexicographic order.\n\nBecause strings are expanded in pop order, the sort is mandatory, not cosmetic.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "fin (before sort)", values: ["bce", "bcd", "ace", "acd"], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" } },
            {
              kind: "array",
              label: "fin (sorted)",
              values: ["acd", "ace", "bcd", "bce"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["acd", "ace", "bcd", "bce"]',
              sub: "all 4 words in lexicographic order",
            },
          ],
        },
      ],
    },
    {
      id: "groups-product",
      name: "Groups + product",
      tagline: "Parse the expression into one option list per position, then take the Cartesian product.",
      time: "O(p · l · log(p · l))",
      space: "O(p · l)",
      pseudocode: [
        "groups = []",
        "i = 0",
        "while i < len(s):",
        '    if s[i] == "{":',
        '        j = s.index("}", i)',
        '        groups.append(s[i+1:j].split(","))',
        "        i = j + 1",
        "    else:",
        "        groups.append([s[i]]); i += 1",
        'words = ["".join(p) for p in itertools.product(*groups)]',
        "words.sort()",
        "return words",
      ],
      code: `import itertools

def expand(s):
    groups = []
    i = 0
    while i < len(s):
        if s[i] == "{":
            j = s.index("}", i)
            groups.append(s[i+1:j].split(","))
            i = j + 1
        else:
            groups.append([s[i]])
            i += 1
    words = ["".join(p) for p in itertools.product(*groups)]
    words.sort()
    return words`,
      steps: [
        {
          title: "One option list per position",
          body:
            "A brace is just a set of alternatives for one slot; a letter is a slot with a single alternative. Parse `s` left to right into `groups`.\n\nStart at `i = 0` with no groups.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "groups", entries: [], emptyHint: "no groups yet" },
          ],
        },
        {
          title: "i = 0 is { → read the group",
          body:
            "Find the matching `}` at index 4. The inside is `a,b`, so the group is `[\"a\", \"b\"]`, and `i` jumps past the brace to 5.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              states: { 0: "compare", 1: "found", 3: "found", 4: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "0", value: "a, b", state: "new" }] },
            { kind: "vars", items: [{ name: "j", value: "4" }, { name: "i next", value: "5" }] },
          ],
        },
        {
          title: "i = 5 is c → one option",
          body:
            "A plain letter becomes a group with exactly one option: `[\"c\"]`. `i` advances by one to 6.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "a, b" },
                { key: "1", value: "c", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 6 is { → second group",
          body:
            "Closing brace at 10, inside `d,e` → group `[\"d\", \"e\"]`. `i` jumps to 11 = len(s), so the loop ends.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              states: { 6: "compare", 7: "found", 9: "found", 10: "compare" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "a, b" },
                { key: "1", value: "c" },
                { key: "2", value: "d, e", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "11 = len(s) → done" }] },
          ],
        },
        {
          title: "product: every combination once",
          body:
            "`itertools.product(*groups)` takes one option from each group. There are 2 × 1 × 2 = 4 tuples: `(a,c,d)`, `(a,c,e)`, `(b,c,d)`, `(b,c,e)`.\n\n`\"\".join` turns each tuple into a word.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "combination count", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", label: "combination count", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "matrix",
              label: "product tuples",
              rows: [
                ["a", "c", "d"],
                ["a", "c", "e"],
                ["b", "c", "d"],
                ["b", "c", "e"],
              ],
              caption: "one option from each group",
            },
            { kind: "array", label: "words", values: ["acd", "ace", "bcd", "bce"] },
          ],
        },
        {
          title: "Sort the words",
          body:
            "`product` follows the group order, not the alphabet - for `{a,b}{z,x,y}` it would produce `az` before `ax`. `words.sort()` guarantees lexicographic order for any input.\n\nHere the product order was already sorted, so the list stays `[acd, ace, bcd, bce]`.",
          pseudoLine: 11,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why the sort is not optional",
            text: "Options inside a brace can appear in any order, e.g. {b,a}. The product then emits b before a, which is not lexicographic.",
          },
          visual: [
            {
              kind: "array",
              label: "words (sorted)",
              values: ["acd", "ace", "bcd", "bce"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return the words",
          body:
            "Parsing is one pass over `s`; the product produces p words of length l, and the sort costs O(p · l · log(p · l)).\n\nResult: `[\"acd\", \"ace\", \"bcd\", \"bce\"]`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["acd", "ace", "bcd", "bce"]',
              sub: "O(p · l · log(p · l)) time · O(p · l) space",
            },
          ],
        },
      ],
    },
    {
      id: "recursive",
      name: "Recursive expansion",
      tagline: "words(i) returns all completions of the suffix starting at i; sorted options make the output sorted for free.",
      time: "O(p · l)",
      space: "O(p · l)",
      pseudocode: [
        "def words(i):",
        '    if i == len(s): return [""]',
        '    if s[i] == "{":',
        '        j = s.index("}", i)',
        '        options = sorted(s[i+1:j].split(","))',
        "        rest = words(j + 1)",
        "        return [opt + tail for opt in options for tail in rest]",
        "    rest = words(i + 1)",
        "    return [s[i] + tail for tail in rest]",
        "return words(0)",
      ],
      code: `def expand(s):
    def words(i):
        if i == len(s):
            return [""]
        if s[i] == "{":
            j = s.index("}", i)
            options = sorted(s[i+1:j].split(","))
            rest = words(j + 1)
            return [opt + tail for opt in options for tail in rest]
        rest = words(i + 1)
        return [s[i] + tail for tail in rest]
    return words(0)`,
      steps: [
        {
          title: "words(0): where are we?",
          body:
            "`words(i)` returns every complete word that can be built from position `i` onward. Start at 0: `s[0] = \"{\"`, so this is a brace position.\n\nOne frame is on the call stack.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "words(0)", args: "i = 0", state: "active" }] },
          ],
        },
        {
          title: "Brace at 0: options a, b",
          body:
            "Closing brace at 4 → inside `a,b` → options, sorted: `[\"a\", \"b\"]`. Then recurse on the remainder: `rest = words(5)`.\n\nThe frame `words(0)` waits for its rest.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              states: { 0: "compare", 1: "found", 3: "found", 4: "compare" },
            },
            { kind: "vars", items: [{ name: "options", value: "a, b", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "words(5)", args: "i = 5", state: "active" },
                { name: "words(0)", args: "waiting for rest", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "words(5): literal c",
          body:
            "`s[5] = \"c\"` is not a brace, so the only option is the letter itself. Recurse: `rest = words(6)`; `c` will be prepended to every result.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "words(6)", args: "i = 6", state: "active" },
                { name: "words(5)", args: "waiting for rest", state: "waiting" },
                { name: "words(0)", args: "waiting for rest", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "words(6): brace d, e",
          body:
            "Brace at 6, closing at 10 → options `[\"d\", \"e\"]`, then `rest = words(11)`.\n\nFour frames deep, each waiting on the one above it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["{", "a", ",", "b", "}", "c", "{", "d", ",", "e", "}"],
              states: { 6: "compare", 7: "found", 9: "found", 10: "compare" },
            },
            { kind: "vars", items: [{ name: "options", value: "d, e", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "words(11)", args: "i = 11", state: "active" },
                { name: "words(6)", args: "waiting for rest", state: "waiting" },
                { name: "words(5)", args: "waiting for rest", state: "waiting" },
                { name: "words(0)", args: "waiting for rest", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "words(11): base case",
          body:
            "`i == len(s)` is `11 == 11` → true. Nothing is left to expand, so the only completion is the empty word: return `[\"\"]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "11" },
                { name: "len(s)", value: "11" },
                { name: "i == len(s)", value: "true", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "words(11)", args: 'returns [""]', state: "returning" },
                { name: "words(6)", args: "waiting for rest", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "{d,e}: 2 options × 1 tail",
          body:
            "Back in `words(6)`: `rest = [\"\"]`. Combine every option with every tail: `d` + `\"\"` = `d`, `e` + `\"\"` = `e` → `[\"d\", \"e\"]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "options", values: ["d", "e"] },
            { kind: "array", label: "rest", values: [""] },
            { kind: "array", label: "return", values: ["d", "e"], states: { 0: "found", 1: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "words(6)", args: 'returns ["d", "e"]', state: "returning" },
                { name: "words(5)", args: "waiting for rest", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "c: prepend to each tail",
          body:
            "`words(5)` receives `[\"d\", \"e\"]` and prepends `c` to each: `[\"cd\", \"ce\"]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "rest", values: ["d", "e"] },
            { kind: "array", label: "c + tail", values: ["cd", "ce"], states: { 0: "found", 1: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "words(5)", args: 'returns ["cd", "ce"]', state: "returning" },
                { name: "words(0)", args: "waiting for rest", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "{a,b}: 2 options × 2 tails",
          body:
            "Finally `words(0)`: `rest = [\"cd\", \"ce\"]`. The nested loop pairs `a` with both tails, then `b` with both:\n\n`acd, ace, bcd, bce` - already lexicographic, because the options and the tails are sorted.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "options", values: ["a", "b"] },
            { kind: "array", label: "rest", values: ["cd", "ce"] },
            {
              kind: "array",
              label: "return",
              values: ["acd", "ace", "bcd", "bce"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "words(0)", args: "returns 4 words", state: "returning" }],
            },
          ],
        },
        {
          title: "Return the sorted words",
          body:
            "Sorting the options once per brace means the concatenation order is already alphabetical - no final sort. Every word is built exactly once, so the work is O(p · l) for p words of length l.\n\nResult: `[\"acd\", \"ace\", \"bcd\", \"bce\"]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["acd", "ace", "bcd", "bce"]',
              sub: "O(p · l) time · sorted without a final sort",
            },
          ],
        },
      ],
    },
  ],
};
