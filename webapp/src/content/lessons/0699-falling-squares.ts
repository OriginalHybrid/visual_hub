import type { Lesson } from "../../lib/types";

const NODE_LABELS = ["n1 [0-3]", "n2 [0-1]", "n3 [2-3]", "n4 [0]", "n5 [1]", "n6 [2]", "n7 [3]"];

export const fallingSquares: Lesson = {
  question: 699,
  statement:
    "Squares fall one by one onto a number line. `positions[i] = [left, side]` means square i has side length `side` and spans `[left, left + side)`. Each square drops until it lands on the floor or on top of an earlier square. After each drop, record the maximum height of all squares. Return that array of maxima.",
  example: {
    input: "positions = [[1,2],[2,3],[6,1]]",
    output: "[2, 5, 5]",
    explanation:
      "The first square spans [1,3) and is 2 tall. The second spans [2,5), lands on the first, so its top is 2 + 3 = 5. The third spans [6,7), lands on the floor at height 1, so the global maximum stays 5.",
  },
  tags: ["Array", "Segment Tree", "Ordered Set"],
  approaches: [
    {
      id: "brute-overlap",
      name: "Stack on every overlapping square",
      tagline: "Simulate the physics literally: a square lands on the tallest square it overlaps.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "placed = []                  # (left, right, top) of each square",
        "answer = []",
        "for left, side in positions:",
        "    right = left + side",
        "    base = 0",
        "    for l, r, top in placed:",
        "        if l < right and left < r:      # overlap?",
        "            base = max(base, top)",
        "    top = base + side",
        "    placed.append((left, right, top))",
        "    answer.append(max(answer[-1] if answer else 0, top))",
        "return answer",
      ],
      code: `def falling_squares(positions):
    placed = []                    # (left, right, top) of each square
    answer = []
    for left, side in positions:
        right = left + side
        base = 0
        for l, r, top in placed:
            if l < right and left < r:      # overlap?
                base = max(base, top)
        top = base + side
        placed.append((left, right, top))
        answer.append(max(answer[-1] if answer else 0, top))
    return answer`,
      steps: [
        {
          title: "Square 0 spans [1, 3)",
          body:
            "Every square is a half-open interval `[left, left + side)` plus a top height. The first square has `left = 1, side = 2`, so `right = 1 + 2 = 3`.\n\n`placed` is still empty - there is nothing underneath yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "number line (bar k = segment k to k+1)",
              values: [0, 0, 0, 0, 0, 0, 0],
              states: { 1: "active", 2: "active" },
              caption: "the new square covers [1, 3): segments 1-2 and 2-3",
            },
            { kind: "hash", label: "placed", entries: [], emptyHint: "no squares placed yet" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "side", value: "2" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Nothing below → top = 0 + 2",
          body:
            "The inner loop has nothing to check, so `base` stays 0. The square's top is `base + side = 0 + 2 = 2` - it rests on the floor.\n\nStore it in `placed` and record the running maximum: `max(0, 2) = 2`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "number line (bar k = segment k to k+1)",
              values: [0, 2, 2, 0, 0, 0, 0],
              states: { 1: "found", 2: "found" },
            },
            { kind: "hash", label: "placed", entries: [{ key: "[1, 3)", value: "top 2", state: "new" }] },
            { kind: "calc", label: "top = base + side", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "answer", value: "[2]", state: "found" },
                { name: "highest", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Square 1 spans [2, 5)",
          body:
            "Next square: `left = 2, side = 3`, so `right = 2 + 3 = 5`. It covers segments 2-3, 3-4 and 4-5.\n\nNow `placed` holds one square to test against.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "number line (bar k = segment k to k+1)",
              values: [0, 2, 2, 0, 0, 0, 0],
              states: { 1: "visited", 2: "active", 3: "active", 4: "active" },
              caption: "new square [2, 5) overlaps the first at segment 2-3",
            },
            { kind: "hash", label: "placed", entries: [{ key: "[1, 3)", value: "top 2" }] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "side", value: "3" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Overlap with [1, 3)?",
          body:
            "Two intervals overlap when each one starts before the other ends: `l < right` **and** `left < r`. Compute both halves for `[1, 3)` against `[2, 5)`.\n\n`1 < 5` is True and `2 < 3` is True - so they do overlap.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3) top 2", "[2, 5) side 3"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "stored", index: 0 },
                { name: "new", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "overlap?", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "l < right",
              left: "1",
              op: "<",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "old starts before new ends",
            },
            {
              kind: "calc",
              label: "left < r",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "new starts before old ends → overlap",
            },
          ],
        },
        {
          title: "base = max(0, 2) = 2",
          body:
            "Because they overlap, the new square can land on `[1, 3)`, whose top is 2: `base = max(0, 2) = 2`.\n\n`base` is the height of whatever sits directly below the new square.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "placed", entries: [{ key: "[1, 3)", value: "top 2", state: "found" }] },
            { kind: "vars", label: "landing height", items: [{ name: "base", value: "max(0, 2) = 2", state: "found" }] },
          ],
        },
        {
          title: "top = 2 + 3 = 5",
          body:
            "Stack the side length on the base: `top = 2 + 3 = 5`. Store `[2, 5) top 5` in `placed` and update the running maximum `max(2, 5) = 5`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "number line (bar k = segment k to k+1)",
              values: [0, 2, 5, 5, 5, 0, 0],
              states: { 1: "visited", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "placed",
              entries: [
                { key: "[1, 3)", value: "top 2" },
                { key: "[2, 5)", value: "top 5", state: "new" },
              ],
            },
            { kind: "calc", label: "top = base + side", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "answer", value: "[2, 5]", state: "found" },
                { name: "highest", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Square 2 spans [6, 7)",
          body:
            "Last square: `left = 6, side = 1`, so `right = 7`. It sits far to the right of both stored squares.\n\nTest it against each one - overlap needs **both** halves to be true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "number line (bar k = segment k to k+1)",
              values: [0, 2, 5, 5, 5, 0, 0],
              states: { 6: "active" },
              caption: "new square [6, 7)",
            },
            {
              kind: "hash",
              label: "placed",
              entries: [
                { key: "[1, 3)", value: "top 2" },
                { key: "[2, 5)", value: "top 5" },
              ],
            },
            { kind: "vars", items: [{ name: "right", value: "7" }] },
          ],
        },
        {
          title: "No overlap with either square",
          body:
            "Against `[1, 3)`: `1 < 7` is True but `6 < 3` is False. Against `[2, 5)`: `2 < 7` is True but `6 < 5` is False.\n\nOne False is enough - neither square is below, so `base` stays 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "placed",
              entries: [
                { key: "[1, 3)", value: "top 2" },
                { key: "[2, 5)", value: "top 5" },
              ],
            },
            {
              kind: "calc",
              label: "[1, 3) vs [6, 7)",
              left: "6",
              op: "<",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "6 is not before 3 → no overlap",
            },
            {
              kind: "calc",
              label: "[2, 5) vs [6, 7)",
              left: "6",
              op: "<",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "6 is not before 5 → no overlap",
            },
            { kind: "vars", items: [{ name: "base", value: "0" }] },
          ],
        },
        {
          title: "top = 1, maximum stays 5",
          body:
            "Landing on the floor gives `top = 0 + 1 = 1`. The running maximum compares `max(5, 1) = 5`, so the answer gains 5 once more: `[2, 5, 5]`.\n\nAll squares are placed - return the answer.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "number line (bar k = segment k to k+1)",
              values: [0, 2, 5, 5, 5, 0, 1],
              states: { 6: "found" },
            },
            { kind: "calc", label: "top = base + side", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "max(5, 1)", value: "5" },
                { name: "answer", value: "[2, 5, 5]", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 5, 5]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "compressed-heights",
      name: "Coordinate compression + scan",
      tagline: "Only square edges matter: compress every endpoint, keep one height per point, scan the covered slice.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "xs = sorted set of all left and left+side-1",
        "index = {x: i for i, x in enumerate(xs)}",
        "heights = [0] * len(xs)",
        "answer, highest = [], 0",
        "for left, side in positions:",
        "    lo, hi = index[left], index[left+side-1]",
        "    base = max(heights[lo:hi+1])",
        "    top = base + side",
        "    for i in range(lo, hi+1):",
        "        heights[i] = top",
        "    highest = max(highest, top)",
        "    answer.append(highest)",
        "return answer",
      ],
      code: `def falling_squares(positions):
    xs = sorted({x for left, size in positions for x in (left, left + size - 1)})
    index = {x: i for i, x in enumerate(xs)}
    heights = [0] * len(xs)
    answer, highest = [], 0
    for left, size in positions:
        lo, hi = index[left], index[left + size - 1]
        base = max(heights[lo:hi + 1])
        top = base + size
        for i in range(lo, hi + 1):
            heights[i] = top
        highest = max(highest, top)
        answer.append(highest)
    return answer`,
      steps: [
        {
          title: "Compress every endpoint",
          body:
            "A square only changes the height at its own edges, so collect every `left` and every `left + side - 1`: `[1, 2, 4, 6]`. Map each coordinate to an index and start all heights at 0.\n\nWhy `left + side - 1`? Squares are half-open: `[1, 3)` and `[3, 5)` touch but share no area, so they must never stack. Using the last covered integer point keeps touching squares disjoint.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "xs (compressed points)", values: [1, 2, 4, 6], indexLabels: [0, 1, 2, 3] },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "4", value: "2" },
                { key: "6", value: "3" },
              ],
            },
            {
              kind: "bars",
              label: "heights (x = 1, 2, 4, 6)",
              values: [0, 0, 0, 0],
              caption: "heights[i] = tallest square covering point xs[i]",
            },
          ],
        },
        {
          title: "Square 0: lo = 0, hi = 1",
          body:
            "For `[1, 3)`: `lo = index[1] = 0` and `hi = index[1 + 2 - 1] = index[2] = 1`. The square covers the points at x = 1 and x = 2.\n\nLook those two heights up before taking a maximum.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights (x = 1, 2, 4, 6)",
              values: [0, 0, 0, 0],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0", state: "active" },
                { key: "2", value: "1", state: "active" },
                { key: "4", value: "2", state: "muted" },
                { key: "6", value: "3", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "1" },
              ],
            },
          ],
        },
        {
          title: "base = max(0, 0) = 0 → top 2",
          body:
            "The tallest point under the square is `max(heights[0:2]) = max(0, 0) = 0`, so `top = 0 + 2 = 2`. Paint the whole slice with 2 and `highest` becomes 2.\n\n`answer = [2]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "heights (x = 1, 2, 4, 6)",
              values: [2, 2, 0, 0],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "top = base + size", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "answer", value: "[2]", state: "found" },
                { name: "highest", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Square 1: lo = 1, hi = 2",
          body:
            "For `[2, 5)`: `lo = index[2] = 1`, `hi = index[2 + 3 - 1] = index[4] = 2`. It covers x = 2 and x = 4.\n\nThe slice `heights[1:3]` now contains the height painted by the first square.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights (x = 1, 2, 4, 6)",
              values: [2, 2, 0, 0],
              states: { 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "1", state: "active" },
                { key: "4", value: "2", state: "active" },
                { key: "6", value: "3", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "2" },
              ],
            },
          ],
        },
        {
          title: "base = max(2, 0) = 2",
          body:
            "Read the slice: `heights[1] = 2` and `heights[2] = 0`, so `base = max(2, 0) = 2`. The new square lands on the first one's top.\n\nNothing is painted yet - first we know how high it sits.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "heights (x = 1, 2, 4, 6)",
              values: [2, 2, 0, 0],
              states: { 1: "found", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "heights[1:3]", value: "[2, 0]" },
                { name: "base", value: "max(2, 0) = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "top = 2 + 3 = 5, paint [1:3]",
          body:
            "Stack the side: `top = 2 + 3 = 5`. Every covered point becomes 5 → `heights = [2, 5, 5, 0]`, and `highest = max(2, 5) = 5` → `answer = [2, 5]`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "heights (x = 1, 2, 4, 6)",
              values: [2, 5, 5, 0],
              states: { 1: "found", 2: "found" },
            },
            { kind: "calc", label: "top = base + size", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "answer", value: "[2, 5]", state: "found" },
                { name: "highest", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Square 2: lo = hi = 3",
          body:
            "For `[6, 7)`: `lo = index[6] = 3` and `hi = index[6 + 1 - 1] = 3` - a single point. Its slice is `heights[3:4] = [0]`, so `base = 0`.\n\nThe point x = 6 is far right of everything painted so far.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights (x = 1, 2, 4, 6)",
              values: [2, 5, 5, 0],
              states: { 3: "active" },
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "4", value: "2", state: "muted" },
                { key: "6", value: "3", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "3" },
                { name: "base", value: "max(0) = 0" },
              ],
            },
          ],
        },
        {
          title: "top = 1, highest stays 5",
          body:
            "`top = 0 + 1 = 1` paints index 3 → `[2, 5, 5, 1]`. The maximum compares `max(5, 1) = 5`, so `answer = [2, 5, 5]`.\n\nEvery square was placed once - return the answer.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "heights (x = 1, 2, 4, 6)",
              values: [2, 5, 5, 1],
              states: { 3: "found" },
            },
            { kind: "calc", label: "top = base + size", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "answer", value: "[2, 5, 5]", state: "found" }] },
            { kind: "answer", label: "return", value: "[2, 5, 5]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "lazy-segment-tree",
      name: "Segment tree with lazy max",
      tagline: "Same compressed points, but a segment tree answers the range maximum and paints the range in O(log n).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "xs = sorted endpoints; index = {x: i}; n = len(xs)",
        "tree, lazy = [0] * (4n), [0] * (4n)",
        "def update(node, lo, hi, l, r, h):",
        "    if l <= lo and hi <= r:",
        "        tree[node] = lazy[node] = max(tree[node], h)",
        "        return",
        "    mid = (lo + hi) // 2",
        "    if l <= mid: update(2*node, lo, mid, l, r, h)",
        "    if r > mid:  update(2*node+1, mid+1, hi, l, r, h)",
        "    tree[node] = max(tree[node], tree[2*node], tree[2*node+1])",
        "def query(node, lo, hi, l, r, carry=0):",
        "    carry = max(carry, lazy[node])",
        "    if l <= lo and hi <= r:",
        "        return max(carry, tree[node])",
        "    mid = (lo + hi) // 2",
        "    best = 0",
        "    if l <= mid: best = query(2*node, lo, mid, l, r, carry)",
        "    if r > mid:  best = max(best, query(2*node+1, mid+1, hi, l, r, carry))",
        "    return best",
        "answer, highest = [], 0",
        "for left, size in positions:",
        "    lo, hi = index[left], index[left+size-1]",
        "    top = query(1, 0, n-1, lo, hi) + size",
        "    update(1, 0, n-1, lo, hi, top)",
        "    highest = max(highest, top)",
        "    answer.append(highest)",
        "return answer",
      ],
      code: `def falling_squares(positions):
    xs = sorted({x for left, size in positions for x in (left, left + size - 1)})
    index = {x: i for i, x in enumerate(xs)}
    n = len(xs)
    tree, lazy = [0] * (4 * n), [0] * (4 * n)

    def update(node, lo, hi, l, r, h):
        if l <= lo and hi <= r:
            tree[node] = lazy[node] = max(tree[node], h)
            return
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * node, lo, mid, l, r, h)
        if r > mid:
            update(2 * node + 1, mid + 1, hi, l, r, h)
        tree[node] = max(tree[node], tree[2 * node], tree[2 * node + 1])

    def query(node, lo, hi, l, r, carry=0):
        carry = max(carry, lazy[node])
        if l <= lo and hi <= r:
            return max(carry, tree[node])
        mid = (lo + hi) // 2
        best = 0
        if l <= mid:
            best = query(2 * node, lo, mid, l, r, carry)
        if r > mid:
            best = max(best, query(2 * node + 1, mid + 1, hi, l, r, carry))
        return best

    answer, highest = [], 0
    for left, size in positions:
        lo, hi = index[left], index[left + size - 1]
        top = query(1, 0, n - 1, lo, hi) + size
        update(1, 0, n - 1, lo, hi, top)
        highest = max(highest, top)
        answer.append(highest)
    return answer`,
      steps: [
        {
          title: "Compress, then lay out the tree",
          body:
            "Reuse the compressed points `xs = [1, 2, 4, 6]`, but now they are leaves of a segment tree. Node 1 covers the whole range `[0, 3]`, node 2 covers `[0, 1]`, node 3 covers `[2, 3]`, and leaves 4-7 are the single points.\n\nEach node stores the **maximum** height in its range, and `lazy` remembers a value applied to the whole node that has not been pushed to its children yet.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "xs", values: [1, 2, 4, 6] },
            { kind: "array", label: "tree", values: [0, 0, 0, 0, 0, 0, 0], indexLabels: NODE_LABELS },
            { kind: "array", label: "lazy", values: [0, 0, 0, 0, 0, 0, 0], indexLabels: NODE_LABELS },
          ],
        },
        {
          title: "Square 0: query [0, 1]",
          body:
            "`query(1, [0, 3], l=0, r=1)` starts at the root. Does the node fit inside the range? `l <= lo and hi <= r` → `0 <= 0` is True but `3 <= 1` is False, so split at mid = 1.\n\nOnly the left child `[0, 1]` can contain the range. There `0 <= 0` and `1 <= 1` are both True: return `max(carry=0, tree[2]=0) = 0`.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "array", label: "tree", values: [0, 0, 0, 0, 0, 0, 0], indexLabels: NODE_LABELS, states: { 0: "active", 1: "compare" } },
            {
              kind: "calc",
              label: "[0,3] inside [0,1]?",
              left: "3",
              op: "≤",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "hi > r → split",
            },
            {
              kind: "frames",
              label: "query calls",
              frames: [
                { name: "query", args: "node=2 [0,1] → covered, returns 0", state: "returning" },
                { name: "query", args: "node=1 [0,3]", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "l, r", value: "0, 1" },
                { name: "carry", value: "max(0, lazy[2]=0) = 0" },
                { name: "returns", value: "max(0, tree[2]=0) = 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "top = 0 + 2, paint [0, 1]",
          body:
            "The query said 0, so `top = 0 + 2 = 2`. `update(1, [0,3], [0,1], 2)` descends to node 2, which is fully covered: `tree[2] = lazy[2] = max(0, 2) = 2`, then it stops.\n\nOn the way back up, `tree[1] = max(0, 2, 0) = 2`. Answer: `[2]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "tree", values: [2, 2, 0, 0, 0, 0, 0], indexLabels: NODE_LABELS, states: { 0: "found", 1: "found" } },
            { kind: "array", label: "lazy", values: [0, 2, 0, 0, 0, 0, 0], indexLabels: NODE_LABELS, states: { 1: "found" } },
            { kind: "calc", label: "top = base + size", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "answer", value: "[2]", state: "found" },
                { name: "highest", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Square 1: query [1, 2], left half",
          body:
            "`query(1, [0,3], [1,2])` splits at the root. The left child is entered with `carry = max(0, lazy[2]=2) = 2` - the lazy value applies to everything inside.\n\nNode 2 `[0,1]` does not contain `[1,2]` (`1 <= 0` is False), so it splits at mid 0. The left child is skipped; node 5 `[1,1]` is covered and returns `max(carry=2, tree[5]=0) = 2`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "array", label: "tree", values: [2, 2, 0, 0, 0, 0, 0], indexLabels: NODE_LABELS, states: { 1: "active", 4: "compare" } },
            { kind: "array", label: "lazy", values: [0, 2, 0, 0, 0, 0, 0], indexLabels: NODE_LABELS, states: { 1: "active" } },
            {
              kind: "calc",
              label: "[0,1] inside [1,2]?",
              left: "1",
              op: "≤",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "range starts right of the node",
            },
            {
              kind: "frames",
              label: "query calls",
              frames: [
                { name: "query", args: "node=5 [1,1] → returns 2", state: "returning" },
                { name: "query", args: "node=2 [0,1] carry=2", state: "active" },
                { name: "query", args: "node=1 [0,3]", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "carry", value: "max(0, 2) = 2", state: "active" }, { name: "returns", value: "max(2, tree[5]=0) = 2" }] },
          ],
        },
        {
          title: "Right half: node 3 → 0",
          body:
            "Back at the root, the right child node 3 `[2, 3]` is entered with `carry = max(0, lazy[3]=0) = 0`. `[1, 2]` is not inside it (`1 <= 2` is True, but `3 <= 2` is False) → split at mid 2.\n\nNode 6 `[2,2]` is covered and returns `max(0, tree[6]=0) = 0`. The right half contributes nothing.",
          pseudoLine: 18,
          codeLine: 27,
          visual: [
            { kind: "array", label: "tree", values: [2, 2, 0, 0, 0, 0, 0], indexLabels: NODE_LABELS, states: { 2: "active", 5: "compare" } },
            {
              kind: "calc",
              label: "[2,3] inside [1,2]?",
              left: "3",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "hi > r → split",
            },
            {
              kind: "frames",
              label: "query calls",
              frames: [
                { name: "query", args: "node=6 [2,2] → returns 0", state: "returning" },
                { name: "query", args: "node=3 [2,3]", state: "active" },
                { name: "query", args: "node=1 [0,3]", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "max(0, tree[6]=0) = 0" }] },
          ],
        },
        {
          title: "best = max(2, 0) = 2 → top 5",
          body:
            "The two halves return 2 and 0, so the root query returns `max(2, 0) = 2` - the tallest square under `[1, 2]`. Stacking the side gives `top = 2 + 3 = 5`.",
          pseudoLine: 19,
          codeLine: 28,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left half", value: "2" },
                { name: "right half", value: "0" },
                { name: "best", value: "max(2, 0) = 2", state: "found" },
              ],
            },
            { kind: "calc", label: "top = best + size", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "frames",
              label: "query calls",
              frames: [{ name: "query", args: "node=1 → returns 2", state: "returning" }],
            },
          ],
        },
        {
          title: "Update [1, 2] with 5",
          body:
            "`update` paints 5 on the covered nodes: node 5 and node 6 get `tree = lazy = 5`. Recomputing upwards: `tree[2] = max(2, 0, 5) = 5`, `tree[3] = max(0, 5, 0) = 5`, and `tree[1] = max(2, 5, 5) = 5`.\n\n`highest = max(2, 5) = 5` → answer `[2, 5]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "array", label: "tree", values: [5, 5, 5, 0, 5, 5, 0], indexLabels: NODE_LABELS, states: { 0: "found", 1: "found", 2: "found", 4: "active", 5: "active" } },
            { kind: "array", label: "lazy", values: [0, 2, 0, 0, 5, 5, 0], indexLabels: NODE_LABELS, states: { 4: "found", 5: "found" } },
            {
              kind: "vars",
              items: [
                { name: "tree[2]", value: "max(2, 0, 5) = 5" },
                { name: "tree[3]", value: "max(0, 5, 0) = 5" },
                { name: "tree[1]", value: "max(2, 5, 5) = 5" },
                { name: "answer", value: "[2, 5]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Square 2: query [3, 3] → 0",
          body:
            "`[6, 7)` maps to the single point index 3. The query walks root → node 3 `[2,3]` → node 7 `[3,3]`, where the range fits exactly. `carry = max(0, lazy[7]=0) = 0` and `tree[7] = 0`, so it returns 0.\n\n`top = 0 + 1 = 1`.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "array", label: "tree", values: [5, 5, 5, 0, 5, 5, 0], indexLabels: NODE_LABELS, states: { 6: "compare" } },
            { kind: "calc", label: "top = 0 + 1", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "frames",
              label: "query calls",
              frames: [
                { name: "query", args: "node=7 [3,3] → returns 0", state: "returning" },
                { name: "query", args: "node=3 [2,3]", state: "waiting" },
                { name: "query", args: "node=1 [0,3]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Paint 1 at index 3 → return",
          body:
            "Patching node 7 with 1 does not change the maxima above it: `tree[3] = max(5, 5, 1) = 5`, `tree[1] = max(5, 5, 5) = 5`. So `highest` stays 5 and the answer is `[2, 5, 5]`.\n\nEach placement is one query plus one update, both O(log n) - O(n log n) overall.",
          pseudoLine: 25,
          codeLine: 35,
          visual: [
            { kind: "array", label: "tree", values: [5, 5, 5, 0, 5, 5, 1], indexLabels: NODE_LABELS, states: { 6: "found" } },
            { kind: "vars", items: [{ name: "answer", value: "[2, 5, 5]", state: "found" }] },
            { kind: "answer", label: "return", value: "[2, 5, 5]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
