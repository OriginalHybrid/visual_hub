import type { Lesson } from "../../lib/types";

export const wordPatternII: Lesson = {
  question: 291,
  statement:
    "Given a `pattern` and a string `s`, return `true` if `s` matches the pattern: every letter of `pattern` stands for a non-empty substring of `s`, different letters stand for different substrings, and the substrings, concatenated in order, rebuild `s` exactly.",
  example: {
    input: 'pattern = "abab", s = "redblueredblue"',
    output: "true",
    explanation:
      "One valid split is a ↔ red, b ↔ blue: red + blue + red + blue = redblueredblue. The lengths are not unique - a ↔ r, b ↔ edblue also works.",
  },
  tags: ["Hash Table", "String", "Backtracking"],
  approaches: [
    {
      id: "enumerate-splits",
      name: "Enumerate every split",
      tagline: "Choose len(pattern) - 1 cut positions, then check each split's mapping from scratch.",
      time: "O(C(m-1, n-1) · m)",
      space: "O(m + n)",
      pseudocode: [
        "if len(s) < len(pattern):",
        "    return False",
        "for cuts in combinations(range(1, len(s)), len(pattern) - 1):",
        "    bounds = (0,) + cuts + (len(s),)",
        "    words = slices of s between consecutive bounds",
        "    build p2w, w2p; stop on the first conflict",
        "    if consistent:",
        "        return True",
        "return False",
      ],
      code: `from itertools import combinations

def word_pattern_match(pattern, s):
    n, m = len(pattern), len(s)
    if m < n:
        return False
    for cuts in combinations(range(1, m), n - 1):
        bounds = (0,) + cuts + (m,)
        words = [s[bounds[k]:bounds[k + 1]] for k in range(n)]
        p2w, w2p, ok = {}, {}, True
        for p, w in zip(pattern, words):
            if (p in p2w and p2w[p] != w) or (w in w2p and w2p[w] != p):
                ok = False
                break
            p2w[p], w2p[w] = w, p
        if ok:
            return True
    return False`,
      steps: [
        {
          title: "At least one character per letter",
          body:
            "A 4-letter pattern needs 4 non-empty words, so `s` must have at least 4 characters. Here `m = 14` and `n = 4`.\n\n`14 >= 4`, so the guard passes and the enumeration starts.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "a", "b"] },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "e", "d", "b", "l", "u", "e", "r", "e", "d", "b", "l", "u", "e"],
            },
            { kind: "calc", left: "14", op: ">=", right: "4", result: "True", verdict: "match", verdictText: "enough characters" },
          ],
        },
        {
          title: "First split: cuts (1, 2, 3)",
          body:
            "`combinations(range(1, 14), 3)` lists every choice of 3 cut positions in increasing order. The first is `(1, 2, 3)`, giving bounds `(0, 1, 2, 3, 14)`.\n\nThe four candidate words are therefore `'r'`, `'e'`, `'d'`, `'blueredblue'`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["r", "e", "d", "blueredblue"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cuts", value: "(1, 2, 3)" },
                { name: "bounds", value: "(0, 1, 2, 3, 14)" },
              ],
            },
          ],
        },
        {
          title: "Word 2 contradicts a → r",
          body:
            "Check the pairs in order: `a` claims `'r'`, `b` claims `'e'`. Then index 2 is `a` again but the word is `'d'` - and `p2w['a']` is already `'r'`.\n\nThe conflict sets `ok = False` and breaks, so this split is thrown away.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["r", "e", "d", "blueredblue"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "p2w",
              entries: [
                { key: "a", value: "r" },
                { key: "b", value: "e" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p2w['a']", value: "r" },
                { name: "w", value: "d" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "First split that survives: (1, 7, 8)",
          body:
            "With `n = 4` letters there are `C(13, 3) = 286` splits, and the loop tries them in order. Every earlier one had a conflict. The first survivor is `(1, 7, 8)` with bounds `(0, 1, 7, 8, 14)`.\n\nWords: `'r'`, `'edblue'`, `'r'`, `'edblue'`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["r", "edblue", "r", "edblue"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cuts", value: "(1, 7, 8)" },
                { name: "bounds", value: "(0, 1, 7, 8, 14)" },
                { name: "split", value: "first of 286 to survive" },
              ],
            },
          ],
        },
        {
          title: "Check the surviving split",
          body:
            "Walk the four pairs: `a → r` (new, stored in both maps), `b → edblue` (new, stored), then `a` with `'r'` again - `p2w['a'] = 'r'` and `w2p['r'] = 'a'` both agree - and `b` with `'edblue'` again, which agrees too.\n\nNo conflict, so `ok` stays `True`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "p2w",
              entries: [
                { key: "a", value: "r", state: "found" },
                { key: "b", value: "edblue", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "w2p",
              entries: [
                { key: "r", value: "a", state: "found" },
                { key: "edblue", value: "b", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ok", value: "True", state: "found" },
                { name: "pairs checked", value: "4 / 4" },
              ],
            },
          ],
        },
        {
          title: "Consistent → return True",
          body:
            "`ok` is `True`, so the function returns `True` without ever looking at the remaining splits.\n\nThe answer for `pattern = \"abab\"`, `s = \"redblueredblue\"` is `true`.",
          pseudoLine: 8,
          codeLine: 17,
          note: {
            kind: "warn",
            title: "The price of trying everything",
            text: "The number of splits grows exponentially with len(s). Backtracking exists to avoid checking splits that already share a failing prefix.",
          },
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["r", "edblue", "r", "edblue"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "the split r / edblue / r / edblue" },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking with two maps",
      tagline: "Build the mapping as you go: try a word length, recurse, and undo the choice if it fails deeper.",
      time: "O(n · C(m-1, n-1)) worst case",
      space: "O(m + n)",
      pseudocode: [
        "p2w, w2p = {}, {}",
        "def backtrack(i, j):",
        "    if i == len(pattern):",
        "        return j == len(s)",
        "    p = pattern[i]",
        "    if p in p2w:",
        "        w = p2w[p]",
        "        if s[j:j+len(w)] != w:",
        "            return False",
        "        return backtrack(i + 1, j + len(w))",
        "    for end from j+1 to len(s):",
        "        w = s[j:end]",
        "        if w in w2p:",
        "            continue",
        "        p2w[p], w2p[w] = w, p",
        "        if backtrack(i + 1, end):",
        "            return True",
        "        del p2w[p], w2p[w]",
        "    return False",
        "return backtrack(0, 0)",
      ],
      code: `def word_pattern_match(pattern, s):
    p2w, w2p = {}, {}
    def backtrack(i, j):
        if i == len(pattern):
            return j == len(s)
        p = pattern[i]
        if p in p2w:
            w = p2w[p]
            if not s.startswith(w, j):
                return False
            return backtrack(i + 1, j + len(w))
        for end in range(j + 1, len(s) + 1):
            w = s[j:end]
            if w in w2p:
                continue
            p2w[p], w2p[w] = w, p
            if backtrack(i + 1, end):
                return True
            del p2w[p], w2p[w]
        return False
    return backtrack(0, 0)`,
      steps: [
        {
          title: "Start: backtrack(0, 0)",
          body:
            "Backtracking walks `pattern` and `s` together: `i` is the pattern index, `j` the position in `s`.\n\nBoth maps start empty, `'a'` is unmapped, so the loop over word lengths will run.",
          pseudoLine: 20,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "e", "d", "b", "l", "u", "e", "r", "e", "d", "b", "l", "u", "e"],
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "hash", label: "p2w", entries: [], emptyHint: "no mappings yet" },
            { kind: "hash", label: "w2p", entries: [], emptyHint: "no mappings yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack(0, 0)", args: "i = 0 · j = 0", state: "active" }] },
          ],
        },
        {
          title: "Try w = s[0:1] = 'r'",
          body:
            "For an unmapped letter the only choice is the word's **length**. Start with the shortest: `end = 1`, so `w = s[0:1] = 'r'`.\n\nBefore recursing, check `w in w2p`: `'r'` is unused, so this candidate is allowed.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "e", "d", "b", "l", "u", "e", "r", "e", "d", "b", "l", "u", "e"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "end", value: "1" }, { name: "w = s[0:1]", value: "r" }] },
            { kind: "hash", label: "w2p", entries: [], emptyHint: "'r' is free" },
          ],
        },
        {
          title: "Record a → r, recurse",
          body:
            "Only now write the mapping in both directions: `p2w['a'] = 'r'` and `w2p['r'] = 'a'`, then call `backtrack(1, 1)`.\n\nThe two maps stay mirrors of each other - which makes the later undo a clean pair of deletes.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "p2w", entries: [{ key: "a", value: "r", state: "new" }] },
            { kind: "hash", label: "w2p", entries: [{ key: "r", value: "a", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1, 1)", args: "i = 1 · j = 1", state: "active" },
                { name: "backtrack(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "b is new: try w = s[1:2] = 'e'",
          body:
            "At `(1, 1)` the letter is `'b'`, still unmapped. The shortest candidate is `w = s[1:2] = 'e'`.\n\n`w2p` only holds `'r'`, so `'e'` passes the uniqueness check.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "e", "d", "b", "l", "u", "e", "r", "e", "d", "b", "l", "u", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
              window: { from: 1, to: 1 },
            },
            { kind: "vars", items: [{ name: "end", value: "2" }, { name: "w = s[1:2]", value: "e" }] },
            { kind: "hash", label: "w2p", entries: [{ key: "r", value: "a" }] },
          ],
        },
        {
          title: "Record b → e, recurse",
          body:
            "`p2w['b'] = 'e'`, `w2p['e'] = 'b'`, then `backtrack(2, 2)` - the stack is three frames deep.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "p2w",
              entries: [
                { key: "a", value: "r" },
                { key: "b", value: "e", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "w2p",
              entries: [
                { key: "r", value: "a" },
                { key: "e", value: "b", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(2, 2)", args: "i = 2 · j = 2", state: "active" },
                { name: "backtrack(1, 1)", args: "", state: "waiting" },
                { name: "backtrack(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Mapped letter: 'd' ≠ 'r'",
          body:
            "At `(2, 2)` the letter `'a'` is already mapped to `'r'`, so there is no loop - the next characters of `s` must equal `'r'` right here. But `s[2:3] = 'd'`.\n\nThe comparison fails, so this call returns `False`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "e", "d", "b", "l", "u", "e", "r", "e", "d", "b", "l", "u", "e"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "'d'", op: "!=", right: "'r'", result: "no match" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(2, 2)", args: "returns False", state: "returning" },
                { name: "backtrack(1, 1)", args: "", state: "waiting" },
                { name: "backtrack(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Undo b → e",
          body:
            "Back in `(1, 1)`, the failed call means `b → e` was wrong: `del p2w['b'], w2p['e']`.\n\nThe loop keeps going: `'ed'`, `'edb'`, `'edbl'`, `'edblu'` are each assigned, recurse, and get deleted again because `s[3]`, `s[4]`, `s[5]`, `s[6]` are not `'r'`.",
          pseudoLine: 18,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "p2w", entries: [{ key: "a", value: "r" }] },
            { kind: "hash", label: "w2p", entries: [{ key: "r", value: "a" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1, 1)", args: "undo, then retry", state: "active" },
                { name: "backtrack(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "b grows until 'r' lines up",
          body:
            "The next candidate is `w = s[1:7] = 'edblue'` (`end = 7`).\n\nIt is free in `w2p`, and this time position 7 holds `'r'` - exactly the word `'a'` owns - so the recursive call can get further.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "e", "d", "b", "l", "u", "e", "r", "e", "d", "b", "l", "u", "e"],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "compare" },
              pointers: [{ name: "j", index: 1 }],
              window: { from: 1, to: 6 },
            },
            { kind: "vars", items: [{ name: "end", value: "7" }, { name: "w = s[1:7]", value: "edblue" }, { name: "s[7]", value: "r" }] },
          ],
        },
        {
          title: "Record b → edblue, recurse",
          body:
            "`p2w['b'] = 'edblue'`, `w2p['edblue'] = 'b'`, then `backtrack(2, 7)`.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "p2w",
              entries: [
                { key: "a", value: "r" },
                { key: "b", value: "edblue", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "w2p",
              entries: [
                { key: "r", value: "a" },
                { key: "edblue", value: "b", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(2, 7)", args: "i = 2 · j = 7", state: "active" },
                { name: "backtrack(1, 1)", args: "", state: "waiting" },
                { name: "backtrack(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "a = r matches s[7] → recurse",
          body:
            "`'a'` is mapped to `'r'` and `s[7:8] = 'r'` - equal. No new mapping, just `return backtrack(3, 8)`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "e", "d", "b", "l", "u", "e", "r", "e", "d", "b", "l", "u", "e"],
              states: { 7: "found" },
              pointers: [{ name: "j", index: 7 }],
            },
            { kind: "calc", left: "'r'", op: "==", right: "'r'", result: "True", verdict: "match", verdictText: "s[7:8] equals a's word" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(3, 8)", args: "i = 3 · j = 8", state: "active" },
                { name: "backtrack(2, 7)", args: "", state: "waiting" },
                { name: "backtrack(1, 1)", args: "", state: "waiting" },
                { name: "backtrack(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "b = edblue matches s[8:14] → recurse",
          body:
            "At `(3, 8)`, `'b'` is mapped to `'edblue'` and `s[8:14] = 'edblue'` - equal again.\n\nSo `backtrack(4, 14)` is called.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["r", "e", "d", "b", "l", "u", "e", "r", "e", "d", "b", "l", "u", "e"],
              states: { 8: "found", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found" },
              pointers: [{ name: "j", index: 8 }],
              window: { from: 8, to: 13 },
            },
            { kind: "calc", left: "'edblue'", op: "==", right: "'edblue'", result: "True", verdict: "match", verdictText: "s[8:14] equals b's word" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(4, 14)", args: "i = 4 · j = 14", state: "active" },
                { name: "backtrack(3, 8)", args: "", state: "waiting" },
                { name: "backtrack(2, 7)", args: "", state: "waiting" },
                { name: "backtrack(1, 1)", args: "", state: "waiting" },
                { name: "backtrack(0, 0)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Both consumed → True",
          body:
            "`i = 4 = len(pattern)` and `j = 14 = len(s)`, so the base case returns `True` - and every waiting frame returns `True` as well.\n\nThe split found is `a ↔ r`, `b ↔ edblue`; `red / blue` is another valid one, but the search stops at the first success.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "p2w (final)",
              entries: [
                { key: "a", value: "r" },
                { key: "b", value: "edblue" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(4, 14)", args: "i = 4 · j = 14", state: "done" },
                { name: "backtrack(3, 8)", args: "returns True", state: "returning" },
                { name: "backtrack(2, 7)", args: "", state: "returning" },
                { name: "backtrack(1, 1)", args: "", state: "returning" },
                { name: "backtrack(0, 0)", args: "", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: 'a ↔ "r" · b ↔ "edblue"' },
          ],
        },
      ],
    },
  ],
};
