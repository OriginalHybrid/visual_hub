import type { Lesson } from "../../lib/types";

export const checkArrayFormationThroughConcatenation: Lesson = {
  question: 1640,
  statement:
    "You are given an array of distinct integers `arr` and an array of integer arrays `pieces`, where the integers in `pieces` are distinct. You may reorder the arrays in `pieces` however you like, but the elements inside each `pieces[i]` must keep their order. Return `true` if `arr` can be formed by concatenating the arrays in `pieces`.",
  example: {
    input: "arr = [91, 4, 64, 78], pieces = [[78], [4, 64], [91]]",
    output: "true",
    explanation: "Concatenating [91] + [4, 64] + [78] gives exactly arr.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "try-every-ordering",
      name: "Try every ordering",
      tagline: "Enumerate all orderings of pieces and compare each concatenation with arr.",
      time: "O(k! · n)",
      space: "O(n)",
      pseudocode: [
        "for order in permutations(pieces):",
        "    merged = concatenate the pieces in order",
        "    if merged == arr:",
        "        return True",
        "return False",
      ],
      code: `from itertools import permutations

def can_form_array(arr, pieces):
    for order in permutations(pieces):
        merged = []
        for piece in order:
            merged.extend(piece)
        if merged == arr:
            return True
    return False`,
      steps: [
        {
          title: "3 pieces → 6 orderings",
          body:
            "The only freedom is the order of the pieces: with 3 pieces there are `3! = 6` possible orderings. The plan is to build each concatenation and compare it to `arr`.\n\nFirst we enumerate what has to be tried - no decision yet.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pieces",
              values: ["[78]", "[4, 64]", "[91]"],
              indexLabels: [0, 1, 2],
              caption: "each piece keeps its internal order",
            },
            {
              kind: "vars",
              items: [
                { name: "pieces", value: "3" },
                { name: "orderings", value: "3! = 6" },
              ],
            },
          ],
        },
        {
          title: "First ordering: [78] · [4,64] · [91]",
          body:
            "The first permutation is the pieces in their given order. Append `[78]`, then `[4, 64]`, then `[91]` into `merged`.\n\nThe inner loop only copies values - the comparison comes afterwards.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [78, 4, 64, 91],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "built as [78] | [4, 64] | [91]",
            },
            { kind: "vars", items: [{ name: "order", value: "[78] + [4, 64] + [91]" }] },
          ],
        },
        {
          title: "Index 0: 78 ≠ 91 → reject",
          body:
            "Compare `merged` with `arr` from the left. Index 0 already differs - `78` against `91` - so this ordering is thrown away immediately.\n\nMove on to the next permutation.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "array", label: "merged", values: [78, 4, 64, 91], states: { 0: "compare" } },
            { kind: "array", label: "arr", values: [91, 4, 64, 78], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "78 vs 91", value: "mismatch", state: "muted" }] },
          ],
        },
        {
          title: "Four more orderings, all rejected",
          body:
            "The enumeration continues: `[78, 91, 4, 64]`, `[4, 64, 78, 91]`, `[4, 64, 91, 78]` and `[91, 78, 4, 64]` each differ from `arr` early.\n\nOnly one ordering is left to try.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "checked so far",
              entries: [
                { key: "[78]·[91]·[4,64]", value: "[78, 91, 4, 64] ✗", state: "muted" },
                { key: "[4,64]·[78]·[91]", value: "[4, 64, 78, 91] ✗", state: "muted" },
                { key: "[4,64]·[91]·[78]", value: "[4, 64, 91, 78] ✗", state: "muted" },
                { key: "[91]·[78]·[4,64]", value: "[91, 78, 4, 64] ✗", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "orderings left", value: "1 of 6", state: "active" }] },
          ],
        },
        {
          title: "Last ordering: [91] · [4,64] · [78]",
          body:
            "Build the final candidate: `[91] + [4, 64] + [78] = [91, 4, 64, 78]`.\n\nIt happens to look exactly like `arr` - but the code still has to check it.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [91, 4, 64, 78],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "built as [91] | [4, 64] | [78]",
            },
            { kind: "vars", items: [{ name: "order", value: "[91] + [4, 64] + [78]" }] },
          ],
        },
        {
          title: "Equal → return True",
          body:
            "Every index matches `arr`, so `merged == arr` is `True` and the function returns on the spot.\n\nThis works, but the worst case builds and compares every one of the `k!` orderings.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [91, 4, 64, 78],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "equal on the 6th of 6 orderings" },
          ],
        },
      ],
    },
    {
      id: "greedy-first-element-map",
      name: "Greedy consume with a start map",
      tagline: "Key each piece by its first value, then walk arr and swallow the matching piece.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "start = {piece[0]: piece for piece in pieces}",
        "i = 0",
        "while i < len(arr):",
        "    piece = start.get(arr[i])",
        "    if piece is None: return False",
        "    for value in piece:",
        "        if value != arr[i]: return False",
        "        i += 1",
        "return True",
      ],
      code: `def can_form_array(arr, pieces):
    start = {piece[0]: piece for piece in pieces}
    i = 0
    while i < len(arr):
        piece = start.get(arr[i])
        if piece is None:
            return False
        for value in piece:
            if arr[i] != value:
                return False
            i += 1
    return True`,
      steps: [
        {
          title: "Index pieces by first value",
          body:
            "In any valid concatenation a piece begins exactly where its first value sits in `arr`, and values are distinct, so that position is unambiguous. Build `start`: first value → piece.\n\n`78 → [78]`, `4 → [4, 64]`, `91 → [91]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [91, 4, 64, 78] },
            {
              kind: "hash",
              label: "start",
              entries: [
                { key: "78", value: "[78]" },
                { key: "4", value: "[4, 64]" },
                { key: "91", value: "[91]" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · look up arr[0] = 91",
          body:
            "Walk `arr` from the left with `i = 0`. The current value is `91`, so probe `start` for it - one dictionary lookup, no scanning of the pieces.\n\nIt returns the piece `[91]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [91, 4, 64, 78],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "start",
              entries: [
                { key: "78", value: "[78]" },
                { key: "4", value: "[4, 64]" },
                { key: "91", value: "[91]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "91 == arr[0] → advance i",
          body:
            "The piece's only value is `91`, and `arr[0]` is `91`: the check passes and `i` is bumped to 1.\n\nA failed check here would return `False` immediately.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [91, 4, 64, 78],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "piece[0]", value: "91" },
                { name: "arr[0]", value: "91" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · look up arr[1] = 4",
          body:
            "`i` now points at `4`. The map has `4 → [4, 64]`, a piece with two values - both must match the next two cells of `arr`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [91, 4, 64, 78],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "start",
              entries: [
                { key: "78", value: "[78]" },
                { key: "4", value: "[4, 64]", state: "active" },
                { key: "91", value: "[91]" },
              ],
            },
          ],
        },
        {
          title: "The piece matches: 4, 64",
          body:
            "The inner loop compares the piece with `arr` cell by cell: `4 == arr[1]`, then `64 == arr[2]`. Both pass, so `i` advances twice, to 3.\n\nThe window shows the two cells the piece just covered.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [91, 4, 64, 78],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "4 == arr[1]", value: "yes" },
                { name: "64 == arr[2]", value: "yes" },
                { name: "i", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · look up arr[3] = 78",
          body: "Last cell: `arr[3] = 78`, and `start[78] = [78]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [91, 4, 64, 78],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "start",
              entries: [
                { key: "78", value: "[78]", state: "active" },
                { key: "4", value: "[4, 64]" },
                { key: "91", value: "[91]" },
              ],
            },
          ],
        },
        {
          title: "78 matches → i = 4",
          body:
            "`78 == arr[3]`, so `i` becomes 4. Now `i == len(arr)`, the while condition fails, and the whole array has been consumed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [91, 4, 64, 78],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "78 == arr[3]", value: "yes" },
                { name: "i", value: "4 = len(arr)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every value of `arr` was matched by a piece in order, so the answer is `True`.\n\nThe walk touched each element once: `O(n)` time.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "arr fully consumed · O(n)" }],
        },
      ],
    },
    {
      id: "index-map-block-check",
      name: "Index map + block check",
      tagline: "Map every value to its index in arr, then verify each piece occupies one consecutive block.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "pos = {value: index for index, value in enumerate(arr)}",
        "used = 0",
        "for piece in pieces:",
        "    start = pos.get(piece[0])",
        "    if start is None: return False",
        "    for offset, value in enumerate(piece):",
        "        if pos.get(value) != start + offset: return False",
        "    used += len(piece)",
        "return used == len(arr)",
      ],
      code: `def can_form_array(arr, pieces):
    pos = {value: i for i, value in enumerate(arr)}
    used = 0
    for piece in pieces:
        start = pos.get(piece[0])
        if start is None:
            return False
        for offset, value in enumerate(piece):
            if pos.get(value) != start + offset:
                return False
        used += len(piece)
    return used == len(arr)`,
      steps: [
        {
          title: "Map every value to its index",
          body:
            "Build `pos`: each value of `arr` → the index where it lives. Because values are distinct this is a clean one-to-one map.\n\nIt lets us jump straight to the block of `arr` that a piece must occupy.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [91, 4, 64, 78], caption: "index: 0 · 1 · 2 · 3" },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "91", value: "0" },
                { key: "4", value: "1" },
                { key: "64", value: "2" },
                { key: "78", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Piece [78]: start = pos[78] = 3",
          body:
            "For each piece, its first value decides where the block must begin. `pos[78]` is 3, so `[78]` has to sit at index 3.\n\n`start` is that anchor; every offset is checked relative to it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "pieces", values: ["[78]", "[4, 64]", "[91]"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "91", value: "0" },
                { key: "4", value: "1" },
                { key: "64", value: "2" },
                { key: "78", value: "3", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "start", value: "3", state: "active" }] },
          ],
        },
        {
          title: "offset 0: 3 + 0 = 3 = pos[78] ✓",
          body:
            "The expected index is `start + offset = 3 + 0 = 3`, and the actual index of `78` is also 3. Match.\n\nHad they differed, the piece would not be a contiguous block and we would return `False`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "arr", values: [91, 4, 64, 78], states: { 3: "found" } },
            { kind: "calc", label: "expected index", left: "3", op: "+", right: "0", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "pos[78]", value: "3" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Piece [4, 64]: start = pos[4] = 1",
          body:
            "The next piece has two values, so its block must cover two consecutive cells. `pos[4] = 1` says it must start at index 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "pieces", values: ["[78]", "[4, 64]", "[91]"], states: { 0: "found", 1: "active" } },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "91", value: "0" },
                { key: "4", value: "1", state: "active" },
                { key: "64", value: "2" },
                { key: "78", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "start", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Check both offsets of [4, 64]",
          body:
            "offset 0: `1 + 0 = 1` and `pos[4] = 1` ✓. offset 1: `1 + 1 = 2` and `pos[64] = 2` ✓.\n\nBoth cells are consecutive in `arr`, exactly as the piece requires.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [91, 4, 64, 78],
              states: { 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "offset 0", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", label: "offset 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Piece [91]: 0 + 0 = 0 = pos[91] ✓",
          body:
            "For `[91]`: `start = pos[91] = 0`, and offset 0 gives `0 + 0 = 0` - again the real index. Every piece is anchored where it belongs.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [91, 4, 64, 78],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "pos[91]", value: "0" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "used = 1 + 2 + 1 = 4 → return True",
          body:
            "The blocks are contiguous, so they cannot overlap - a position holds exactly one value. And `used` counts everything they placed: `1 + 2 + 1 = 4 = len(arr)`.\n\nTogether with the block checks, that proves `arr` is exactly the concatenation of the pieces.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "used", value: "4" },
                { name: "len(arr)", value: "4" },
                { name: "used == len(arr)", value: "True", state: "found" },
              ],
            },
            { kind: "calc", label: "used", left: "1 + 2", op: "+", right: "1", result: "4" },
            { kind: "answer", label: "return", value: "true", sub: "every piece is one contiguous block" },
          ],
        },
      ],
    },
  ],
};
