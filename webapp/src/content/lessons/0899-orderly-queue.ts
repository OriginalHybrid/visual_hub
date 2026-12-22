import type { Lesson } from "../../lib/types";

export const orderlyQueue: Lesson = {
  question: 899,
  statement:
    "You are given a string `s` and an integer `k`. In one move you may take any one of the first `k` characters of `s` and append it at the end of the string. Return the lexicographically smallest string you can get after any number of moves.",
  example: {
    input: 's = "cba", k = 1',
    output: '"acb"',
    explanation:
      'With k = 1 only rotations are reachable: "cba" → "bac" → "acb". With k = 2 every arrangement is reachable, so the answer would be "abc".',
  },
  tags: ["String", "Sorting", "Math"],
  approaches: [
    {
      id: "explore-all",
      name: "Explore every reachable string",
      tagline: "BFS over moves: generate every string you can reach and keep the smallest.",
      time: "O(n! · n)",
      space: "O(n! · n)",
      pseudocode: [
        "seen = {s}",
        "frontier = [s]",
        "while frontier:",
        "    next_frontier = []",
        "    for cur in frontier:",
        "        for i in range(min(k, len(cur))):",
        "            nxt = cur[:i] + cur[i+1:] + cur[i]",
        "            if nxt not in seen:",
        "                seen.add(nxt)",
        "                next_frontier.append(nxt)",
        "    frontier = next_frontier",
        "return min(seen)",
      ],
      code: `def orderly_queue(s, k):
    seen = {s}
    frontier = [s]
    while frontier:
        next_frontier = []
        for cur in frontier:
            for i in range(min(k, len(cur))):
                nxt = cur[:i] + cur[i + 1:] + cur[i]
                if nxt not in seen:
                    seen.add(nxt)
                    next_frontier.append(nxt)
        frontier = next_frontier
    return min(seen)`,
      steps: [
        {
          title: "Every reachable string is a node",
          body:
            "A move takes one of the first `k` characters and appends it at the end. Instead of guessing, explore: start from `s`, generate every move, and keep only strings never seen before.\n\nWe trace the example with `k = 2`, so both of the first two characters can move.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a"],
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "cba", value: "start", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "frontier", value: '["cba"]' },
              ],
            },
          ],
        },
        {
          title: 'Move index 0: "cba" → "bac"',
          body:
            'For `cur = "cba"` and `i = 0`: remove `c` and append it: `"ba" + "c" = "bac"`.\n\nIt is not in `seen` yet, so it will join the next frontier.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["c", "b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nxt",
              chars: true,
              values: ["b", "a", "c"],
              caption: "cur[:0] + cur[1:] + cur[0]",
            },
          ],
        },
        {
          title: 'Move index 1: "cba" → "cab"',
          body:
            'With `i = 1` the second character moves instead: `"c" + "a" + "b" = "cab"`.\n\nAgain a string we have not seen.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["c", "b", "a"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nxt",
              chars: true,
              values: ["c", "a", "b"],
              caption: "cur[:1] + cur[2:] + cur[1]",
            },
          ],
        },
        {
          title: "Two new strings enter seen",
          body:
            "`bac` and `cab` are added to `seen` and become the next frontier.\n\nRound 0 is done: 3 strings known.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "cba", value: "round 0" },
                { key: "bac", value: "round 1", state: "new" },
                { key: "cab", value: "round 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "frontier", value: '["bac", "cab"]' }] },
          ],
        },
        {
          title: 'Round 2: "bac" spawns two',
          body:
            'From `bac`: `i = 0` gives `acb`, `i = 1` gives `bca`. Both are new.\n\nNotice how fast the space grows - every string can branch up to `k` ways.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["b", "a", "c"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "nxt from i = 0 (bca from i = 1)",
              chars: true,
              values: ["a", "c", "b"],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "cba", value: "round 0" },
                { key: "bac", value: "round 1" },
                { key: "cab", value: "round 1" },
                { key: "acb", value: "round 2", state: "new" },
                { key: "bca", value: "round 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'From "cab": abc, and a repeat',
          body:
            '`i = 0` gives `abc` - the sorted string! `i = 1` gives `cba`, which is already in `seen`, so it is ignored.\n\nAll 6 arrangements of `cba` are now reachable.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["c", "a", "b"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "cba", value: "round 0" },
                { key: "bac", value: "round 1" },
                { key: "cab", value: "round 1" },
                { key: "acb", value: "round 2" },
                { key: "bca", value: "round 2" },
                { key: "abc", value: "round 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 3: no new strings",
          body:
            "From `acb`, `bca` and `abc` every move lands back inside `seen`. The next frontier is empty, so the while loop stops.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "cba", value: "round 0" },
                { key: "bac", value: "round 1" },
                { key: "cab", value: "round 1" },
                { key: "acb", value: "round 2" },
                { key: "bca", value: "round 2" },
                { key: "abc", value: "round 2" },
              ],
            },
            { kind: "vars", items: [{ name: "frontier", value: "[]" }] },
          ],
        },
        {
          title: "Return min(seen) = abc",
          body:
            "The smallest string ever reached is `abc`.\n\nExhaustive search is correct for any `k`, but the number of reachable strings explodes - the next approach uses structure instead.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "seen (6 strings)",
              entries: [
                { key: "abc", value: "min", state: "found" },
                { key: "acb", value: "reachable" },
                { key: "bac", value: "reachable" },
                { key: "bca", value: "reachable" },
                { key: "cab", value: "reachable" },
                { key: "cba", value: "start" },
              ],
            },
            { kind: "answer", label: "return", value: '"abc"', sub: "k = 2 · every arrangement reachable" },
          ],
        },
      ],
    },
    {
      id: "rotate-or-sort",
      name: "Rotate, or sort",
      tagline: "k = 1 can only rotate, so compare the n rotations; k ≥ 2 can reach any order, so sort.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "if k == 1:",
        "    best = s",
        "    for i in range(1, n):",
        "        rot = s[i:] + s[:i]",
        "        if rot < best:",
        "            best = rot",
        "    return best",
        'return "".join(sorted(s))',
      ],
      code: `def orderly_queue(s, k):
    if k == 1:
        best = s
        for i in range(1, len(s)):
            rot = s[i:] + s[:i]
            if rot < best:
                best = rot
        return best
    return "".join(sorted(s))`,
      steps: [
        {
          title: "k = 1 or k ≥ 2?",
          body:
            "With `k = 1` the only legal move is “first character to the end” - a rotation. After `n` moves you are back where you started, so exactly the `n` rotations are reachable.\n\nWith `k ≥ 2` you can swap neighbouring characters, so every arrangement is reachable and the answer is simply the sorted string.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a"] },
            {
              kind: "array",
              label: "k ≥ 2 → sorted",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "k", value: "1 (traced)" }] },
          ],
        },
        {
          title: "best starts as s",
          body: 'For `k = 1` we compare rotations: start with `best = "cba"` and improve it one rotation at a time.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "best", chars: true, values: ["c", "b", "a"] },
            { kind: "vars", items: [{ name: "best", value: '"cba"' }] },
          ],
        },
        {
          title: 'i = 1: rotate to "bac"',
          body:
            '`s[1:] = "ba"` and `s[:1] = "c"`, so `rot = "ba" + "c" = "bac"`.\n\nThis is the string you get after one move.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a"],
              pointers: [{ name: "cut", index: 1 }],
              caption: "cut after index 1",
            },
            { kind: "array", label: "rot", chars: true, values: ["b", "a", "c"] },
            {
              kind: "vars",
              items: [
                { name: "s[1:]", value: '"ba"' },
                { name: "s[:1]", value: '"c"' },
              ],
            },
          ],
        },
        {
          title: "Compare bac vs cba",
          body:
            "Strings compare like words: at the first differing character, `b` vs `c` decides - `b < c`, so `bac` is smaller.\n\nThe comparison is computed first; the next step acts on it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "rot", chars: true, values: ["b", "a", "c"], states: { 0: "compare" } },
            { kind: "array", label: "best", chars: true, values: ["c", "b", "a"], states: { 0: "compare" } },
            {
              kind: "calc",
              left: '"bac"',
              op: "<",
              right: '"cba"',
              result: "True",
              verdict: "match",
              verdictText: "first difference: b < c",
            },
          ],
        },
        {
          title: "best = bac",
          body: "The rotation won, so `best` is updated. This is the only place the answer can change.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "best",
              chars: true,
              values: ["b", "a", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: '"bac"', state: "found" }] },
          ],
        },
        {
          title: 'i = 2: rotate to "acb"',
          body: '`s[2:] = "a"` and `s[:2] = "cb"`, so `rot = "a" + "cb" = "acb"`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a"],
              pointers: [{ name: "cut", index: 2 }],
              caption: "cut after index 2",
            },
            { kind: "array", label: "rot", chars: true, values: ["a", "c", "b"] },
            {
              kind: "vars",
              items: [
                { name: "s[2:]", value: '"a"' },
                { name: "s[:2]", value: '"cb"' },
              ],
            },
          ],
        },
        {
          title: "Compare acb vs bac",
          body: "First characters: `a` vs `b` → `a < b`, so `acb` wins immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "rot", chars: true, values: ["a", "c", "b"], states: { 0: "compare" } },
            { kind: "array", label: "best", chars: true, values: ["b", "a", "c"], states: { 0: "compare" } },
            {
              kind: "calc",
              left: '"acb"',
              op: "<",
              right: '"bac"',
              result: "True",
              verdict: "match",
              verdictText: "a < b at the first character",
            },
          ],
        },
        {
          title: "best = acb → return",
          body:
            'No rotation is left, so `best = "acb"` is the smallest. With `k ≥ 2` the same function would have returned `abc`.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "best",
              chars: true,
              values: ["a", "c", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"acb"', sub: 'k = 1 · k ≥ 2 would give "abc"' },
          ],
        },
      ],
    },
    {
      id: "minimal-representation",
      name: "Minimal representation",
      tagline: "Scan s + s with two candidate starts and skip whole blocks on the first mismatch.",
      time: "O(n) for k = 1 · O(n log n) for k > 1",
      space: "O(n)",
      pseudocode: [
        "if k > 1: return sorted(s)",
        "n, ss = len(s), s + s",
        "i, j, p = 0, 1, 0",
        "while p < n and i < n and j < n:",
        "    a, b = ss[i + p], ss[j + p]",
        "    if a == b:",
        "        p += 1",
        "        continue",
        "    if a > b:",
        "        i += p + 1",
        "    else:",
        "        j += p + 1",
        "    if i == j:",
        "        j += 1",
        "    p = 0",
        "start = min(i, j)",
        "return s[start:] + s[:start]",
      ],
      code: `def orderly_queue(s, k):
    if k > 1:
        return "".join(sorted(s))
    n, ss = len(s), s + s
    i, j, p = 0, 1, 0
    while p < n and i < n and j < n:
        a, b = ss[i + p], ss[j + p]
        if a == b:
            p += 1
            continue
        if a > b:
            i += p + 1
        else:
            j += p + 1
        if i == j:
            j += 1
        p = 0
    start = min(i, j)
    return s[start:] + s[:start]`,
      steps: [
        {
          title: "k > 1? Just sort",
          body:
            "With `k ≥ 2` you can swap two neighbours: move the second character to the end, then rotate until it sits in front of the first. Swaps generate every order, so the minimum is the sorted string.\n\nOnly `k = 1` (pure rotations) needs real work.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s (k ≥ 2)", chars: true, values: ["c", "b", "a"] },
            {
              kind: "array",
              label: "sorted",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "ss = s + s",
          body:
            'Every rotation of `s` is a length-`n` window of `ss = "cbacba"`: the rotation starting at `i` is `ss[i : i + n]`.\n\nSo finding the smallest rotation means finding the best start `i` in this doubled string - without ever building a rotation.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ss",
              chars: true,
              values: ["c", "b", "a", "c", "b", "a"],
              indexLabels: [0, 1, 2, 3, 4, 5],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "p", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare c vs b",
          body:
            "`i = 0` and `j = 1` are two candidate starts; `p = 0` characters have matched so far. Compare `ss[0]` with `ss[1]`: `c` vs `b`.\n\nNothing is discarded yet - first compute.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ss",
              chars: true,
              values: ["c", "b", "a", "c", "b", "a"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "c", op: ">", right: "b", result: "True" },
          ],
        },
        {
          title: "c > b → i jumps",
          body:
            "Start 0 begins with `c`, start 1 with `b`. For every offset `t` from 0 to `p`, the candidate `i + t` matches candidate `j + t` for `t` characters and is then smaller at `j + t` - so all of them lose at once: `i = i + p + 1 = 0 + 0 + 1 = 1`.\n\nOne comparison eliminated a whole family of starts.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ss",
              chars: true,
              values: ["c", "b", "a", "c", "b", "a"],
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0 + 0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "i", value: "1", state: "active" }, { name: "p", value: "0" }] },
          ],
        },
        {
          title: "i == j → bump j",
          body:
            "Now both candidates sit on index 1 - comparing a start with itself is useless. The code nudges `j` to `j + 1 = 2`.\n\nThis tie-breaking is the only bookkeeping the algorithm needs.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "ss",
              chars: true,
              values: ["c", "b", "a", "c", "b", "a"],
              states: { 0: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Compare b vs a",
          body: "Candidates 1 and 2: `ss[1] = b` against `ss[2] = a`, with `p = 0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ss",
              chars: true,
              values: ["c", "b", "a", "c", "b", "a"],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "b", op: ">", right: "a", result: "True" },
          ],
        },
        {
          title: "b > a → i = 2",
          body:
            "Same logic: `b` beats `a` at offset 0, so every start from 1 through `p` loses to the corresponding start after 2. `i = 1 + 0 + 1 = 2`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ss",
              chars: true,
              values: ["c", "b", "a", "c", "b", "a"],
              states: { 0: "out", 1: "out" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i == j → j = 3",
          body:
            "Tie again, so `j` becomes 3 - which equals `n`. The while loop stops because a start must be a valid index.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "ss",
              chars: true,
              values: ["c", "b", "a", "c", "b", "a"],
              states: { 0: "out", 1: "out" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j", value: "3" },
                { name: "j < n", value: "False" },
              ],
            },
          ],
        },
        {
          title: "start = min(i, j) = 2",
          body:
            'One of `i`, `j` is always a valid start: take `start = min(2, 3) = 2`.\n\nThe winning window is `ss[2 : 5] = "acb"`.',
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "ss",
              chars: true,
              values: ["c", "b", "a", "c", "b", "a"],
              window: { from: 2, to: 4 },
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "start", index: 2 }],
            },
          ],
        },
        {
          title: "Return acb",
          body:
            '`s[2:] + s[:2] = "a" + "cb" = "acb"`.\n\nEach comparison advances `i` or `j` by at least one, so the scan is O(n) - no rotation is ever built.',
          pseudoLine: 17,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a"],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"acb"', sub: "O(n) for k = 1 · O(n log n) for k ≥ 2" },
          ],
        },
      ],
    },
  ],
};
