import type { Lesson } from "../../lib/types";

export const arrayNesting: Lesson = {
  question: 565,
  statement:
    "You are given a permutation `nums` of the numbers `0..n-1`. Starting from an index `k`, build the set `s[k] = {nums[k], nums[nums[k]], ...}` by repeatedly jumping to the value you just read. Return the length of the longest such set over all starting indices.",
  example: {
    input: "nums = [5,4,0,3,1,6,2]",
    output: "4",
    explanation: "From index 0: 5 → 6 → 2 → 0, a cycle of length 4. The other cycles are 1 ↔ 4 (length 2) and 3 alone (length 1).",
  },
  tags: ["Array", "Graph", "Traversal"],
  approaches: [
    {
      id: "restart-each-index",
      name: "Restart the walk at every index",
      tagline: "For each start, follow the jumps with a fresh set until a value repeats.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for k in range(len(nums)):",
        "    seen = set()",
        "    i = k",
        "    while nums[i] not in seen:",
        "        seen.add(nums[i])",
        "        i = nums[i]",
        "    best = max(best, len(seen))",
        "return best",
      ],
      code: `def array_nesting(nums):
    best = 0
    for k in range(len(nums)):
        seen = set()
        i = k
        while nums[i] not in seen:
            seen.add(nums[i])
            i = nums[i]
        best = max(best, len(seen))
    return best`,
      steps: [
        {
          title: "A walk from every index",
          body:
            "The set `s[k]` is really a walk: start at index `k`, read the value there, jump to that index, read again... until a value repeats. The most literal solution runs the whole walk separately for every `k`.\n\nFor `k = 0`: `seen = {}`, `i = 0`, `best = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing collected yet" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Look up nums[0] = 5 → miss",
          body: "The while condition asks whether the value at the current index is already in the set. 5 is not - the set is empty.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "5 not in seen" },
            { kind: "vars", items: [{ name: "lookup 5", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "Add 5 and jump to index 5",
          body: "Record the value, then follow it: `seen = {5}`, `i = nums[0] = 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Look up nums[5] = 6 → miss",
          body: "At index 5 the value is 6, and 6 has not been visited yet.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "✓" }] },
            { kind: "vars", items: [{ name: "lookup 6", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "Add 6 and jump to index 6",
          body: "`seen = {5, 6}`, `i = nums[5] = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "✓" }, { key: "6", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Keep walking: 2, 0, then 5 repeats",
          body:
            "The same two moves repeat: `nums[6] = 2` misses → add, jump to 2; `nums[2] = 0` misses → add, jump to 0. Now `nums[0] = 5` is already in the set, so the while loop stops.\n\n`seen = {5, 6, 2, 0}` - the whole cycle, 4 values.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "compare", 5: "visited", 6: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "5", value: "✓" },
                { key: "6", value: "✓" },
                { key: "2", value: "✓" },
                { key: "0", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "best = max(0, 4) = 4",
          body: "The walk from 0 collected 4 values. Store the best length so far.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "len(seen)", value: "4" }, { name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "k = 1 starts over from scratch",
          body: "A brand-new set is built for k = 1: 4 → 1 → 4, length 2. k = 3 is the self-loop 3 → 3, length 1. Neither beats 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 1: "visited", 4: "visited", 3: "visited" },
            },
            { kind: "hash", label: "seen (k=1)", entries: [{ key: "4", value: "✓" }, { key: "1", value: "✓" }] },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Every start re-walks a known cycle",
          body:
            "Starts 2, 4, 5 and 6 all lie inside cycles that were already measured - yet each one redoes the full walk. With one big cycle of length n, that is n starts × n hops = O(n²).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            { kind: "vars", items: [{ name: "starts", value: "7" }, { name: "work", value: "~n²" }] },
          ],
        },
        {
          title: "Return 4",
          body: "The longest set has length 4.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "longest cycle length" }],
        },
      ],
    },
    {
      id: "visited-array",
      name: "Visited array",
      tagline: "One shared seen array - each index is walked exactly once across all starts.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "seen = [False] * n",
        "best = 0",
        "for k in range(n):",
        "    count = 0",
        "    i = k",
        "    while not seen[i]:",
        "        seen[i] = True",
        "        i = nums[i]",
        "        count += 1",
        "    best = max(best, count)",
        "return best",
      ],
      code: `def array_nesting(nums):
    n = len(nums)
    seen = [False] * n
    best = 0
    for k in range(n):
        count = 0
        i = k
        while not seen[i]:
            seen[i] = True
            i = nums[i]
            count += 1
        best = max(best, count)
    return best`,
      steps: [
        {
          title: "Share one visited array",
          body:
            "Cycles never overlap - each index belongs to exactly one cycle - so walking a cycle twice is pure waste. Keep a single `seen` array and never enter a marked index again.\n\n`seen = [F, F, F, F, F, F, F]`, `k = 0`, `best = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why one array is enough",
            text: "nums is a permutation, so following indices from any start always returns to the start: every index lies on exactly one cycle.",
          },
          visual: [
            { kind: "array", label: "seen", values: ["F", "F", "F", "F", "F", "F", "F"] },
            { kind: "array", label: "nums", values: [5, 4, 0, 3, 1, 6, 2] },
            { kind: "vars", items: [{ name: "k", value: "0", state: "active" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "seen[0] is False → walk",
          body:
            "For `k = 0` we set `count = 0` and `i = 0`, then the while checks the flag at the current index before doing anything. Index 0 is unvisited, so we enter.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seen",
              values: ["F", "F", "F", "F", "F", "F", "F"],
              states: { 0: "active" },
            },
            { kind: "array", label: "nums", values: [5, 4, 0, 3, 1, 6, 2], pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "Mark seen[0], jump to nums[0] = 5",
          body: "`seen[0] = True`, `i = nums[0] = 5`, `count = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seen",
              values: ["T", "F", "F", "F", "F", "F", "F"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "seen[5] is False → walk",
          body: "The flag at index 5 is still `F`, so the loop continues.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seen",
              values: ["T", "F", "F", "F", "F", "F", "F"],
              states: { 0: "found", 5: "active" },
            },
            { kind: "array", label: "nums", values: [5, 4, 0, 3, 1, 6, 2], pointers: [{ name: "i", index: 5 }] },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Mark seen[5], jump to 6",
          body: "`seen[5] = True`, `i = nums[5] = 6`, `count = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seen",
              values: ["T", "F", "F", "F", "F", "T", "F"],
              states: { 0: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Same check for 6 and 2",
          body:
            "`seen[6]` is False → mark it and jump to 2, `count = 3`. `seen[2]` is False → mark it and jump to 0, `count = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seen",
              values: ["T", "F", "T", "F", "F", "T", "T"],
              states: { 0: "found", 2: "found", 5: "found", 6: "found" },
            },
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 0: "active", 2: "visited", 6: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "seen[0] is True → stop",
          body: "The walk came back to a marked index - the cycle is complete and it contained 4 indices.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seen",
              values: ["T", "F", "T", "F", "F", "T", "T"],
              states: { 0: "compare", 2: "found", 5: "found", 6: "found" },
            },
            { kind: "array", label: "nums", values: [5, 4, 0, 3, 1, 6, 2], pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "best = max(0, 4) = 4",
          body: "The first cycle already gives the best length.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "vars", items: [{ name: "best", value: "4", state: "found" }] }],
        },
        {
          title: "k = 1: two fresh indices",
          body:
            "Index 1 is still False: mark 1 → jump to 4 → mark 4 → back to 1, which is marked. `count = 2`, so `best` stays 4.\n\nk = 2..6 are either already marked or (k = 3) a self-loop of length 1 - the shared array skips them instantly.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "seen", values: ["T", "T", "T", "T", "T", "T", "T"] },
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 0, 3, 1, 6, 2],
              states: { 1: "visited", 4: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body: "Every index was walked once: the total work is O(n).",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "each index visited once · O(n)" }],
        },
      ],
    },
    {
      id: "mark-in-place",
      name: "Mark in place",
      tagline: "Overwrite visited values with a sentinel - the input array becomes the visited set.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for k in range(len(nums)):",
        "    if nums[k] != -1:",
        "        i, count = k, 0",
        "        while nums[i] != -1:",
        "            nxt = nums[i]",
        "            nums[i] = -1",
        "            i = nxt",
        "            count += 1",
        "        best = max(best, count)",
        "return best",
      ],
      code: `def array_nesting(nums):
    best = 0
    for k in range(len(nums)):
        if nums[k] != -1:
            i, count = k, 0
            while nums[i] != -1:
                nxt = nums[i]
                nums[i] = -1
                i = nxt
                count += 1
            best = max(best, count)
    return best`,
      steps: [
        {
          title: "Reuse nums as the visited array",
          body:
            "Instead of a second array, overwrite every visited value with a sentinel `-1`. A cell counts as visited exactly when it holds -1.\n\n`k = 0`, `best = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "warn",
            title: "The input is destroyed",
            text: "Marking in place is what buys O(1) space, but nums is unusable afterwards - copy it if the caller still needs it.",
          },
          visual: [
            { kind: "array", label: "nums", values: [5, 4, 0, 3, 1, 6, 2] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "nums[0] = 5 ≠ −1 → start a walk",
          body: "The outer check skips indices already consumed by an earlier cycle. 5 is not the sentinel, so a new cycle begins: `i = 0`, `count = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [5, 4, 0, 3, 1, 6, 2], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 0: nums[0] = 5 is unmarked",
          body: "The while checks the sentinel first: `nums[0] = 5`, so we may enter.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [5, 4, 0, 3, 1, 6, 2], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "nums[i]", value: "5" },
                { name: "marked?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Read 5, mark 0, move on",
          body: "`nxt = nums[0] = 5` is saved first, then `nums[0] = -1`, `i = 5`, `count = 1`. Reading before overwriting is what keeps the walk alive.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 4, 0, 3, 1, 6, 2],
              states: { 0: "out", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "5" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "i = 5: nums[5] = 6 is unmarked",
          body: "The sentinel check at index 5: `nums[5] = 6` ≠ -1 → enter again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 4, 0, 3, 1, 6, 2],
              states: { 0: "out", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "5" },
                { name: "nums[i]", value: "6" },
                { name: "marked?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Read 6, mark 5, move on",
          body: "`nxt = 6`, `nums[5] = -1`, `i = 6`, `count = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 4, 0, 3, 1, -1, 2],
              states: { 0: "out", 5: "out", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "6" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "6 → 2 → 0, marking each",
          body:
            "The same loop repeats: `nums[6] = 2` is unmarked → mark and move to 2 (`count = 3`); `nums[2] = 0` is unmarked → mark and move to 0 (`count = 4`). Now `nums[0]` is -1, so the walk stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 4, -1, 3, 1, -1, -1],
              states: { 0: "compare", 2: "out", 5: "out", 6: "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "best = max(0, 4) = 4",
          body: "The first cycle measured 4 indices.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "vars", items: [{ name: "best", value: "4", state: "found" }] }],
        },
        {
          title: "k = 1 and k = 3 finish the rest",
          body:
            "k = 1: `nums[1] = 4` is unmarked → mark 1, jump to 4 → mark 4, jump to 1, now -1 → `count = 2`, best stays 4. k = 3: self-loop → `count = 1`. Every later index is -1 and is skipped in O(1).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -1, -1, -1, -1, -1, -1],
              states: { 1: "out", 3: "out", 4: "out" },
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body: "Each index is marked exactly once, so the total work is O(n) with O(1) extra space - the input doubles as the visited set.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
