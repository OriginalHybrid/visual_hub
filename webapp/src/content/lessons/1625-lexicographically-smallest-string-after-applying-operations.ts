import type { Lesson } from "../../lib/types";

export const lexSmallestStringAfterOperations: Lesson = {
  question: 1625,
  statement:
    "You are given an even-length string `s` of digits and two integers `a` and `b`. You may repeat two operations any number of times: add `a` to every odd-indexed digit (wrapping past 9 back to 0), or rotate `s` right by `b` positions. Return the lexicographically smallest string you can obtain.",
  example: {
    input: 's = "5525", a = 9, b = 2',
    output: '"2050"',
    explanation:
      "Five adds turn the odd digits 5,5 into 0,0 (5 + 5·9 = 50 ≡ 0 mod 10) giving 5020; rotating right by 2 gives 2050.",
  },
  tags: ["String", "BFS", "Enumeration"],
  approaches: [
    {
      id: "bfs",
      name: "BFS over reachable strings",
      tagline: "Treat every reachable string as a graph node and expand add/rotate edges until nothing is left.",
      time: "O(n²) (at most 100n states)",
      space: "O(n²)",
      pseudocode: [
        "queue, seen, best = [s], {s}, s",
        "while queue is not empty:",
        "    curr = queue.pop(0)",
        "    added = shift every odd digit of curr by a (mod 10)",
        "    rotated = rotate curr right by b",
        "    for nxt in (added, rotated):",
        "        if nxt not in seen:",
        "            seen.add(nxt)",
        "            queue.append(nxt)",
        "            best = min(best, nxt)",
        "return best",
      ],
      code: `def find_lex_smallest(s, a, b):
    queue, seen, best = [s], {s}, s
    while queue:
        curr = queue.pop(0)
        added = "".join(str((int(c) + a) % 10) if i % 2 else c
                        for i, c in enumerate(curr))
        rotated = curr[b:] + curr[:b]
        for nxt in (added, rotated):
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
                best = min(best, nxt)
    return best`,
      steps: [
        {
          title: "Start: queue = [74]",
          body:
            "Every reachable string is a node in a graph, and from each node there are exactly two moves: `add` and `rotate`. BFS explores them level by level.\n\n`seen` stops us from expanding the same string twice, and `best` remembers the smallest string discovered so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", values: ["7", "4"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[74]" },
                { name: "best", value: "74" },
                { name: "seen", value: "{74}" },
              ],
            },
          ],
        },
        {
          title: "Add 5 to the odd digit",
          body:
            "`add` touches odd indices only - here index 1, holding 4. Compute `4 + 5 = 9`; nothing wraps because 9 is still a single digit.\n\nThe first child is **79**.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: ["7", "4"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "odd", index: 1 }],
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            { kind: "array", label: "added", values: ["7", "9"], chars: true, states: { 1: "found" } },
          ],
        },
        {
          title: "Rotate right by 1: 74 → 47",
          body:
            "`rotate` moves every digit `b = 1` slot to the right, wrapping the last digit around to the front.\n\nThe small labels under the second row show where each digit came from - the second child is **47**.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: ["7", "4"],
              chars: true,
              indexLabels: [0, 1],
            },
            {
              kind: "array",
              label: "rotated",
              values: ["4", "7"],
              chars: true,
              indexLabels: [1, 0],
              states: { 0: "found", 1: "found" },
              caption: "digit from index 1 wrapped to the front",
            },
          ],
        },
        {
          title: "Enqueue both, best = 47",
          body:
            "Neither 79 nor 47 has been seen, so both enter `seen` and the queue. `best` becomes the smallest of 74, 79 and 47 - which is **47**.\n\nThe queue is FIFO, so 79 (discovered first) will be expanded first.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "74", value: "visited", state: "muted" },
                { key: "79", value: "visited", state: "new" },
                { key: "47", value: "visited", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "79 → 47" },
                { name: "best", value: "47", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 79",
          body:
            "Expand 79: `add` gives `9 + 5 = 14 → 4`, so **74** - already seen, nothing new. `rotate` gives **97**, which is new.\n\n`best` stays 47: the only new string is 97, and 97 > 47.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: ["7", "9"],
              chars: true,
              states: { 1: "active" },
            },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "5",
              result: "4",
              verdictText: "9 + 5 = 14 → wraps to 4",
            },
            {
              kind: "array",
              label: "rotated (new)",
              values: ["9", "7"],
              chars: true,
              indexLabels: [1, 0],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "74", value: "already there", state: "found" },
                { key: "79", value: "expanding", state: "active" },
                { key: "47", value: "in queue", state: "muted" },
                { key: "97", value: "new", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "47 → 97" }, { name: "best", value: "47" }] },
          ],
        },
        {
          title: "Pop 47",
          body:
            "`add` on 47: `7 + 5 = 12 → 2`, giving **42** - new. `rotate` gives **74** - already seen.\n\nNow `best` improves: 42 < 47.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: ["4", "7"],
              chars: true,
              states: { 1: "active" },
            },
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "5",
              result: "2",
              verdictText: "7 + 5 = 12 → wraps to 2",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "74", value: "seen", state: "muted" },
                { key: "79", value: "seen", state: "muted" },
                { key: "47", value: "expanding", state: "active" },
                { key: "97", value: "in queue", state: "muted" },
                { key: "42", value: "new", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "97 → 42" },
                { name: "best", value: "42", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 97",
          body:
            "`add`: `7 + 5 = 12 → 2` gives **92**, new. `rotate` gives **79**, already seen.\n\n`best` stays 42 - 92 is larger.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: ["9", "7"],
              chars: true,
              states: { 1: "active" },
            },
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "5",
              result: "2",
              verdictText: "7 + 5 = 12 → wraps to 2",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "74", value: "seen", state: "muted" },
                { key: "79", value: "seen", state: "muted" },
                { key: "47", value: "seen", state: "muted" },
                { key: "97", value: "expanding", state: "active" },
                { key: "42", value: "in queue", state: "muted" },
                { key: "92", value: "new", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "42 → 92" }, { name: "best", value: "42" }] },
          ],
        },
        {
          title: "Pop 42",
          body:
            "`add` gives **47** (seen). `rotate` gives **24** - new, and 24 < 42, so `best` drops to **24**.\n\nFrom here the frontier only shrinks.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: ["4", "2"],
              chars: true,
              states: { 1: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7" },
            {
              kind: "array",
              label: "rotated (new)",
              values: ["2", "4"],
              chars: true,
              indexLabels: [1, 0],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "74", value: "seen", state: "muted" },
                { key: "79", value: "seen", state: "muted" },
                { key: "47", value: "seen", state: "muted" },
                { key: "97", value: "seen", state: "muted" },
                { key: "42", value: "expanding", state: "active" },
                { key: "92", value: "in queue", state: "muted" },
                { key: "24", value: "new", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "92 → 24" },
                { name: "best", value: "24", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 92",
          body:
            "`add`: `2 + 5 = 7` gives **97** (seen). `rotate` gives **29** - new.\n\n`best` stays 24.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: ["9", "2"],
              chars: true,
              states: { 1: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7" },
            {
              kind: "array",
              label: "rotated (new)",
              values: ["2", "9"],
              chars: true,
              indexLabels: [1, 0],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "74", value: "seen", state: "muted" },
                { key: "79", value: "seen", state: "muted" },
                { key: "47", value: "seen", state: "muted" },
                { key: "97", value: "seen", state: "muted" },
                { key: "42", value: "seen", state: "muted" },
                { key: "92", value: "expanding", state: "active" },
                { key: "24", value: "in queue", state: "muted" },
                { key: "29", value: "new", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "24 → 29" }, { name: "best", value: "24" }] },
          ],
        },
        {
          title: "The queue drains",
          body:
            "Pop 24: add gives 29 (just seen), rotate gives 42 (seen). Pop 29: add gives 24, rotate gives 92 - both seen too.\n\nThe queue is empty, so all **8** reachable strings have been visited.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "seen (all 8)",
              entries: [
                { key: "74", value: "visited", state: "muted" },
                { key: "79", value: "visited", state: "muted" },
                { key: "47", value: "visited", state: "muted" },
                { key: "97", value: "visited", state: "muted" },
                { key: "42", value: "visited", state: "muted" },
                { key: "92", value: "visited", state: "muted" },
                { key: "24", value: "visited", state: "muted" },
                { key: "29", value: "visited", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "(empty)" }, { name: "best", value: "24" }] },
          ],
        },
        {
          title: "Return the smallest: 24",
          body:
            "`best` only shrank during the exploration, so 24 is the lexicographically smallest reachable string.\n\nThe state space is bounded (at most 100n strings), which makes BFS both correct and fast enough for n ≤ 100.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "24", sub: "smallest of all 8 reachable strings" }],
        },
      ],
    },
    {
      id: "enumerate-phases",
      name: "Enumerate add-counts × rotations",
      tagline: "The add operation cycles every 10 turns and rotation cycles every n turns - just try every combination.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(s), best = s",
        "even_range = 0..9 if b is odd else [0]",
        "for t_odd in 0..9:",
        "    for t_even in even_range:",
        "        base = [shift s[i] by (t_odd if i odd else t_even) * a]",
        "        for r in 0..n-1:",
        "            k = (r * b) mod n",
        "            best = min(best, rotate base left by k)",
        "return best",
      ],
      code: `def find_lex_smallest(s, a, b):
    n = len(s)
    best = s
    even_range = range(10) if b % 2 else [0]
    for t_odd in range(10):
        for t_even in even_range:
            base = [str((int(s[i]) + (t_odd if i % 2 else t_even) * a) % 10)
                    for i in range(n)]
            for r in range(n):
                k = (r * b) % n
                best = min(best, "".join(base[k:] + base[:k]))
    return best`,
      steps: [
        {
          title: "Only odd indices can change",
          body:
            "Every `add` touches odd indices only. Rotation shifts positions by `b = 2` - an even amount - so a digit never changes parity. Indices 1 and 3 are the only cells that can ever be modified.\n\nThat is why `even_range` is just `[0]` here. If `b` were odd, one rotation would swap parity and even indices would become reachable too.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "5", "2", "5"],
              chars: true,
              states: { 1: "active", 3: "active" },
              caption: "odd indices are the only ones add can touch",
            },
          ],
        },
        {
          title: "Rotation has a short cycle",
          body:
            "Rotating right by 2 twice returns to the start: 5525 → 2555 → 5525. Only `n / gcd(n, b) = 2` distinct rotations exist, and the loop over `r` visits exactly those.\n\nThe labels under the second row show each digit came from two indices earlier.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "r = 0", values: ["5", "5", "2", "5"], chars: true },
            {
              kind: "array",
              label: "r = 1 (right by 2)",
              values: ["2", "5", "5", "5"],
              chars: true,
              indexLabels: [2, 3, 0, 1],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Add cycle on the odd digits",
          body:
            "Each add turns an odd digit `d` into `(d + 9) mod 10`, which is `d − 1` wrapping from 0 to 9. After five adds the 5s reach 0: `5 + 5·9 = 50 ≡ 0 (mod 10)`.\n\nTrying `t_odd = 0..9` therefore covers every possible state of the odd digits.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "(5 + 5×9)",
              op: "mod",
              right: "10",
              result: "0",
              verdict: "match",
              verdictText: "t_odd = 5 makes 5 → 0",
            },
            {
              kind: "hash",
              label: "odd digit after t adds",
              entries: [
                { key: "t = 0", value: "5", state: "muted" },
                { key: "t = 1", value: "4", state: "muted" },
                { key: "t = 2", value: "3", state: "muted" },
                { key: "t = 3", value: "2", state: "muted" },
                { key: "t = 4", value: "1", state: "muted" },
                { key: "t = 5", value: "0", state: "found" },
                { key: "t = 6", value: "9", state: "muted" },
                { key: "t = 7", value: "8", state: "muted" },
                { key: "t = 8", value: "7", state: "muted" },
                { key: "t = 9", value: "6", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Build the base at t_odd = 5",
          body:
            "Keep the even digits as they are (`t_even = 0`) and shift the odd digits five times: both 5s become 0.\n\nThe base string is **5020**.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "base",
              values: ["5", "0", "2", "0"],
              chars: true,
              states: { 1: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "t_odd", value: "5" },
                { name: "t_even", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Rotate the base: k = (1 × 2) mod 4",
          body:
            "For `r = 1` the cut point is `k = (r · b) mod n = 2`. Rotating left by 2 moves the last two digits to the front: 5020 → 2050.\n\nThat is the smallest string seen so far.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1×2", op: "mod", right: "4", result: "2" },
            { kind: "array", label: "r = 0", values: ["5", "0", "2", "0"], chars: true },
            {
              kind: "array",
              label: "r = 1",
              values: ["2", "0", "5", "0"],
              chars: true,
              indexLabels: [2, 3, 0, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "rotated left by k = 2",
            },
          ],
        },
        {
          title: "Compare all t values",
          body:
            "Taking the best rotation for every add-count gives 2555, 2454, 2353, 2252, 2151, 2050, 2959, 2858, 2757, 2656.\n\n**2050** wins - its second digit 0 beats everything else.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "min rotation per t_odd",
              entries: [
                { key: "0", value: "2555", state: "muted" },
                { key: "1", value: "2454", state: "muted" },
                { key: "2", value: "2353", state: "muted" },
                { key: "3", value: "2252", state: "muted" },
                { key: "4", value: "2151", state: "muted" },
                { key: "5", value: "2050", state: "found" },
                { key: "6", value: "2959", state: "muted" },
                { key: "7", value: "2858", state: "muted" },
                { key: "8", value: "2757", state: "muted" },
                { key: "9", value: "2656", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2050", state: "found" }] },
          ],
        },
        {
          title: "Return 2050",
          body:
            "All 10 add-counts × 2 rotations were tried (20 candidates), and the minimum is 2050.\n\nThe same loops stay correct for odd `b`: then `t_even` also runs 0..9 and covers the parity swap.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "2050", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
