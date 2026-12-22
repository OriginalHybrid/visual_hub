import type { Lesson } from "../../lib/types";

export const movingStonesUntilConsecutive: Lesson = {
  question: 1033,
  statement:
    "Three stones sit at distinct positions `a`, `b`, `c` on a number line. In one move you pick up an endpoint stone (the lowest or highest) and drop it on an unoccupied integer position strictly inside the current range. The game ends when the stones occupy three consecutive positions. Return `[minimum moves, maximum moves]`.",
  example: {
    input: "a = 1, b = 2, c = 5",
    output: "[1, 2]",
    explanation: "Sorted: [1, 2, 5]. The quickest game is 5 → 3 (1 move). The longest is 5 → 4 then 4 → 3 (2 moves).",
  },
  tags: ["Math", "Brainteaser", "Sorting"],
  approaches: [
    {
      id: "search-every-game",
      name: "Search every game",
      tagline: "Play out every legal move recursively, memoised, and keep the shortest and longest game.",
      time: "O(R⁴) worst case",
      space: "O(R³)",
      pseudocode: [
        "play(x, y, z):                    # stones sorted",
        "    if z − x == 2: return [0, 0]   # already consecutive",
        "    lo, hi = ∞, 0",
        "    for k in x+1 .. z−1:           # every landing spot",
        "        if k == y: skip           # occupied",
        "        for nxt in [(k,y,z), (x,y,k)]:",
        "            sub = play(*sorted(nxt))",
        "            lo = min(lo, 1 + sub[0])",
        "            hi = max(hi, 1 + sub[1])",
        "    return [lo, hi]",
      ],
      code: `from functools import lru_cache

def num_moves(a, b, c):
    @lru_cache(None)
    def play(x, y, z):              # three stones, sorted
        if z - x == 2:             # already consecutive
            return (0, 0)
        lo, hi = float("inf"), 0
        for k in range(x + 1, z):   # every landing spot
            if k == y:
                continue
            for nxt in (sorted((k, y, z)), sorted((x, y, k))):
                nlo, nhi = play(*nxt)
                lo, hi = min(lo, 1 + nlo), max(hi, 1 + nhi)
        return (lo, hi)
    return list(play(*sorted((a, b, c))))`,
      steps: [
        {
          title: "Stones at 1, 2, 5",
          body:
            "Sorted positions: `x = 1`, `y = 2`, `z = 5`. The base case fires when `z - x == 2` - for three sorted stones that means they are consecutive and no move is left.\n\nHere `5 - 1 = 4`, so the game is not over and we search every move from this position. With `R = z - x` the whole state space stays small (R ≤ 99 for the given limits).",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: ["●", "●", "·", "·", "●"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 4: "active" },
              caption: "stones at 1, 2 and 5",
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdict: "too-big", verdictText: "4 ≠ 2 → not consecutive" },
            { kind: "frames", label: "call stack", frames: [{ name: "play(1, 2, 5)", args: "x = 1 · y = 2 · z = 5", state: "active" }] },
          ],
        },
        {
          title: "Every landing spot k",
          body:
            "A move drops an endpoint at some `k` with `x < k < z`, and never onto the middle stone. So `k` walks `2, 3, 4`: 2 is occupied by `y`, leaving 3 and 4.\n\nFor each open `k` the loop tries both drops - moving the left endpoint and moving the right one - so four children in total.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: ["●", "●", "·", "·", "●"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "muted", 3: "compare", 4: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "muted" },
                { name: "z", index: 4, tone: "mint" },
              ],
              caption: "k = 2 is taken · k = 3 and 4 are open",
            },
            { kind: "vars", label: "open spots", items: [{ name: "k", value: "3, 4" }] },
          ],
        },
        {
          title: "k = 3 · drop 1 → 3",
          body:
            "First child: take the left endpoint 1 and put it on 3. The stones become `[2, 3, 5]` and we recurse - the running best is not touched until the child reports back.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: ["·", "●", "●", "·", "●"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "active", 2: "found", 4: "active" },
              caption: "1 moved to 3 → [2, 3, 5]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(2, 3, 5)", args: "recurse", state: "active" },
                { name: "play(1, 2, 5)", args: "waiting for the child", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside [2, 3, 5]: one spot left",
          body:
            "Now `x = 2`, `y = 3`, `z = 5`: only `k = 4` is open. Dropping either endpoint there gives `[3, 4, 5]` or `[2, 3, 4]` - both consecutive, so both grandchildren return `[0, 0]`.\n\nThe child therefore returns `[1, 1]`: from `[2, 3, 5]` the game lasts exactly one more move, whatever we choose.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: ["·", "●", "●", "·", "●"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "active", 2: "active", 3: "compare", 4: "active" },
              caption: "k = 4 is the only open spot",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(2, 3, 5)", args: "returns [1, 1]", state: "returning" },
                { name: "play(3, 4, 5)", args: "[0, 0] - consecutive", state: "done" },
                { name: "play(2, 3, 4)", args: "[0, 0] - consecutive", state: "done" },
              ],
            },
          ],
        },
        {
          title: "k = 3 · drop 5 → 3",
          body:
            "Second child of `k = 3`: put the right endpoint on 3 → `[1, 2, 3]`. That is consecutive, so the base case returns `[0, 0]` immediately.\n\nCombine both children: `lo = min(∞, 1 + 1, 1 + 0) = 1` and `hi = max(0, 1 + 1, 1 + 0) = 2`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: ["●", "●", "●", "·", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              caption: "5 moved to 3 → [1, 2, 3]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "play(1, 2, 3)", args: "base case → [0, 0]", state: "done" },
                { name: "play(1, 2, 5)", args: "after k = 3 → [1, 2]", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "1", state: "found" }, { name: "hi", value: "2", state: "found" }] },
          ],
        },
        {
          title: "k = 4: the same story",
          body:
            "The other open spot mirrors it: `1 → 4` gives `[2, 4, 5]` and `5 → 4` gives `[1, 2, 4]`. Each child has exactly one landing spot left, so each finishes in one more move and returns `[1, 1]`.\n\nThe running best does not improve: `lo = min(1, 1 + 1, 1 + 1) = 1`, `hi = max(2, 1 + 1, 1 + 1) = 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: ["●", "●", "·", "●", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "muted", 3: "found", 4: "out" },
              caption: "after 5 → 4: [1, 2, 4]",
            },
            { kind: "vars", items: [{ name: "lo", value: "1" }, { name: "hi", value: "2" }] },
          ],
        },
        {
          title: "Every game searched → [1, 2]",
          body:
            "All four children were explored and the extremes kept: the shortest game takes 1 move, the longest 2 - exactly the expected answer.\n\nThis search is correct for any input, but it wanders through a whole tree of games. The next approaches compute the same two numbers directly.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: ["●", "●", "●", "·", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "min 1 · max 2" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window on sorted stones",
      tagline: "Pack as many stones as possible into 3 consecutive spots - the rest each move once.",
      time: "O(1) after sorting",
      space: "O(1)",
      pseudocode: [
        "stones = sorted([a, b, c])",
        "max_moves = stones[2] − stones[0] − 2",
        "left, min_moves = 0, ∞",
        "for right in range(3):",
        "    while stones[right] − stones[left] + 1 > 3:",
        "        left += 1",
        "    min_moves = min(min_moves, 3 − (right − left + 1))",
        "return [min_moves, max_moves]",
      ],
      code: `def num_moves(a, b, c):
    stones = sorted([a, b, c])
    max_moves = stones[2] - stones[0] - 2
    left, min_moves = 0, float("inf")
    for right in range(3):
        while stones[right] - stones[left] + 1 > 3:
            left += 1
        min_moves = min(min_moves, 3 - (right - left + 1))
    return [min_moves, max_moves]`,
      steps: [
        {
          title: "Sort the three stones",
          body:
            "Everything downstream needs the stones in order, so sort once: `[1, 2, 5]`. A window `[left..right]` will slide over this sorted array.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1, 2, 5],
              indexLabels: ["0", "1", "2"],
              caption: "x = 1 · y = 2 · z = 5",
            },
          ],
        },
        {
          title: "Max moves = empty holes",
          body:
            "Between 1 and 5 lie the positions 2, 3, 4 - three interior spots, one of them already holding the stone 2, so **two holes** are empty. Every move fills exactly one hole and shrinks the range, and you can always choose a move that shrinks it by exactly one - so the longest game ends after exactly `z - x - 2` moves.\n\n`5 - 1 = 4` then `4 - 2 = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "span", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", label: "holes = span − 2", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "longest game" },
            { kind: "vars", items: [{ name: "max_moves", value: "2", state: "found" }] },
          ],
        },
        {
          title: "right = 0 · window [1]",
          body:
            "For the minimum, find the largest group of stones that already fits inside 3 consecutive positions - those stones never move, and each outsider needs one move to join them.\n\nThe window is just `[1]`: span `1 - 1 + 1 = 1 ≤ 3`, it fits. Window size 1 → `min_moves = 3 - 1 = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1, 2, 5],
              window: { from: 0, to: 0 },
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "span", left: "1 − 1", op: "+", right: "1", result: "1", verdict: "match", verdictText: "1 ≤ 3 → fits" },
            { kind: "vars", items: [{ name: "window", value: "1" }, { name: "min_moves", value: "2", state: "new" }] },
          ],
        },
        {
          title: "right = 1 · window [1, 2]",
          body:
            "Grow the window: `[1, 2]` spans `2 - 1 + 1 = 2 ≤ 3` positions, still fine. Window size 2 → `min_moves = min(2, 3 - 2) = 1`.\n\nThat is the promise from the example: 1 and 2 stay, 5 jumps to 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1, 2, 5],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active", 2: "muted" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "span", left: "2 − 1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 ≤ 3 → fits" },
            { kind: "vars", items: [{ name: "window", value: "2" }, { name: "min_moves", value: "1", state: "found" }] },
          ],
        },
        {
          title: "right = 2 · span 5 > 3 → shrink",
          body:
            "Adding 5 makes the window `[1, 2, 5]` with span `5 - 1 + 1 = 5`, too wide for 3 consecutive spots. The while loop drops the left stone: `left = 1` gives `[2, 5]`, span `5 - 2 + 1 = 4` - still too wide, so `left = 2` and the window is `[5]`.\n\nStones dropped from the window are exactly the ones that will move.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "span before", left: "5 − 1", op: "+", right: "1", result: "5", verdict: "too-big", verdictText: "5 > 3 → drop 1" },
            { kind: "calc", label: "span after", left: "5 − 2", op: "+", right: "1", result: "4", verdict: "too-big", verdictText: "4 > 3 → drop 2" },
            {
              kind: "array",
              label: "stones",
              values: [1, 2, 5],
              window: { from: 2, to: 2 },
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Window [5] → min stays 1",
          body:
            "The final window holds one stone → `3 - 1 = 2`, but `min_moves` is already 1 and keeps the smaller value.\n\nThe best window was `[1, 2]`: two stones already packed, so exactly one move is needed - the answer for the minimum.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1, 2, 5],
              window: { from: 0, to: 1 },
              states: { 0: "found", 1: "found", 2: "active" },
            },
            { kind: "calc", label: "candidate", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "min_moves", value: "1", state: "found" }, { name: "max_moves", value: "2" }] },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Minimum 1 (slide 5 into the packed pair), maximum 2 (walk 5 → 4 → 3). Both numbers fell out of one sorted pass.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[1, 2]", sub: "min 1 · max 2" }],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed-form case analysis",
      tagline: "Look at the two gaps: they decide the minimum, and the span decides the maximum.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "x, y, z = sorted([a, b, c])",
        "if y == x + 1 and z == y + 1:",
        "    return [0, 0]",
        "min_moves = 1 if y − x <= 2 or z − y <= 2 else 2",
        "max_moves = z − x − 2",
        "return [min_moves, max_moves]",
      ],
      code: `def num_moves(a, b, c):
    x, y, z = sorted([a, b, c])
    if y == x + 1 and z == y + 1:
        return [0, 0]
    min_moves = 1 if y - x <= 2 or z - y <= 2 else 2
    return [min_moves, z - x - 2]`,
      steps: [
        {
          title: "Sort: x = 1, y = 2, z = 5",
          body: "The three positions in order. Every case below is decided by the two gaps `y - x` and `z - y`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1, 2, 5],
              indexLabels: ["x", "y", "z"],
            },
          ],
        },
        {
          title: "Already consecutive?",
          body:
            "Check the terminal case first: `y == x + 1` is `2 == 2` ✓, but `z == y + 1` is `5 == 3` ✗. Not consecutive - for example `[4, 3, 2]` would return `[0, 0]` right here.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "2", op: "==", right: "1 + 1", result: "True", verdict: "match", verdictText: "x and y adjacent" },
            { kind: "calc", left: "5", op: "==", right: "2 + 1", result: "False" },
            { kind: "vars", items: [{ name: "consecutive", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Left gap: 2 − 1 = 1",
          body:
            "The gap between the first two stones is `y - x = 1` - they are neighbours. A gap that small is the key to finishing in one move.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [1, 2, 5],
              indexLabels: ["x", "y", "z"],
              states: { 0: "active", 1: "active", 2: "muted" },
              connectors: [{ from: 0, to: 1, label: "gap 1", tone: "mint" }],
            },
            { kind: "calc", label: "left gap", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Gap ≤ 2 → min = 1",
          body:
            "Because `1 ≤ 2`, the first branch of `min_moves = 1 if ... else 2` is taken. The move: drop 5 next to the pair → `[1, 2, 3]`.\n\nThe `or` also short-circuits - the right gap is never even computed for this input.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: ["●", "●", "●", "·", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              caption: "5 → 3 finishes the game",
            },
            { kind: "vars", items: [{ name: "min_moves", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Both gaps ≥ 3 → min = 2",
          body:
            "When no pair is within 2, one move cannot finish: the third stone would have to complete a triple, and no two stones are close enough for that. Two moves always suffice - park one endpoint next to the middle stone, then the other.\n\nTake `[1, 5, 10]`: gaps 4 and 5 → 2 moves (`[1, 5, 10] → [1, 4, 5] → [3, 4, 5]`).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "a harder input", values: [1, 5, 10] },
            { kind: "calc", label: "left gap", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", label: "right gap", left: "10", op: "−", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "min_moves", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Max = z − x − 2 = 2",
          body:
            "The span is `5 - 1 = 4`; the interior positions 2, 3, 4 contain the middle stone plus two empty holes. One move per hole → `4 - 2 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "span", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", label: "max_moves", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "2 holes" },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Two gaps and one span - no search, no window, constant time. `[min_moves, max_moves] = [1, 2]`.",
          pseudoLine: 6,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "The three cases for the minimum",
            text: "0 moves if already consecutive, 1 if any pair is at most 2 apart, otherwise 2. Three stones can never need more.",
          },
          visual: [{ kind: "answer", label: "return", value: "[1, 2]", sub: "O(1) time · O(1) space" }],
        },
      ],
    },
  ],
};
