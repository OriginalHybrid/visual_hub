import type { Lesson } from "../../lib/types";

export const rearrangeStringKDistanceApart: Lesson = {
  question: 358,
  statement:
    "Given a string `s` and an integer `k`, rearrange `s` so that two equal characters are at least `k` indices apart, and return any valid rearrangement - or `\"\"` if none exists. The distance between two equal characters is the absolute difference of their indices. When `k <= 1` every string is already valid.",
  example: {
    input: 's = "aabbcc", k = 3',
    output: '"abcabc"',
    explanation:
      'Every letter is 3 apart: a at 0 and 3, b at 1 and 4, c at 2 and 5. With s = "aaabc", k = 3 the answer is "" - three copies of a need at least (3 - 1) * 3 + 1 = 7 slots, but the string has only 5.',
  },
  tags: ["Hash Table", "String", "Greedy", "Sorting", "Heap (Priority Queue)", "Counting"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Build the answer left to right, reject characters that are closer than k, and undo dead ends.",
      time: "O(n!) worst case",
      space: "O(n + c)",
      pseudocode: [
        "if k <= 1: return s",
        "counts = Counter(s)",
        "def dfs(out):",
        "    if len(out) == len(s): return out",
        "    for c in counts:",
        "        if counts[c] and c not in out[-(k-1):]:",
        "            counts[c] -= 1; out.append(c)",
        "            if dfs(out): return out",
        "            out.pop(); counts[c] += 1",
        "    return None",
        "res = dfs([])",
        'return "".join(res) if res else ""',
      ],
      code: `def rearrange_string(s, k):
    if k <= 1:
        return s
    counts = Counter(s)

    def dfs(out):
        if len(out) == len(s):
            return out
        for c in counts:
            if counts[c] and c not in out[-(k - 1):]:
                counts[c] -= 1
                out.append(c)
                if dfs(out):
                    return out
                out.pop()
                counts[c] += 1
        return None

    res = dfs([])
    return "".join(res) if res else ""`,
      steps: [
        {
          title: "Count first, then build",
          body:
            "The most literal reading of the problem: build the answer left to right. A character may be placed only if the same character is not among the previous `k - 1 = 2` placed characters.\n\nStart by counting: a, b and c each appear twice. `out` is empty, so position 0 is completely free.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "2" },
                { key: "c", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0" },
                { name: "window", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "pos 0: place 'a'",
          body:
            "The window `out[-2:]` is empty, so the check passes for every character. The loop tries `'a'` first and places it.\n\n`out = ['a']`, and a's count drops from 2 to 1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "2" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["a"] },
          ],
        },
        {
          title: "pos 1: 'a' would be 1 apart",
          body:
            "Now the window is `['a']`. Trying `'a'` again: its previous copy is at index 0, so the gap would be `1 - 0 = 1` - smaller than `k = 3`.\n\nThe check fails, so the loop moves on to the next character.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c"],
              states: { 0: "visited", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "gap 1", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "gap = pos − last index",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < k = 3 → 'a' rejected",
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "2" },
                { key: "c", value: "2" },
              ],
            },
          ],
        },
        {
          title: "pos 1: place 'b'",
          body:
            "`'b'` has no copy in the window, so it is placed: `out = ['a', 'b']`, and b's count becomes 1.\n\nThe recursion now sits at position 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"], states: { 0: "visited", 1: "active" } },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["a", "b"] },
          ],
        },
        {
          title: "pos 2: 'a' and 'b' both blocked",
          body:
            "Window `['a', 'b']`. Check both candidates: a's last index is 0 → `2 - 0 = 2 < 3`; b's last index is 1 → `2 - 1 = 1 < 3`.\n\nBoth fail, so the only character left, `'c'`, is placed: `out = ['a', 'b', 'c']`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              connectors: [
                { from: 0, to: 2, label: "gap 2" },
                { from: 1, to: 2, label: "gap 1", tone: "amber" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "too-small", verdictText: "2 < 3 → 'a' rejected" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "too-small", verdictText: "1 < 3 → 'b' rejected" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "pos 3: 'a' is exactly 3 apart",
          body:
            "Window `['b', 'c']` - `'a'` is not in it. The gap check agrees: `3 - 0 = 3`, which is not smaller than `k`, so `'a'` is allowed.\n\n`out = ['a', 'b', 'c', 'a']`, and a's count reaches 0.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c"],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "active" },
              connectors: [{ from: 0, to: 3, label: "gap 3", tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3", verdict: "match", verdictText: "3 ≥ k = 3 → 'a' allowed" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c", "a"], states: { 0: "found", 3: "active" } },
          ],
        },
        {
          title: "pos 4: 'a' blocked again → 'b'",
          body:
            "Window `['c', 'a']`. `'a'` sits at index 3, so `4 - 3 = 1 < 3` - rejected. `'b'` is outside the window, so it is placed: `out = ['a', 'b', 'c', 'a', 'b']`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c"],
              states: { 3: "visited", 4: "active" },
              connectors: [{ from: 3, to: 4, label: "gap 1", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "too-small", verdictText: "1 < k = 3 → 'a' rejected" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c", "a", "b"] },
          ],
        },
        {
          title: "pos 5: 'c' completes abcabc",
          body:
            "Window `['a', 'b']`. Both are exhausted (count 0), so they are skipped; `'c'` is placed at index 5. Now `len(out) == len(s)` and the base case returns the string up the whole recursion chain.\n\nThe answer is `\"abcabc\"`. On a string like `\"aaabc\"` every branch eventually dead-ends and unwinds back to `\"\"` - that is the exponential worst case.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" } },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c", "a", "b", "c"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" } },
            { kind: "answer", label: "return", value: '"abcabc"', sub: "each letter is at least 3 apart" },
          ],
        },
      ],
    },
    {
      id: "greedy-scan",
      name: "Greedy scan",
      tagline: "At each position place the most frequent character whose last copy is at least k away.",
      time: "O(n · c), c = distinct characters",
      space: "O(n + c)",
      pseudocode: [
        "if k <= 1: return s",
        "counts = Counter(s); out = []",
        "for pos in range(len(s)):",
        "    best = None",
        "    for c, cnt in counts.items():",
        "        if cnt == 0 or c in out[-(k-1):]: continue",
        "        if best is None or cnt > counts[best]: best = c",
        '    if best is None: return ""',
        "    out.append(best); counts[best] -= 1",
        'return "".join(out)',
      ],
      code: `def rearrange_string(s, k):
    if k <= 1:
        return s
    counts = Counter(s)
    out = []
    for pos in range(len(s)):
        best = None
        for c, cnt in counts.items():
            if cnt == 0 or c in out[-(k - 1):]:
                continue
            if best is None or cnt > counts[best]:
                best = c
        if best is None:
            return ""
        out.append(best)
        counts[best] -= 1
    return "".join(out)`,
      steps: [
        {
          title: "Pick the most frequent allowed character",
          body:
            "Same constraint, greedy strategy: at every position, among characters that still have copies and are outside the last `k - 1` window, place the one with the most copies left. Spending the scarce character early is what keeps the arrangement possible.\n\nCounts: a2, b2, c2. Nothing placed yet.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "2" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "pos", value: "0" }, { name: "out", value: "[]" }] },
          ],
        },
        {
          title: "pos 0: all tie at 2 → 'a'",
          body:
            "The window is empty, so every character is a candidate. The scan keeps the first strict maximum: a(2), then b(2) is not greater, c(2) is not greater → `'a'`.\n\n`out = ['a']`, counts a1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "2" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["a"] },
          ],
        },
        {
          title: "pos 1: 'a' blocked, 'b' wins the tie",
          body:
            "Window `['a']`, so `'a'` is filtered out - the gap check `1 - 0 = 1 < 3` confirms it. b and c both have 2 copies; the scan keeps `'b'` because it comes first.\n\n`out = ['a', 'b']`, counts b1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c"],
              states: { 0: "visited", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "gap 1", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdict: "too-small", verdictText: "1 < k = 3 → 'a' skipped" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["a", "b"] },
          ],
        },
        {
          title: "pos 2: only 'c' survives",
          body:
            "Window `['a', 'b']` removes a and b from the candidates, leaving just `'c'` - no comparison needed.\n\n`out = ['a', 'b', 'c']`, counts c1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"], states: { 0: "visited", 1: "visited", 2: "active" } },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1", state: "new" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c"] },
          ],
        },
        {
          title: "pos 3: window blocks b and c → 'a'",
          body:
            "Window `['b', 'c']`: b and c are filtered out, so `'a'` is the only candidate left (1 copy). Its gap `3 - 0 = 3` is exactly k, which is legal.\n\n`out = ['a', 'b', 'c', 'a']`, counts a0.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3", verdict: "match", verdictText: "3 ≥ k = 3 → 'a' allowed" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c", "a"] },
          ],
        },
        {
          title: "pos 4: 'a' blocked → 'b' again",
          body:
            "Window `['c', 'a']`: `'a'` is rejected with `4 - 3 = 1 < 3`, and `'b'` beats `'c'` on the tie (both have 1 copy).\n\n`out = ['a', 'b', 'c', 'a', 'b']`, counts b0.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"], states: { 3: "visited", 4: "active" }, connectors: [{ from: 3, to: 4, label: "gap 1", tone: "amber" }] },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "too-small", verdictText: "1 < k = 3 → 'a' skipped" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c", "a", "b"] },
          ],
        },
        {
          title: "pos 5: 'c' finishes the string",
          body:
            "Window `['a', 'b']` - both exhausted - so `'c'` is placed at position 5. All 6 positions are filled and the loop returns `\"abcabc\"`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b", "c", "c"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" } },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c", "a", "b", "c"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" } },
            { kind: "answer", label: "return", value: '"abcabc"', sub: "O(n · c) time · O(n) space" },
          ],
        },
        {
          title: "s = 'aaabc': the greedy gets stuck",
          body:
            "Replay on the second example, counts a3 b1 c1: positions 0-3 place a, b, c, a. At position 4 the window is `['c', 'a']`, `'a'` is blocked (`4 - 3 = 1 < 3`) and b, c are exhausted - no candidate exists.\n\n`best` stays None and the function returns `\"\"`. Correctly so: three a's need indices 0, 3, 6, but the string only has 5 slots.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "a", "b", "c"] },
            {
              kind: "array",
              label: "out so far",
              chars: true,
              values: ["a", "b", "c", "a"],
              window: { from: 2, to: 3 },
              caption: "the window is the last k-1 = 2 placed characters",
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "too-small", verdictText: "1 < k = 3 → 'a' blocked" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "0", state: "muted" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: '""', sub: "no character can fill position 4" },
          ],
        },
      ],
    },
    {
      id: "max-heap-cooldown",
      name: "Max-heap + cooldown queue",
      tagline: "Always place the most frequent character, and park it in a FIFO queue until k positions have passed.",
      time: "O(n log c)",
      space: "O(n + c)",
      pseudocode: [
        "if k <= 1: return s",
        "heap = [(-cnt, c) for c, cnt in Counter(s).items()]",
        "heapify(heap)",
        "cooldown = deque()          # (used_at, -cnt, c)",
        "for pos in range(len(s)):",
        "    while cooldown and cooldown[0][0] + k <= pos:",
        "        used, neg, c = cooldown.popleft()",
        "        heappush(heap, (neg, c))",
        '    if not heap: return ""',
        "    neg, c = heappop(heap)",
        "    out.append(c)",
        "    if neg + 1 < 0: cooldown.append((pos, neg + 1, c))",
        'return "".join(out)',
      ],
      code: `def rearrange_string(s, k):
    if k <= 1:
        return s
    heap = [(-cnt, c) for c, cnt in Counter(s).items()]
    heapify(heap)
    cooldown = deque()        # (used_at, -cnt, c)
    out = []
    for pos in range(len(s)):
        while cooldown and cooldown[0][0] + k <= pos:
            used, neg, c = cooldown.popleft()
            heappush(heap, (neg, c))
        if not heap:
            return ""
        neg, c = heappop(heap)
        out.append(c)
        if neg + 1 < 0:
            cooldown.append((pos, neg + 1, c))
    return "".join(out)`,
      steps: [
        {
          title: "Heap of counts, queue of cooldowns",
          body:
            "The max-heap always hands out the character with the most copies left, and a FIFO cooldown queue holds characters that were just used. A character goes back into the heap only once `pos - used_at >= k`.\n\nHeap (top first): a2, b2, c2. The cooldown queue is empty.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "heap (max on top)",
              nodes: ["a:2", "b:2", "c:2"],
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "vars", items: [{ name: "cooldown", value: "[]" }, { name: "out", value: "[]" }] },
          ],
        },
        {
          title: "pos 0: place 'a' (2 copies)",
          body:
            "The heap top is `'a'` with 2 copies. Pop it, append it to `out`, and because one copy remains, push `(used_at = 0, 1 left, 'a')` into the cooldown queue.\n\n`out = ['a']`, cooldown `[a@0]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "list", label: "heap (max on top)", nodes: ["b:2", "c:2"], pointers: [{ name: "top", index: 0 }] },
            { kind: "list", label: "cooldown (front → back)", nodes: ["a:1 left @0"], pointers: [{ name: "front", index: 0 }] },
            { kind: "array", label: "out", chars: true, values: ["a"] },
          ],
        },
        {
          title: "pos 1: 'a' is only 1 away",
          body:
            "Before popping, check the front of the cooldown: it was used at 0, and `1 - 0 = 1 < k = 3`, so it is not released.\n\nThe heap top is `'b'`, with 2 copies left.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "cooldown (front → back)",
              nodes: ["a:1 left @0"],
              states: { 0: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "gap = pos − used_at", left: "1", op: "−", right: "0", result: "1", verdict: "too-small", verdictText: "1 < k = 3 → keep 'a' cooling" },
            { kind: "list", label: "heap (max on top)", nodes: ["b:2", "c:2"], pointers: [{ name: "top", index: 0 }] },
            { kind: "array", label: "out", chars: true, values: ["a"] },
          ],
        },
        {
          title: "pos 1: place 'b'",
          body:
            "Pop `'b'`, append it, and queue it: `out = ['a', 'b']`, cooldown `[a@0, b@1]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "list", label: "heap (max on top)", nodes: ["c:2"], pointers: [{ name: "top", index: 0 }] },
            {
              kind: "list",
              label: "cooldown (front → back)",
              nodes: ["a:1 left @0", "b:1 left @1"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "array", label: "out", chars: true, values: ["a", "b"] },
          ],
        },
        {
          title: "pos 2: still cooling → place 'c'",
          body:
            "Check the front again: `2 - 0 = 2 < 3`, so nothing is released. The heap top `'c'` is popped and placed.\n\n`out = ['a', 'b', 'c']`, cooldown `[a@0, b@1, c@2]`, heap empty.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "cooldown (front → back)",
              nodes: ["a:1 left @0", "b:1 left @1", "c:1 left @2"],
              states: { 0: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "too-small", verdictText: "2 < k = 3 → nothing released" },
            { kind: "vars", items: [{ name: "heap", value: "empty" }] },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c"] },
          ],
        },
        {
          title: "pos 3: 'a' has waited 3 steps",
          body:
            "`3 - 0 = 3 >= k`, so the front of the queue is released: pop `'a'` and push its remaining copy back into the heap.\n\nThis is the whole point of the queue - it guarantees exactly k positions between two uses of the same character.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "cooldown (front → back)",
              nodes: ["b:1 left @1", "c:1 left @2"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3", verdict: "match", verdictText: "3 ≥ k = 3 → release 'a'" },
            { kind: "list", label: "heap (max on top)", nodes: ["a:1"], pointers: [{ name: "top", index: 0 }], states: { 0: "found" } },
          ],
        },
        {
          title: "pos 3: place 'a' again",
          body:
            "Pop `'a'` (1 copy left), append it, and queue it again with `used_at = 3`.\n\n`out = ['a', 'b', 'c', 'a']`, cooldown `[b@1, c@2, a@3]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "heap", value: "empty" }] },
            {
              kind: "list",
              label: "cooldown (front → back)",
              nodes: ["b:1 left @1", "c:1 left @2", "a:1 left @3"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c", "a"] },
          ],
        },
        {
          title: "pos 4-5: 'b' and 'c' follow",
          body:
            "At pos 4 the front is `b@1`: `4 - 1 = 3` → release and place `'b'`. At pos 5 the front is `c@2`: `5 - 2 = 3` → release and place `'c'`.\n\nBoth have no copies left, so the queue drains and the heap ends empty. `out = \"abcabc\"`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "match", verdictText: "3 ≥ k → release 'b'" },
            { kind: "calc", left: "5", op: "−", right: "2", result: "3", verdict: "match", verdictText: "3 ≥ k → release 'c'" },
            { kind: "array", label: "out", chars: true, values: ["a", "b", "c", "a", "b", "c"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" } },
            { kind: "answer", label: "return", value: '"abcabc"', sub: "O(n log c) time · O(n + c) space" },
          ],
        },
        {
          title: "s = 'aaabc': heap runs dry",
          body:
            "Counts a3 b1 c1. Positions 0-2 place a, b, c; at pos 3 `'a'` is released with `3 - 0 = 3` and placed again. At pos 4 the front is `a@3`: `4 - 3 = 1 < 3`, nothing is released, and the heap is empty.\n\nThe function returns `\"\"` - no character can fill position 4.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "list", label: "cooldown (front → back)", nodes: ["a:1 left @3"], states: { 0: "compare" }, pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "too-small", verdictText: "1 < k = 3 → not ready" },
            { kind: "vars", items: [{ name: "heap", value: "empty" }] },
            { kind: "answer", label: "return", value: '""', sub: "s = 'aaabc' has no valid arrangement" },
          ],
        },
      ],
    },
  ],
};
