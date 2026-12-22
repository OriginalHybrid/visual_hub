import type { Lesson } from "../../lib/types";

export const isTransformable: Lesson = {
  question: 1585,
  statement:
    "You are given two strings of digits, `s` and `t`. In one operation you may choose any non-empty substring of `s` and sort it in ascending order. Return `true` if `s` can be turned into `t` using any number of operations.",
  example: {
    input: 's = "84532", t = "34852"',
    output: "true",
    explanation:
      'Sort s[2:4] = "53" → 84352, then s[1:3] = "43" → 83452, then s[0:2] = "83" → 38452, then s[1:3] = "84" → 34852.',
  },
  tags: ["String", "Sorting", "Greedy"],
  approaches: [
    {
      id: "bfs-brute",
      name: "BFS over reachable strings",
      tagline: "The literal definition: try every substring sort and search until t appears.",
      time: "Exponential",
      space: "Exponential",
      pseudocode: [
        "if sorted(s) != sorted(t): return False",
        "seen = {s}; queue = [s]",
        "while queue:",
        "    cur = pop front",
        "    if cur == t: return True",
        "    for every window cur[i:j] with j - i >= 2:",
        "        nxt = cur with that window sorted",
        "        if nxt not in seen:",
        "            seen.add(nxt); queue.append(nxt)",
        "return False",
      ],
      code: `from collections import deque
def can_transform(s, t):
    if sorted(s) != sorted(t):
        return False
    seen = {s}
    queue = deque([s])
    while queue:
        cur = queue.popleft()
        if cur == t:
            return True
        for i in range(len(cur)):
            for j in range(i + 2, len(cur) + 1):
                nxt = cur[:i] + "".join(sorted(cur[i:j])) + cur[j:]
                if nxt not in seen:
                    seen.add(nxt)
                    queue.append(nxt)
    return False`,
      steps: [
        {
          title: "One operation = sort a window",
          body:
            "The only move is: pick a substring of `s` and sort it ascending. Brute force takes that definition literally - start from `s`, try every window, and search the resulting strings until `t` shows up.\n\nHere `s = 84532` and `t = 34852`. Both use the same five digits, which is a good sign but not a guarantee.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["8", "4", "5", "3", "2"],
              chars: true,
            },
            {
              kind: "array",
              label: "t",
              values: ["3", "4", "8", "5", "2"],
              chars: true,
            },
          ],
        },
        {
          title: "Cheap filter: counts must match",
          body:
            "Sorting a window never creates or destroys a digit - it only reorders. So if `sorted(s) != sorted(t)`, the answer is immediately False.\n\nBoth strings are a permutation of 2, 3, 4, 5, 8, so the filter passes and the search begins.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "digit counts (same in s and t)",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "sorted(s)",
              op: "==",
              right: "sorted(t)",
              result: "True",
              verdict: "match",
              verdictText: "same multiset → keep searching",
            },
          ],
        },
        {
          title: "Try one window: sort '53'",
          body:
            "From `84532`, take the window `s[2:4] = \"53\"` and sort it: `\"35\"`. The result `84352` joins the frontier.\n\nEvery window of length at least 2 is tried - a 5-character string has 4 + 3 + 2 + 1 = 10 of them.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cur",
              values: ["8", "4", "5", "3", "2"],
              chars: true,
              window: { from: 2, to: 3 },
              states: { 2: "active", 3: "compare" },
            },
            {
              kind: "array",
              label: "nxt",
              values: ["8", "4", "3", "5", "2"],
              chars: true,
              states: { 2: "found", 3: "found" },
              caption: "the window is now sorted",
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"53"' },
                { name: "sorted", value: '"35"' },
              ],
            },
          ],
        },
        {
          title: "Level 1: nine new strings",
          body:
            "Sorting all 10 windows yields 9 distinct new strings - sorting `\"45\"` changes nothing, so it is not new. BFS enqueues all of them.\n\nNone equals `t` yet, so the search moves to the next level.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "frontier after one operation",
              values: [
                "48532",
                "45832",
                "34582",
                "23458",
                "83452",
                "82345",
                "84352",
                "84235",
                "84523",
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "1" },
                { name: "new states", value: "9" },
              ],
            },
          ],
        },
        {
          title: "The frontier explodes",
          body:
            "Every string has 10 windows again, so the frontier can grow tenfold per level: up to 90 strings at depth 2, 900 at depth 3, and so on.\n\nWith no pruning this is exponential in the length of `s`. It is correct - it explores everything reachable - but hopeless for long inputs.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "frontier size (upper bound)",
              values: [9, 90, 900],
              states: { 0: "active", 1: "compare", 2: "out" },
              caption: "depth 1, 2, 3",
            },
            {
              kind: "vars",
              items: [
                { name: "windows per string", value: "10" },
                { name: "growth", value: "×10 per level" },
              ],
            },
          ],
        },
        {
          title: "A 4-operation path reaches t",
          body:
            "One path the search can reach: sort `[2:4]` \"53\" → `84352`, sort `[1:3]` \"43\" → `83452`, sort `[0:2]` \"83\" → `38452`, sort `[1:3]` \"84\" → `34852`.\n\nEach arrow is one legal operation, so `t` is reachable.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["84532", "84352", "83452", "38452", "34852"],
              states: { 0: "muted", 1: "active", 2: "active", 3: "active", 4: "found" },
              caption: "each step sorts one window",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "When BFS pops `t`, the comparison succeeds and it returns True.\n\nCorrect, but the state space is exponential - the rest of this lesson replaces the search with an invariant.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["3", "4", "8", "5", "2"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "t is reachable from s" },
          ],
        },
      ],
    },
    {
      id: "greedy-scan",
      name: "Greedy left-to-right",
      tagline: "Match t from the left; a digit can slide left only past larger digits.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "if sorted(s) != sorted(t): return False",
        "s = list(s)",
        "for c in t:",
        "    i = leftmost position of c in s",
        "    if any digit smaller than c sits before i:",
        "        return False            # c can never pass a smaller digit",
        "    s.pop(i)",
        "return True",
      ],
      code: `def can_transform(s, t):
    if sorted(s) != sorted(t):
        return False
    s = list(s)
    for c in t:
        i = s.index(c)
        if any(ch < c for ch in s[:i]):
            return False
        s.pop(i)
    return True`,
      steps: [
        {
          title: "Counts must match",
          body:
            "Same necessary filter as before: both strings must contain the same digits. Here `sorted(s) == sorted(t)` is True.\n\nThe real question is order - which digits can move left, and past what?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["8", "4", "5", "3", "2"],
              chars: true,
            },
            {
              kind: "array",
              label: "t",
              values: ["3", "4", "8", "5", "2"],
              chars: true,
            },
            {
              kind: "hash",
              label: "digit counts",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "8", value: "1" },
              ],
            },
          ],
        },
        {
          title: "c = 3: leftmost 3 is at 3",
          body:
            "The first target digit is 3. Find its leftmost copy in `s`: index 3. That copy has to become the next character, because copies are consumed left to right.\n\nNow the key question - can it actually get to the front?",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["8", "4", "5", "3", "2"],
              chars: true,
              pointers: [{ name: "i", index: 3 }],
              states: { 3: "active" },
            },
            { kind: "vars", items: [{ name: "c", value: '"3"' }, { name: "i", value: "3" }] },
          ],
        },
        {
          title: "Look left of 3: 8, 4, 5",
          body:
            "Sorting a window ascending only moves a digit **left past larger** ones - it can never jump over a smaller digit, because the smaller one would be sorted in front of it forever.\n\nBefore index 3 sit 8, 4, 5. The smallest is 4, and `4 > 3` - nothing blocks 3, so it can slide to the front.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["8", "4", "5", "3", "2"],
              chars: true,
              window: { from: 0, to: 3 },
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
            },
            {
              kind: "calc",
              left: "min(8, 4, 5)",
              op: ">",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "no smaller digit to the left of 3",
            },
          ],
        },
        {
          title: "Remove the 3",
          body:
            "Digit 3 is matched, so delete it from the working list. What remains is `8452`, and the next target digit is 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s after removing 3",
              values: ["8", "4", "5", "2"],
              chars: true,
            },
            {
              kind: "array",
              label: "t remaining",
              values: ["4", "8", "5", "2"],
              chars: true,
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "c = 4: i = 1, and 8 > 4",
          body:
            "The leftmost 4 sits at index 1. Only 8 is before it, and `8 > 4` - so 4 is free to slide left as well.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["8", "4", "5", "2"],
              chars: true,
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "compare", 1: "active" },
            },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "nothing smaller blocks 4",
            },
          ],
        },
        {
          title: "Remove the 4",
          body:
            "Delete 4. What is left is `852` - and the remaining target suffix is also `852`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s after removing 4",
              values: ["8", "5", "2"],
              chars: true,
            },
            {
              kind: "array",
              label: "t remaining",
              values: ["8", "5", "2"],
              chars: true,
            },
          ],
        },
        {
          title: "The rest is already equal",
          body:
            "With `s == t` remaining, every next digit is already at index 0 - the check `any smaller before i` is always False because there is nothing before index 0.\n\n8, then 5, then 2 are each removed in turn and the working list ends empty.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s left",
              values: ["8", "5", "2"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "t left",
              values: ["8", "5", "2"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "identical - every next char sits at index 0",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "All five target digits were matched in order, never blocked by a smaller digit. The answer is True.\n\nWhy is the greedy safe? If a smaller digit sits left of the leftmost `c`, `c` can never become next - that smaller digit can never move right past it. If nothing blocks it, sorting adjacent pairs bubbles `c` left one step at a time.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["3", "4", "8", "5", "2"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "every digit matched in order" },
          ],
        },
      ],
    },
    {
      id: "position-queues",
      name: "Position queues",
      tagline: "Bucket each digit's positions; the smallest one is always at the end of its list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "idxs = 10 empty lists",
        "for i from n-1 down to 0:",
        "    idxs[s[i]].append(i)        # leftmost remaining is last",
        "for c in t:",
        "    d = int(c)",
        "    if idxs[d] is empty: return False",
        "    for k in 0 .. d-1:",
        "        if idxs[k] and idxs[k][-1] < idxs[d][-1]:",
        "            return False       # a smaller digit still blocks it",
        "    idxs[d].pop()",
        "return True",
      ],
      code: `def can_transform(s, t):
    idxs = [[] for _ in range(10)]
    for i in reversed(range(len(s))):
        idxs[int(s[i])].append(i)
    for c in t:
        d = int(c)
        if not idxs[d]:
            return False
        for k in range(d):
            if idxs[k] and idxs[k][-1] < idxs[d][-1]:
                return False
        idxs[d].pop()
    return True`,
      steps: [
        {
          title: "Bucket positions by digit",
          body:
            "The greedy scans `s` again for every target digit. Instead, walk `s` once from right to left and append each position to the bucket of its digit.\n\nBecause we go right to left, the **leftmost remaining** copy of a digit is always the last element of its list, `idxs[d][-1]` - an O(1) lookup.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["8", "4", "5", "3", "2"],
              chars: true,
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "hash",
              label: "idxs (last element = leftmost)",
              entries: [
                { key: "2", value: "[4]" },
                { key: "3", value: "[3]" },
                { key: "4", value: "[1]" },
                { key: "5", value: "[2]" },
                { key: "8", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "c = 3: leftmost copy at 3",
          body:
            "First target digit: 3. Its bucket is `[3]`, so the leftmost remaining 3 is at position 3 - read straight off the end of the list.\n\nNothing is scanned, nothing is searched.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "idxs",
              entries: [
                { key: "2", value: "[4]" },
                { key: "3", value: "[3]", state: "active" },
                { key: "4", value: "[1]" },
                { key: "5", value: "[2]" },
                { key: "8", value: "[0]" },
              ],
            },
            { kind: "vars", items: [{ name: "c", value: '"3"' }, { name: "d", value: "3" }] },
          ],
        },
        {
          title: "Check smaller digits: 2 is at 4",
          body:
            "The blocking rule from the greedy, now in O(1) per digit: for every `k < 3`, compare its leftmost position with 3's. The only non-empty bucket is 2 at position 4.\n\n`4 < 3` is False - the smaller digit is to the right, so 3 is free to move left.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "idxs",
              entries: [
                { key: "2", value: "[4]", state: "active" },
                { key: "3", value: "[3]", state: "active" },
                { key: "4", value: "[1]" },
                { key: "5", value: "[2]" },
                { key: "8", value: "[0]" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "2 is to the right → not blocking",
            },
          ],
        },
        {
          title: "Pop 3",
          body:
            "Consume the position: pop the last element of `idxs[3]`. The bucket becomes empty, and the next target digit is 4.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "idxs",
              entries: [
                { key: "2", value: "[4]" },
                { key: "3", value: "[]", state: "muted" },
                { key: "4", value: "[1]" },
                { key: "5", value: "[2]" },
                { key: "8", value: "[0]" },
              ],
            },
            {
              kind: "array",
              label: "t remaining",
              values: ["4", "8", "5", "2"],
              chars: true,
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "c = 4: position 1, 2 is at 4",
          body:
            "Digit 4 sits at position 1. Check smaller digits 0-3: only 2 is left, at position 4, and `4 < 1` is False.\n\nNo block - 4 can move to the front.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "idxs",
              entries: [
                { key: "2", value: "[4]", state: "muted" },
                { key: "3", value: "[]", state: "muted" },
                { key: "4", value: "[1]", state: "active" },
                { key: "5", value: "[2]" },
                { key: "8", value: "[0]" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "nothing smaller blocks 4",
            },
          ],
        },
        {
          title: "Pop 4",
          body:
            "`idxs[4]` becomes empty. Next target digit: 8.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "idxs",
              entries: [
                { key: "2", value: "[4]" },
                { key: "3", value: "[]", state: "muted" },
                { key: "4", value: "[]", state: "muted" },
                { key: "5", value: "[2]" },
                { key: "8", value: "[0]" },
              ],
            },
            {
              kind: "array",
              label: "t remaining",
              values: ["8", "5", "2"],
              chars: true,
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "c = 8: position 0",
          body:
            "8 sits at position 0. Nothing can be to the left of 0, so no smaller digit can block it - pop it.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "idxs",
              entries: [
                { key: "2", value: "[4]", state: "muted" },
                { key: "3", value: "[]", state: "muted" },
                { key: "4", value: "[]", state: "muted" },
                { key: "5", value: "[2]" },
                { key: "8", value: "[0]", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "2 is to the right → not blocking",
            },
          ],
        },
        {
          title: "c = 5: position 2",
          body:
            "5 sits at position 2. The only smaller digit left is 2 at position 4 - again to the right. Pop 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "idxs",
              entries: [
                { key: "2", value: "[4]", state: "muted" },
                { key: "3", value: "[]", state: "muted" },
                { key: "4", value: "[]", state: "muted" },
                { key: "5", value: "[2]", state: "active" },
                { key: "8", value: "[]", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "2 is to the right → not blocking",
            },
          ],
        },
        {
          title: "c = 2: position 4 → done",
          body:
            "Last target digit: 2 at position 4. There is no smaller digit at all, so pop it and every bucket is empty.\n\nAll of `t` was matched in order with a single pass over `s` and O(1) work per digit - O(n) total.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "idxs",
              entries: [
                { key: "2", value: "[]", state: "muted" },
                { key: "3", value: "[]", state: "muted" },
                { key: "4", value: "[]", state: "muted" },
                { key: "5", value: "[]", state: "muted" },
                { key: "8", value: "[]", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "matched", value: "5 / 5" },
                { name: "remaining", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every digit of `t` was found and popped. Compare with `s = \"12345\", t = \"12435\"`: for target 4, the smaller 3 still sits at position 2, left of 4's position 3, so the inner check returns False.\n\nOne pass to bucket, one pass over `t`, at most 10 checks per digit.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "t",
              values: ["3", "4", "8", "5", "2"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
