import type { Lesson } from "../../lib/types";

export const splitAStringIntoTheMaxNumberOfUniqueSubstrings: Lesson = {
  question: 1593,
  statement:
    "Given a string `s`, split it into as many non-empty substrings as possible so that no two pieces are equal. The pieces must be contiguous, and in order they must concatenate back to `s`. Return the maximum number of pieces.",
  example: {
    input: 's = "ababccc"',
    output: "5",
    explanation: 'One optimal split is "a" | "b" | "ab" | "c" | "cc" - five different pieces.',
  },
  tags: ["String", "Backtracking", "Hash Table"],
  approaches: [
    {
      id: "cut-masks",
      name: "Try every cut mask",
      tagline: "There are n − 1 gaps between characters - enumerate all 2ⁿ⁻¹ ways to cut and keep the best valid one.",
      time: "O(n · 2ⁿ⁻¹)",
      space: "O(n)",
      pseudocode: [
        "best = 1",
        "for mask in range(1 << (n - 1)):",
        "    pieces, piece = [], ''",
        "    for i in range(n):",
        "        piece += s[i]",
        "        if i == n - 1 or bit i of mask is set:",
        "            pieces.append(piece); piece = ''",
        "    if all pieces are distinct:",
        "        best = max(best, len(pieces))",
        "return best",
      ],
      code: `def max_unique_split(s):
    n = len(s)
    best = 1
    for mask in range(1 << (n - 1)):
        pieces, piece = [], ""
        for i in range(n):
            piece += s[i]
            if i == n - 1 or (mask >> i) & 1:
                pieces.append(piece)
                piece = ""
        if len(set(pieces)) == len(pieces):
            best = max(best, len(pieces))
    return best`,
      steps: [
        {
          title: "6 gaps → 64 masks",
          body:
            "A split is fully described by which gaps between characters get a cut. For 7 characters there are 6 gaps, so a mask with 6 bits - 2⁶ = 64 different splits.\n\nBit `i` set means **cut after character i**. The loop tries every mask from 0 to 63.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Exponential by nature",
            text: "For n = 20 there are already 2¹⁹ = 524,288 masks, each costing O(n) work - which is why the next two approaches search instead of enumerating.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              caption: "a cut can sit in any of the 6 gaps between neighbours",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "masks", value: "2⁶ = 64" },
              ],
            },
          ],
        },
        {
          title: "mask = 0: no cuts at all",
          body:
            "With no bits set, the append only happens at `i == n - 1` - the very last character. The whole string becomes one piece: `[\"ababccc\"]`.\n\nOne piece is trivially unique, so this mask is valid with `best = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              window: { from: 0, to: 6 },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "hash", label: "pieces", entries: [{ key: '"ababccc"', value: "1 piece", state: "found" }] },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Does mask 31 cut after 2?",
          body:
            "The test is `(mask >> i) & 1`: shift the mask down by `i`, then look at the lowest bit.\n\nFor `mask = 31` and `i = 2`: `31 >> 2 = 7`, and `7 & 1 = 1` → yes, cut after index 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "mask >> i",
              left: "31",
              op: ">>",
              right: "2",
              result: "7",
            },
            {
              kind: "calc",
              label: "is the low bit set?",
              left: "7",
              op: "&",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 → cut after index 2",
            },
          ],
        },
        {
          title: "mask = 31: six pieces, repeats",
          body:
            "Cuts after 0, 1, 2, 3, 4 give `a | b | a | b | c | cc` - six pieces, but only four are distinct: `a` and `b` appear twice.\n\nThe check `len(set(pieces)) == len(pieces)` fails (`4 ≠ 6`), so this mask is thrown away.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pieces",
              values: ["a", "b", "a", "b", "c", "cc"],
              states: { 2: "compare", 3: "compare" },
            },
            {
              kind: "hash",
              label: "set(pieces)",
              entries: [
                { key: "a", value: "twice", state: "found" },
                { key: "b", value: "twice", state: "found" },
                { key: "c", value: "once" },
                { key: "cc", value: "once" },
              ],
            },
            { kind: "vars", items: [{ name: "len(pieces)", value: "6" }, { name: "len(set)", value: "4", state: "muted" }] },
          ],
        },
        {
          title: "mask = 27: five unique pieces → best = 5",
          body:
            "Bits 0, 1, 3, 4 are set → cuts after 0, 1, 3, 4: `a | b | ab | c | cc`. Five pieces, all different - the check passes and `best` becomes 5.\n\nThe last `cc` is forced: the final character always ends a piece.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "pieces",
              values: ["a", "b", "ab", "c", "cc"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "set(pieces)",
              entries: [
                { key: "a", value: "new" },
                { key: "b", value: "new" },
                { key: "ab", value: "new" },
                { key: "c", value: "new" },
                { key: "cc", value: "new", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Answer",
          body:
            "All 64 masks are examined and the best valid one has 5 pieces. No mask can ever produce more than 7 pieces (one per character), and 6 or 7 always forces repeats here.\n\nFor `s = \"aba\"` the loop returns 2 (`a | ba`); for `s = \"aa\"` it returns 1 (`aa`, since `a | a` repeats).",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "best split",
              values: ["a", "b", "ab", "c", "cc"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: 'max unique pieces of "ababccc"' },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking into a set",
      tagline: "At each position try every next piece; keep it only if it is new, and undo it on the way back.",
      time: "O(n · 2ⁿ⁻¹) worst case",
      space: "O(n)",
      pseudocode: [
        "seen, best = set(), 0",
        "def dfs(start):",
        "    if start == n:",
        "        best = max(best, len(seen)); return",
        "    for end in range(start + 1, n + 1):",
        "        piece = s[start:end]",
        "        if piece in seen: continue",
        "        seen.add(piece)",
        "        dfs(end)",
        "        seen.remove(piece)",
        "dfs(0)",
        "return best",
      ],
      code: `def max_unique_split(s):
    n = len(s)
    seen, best = set(), 0

    def dfs(start):
        nonlocal best
        if start == n:
            best = max(best, len(seen))
            return
        for end in range(start + 1, n + 1):
            piece = s[start:end]
            if piece in seen:
                continue
            seen.add(piece)
            dfs(end)
            seen.remove(piece)

    dfs(0)
    return best`,
      steps: [
        {
          title: "dfs(0): start = 0, seen = {}",
          body:
            "`start` is where the next piece begins; `seen` holds the pieces on the **current path** only.\n\nEach call tries every possible end for the next piece - that is `n - start` choices - which is why this search is exponential.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no pieces yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "seen = {}", state: "active" }] },
          ],
        },
        {
          title: "Take 'a' → dfs(1)",
          body:
            "First choice: `end = 1`, so `piece = s[0:1] = \"a\"`. It is not in `seen`, so it is added and the search recurses from index 1.\n\n`dfs(0)` now waits for `dfs(1)` to finish before trying `end = 2`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              states: { 0: "found" },
              pointers: [{ name: "start", index: 1 }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "seen", entries: [{ key: '"a"', value: "added", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "seen = {a}", state: "active" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take 'b' → dfs(2)",
          body:
            "At `start = 1` the piece `\"b\"` is new, so it joins the set and the search goes one level deeper.\n\nNow two pieces are on the path: `{a, b}`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "start", index: 2 }],
              window: { from: 1, to: 1 },
            },
            { kind: "hash", label: "seen", entries: [{ key: '"a"', value: "on path" }, { key: '"b"', value: "added", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "seen = {a, b}", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "s[2:3] = 'a' repeats → skip",
          body:
            "The first candidate at `start = 2` is `\"a\"` - but `\"a\"` is already on the path. `continue` jumps to the next `end` without recursing.\n\nThis single check is what enforces uniqueness.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [{ name: "start", index: 2 }, { name: "end", index: 3, tone: "mint" }],
            },
            { kind: "hash", label: "seen", entries: [{ key: '"a"', value: "already there", state: "found" }, { key: '"b"', value: "on path" }] },
          ],
        },
        {
          title: "Try 'ab' instead → dfs(4)",
          body:
            "The next `end` gives `piece = s[2:4] = \"ab\"`, which is new. It is added and the search continues from index 4.\n\nNotice the pieces are not single characters - the loop tries every length.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "start", index: 4 }],
              window: { from: 2, to: 3 },
            },
            { kind: "hash", label: "seen", entries: [{ key: '"a"', value: "on path" }, { key: '"b"', value: "on path" }, { key: '"ab"', value: "added", state: "new" }] },
          ],
        },
        {
          title: "Take 'c' → dfs(5)",
          body:
            "At `start = 4` the piece `\"c\"` is new: `seen = {a, b, ab, c}`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              states: { 4: "found" },
              pointers: [{ name: "start", index: 5 }],
              window: { from: 4, to: 4 },
            },
            { kind: "hash", label: "seen", entries: [{ key: '"a"', value: "on path" }, { key: '"b"', value: "on path" }, { key: '"ab"', value: "on path" }, { key: '"c"', value: "added", state: "new" }] },
          ],
        },
        {
          title: "s[5:6] = 'c' repeats → skip",
          body:
            "At `start = 5` the single character `\"c\"` is already used, so it is skipped.\n\nThe next candidate `\"cc\"` is longer - and different.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              states: { 4: "found", 5: "compare" },
              pointers: [{ name: "start", index: 5 }, { name: "end", index: 6, tone: "mint" }],
            },
            { kind: "hash", label: "seen", entries: [{ key: '"c"', value: "already there", state: "found" }, { key: '"cc"', value: "not tried yet", state: "muted" }] },
          ],
        },
        {
          title: "Take 'cc' → dfs(7)",
          body:
            "`piece = s[5:7] = \"cc\"` is new, so `seen = {a, b, ab, c, cc}` and the call goes to `start = 7`.\n\nThat is the end of the string - one complete split with 5 pieces.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              states: { 5: "found", 6: "found" },
              window: { from: 5, to: 6 },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "7", state: "found" },
                { name: "n", value: "7" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"a"', value: "on path" },
                { key: '"b"', value: "on path" },
                { key: '"ab"', value: "on path" },
                { key: '"c"', value: "on path" },
                { key: '"cc"', value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "start == n → best = 5",
          body:
            "`start == 7 == n` is the base case: record `best = max(0, 5) = 5` and return.\n\nThen the unwinding begins - `seen.remove(\"cc\")` - so the parent can try its next option.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "7" },
                { name: "n", value: "7" },
                { name: "len(seen)", value: "5" },
                { name: "best", value: "5", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: "base case → 5", state: "returning" },
                { name: "dfs(5)", args: "waiting", state: "waiting" },
                { name: "dfs(4)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: try 'ccc'",
          body:
            "After `seen.remove(\"cc\")`, the loop at `start = 5` tries `end = 7`: `\"ccc\"` is new, so `dfs(7)` runs again and finds 5 pieces once more - `best` does not change.\n\nEvery path is explored this way; the maximum over all complete splits is returned.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              states: { 5: "found", 6: "found" },
              window: { from: 5, to: 6 },
            },
            { kind: "hash", label: "seen", entries: [{ key: '"cc"', value: "removed", state: "muted" }, { key: '"ccc"', value: "added", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "Answer",
          body:
            "No split beats 5 unique pieces, so the search returns 5.\n\nThe worst case is still exponential - every mask / every path can be visited - but the recursion never builds an invalid split twice.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "best split",
              values: ["a", "b", "ab", "c", "cc"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n · 2ⁿ⁻¹) worst case · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "backtracking-bound",
      name: "Backtracking + upper bound",
      tagline: "Same DFS, but stop a branch as soon as even one piece per remaining character cannot beat the best.",
      time: "O(n · 2ⁿ⁻¹) worst case, much faster in practice",
      space: "O(n)",
      pseudocode: [
        "seen, best = set(), 0",
        "def dfs(start):",
        "    if start == n:",
        "        best = max(best, len(seen)); return",
        "    if len(seen) + (n - start) <= best:",
        "        return                    # cannot beat best",
        "    for end in range(start + 1, n + 1):",
        "        piece = s[start:end]",
        "        if piece in seen: continue",
        "        seen.add(piece)",
        "        dfs(end)",
        "        seen.remove(piece)",
        "dfs(0)",
        "return best",
      ],
      code: `def max_unique_split(s):
    n = len(s)
    seen, best = set(), 0

    def dfs(start):
        nonlocal best
        if start == n:
            best = max(best, len(seen))
            return
        if len(seen) + (n - start) <= best:
            return
        for end in range(start + 1, n + 1):
            piece = s[start:end]
            if piece in seen:
                continue
            seen.add(piece)
            dfs(end)
            seen.remove(piece)

    dfs(0)
    return best`,
      steps: [
        {
          title: "The bound: pieces + characters left",
          body:
            "From `start` there are `n - start` characters left, and each future piece needs at least one of them. So this branch can end with at most `len(seen) + (n - start)` pieces.\n\nAt the root: `0 + 7 = 7`. Since `best = 0`, `7 > 0` and the branch continues. Once `best` is large, the same sum starts killing branches.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why the bound is safe",
            text: "Every future piece needs at least one character, so a branch can add at most n - start pieces. If even that cannot beat best, returning loses nothing.",
          },
          visual: [
            {
              kind: "calc",
              label: "seen + chars left",
              left: "0",
              op: "+",
              right: "7",
              result: "7",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "best", value: "0" },
                { name: "7 <= 0?", value: "no - keep going", state: "found" },
              ],
            },
          ],
        },
        {
          title: "First complete split → best = 5",
          body:
            "The depth-first search reaches `a | b | ab | c | cc` exactly as before and sets `best = 5`.\n\nFrom now on the bound is compared against 5 - and many branches can only tie, never win.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pieces on the path",
              values: ["a", "b", "ab", "c", "cc"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "At start 6: 4 + 1 = 5",
          body:
            "The next branch reaches `start = 6` with four pieces on the path: `{a, b, ab, cc}`. Only one character remains, so at most one more piece could be added.\n\nCompute the bound first: `4 + 1 = 5`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              pointers: [{ name: "start", index: 6 }],
              states: { 6: "active" },
            },
            { kind: "hash", label: "seen", entries: [{ key: '"a"', value: "on path" }, { key: '"b"', value: "on path" }, { key: '"ab"', value: "on path" }, { key: '"cc"', value: "on path" }] },
            { kind: "calc", label: "seen + chars left", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "5 ≤ 5 → prune this branch",
          body:
            "The best this branch could do is tie 5. Since we only care about beating the record, the call returns immediately - no pieces are tried at all.\n\nThat is one whole subtree of work skipped.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "seen + chars left",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "5 ≤ best 5 → return",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "pruned", state: "returning" },
                { name: "dfs(4)", args: "waiting", state: "waiting" },
                { name: "dfs(2)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "But a promising branch survives",
          body:
            "Not every call is pruned. Back at the root, the next option is `\"ab\"`: `seen = {ab}` and `start = 2`.\n\nThe bound is `1 + 5 = 6`, which is greater than `best = 5` - so this branch still might find 6 pieces and is explored.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b", "c", "c", "c"],
              pointers: [{ name: "start", index: 2 }],
              window: { from: 0, to: 1 },
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              label: "seen + chars left",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > best 5 → don't prune",
            },
          ],
        },
        {
          title: "Answer",
          body:
            "The pruning never removes a branch that could improve the answer, so the result is still the true maximum: 5.\n\nThe worst case is unchanged - exponential - but on typical strings the bound cuts away most of the tree.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "best split",
              values: ["a", "b", "ab", "c", "cc"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "same answer, most branches skipped" },
          ],
        },
      ],
    },
  ],
};
