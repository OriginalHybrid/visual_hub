import type { Lesson } from "../../lib/types";

export const minimumSwapsToMakeStringsEqual: Lesson = {
  question: 1247,
  statement:
    "You are given two strings `s1` and `s2` of equal length, made only of `'x'` and `'y'`. In one swap you may exchange any character of `s1` with any character of `s2`. Return the minimum number of swaps needed to make the two strings equal, or `-1` if that is impossible.",
  example: {
    input: 's1 = "xx", s2 = "yy"',
    output: "1",
    explanation: 'Swap s1[0] with s2[1]: both strings become "yx".',
  },
  tags: ["String", "Greedy", "Counting"],
  approaches: [
    {
      id: "bfs-over-swaps",
      name: "BFS over string pairs",
      tagline: "Treat every pair of strings as a node and every swap as an edge, then search for the shortest path to an equal pair.",
      time: "Exponential",
      space: "Exponential",
      pseudocode: [
        "queue = [(s1, s2, 0)]; seen = {(s1, s2)}",
        "while queue:",
        "    a, b, dist = pop left",
        "    if a == b: return dist",
        "    for i in 0..n-1:",
        "        for j in 0..n-1:",
        "            na, nb = swap a[i] with b[j]",
        "            if (na, nb) not in seen:",
        "                seen.add((na, nb)); push (na, nb, dist+1)",
        "return -1",
      ],
      code: `from collections import deque

def min_swaps(s1, s2):
    queue = deque([(s1, s2, 0)])
    seen = {(s1, s2)}
    while queue:
        a, b, dist = queue.popleft()
        if a == b:
            return dist
        for i in range(len(a)):
            for j in range(len(a)):
                na = a[:i] + b[j] + a[i + 1:]
                nb = b[:j] + a[i] + b[j + 1:]
                if (na, nb) not in seen:
                    seen.add((na, nb))
                    queue.append((na, nb, dist + 1))
    return -1`,
      steps: [
        {
          title: "Queue one pair, distance 0",
          body:
            "A swap turns `(s1, s2)` into another pair of strings, so the whole problem is a shortest-path search: nodes are string pairs, edges are single swaps.\n\nBFS starts from the input pair at distance 0 - the first time an equal pair is popped, its distance is the minimum.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s1", chars: true, values: ["x", "x"] },
            { kind: "array", label: "s2", chars: true, values: ["y", "y"] },
            { kind: "vars", items: [{ name: "dist", value: "0" }, { name: "queue", value: "[(xx, yy)]" }] },
          ],
        },
        {
          title: "Pop (xx, yy): compare",
          body:
            "Take the only state in the queue and test `a == b` before expanding it: `xx` vs `yy` - not equal yet.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["x", "x"], states: { 0: "compare", 1: "compare" } },
            { kind: "array", label: "b", chars: true, values: ["y", "y"], states: { 0: "compare", 1: "compare" } },
            { kind: "calc", left: "xx", op: "==", right: "yy", result: "False" },
          ],
        },
        {
          title: "Swap s1[0] with s2[0]",
          body:
            "Try the first swap: exchange `a[0] = x` with `b[0] = y`. The pair becomes `(yx, xy)` - still unequal, so it is pushed at distance 1.\n\nThe loops will try every `(i, j)`, including no-op swaps of equal characters; `seen` filters duplicates.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["y", "x"], states: { 0: "active" } },
            { kind: "array", label: "b", chars: true, values: ["x", "y"], states: { 0: "active" } },
            { kind: "calc", left: "yx", op: "==", right: "xy", result: "False" },
            { kind: "vars", items: [{ name: "pushed", value: "(yx, xy)" }, { name: "dist", value: "1" }] },
          ],
        },
        {
          title: "Swap s1[0] with s2[1]",
          body:
            "Next swap: `a[0] = x` with `b[1] = y` → `(yx, yx)`. This pair is equal, but BFS does not stop at creation - it stops when the pair is popped.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["y", "x"], states: { 0: "active" } },
            { kind: "array", label: "b", chars: true, values: ["y", "x"], states: { 1: "active" } },
            { kind: "calc", left: "yx", op: "==", right: "yx", result: "True", verdict: "match", verdictText: "equal - but only when popped" },
          ],
        },
        {
          title: "Four neighbours at distance 1",
          body:
            "All four swaps from `(xx, yy)` are now queued: `(yx, xy)`, `(yx, yx)`, `(xy, xy)` and `(xy, yx)`. Equal states may hide inside, but only popping guarantees the shortest distance.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              label: "queue (all at dist 1)",
              items: [
                { name: "(yx, xy)", value: "1" },
                { name: "(yx, yx)", value: "1" },
                { name: "(xy, xy)", value: "1" },
                { name: "(xy, yx)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop (yx, xy): still unequal",
          body:
            "The first state in the queue is `(yx, xy)`: compare - not equal - so it would generate distance-2 states.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["y", "x"], states: { 0: "compare", 1: "out" } },
            { kind: "array", label: "b", chars: true, values: ["x", "y"], states: { 0: "out", 1: "compare" } },
            { kind: "calc", left: "yx", op: "==", right: "xy", result: "False" },
          ],
        },
        {
          title: "Pop (yx, yx): equal → return 1",
          body:
            "The next state is already equal, and BFS pops in increasing distance order, so 1 is provably minimal.\n\nThe search space grows exponentially, and it ignores the structure of the strings entirely - the next approaches exploit that every character is only x or y.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["y", "x"], states: { 0: "found", 1: "found" } },
            { kind: "array", label: "b", chars: true, values: ["y", "x"], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "1", sub: "the equal pair was at distance 1" },
          ],
        },
      ],
    },
    {
      id: "greedy-pairing",
      name: "Greedy pairing of mismatches",
      tagline: "Actually perform the swaps: pair equal-type mismatches for one swap each, flip the odd leftover.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "a, b = lists of s1, s2",
        "swaps = 0",
        "while a != b:",
        "    mism = indices where a[k] != b[k]",
        "    i = mism[0]",
        "    same = partner j with a[j] == a[i]",
        "    if same exists:                 # same mismatch type",
        "        swap a[i] with b[same]      # fixes both positions",
        "        swaps += 1",
        "    elif at least 2 mismatches:     # opposite types",
        "        swap a[i] with b[i]         # flip one position",
        "        swaps += 1",
        "    else:",
        "        return -1",
        "return swaps",
      ],
      code: `def min_swaps(s1, s2):
    a, b = list(s1), list(s2)
    swaps = 0
    while a != b:
        mism = [k for k in range(len(a)) if a[k] != b[k]]
        i = mism[0]
        same = [j for j in mism[1:] if a[j] == a[i]]
        if same:
            a[i], b[same[0]] = b[same[0]], a[i]
            swaps += 1
        elif len(mism) >= 2:
            a[i], b[i] = b[i], a[i]
            swaps += 1
        else:
            return -1
    return swaps`,
      steps: [
        {
          title: "Work on the strings directly",
          body:
            "Instead of searching over states, simulate swaps on copies of the strings: repeatedly find the mismatched positions and repair two of them at a time.\n\nAt the start `a = [x, x]`, `b = [y, y]` and `swaps = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["x", "x"] },
            { kind: "array", label: "b", chars: true, values: ["y", "y"] },
            { kind: "vars", items: [{ name: "swaps", value: "0" }] },
          ],
        },
        {
          title: "Collect the mismatched indices",
          body:
            "While `a != b`, first list where they differ: position 0 (`x` vs `y`) and position 1 (`x` vs `y`), so `mism = [0, 1]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["x", "x"], states: { 0: "compare", 1: "compare" } },
            { kind: "array", label: "b", chars: true, values: ["y", "y"], states: { 0: "compare", 1: "compare" } },
            { kind: "vars", items: [{ name: "mism", value: "[0, 1]" }] },
          ],
        },
        {
          title: "Take the first: i = 0",
          body: "Fix the leftmost mismatch first: `i = mism[0] = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["x", "x"], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "b", chars: true, values: ["y", "y"], states: { 0: "compare" } },
          ],
        },
        {
          title: "Same-type partner? x == x",
          body:
            "Search the other mismatches for one with the same type, i.e. `a[j] == a[i]`: `a[1] = x` equals `a[0] = x`, so `same = [1]`.\n\nTwo same-type mismatches are fixed together by a single swap.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["x", "x"], states: { 0: "active", 1: "compare" }, pointers: [{ name: "i", index: 0 }, { name: "j", index: 1 }] },
            { kind: "calc", left: "a[1]", op: "==", right: "a[0]", result: "True", verdict: "match", verdictText: "x == x - pair them" },
          ],
        },
        {
          title: "Swap a[0] with b[1]",
          body:
            "Exchange `a[0] = x` with `b[1] = y`: `a` becomes `[y, x]` and `b` becomes `[y, x]`. Position 0 now has y = y and position 1 has x = x.\n\nOne swap repaired two mismatches: `swaps = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "a", chars: true, values: ["y", "x"], states: { 0: "found", 1: "found" } },
            { kind: "array", label: "b", chars: true, values: ["y", "x"], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "swaps", value: "1", state: "new" }] },
          ],
        },
        {
          title: "a == b → return 1",
          body:
            "The while condition `a != b` is now false, so the loop ends and returns `swaps = 1`.\n\nThe mixed case is the reason for the second branch: with `a = xy`, `b = yx` there is no same-type partner, so one position is flipped first (1 swap); both are then same-type and one more swap finishes - 2 swaps in total. A lone mismatch can never be repaired → -1.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "a", op: "==", right: "b", result: "True", verdict: "match", verdictText: "loop ends" },
            { kind: "answer", label: "return", value: "1", sub: "one same-type mismatch pair" },
          ],
        },
      ],
    },
    {
      id: "count-mismatch-pairs",
      name: "Count mismatched pairs",
      tagline: "Classify every mismatch once, then read the answer straight off the two counters.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "x1 = y1 = 0",
        "for a, b in zip(s1, s2):",
        "    if a == b: continue",
        "    if a == 'x': x1 += 1",
        "    else: y1 += 1",
        "if x1 % 2 != y1 % 2: return -1",
        "return x1 // 2 + y1 // 2 + x1 % 2 + y1 % 2",
      ],
      code: `def min_swaps(s1, s2):
    x1 = y1 = 0
    for a, b in zip(s1, s2):
        if a == b:
            continue
        if a == "x":
            x1 += 1
        else:
            y1 += 1
    if x1 % 2 != y1 % 2:
        return -1
    return x1 // 2 + y1 // 2 + x1 % 2 + y1 % 2`,
      steps: [
        {
          title: "Count mismatches by type",
          body:
            "A position where `s1[i] != s2[i]` is a mismatch of type `xy` (s1 has x, s2 has y) or `yx`. Two counters, `x1` and `y1`, are enough - positions that already match are skipped.\n\nBoth counters start at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s1", chars: true, values: ["x", "x"] },
            { kind: "array", label: "s2", chars: true, values: ["y", "y"] },
            { kind: "vars", items: [{ name: "x1", value: "0" }, { name: "y1", value: "0" }] },
          ],
        },
        {
          title: "Position 0: x vs y → x1 = 1",
          body:
            "Compare `s1[0] = x` with `s2[0] = y`: they differ, and `s1[0]` is x, so `x1 += 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s1", chars: true, values: ["x", "x"], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "s2", chars: true, values: ["y", "y"], states: { 0: "compare" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "x", op: "==", right: "y", result: "False" },
            { kind: "vars", items: [{ name: "x1", value: "1", state: "new" }, { name: "y1", value: "0" }] },
          ],
        },
        {
          title: "Position 1: x vs y → x1 = 2",
          body:
            "Same at position 1: mismatch, and `s1[1] = x`, so `x1` becomes 2 while `y1` stays 0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s1", chars: true, values: ["x", "x"], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "s2", chars: true, values: ["y", "y"], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "vars", items: [{ name: "x1", value: "2", state: "new" }, { name: "y1", value: "0" }] },
          ],
        },
        {
          title: "Parity check: both even → possible",
          body:
            "Each swap touches exactly two mismatches, so their total must be even - equivalently `x1 % 2 == y1 % 2`. Here `2 % 2 = 0` and `0 % 2 = 0`: equal, keep going.\n\nIf they differed (for example `x1 = 1, y1 = 0`) the strings could never be made equal and the code returns -1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "x1 % 2", op: "==", right: "y1 % 2", result: "True", verdict: "match", verdictText: "0 == 0 - possible" },
            { kind: "vars", items: [{ name: "x1", value: "2" }, { name: "y1", value: "0" }] },
          ],
        },
        {
          title: "Pair two xy mismatches: 1 swap",
          body:
            "Every two xy mismatches are fixed by a single swap (swap `s1[i]` with `s2[j]`), so the first term is `x1 // 2 = 2 // 2 = 1`.\n\nHere that is the whole job: swapping `s1[0]` with `s2[1]` turns both strings into `yx`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s1", chars: true, values: ["y", "x"], states: { 0: "found", 1: "found" } },
            { kind: "array", label: "s2", chars: true, values: ["y", "x"], states: { 0: "found", 1: "found" } },
            { kind: "vars", label: "first term", items: [{ name: "x1 // 2", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Remaining terms: 0 + 0",
          body:
            "`y1 // 2 = 0 // 2 = 0` handles pairs of yx mismatches, and `x1 % 2 + y1 % 2 = 0 + 0 = 0` handles a leftover xy + yx pair - such a mixed pair costs two swaps because the first swap only flips one position into the other type.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              label: "the other terms",
              items: [
                { name: "y1 // 2", value: "0" },
                { name: "x1 % 2 + y1 % 2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Total: 1 + 0 + 0 + 0 = 1",
          body:
            "Sum the four terms: `x1 // 2 + y1 // 2 + x1 % 2 + y1 % 2 = 1 + 0 + 0 + 0 = 1`.\n\nOne pass over the strings with two counters → O(n) time and O(1) space. The same formula on `xy` / `yx` gives `0 + 0 + 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "answer", left: "swaps", op: "=", right: "1 + 0 + 0 + 0", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
