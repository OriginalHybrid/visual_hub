import type { Lesson } from "../../lib/types";

export const movingStonesUntilConsecutiveII: Lesson = {
  question: 1040,
  statement:
    "Stones sit at distinct positions on a number line, given as `stones`. In one move you pick up a stone at an endpoint (the minimum or maximum position) and drop it on an unoccupied spot inside, so it is no longer an endpoint. The game ends when the stones occupy consecutive positions. Return `[minimum_moves, maximum_moves]` - the shortest game with optimal play, and the longest game possible.",
  example: {
    input: "stones = [7, 4, 9]",
    output: "[1, 2]",
    explanation:
      "Sorted: [4, 7, 9]. One move finishes: 4 → 8 gives [7, 8, 9]. The longest game lasts two moves, e.g. 9 → 5 then 4 → 6 gives [5, 6, 7].",
  },
  tags: ["Array", "Math", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "check-every-block",
      name: "Check every block",
      tagline: "The final stones fill n consecutive spots - try every possible block and count what is already inside.",
      time: "O((max - min) · n)",
      space: "O(1)",
      pseudocode: [
        "sort stones",
        "min_moves = n",
        "for start from min to max:",
        "    inside = stones in [start, start + n)",
        "    k = len(inside)",
        "    if n - k == 1 and inside are consecutive:",
        "        min_moves = min(min_moves, 2)",
        "    else:",
        "        min_moves = min(min_moves, n - k)",
        "max_moves = max(a[-1] - a[1], a[-2] - a[0]) - (n - 2)",
        "return [min_moves, max_moves]",
      ],
      code: `def num_moves_stones_ii(stones):
    a = sorted(stones)
    n = len(a)
    min_moves = n
    for start in range(a[0], a[-1] + 1):
        inside = [x for x in a if start <= x < start + n]
        k = len(inside)
        if n - k == 1 and inside[-1] - inside[0] == k - 1:
            min_moves = min(min_moves, 2)
        else:
            min_moves = min(min_moves, n - k)
    max_moves = max(a[-1] - a[1], a[-2] - a[0]) - (n - 2)
    return [min_moves, max_moves]`,
      steps: [
        {
          title: "Sort, then try every block",
          body:
            "Only the order on the line matters, so sort first: `[4, 7, 9]`.\n\nThe end state is `n = 3` consecutive positions - some block `[start, start + 2]`. The most literal plan: try every start from 4 to 9, count the stones it contains, and keep the cheapest outcome. `min_moves` starts at `n = 3`, a safe upper bound.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "stones (sorted)", values: [4, 7, 9] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "min_moves", value: "3" },
              ],
            },
          ],
        },
        {
          title: "start = 4: block [4, 6]",
          body:
            "The block ends at `start + n - 1 = 4 + 2 = 6`. Only the stone 4 lies inside - 7 and 9 are past the end - so `k = 1`.\n\n`n - k = 2` stones must move in, and the corner branch does not apply (`n - k` is not 1): `min_moves = min(3, 2) = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "calc", label: "block end", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "4" },
                { name: "k", value: "1" },
                { name: "min_moves", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "start = 5: block [5, 7]",
          body:
            "`5 + 2 = 7`, so the block is `[5, 7]`: the stone 7 is inside, 4 is before it and 9 is after it. `k = 1` again, so `min_moves` stays 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              states: { 0: "out", 1: "found", 2: "out" },
            },
            { kind: "calc", label: "block end", left: "5", op: "+", right: "2", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "5" },
                { name: "k", value: "1" },
                { name: "min_moves", value: "2" },
              ],
            },
          ],
        },
        {
          title: "start = 6: block [6, 8]",
          body: "`6 + 2 = 8`, block `[6, 8]`: again only 7 is inside, `k = 1`. Still 2 moves.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              states: { 0: "out", 1: "found", 2: "out" },
            },
            { kind: "calc", label: "block end", left: "6", op: "+", right: "2", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "6" },
                { name: "k", value: "1" },
                { name: "min_moves", value: "2" },
              ],
            },
          ],
        },
        {
          title: "start = 7: block [7, 9] holds both",
          body:
            "Now `k = 2`, so `n - k = 1` and the corner branch is entered: are the 2 stones consecutive? Their gap is `9 - 7 = 2`, not `k - 1 = 1` - no.\n\nThe corner case matters when they are consecutive, like `[1, 2, 3, 4]` plus 7: the outsider cannot fill the only gap, because it would land as the new endpoint, so it takes 2 moves. Here the else branch gives `min_moves = min(2, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              states: { 0: "out", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              label: "gap between the 2 stones",
              left: "9",
              op: "−",
              right: "7",
              result: "2",
              verdict: "too-big",
              verdictText: "≠ k − 1 = 1 → not consecutive",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "n − k", value: "1" },
                { name: "min_moves", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "start = 8 and 9: no better block",
          body:
            "The last two blocks are `[8, 10]` and `[9, 11]` - each contains only the stone 9, so `k = 1` and the cost is 2.\n\nThe full scan is in the table: no start beats 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "start → k",
              entries: [
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "2", state: "found" },
                { key: "8", value: "1" },
                { key: "9", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "min_moves", value: "1", state: "found" }] },
          ],
        },
        {
          title: "max_moves: count the holes",
          body:
            "For the maximum, every move plugs exactly one hole, and you can keep plugging until the stones are packed. You cannot use the boundary gap on one side - the traveling stone finally jumps over it - so the maximum is `holes - smaller boundary gap`.\n\nRight pair `[7, 9]`: `9 - 7 - 1 = 1` hole. Left pair `[4, 7]`: `7 - 4 - 1 = 2` holes. Keep the larger.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "holes in [7, 9]", left: "9 − 7", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "holes in [4, 7]", left: "7 − 4", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "max_moves", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "The minimum game takes 1 move, the longest takes 2 - exactly the expected answer for `[7, 4, 9]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "[1, 2]", sub: "min 1 · max 2" }],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window on sorted stones",
      tagline: "One window that only grows right: shrink it only while it spans more than n positions.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort stones",
        "left, min_moves = 0, n",
        "for right from 0 to n-1:",
        "    while a[right] - a[left] + 1 > n:",
        "        left += 1",
        "    window = right - left + 1",
        "    if n - window == 1 and span == n - 1:",
        "        min_moves = min(min_moves, 2)",
        "    else:",
        "        min_moves = min(min_moves, n - window)",
        "max_moves = max(a[-1] - a[1], a[-2] - a[0]) - (n - 2)",
        "return [min_moves, max_moves]",
      ],
      code: `def num_moves_stones_ii(stones):
    a = sorted(stones)
    n = len(a)
    left, min_moves = 0, n
    for right in range(n):
        while a[right] - a[left] + 1 > n:
            left += 1
        window = right - left + 1
        if n - window == 1 and a[right] - a[left] + 1 == n - 1:
            min_moves = min(min_moves, 2)
        else:
            min_moves = min(min_moves, n - window)
    max_moves = max(a[-1] - a[1], a[-2] - a[0]) - (n - 2)
    return [min_moves, max_moves]`,
      steps: [
        {
          title: "Sort and open a window",
          body:
            "The block scan wasted time on starts that hold nothing new. Instead, put a window `[left..right]` directly on the sorted stones: it is meant to fit inside `n = 3` consecutive positions - those stones stay put, everything outside moves in.\n\n`min_moves` starts at `n = 3`, a safe upper bound (you never need more than `n - 1` moves). `right` will sweep from 0 to 2.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              window: { from: 0, to: 0 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "min_moves", value: "3" },
              ],
            },
          ],
        },
        {
          title: "right = 0: span is 1",
          body:
            "The window is just `[4]`. Its span is `a[right] - a[left] + 1 = 4 - 4 + 1 = 1` position - comfortably ≤ 3, so the while loop does not run.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "span",
              left: "4 − 4",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ n = 3 → fits",
            },
          ],
        },
        {
          title: "window = 1 → 2 moves",
          body:
            "The window holds `right - left + 1 = 1` stone, so `n - window = 2` stones are outside and must move in. `min_moves` drops from 3 to 2.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              window: { from: 0, to: 0 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "moves", left: "n − window", op: "=", right: "3 − 1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "window", value: "1" },
                { name: "min_moves", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 1: span is 4 → too wide",
          body:
            "Now the window is `[4, 7]`: `7 - 4 + 1 = 4` positions, wider than `n = 3`. No block of 3 can ever hold both stones, so before counting anything the window must shrink.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "span",
              left: "7 − 4",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > n = 3 → shrink",
            },
          ],
        },
        {
          title: "Drop 4: left moves to 1",
          body:
            "The while loop advances `left` past the stone 4, so the window becomes `[7]` and 4 is discarded - it is the stone that will move.\n\n`window = 1`, `n - window = 2`, and `min_moves` stays 2: no improvement.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              window: { from: 1, to: 1 },
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: "1" },
                { name: "moves", value: "2" },
                { name: "min_moves", value: "2" },
              ],
            },
          ],
        },
        {
          title: "right = 2: span is 3 → fits",
          body:
            "The window is `[7, 9]`: `9 - 7 + 1 = 3 ≤ 3`. Three consecutive positions can hold both stones, so nothing is dropped this time.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "active", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "span",
              left: "9 − 7",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ n = 3 → fits",
            },
          ],
        },
        {
          title: "One stone outside - but not consecutive",
          body:
            "`n - window = 3 - 2 = 1`, so this is the `n - 1` case. The corner branch asks: is the span exactly `n - 1 = 2`? It is 3, so no - the two stones are not consecutive.\n\nThe corner case exists because when `n - 1` stones are consecutive and one outsider remains, the outsider cannot fill the single gap: it would become the new endpoint. Then the answer is 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "stones outside", left: "n − window", op: "=", right: "3 − 2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "span", value: "3" },
                { name: "n − 1", value: "2" },
                { name: "corner case", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Else branch: 1 move",
          body:
            "The usual branch runs: `min_moves = min(2, n - window) = min(2, 1) = 1`.\n\nMove the outsider 4 to 8 and the stones are `[7, 8, 9]` - the same answer the block scan found, but now in a single sweep.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [4, 7, 9],
              window: { from: 1, to: 2 },
              states: { 0: "active", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "min_moves", left: "min(min_moves, n − window)", op: "=", right: "min(2, 1)", result: "1" },
          ],
        },
        {
          title: "max_moves: count the holes",
          body:
            "The maximum is the same short count as before: every move plugs one hole, and only the holes on the packed side are usable.\n\nRight pair `[7, 9]`: `9 - 7 - 1 = 1`. Left pair `[4, 7]`: `7 - 4 - 1 = 2`. Take the larger.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "holes in [7, 9]", left: "9 − 7", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "holes in [4, 7]", left: "7 − 4", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "max_moves", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Each stone enters and leaves the window at most once, so after the sort the scan is linear - the optimal approach. The answer is `[1, 2]`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "[1, 2]", sub: "O(n log n) time · O(1) space" }],
        },
      ],
    },
  ],
};
