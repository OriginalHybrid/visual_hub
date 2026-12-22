import type { Lesson } from "../../lib/types";

export const kSimilarStrings: Lesson = {
  question: 854,
  statement:
    "Two strings `s1` and `s2` are k-similar if `s1` can be turned into `s2` with exactly k swaps of two letters. Given anagrams `s1` and `s2`, return the smallest k.",
  example: {
    input: 's1 = "abc", s2 = "bca"',
    output: "2",
    explanation:
      'Swap 0 and 1: "abc" → "bac"; swap 1 and 2: "bac" → "bca". One swap fixes at most 2 positions and 3 differ, so 2 is minimal.',
  },
  tags: ["String", "Breadth-First Search"],
  approaches: [
    {
      id: "bfs-all-swaps",
      name: "BFS over every swap",
      tagline: "Every swap is an edge of weight 1; breadth-first search finds the shortest path from s1 to s2.",
      time: "O(n² · n!) worst case",
      space: "O(n!) worst case",
      pseudocode: [
        "queue, seen, swaps = [s1], {s1}, 0",
        "while queue:",
        "    for every s on the current level:",
        "        if s == s2: return swaps",
        "        for each pair i < j:",
        "            t = swap(s, i, j)",
        "            if t not in seen: seen.add(t); queue.append(t)",
        "    swaps += 1",
        "return -1",
      ],
      code: `from collections import deque

def k_similarity(s1, s2):
    queue, seen, swaps = deque([s1]), {s1}, 0
    while queue:
        for _ in range(len(queue)):
            s = queue.popleft()
            if s == s2:
                return swaps
            for i in range(len(s)):
                for j in range(i + 1, len(s)):
                    t = list(s)
                    t[i], t[j] = t[j], t[i]
                    t = "".join(t)
                    if t not in seen:
                        seen.add(t)
                        queue.append(t)
        swaps += 1
    return -1`,
      steps: [
        {
          title: "Level 0: only abc",
          body:
            "BFS treats every string as a **state** and every swap as an **edge** of weight 1. The first time a state equals `s2`, the number of swaps used is minimal - that is the BFS guarantee.\n\nBefore any work: the queue holds just `s1`, and `swaps = 0`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s1 (start)", chars: true, values: ["a", "b", "c"] },
            { kind: "array", label: "s2 (target)", chars: true, values: ["b", "c", "a"] },
            {
              kind: "vars",
              items: [
                { name: "swaps", value: "0" },
                { name: "queue", value: "[abc]" },
                { name: "seen", value: "{abc}" },
              ],
            },
          ],
        },
        {
          title: "Pop abc - not bca",
          body:
            "Take the front of the queue, `s = \"abc\"`, and compare it with the target `\"bca\"` cell by cell: `a ≠ b`, `b ≠ c`, `c ≠ a` - all three positions differ.\n\nNot equal, so this state must be expanded by swapping.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 0: "compare", 1: "compare", 2: "compare" } },
            { kind: "array", label: "s2", chars: true, values: ["b", "c", "a"], states: { 0: "compare", 1: "compare", 2: "compare" } },
            { kind: "vars", items: [{ name: "mismatches", value: "3" }] },
          ],
        },
        {
          title: "Compute all 3 swaps",
          body:
            "For `n = 3` there are `3·2/2 = 3` pairs. Compute each result first: `(0,1) → bac`, `(0,2) → cba`, `(1,2) → acb`.\n\nThis step is pure arithmetic - no decision yet, just the three strings one swap can produce.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s = abc",
              chars: true,
              values: ["a", "b", "c"],
              connectors: [
                { from: 0, to: 1, label: "bac", tone: "amber" },
                { from: 0, to: 2, label: "cba", tone: "amber" },
                { from: 1, to: 2, label: "acb", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "computed neighbours",
              entries: [
                { key: "bac", value: "swap 0↔1" },
                { key: "cba", value: "swap 0↔2" },
                { key: "acb", value: "swap 1↔2" },
              ],
            },
          ],
        },
        {
          title: "All 3 are new → enqueue",
          body:
            "Check `seen = {abc}`: none of `bac`, `cba`, `acb` is there. Mark all three seen and append them to the queue.\n\nThe queue for level 1 becomes `[bac, cba, acb]`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "abc", value: "start", state: "muted" },
                { key: "bac", value: "new", state: "new" },
                { key: "cba", value: "new", state: "new" },
                { key: "acb", value: "new", state: "new" },
              ],
            },
            { kind: "list", label: "queue", nodes: ["bac", "cba", "acb"], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Level 0 done → swaps = 1",
          body:
            "Every state of level 0 has been expanded, so the counter becomes `swaps = 1`: anything discovered from now on needs at least one swap.\n\nPop the next state, `bac`.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "list", label: "queue", nodes: ["bac", "cba", "acb"], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "swaps", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Pop bac - not bca",
          body:
            "Compare `bac` with `bca`: position 0 matches (`b = b`), but `a ≠ c` and `c ≠ a`.\n\nStill not the target - expand `bac` the same way.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "a", "c"], states: { 0: "found", 1: "compare", 2: "compare" } },
            { kind: "array", label: "s2", chars: true, values: ["b", "c", "a"], states: { 0: "found", 1: "compare", 2: "compare" } },
          ],
        },
        {
          title: "Compute swaps from bac",
          body:
            "`(0,1) → abc`, `(0,2) → cab`, `(1,2) → bca`.\n\nNow the decision depends on `seen`: `abc` was already visited at level 0, while `cab` and `bca` are new.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s = bac",
              chars: true,
              values: ["b", "a", "c"],
              connectors: [
                { from: 0, to: 1, label: "abc", tone: "muted" },
                { from: 0, to: 2, label: "cab", tone: "amber" },
                { from: 1, to: 2, label: "bca", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "computed neighbours",
              entries: [
                { key: "abc", value: "already seen", state: "muted" },
                { key: "cab", value: "new", state: "new" },
                { key: "bca", value: "new", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Enqueue cab and bca",
          body:
            "`abc` is skipped because it is in `seen`; `cab` and `bca` are appended.\n\nThe queue is now `[cba, acb, cab, bca]` - the target `bca` sits at the back of level 2.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "list", label: "queue", nodes: ["cba", "acb", "cab", "bca"], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "abc", value: "level 0" },
                { key: "bac", value: "level 1" },
                { key: "cba", value: "level 1" },
                { key: "acb", value: "level 1" },
                { key: "cab", value: "level 2", state: "new" },
                { key: "bca", value: "level 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop bca = target → 2",
          body:
            "After level 1, `swaps = 2`. The remaining level-1 states (`cba`, `acb`) only produce strings already seen, and `cab` adds nothing new either. Popping `bca` compares equal to `s2` → return `swaps = 2`.\n\nBFS guarantees no 1-swap path existed, because level 1 was fully exhausted without a match.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "bca reached in 2 swaps" },
          ],
        },
      ],
    },
    {
      id: "dfs-first-mismatch",
      name: "DFS at the first mismatch",
      tagline: "Only swap the first wrong position with a character that belongs there, memoizing each string.",
      time: "O(n · n!) worst case",
      space: "O(n!)",
      pseudocode: [
        "@cache                     # solve(s) is remembered",
        "def solve(s):",
        "    if s == s2: return 0",
        "    i = first index where s[i] != s2[i]",
        "    best = len(s)",
        "    for j > i where s[j] == s2[i]:",
        "        best = min(best, 1 + solve(swap(s, i, j)))",
        "    return best",
        "return solve(s1)",
      ],
      code: `from functools import cache

def k_similarity(s1, s2):
    @cache
    def solve(s):
        if s == s2:
            return 0
        i = next(i for i in range(len(s)) if s[i] != s2[i])
        best = len(s)
        for j in range(i + 1, len(s)):
            if s[j] != s2[i]:
                continue
            t = list(s)
            t[i], t[j] = t[j], t[i]
            best = min(best, 1 + solve("".join(t)))
        return best
    return solve(s1)`,
      steps: [
        {
          title: "solve(abc): first mismatch",
          body:
            "Same problem, smarter search: look at the **first mismatch**. Any solution must eventually put `s2[i]` into position `i`, so only swaps that do exactly that are worth trying.\n\n`abc` vs `bca`: position 0 has `a ≠ b` → `i = 0`, and the character we need there is `b`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 0: "compare" } },
            { kind: "array", label: "s2", chars: true, values: ["b", "c", "a"], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "need", value: "b" }] },
          ],
        },
        {
          title: "Scan j for the needed b",
          body:
            "Scan the rest of `s` for the character we need: `s[1] = b` ✓, `s[2] = c` ✗. So `j = 1` is the only candidate - no swap is made yet.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s = abc",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active", 1: "found", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "candidate j", value: "1" }, { name: "need", value: "b" }] },
          ],
        },
        {
          title: "Swap 0↔1 → bac, recurse",
          body:
            "Now compute the swap: `abc` with positions 0 and 1 exchanged becomes `bac`.\n\nThen recurse on it: `solve(bac)` is a new frame on the call stack.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s = abc",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "swap → bac", tone: "amber" }],
            },
            { kind: "array", label: "result", chars: true, values: ["b", "a", "c"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "solve(bac): mismatch at 1",
          body:
            "Recurse on `bac`. Compare with `bca`: `b = b` ✓, `a ≠ c` ✗ → `i = 1`, need `c`.\n\nThe call stack now has `bac` on top of `abc`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "a", "c"], states: { 0: "found", 1: "compare" } },
            { kind: "array", label: "s2", chars: true, values: ["b", "c", "a"], states: { 0: "found", 1: "compare" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"bac"', state: "active" },
                { name: "solve", args: '"abc"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Swap 1↔2 → bca",
          body:
            "`s[2] = c` matches the needed character, so compute the swap `(1,2)`: `bac → bca`.\n\nThat string equals `s2`, so the next call hits the base case immediately.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s = bac",
              chars: true,
              values: ["b", "a", "c"],
              states: { 1: "active", 2: "active" },
              connectors: [{ from: 1, to: 2, label: "swap → bca", tone: "amber" }],
            },
            { kind: "array", label: "result", chars: true, values: ["b", "c", "a"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Base case: bca == s2",
          body:
            "Inside `solve(\"bca\")` the first check succeeds: `s == s2`, return 0 without any swap.\n\nThe frame returns and `solve(bac)` receives `1 + 0 = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"bca"', state: "done" },
                { name: "solve", args: '"bac"', state: "returning" },
                { name: "solve", args: '"abc"', state: "waiting" },
              ],
            },
            { kind: "calc", label: "solve(bac)", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Unwind: 1 + 1 = 2",
          body:
            "The frames collapse: `solve(bac) = 1 + 0 = 1`, then `solve(abc) = 1 + solve(bac) = 1 + 1 = 2`.\n\nThe `@cache` means every distinct string is solved once - another branch reaching `bac` again would return instantly.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "solve", args: '"abc"', state: "returning" }] },
            { kind: "calc", label: "solve(bac)", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", label: "solve(abc)", left: "1", op: "+", right: "1", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "abc → bac → bca" },
          ],
        },
      ],
    },
    {
      id: "bfs-first-mismatch",
      name: "BFS at the first mismatch",
      tagline: "BFS for the shortest path, but from each state only swap the first wrong position.",
      time: "O(n · n!) worst case",
      space: "O(n!)",
      pseudocode: [
        "queue, seen, swaps = [s1], {s1}, 0",
        "while queue:",
        "    for every s on this level:",
        "        if s == s2: return swaps",
        "        i = first index where s[i] != s2[i]",
        "        for j > i where s[j] == s2[i]:",
        "            t = swap(s, i, j)",
        "            if t not in seen: seen.add(t); queue.append(t)",
        "    swaps += 1",
      ],
      code: `from collections import deque

def k_similarity(s1, s2):
    queue, seen, swaps = deque([s1]), {s1}, 0
    while queue:
        for _ in range(len(queue)):
            s = queue.popleft()
            if s == s2:
                return swaps
            i = next(i for i in range(len(s)) if s[i] != s2[i])
            for j in range(i + 1, len(s)):
                if s[j] != s2[i]:
                    continue
                t = list(s)
                t[i], t[j] = t[j], t[i]
                t = "".join(t)
                if t not in seen:
                    seen.add(t)
                    queue.append(t)
        swaps += 1`,
      steps: [
        {
          title: "Level 0: queue = [abc]",
          body:
            "The BFS skeleton stays - shortest number of swaps - but each state now generates only *useful* swaps. Start the same way: `queue = [abc]`, `seen = {abc}`, `swaps = 0`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s1", chars: true, values: ["a", "b", "c"] },
            { kind: "array", label: "s2", chars: true, values: ["b", "c", "a"] },
            { kind: "list", label: "queue", nodes: ["abc"], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop abc - mismatch at 0",
          body:
            "Compare `abc` with `bca`: `a ≠ b` at position 0, so `i = 0` is the first mismatch. Positions to its right only matter if they hold `b`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], states: { 0: "compare" } },
            { kind: "array", label: "s2", chars: true, values: ["b", "c", "a"], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "need", value: "b" }] },
          ],
        },
        {
          title: "Scan j: only j = 1",
          body:
            "`j = 1`: `s[1] = b`, exactly the needed character ✓. `j = 2`: `s[2] = c` ✗.\n\nCompute the one allowed swap: `abc` with 0↔1 → `bac`. One neighbour instead of three.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s = abc",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active", 1: "found", 2: "muted" },
              connectors: [{ from: 0, to: 1, label: "swap → bac", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "j = 1", value: "b == need ✓", state: "found" }, { name: "j = 2", value: "c ✗", state: "muted" }] },
          ],
        },
        {
          title: "Enqueue bac, level 1",
          body:
            "`bac` is not in `seen`, so it is marked and appended. Level 0 is finished: `swaps` becomes 1 and `bac` is the only state to expand.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "abc", value: "start" }, { key: "bac", value: "new", state: "new" }] },
            { kind: "vars", items: [{ name: "swaps", value: "1" }] },
          ],
        },
        {
          title: "Pop bac - mismatch at 1",
          body:
            "`bac` vs `bca`: position 0 matches, `a ≠ c` at position 1 → `i = 1`, need `c`.\n\nPosition 2 is the only place that `c` can come from.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "a", "c"], states: { 0: "found", 1: "compare" } },
            { kind: "array", label: "s2", chars: true, values: ["b", "c", "a"], states: { 0: "found", 1: "compare" } },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "need", value: "c" }] },
          ],
        },
        {
          title: "Swap 1↔2 → bca",
          body:
            "`s[2] = c` matches, so compute swap `(1,2)`: `bac → bca`. It is new, so it joins the queue.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s = bac",
              chars: true,
              values: ["b", "a", "c"],
              states: { 1: "active", 2: "active" },
              connectors: [{ from: 1, to: 2, label: "swap → bca", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "abc", value: "level 0", state: "muted" },
                { key: "bac", value: "level 1" },
                { key: "bca", value: "new", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop bca = target → 2",
          body:
            "Level 1 ends, so `swaps = 2`. Popping `bca` compares equal to `s2` → return 2.\n\nFor this example the pruned search's `seen` ends with 3 strings, while the unpruned BFS touched all 6 permutations of `abc`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "O(n · n!) worst case · O(n!) space" },
          ],
        },
      ],
    },
  ],
};
