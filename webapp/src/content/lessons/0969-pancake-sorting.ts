import type { Lesson } from "../../lib/types";

export const pancakeSorting: Lesson = {
  question: 969,
  statement:
    "Given an array `arr` - a permutation of `1..n` - sort it using only pancake flips: pick an integer `k`, reverse the first `k` elements (`arr[0..k-1]`). Return the sequence of `k`s that sorts the array. Any valid answer is accepted.",
  example: {
    input: "arr = [3,2,4,1]",
    output: "[4,2,4,3]",
    explanation:
      "flip 4 → [1,4,2,3], flip 2 → [4,1,2,3], flip 4 → [3,2,1,4], flip 3 → [1,2,3,4]. Any valid sequence is accepted - the BFS approach below finds the shorter [2,3,4].",
  },
  tags: ["Array", "Sorting", "Greedy"],
  approaches: [
    {
      id: "bfs",
      name: "Brute force BFS",
      tagline: "Treat every flip sequence as a path: BFS over array states finds the shortest one that reaches the sorted array.",
      time: "O(n! · n²)",
      space: "O(n!)",
      pseudocode: [
        "start, goal = tuple(arr), tuple(sorted(arr))",
        "queue = [(start, [])]; seen = {start}",
        "while queue:",
        "    state, flips = queue.pop(0)",
        "    for k in 2..n:",
        "        nxt = reversed(state[:k]) + state[k:]",
        "        if nxt in seen: continue",
        "        if nxt == goal: return flips + [k]",
        "        seen.add(nxt); queue.append((nxt, flips + [k]))",
      ],
      code: `from collections import deque

def pancake_sort(arr):
    start, goal = tuple(arr), tuple(sorted(arr))
    queue = deque([(start, [])])
    seen = {start}
    while queue:
        state, flips = queue.popleft()
        for k in range(2, len(state) + 1):
            nxt = state[:k][::-1] + state[k:]
            if nxt in seen:
                continue
            if nxt == goal:
                return flips + [k]
            seen.add(nxt)
            queue.append((nxt, flips + [k]))
    return []`,
      steps: [
        {
          title: "Start state, goal state",
          body:
            "The most literal approach: search all possible flip sequences. Each array state is a node, each flip is an edge - and BFS visits states in order of how many flips it took, so the first time it touches the goal it is the shortest sequence.\n\n`start = (3,2,4,1)`, `goal = (1,2,3,4)`, and the queue begins with the start state and zero flips.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "start",
              values: [3, 2, 4, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "list",
              label: "queue (front first)",
              nodes: ["[3,2,4,1] · []"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "vars", items: [{ name: "goal", value: "[1,2,3,4]" }] },
          ],
        },
        {
          title: "Flip k = 2: [3,2] becomes [2,3]",
          body:
            "Pop the start state. Every prefix of length 2..4 is a legal flip; start with `k = 2`: reverse the first two cells and keep the rest.\n\n`[3,2,4,1] → [2,3,4,1]`. It is new, so it joins the queue with `flips = [2]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "state",
              values: [3, 2, 4, 1],
              window: { from: 0, to: 1 },
              states: { 0: "compare", 1: "compare" },
              caption: "reverse this window",
            },
            {
              kind: "array",
              label: "result",
              values: [2, 3, 4, 1],
              states: { 0: "found", 1: "found" },
              caption: "k = 2 → [2,3,4,1]",
            },
            {
              kind: "list",
              label: "queue (front first)",
              nodes: ["[2,3,4,1] · [2]"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Flip k = 3: [4,2,3,1]",
          body:
            "Next `k = 3`: reverse the first three cells of the start state: `[3,2,4] → [4,2,3]`, the tail `1` stays put.\n\nEnqueue `[4,2,3,1]` with `flips = [3]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "state",
              values: [3, 2, 4, 1],
              window: { from: 0, to: 2 },
              states: { 0: "compare", 1: "compare", 2: "compare" },
              caption: "reverse this window",
            },
            {
              kind: "array",
              label: "result",
              values: [4, 2, 3, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "k = 3 → [4,2,3,1]",
            },
            {
              kind: "list",
              label: "queue (front first)",
              nodes: ["[2,3,4,1] · [2]", "[4,2,3,1] · [3]"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Flip k = 4: [1,4,2,3]",
          body:
            "`k = 4` reverses the whole array: `[3,2,4,1] → [1,4,2,3]`, enqueued with `flips = [4]`.\n\nThe start state is fully expanded: three children, one per flip length.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "state",
              values: [3, 2, 4, 1],
              window: { from: 0, to: 3 },
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              caption: "reverse the whole array",
            },
            {
              kind: "array",
              label: "result",
              values: [1, 4, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "k = 4 → [1,4,2,3]",
            },
            {
              kind: "list",
              label: "queue (front first)",
              nodes: ["[2,3,4,1] · [2]", "[4,2,3,1] · [3]", "[1,4,2,3] · [4]"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Expand [2,3,4,1]: k = 3 gives [4,3,2,1]",
          body:
            "Pop `[2,3,4,1]`. `k = 2` would rebuild the start state (already seen), so the interesting flip is `k = 3`: `[2,3,4] → [4,3,2]`, giving `[4,3,2,1]`.\n\n`k = 4` also adds `[1,4,3,2]`. Both wait behind the two remaining depth-1 states.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "state",
              values: [2, 3, 4, 1],
              window: { from: 0, to: 2 },
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "muted" },
              caption: "reverse the first 3",
            },
            {
              kind: "array",
              label: "result",
              values: [4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "k = 3 → [4,3,2,1]",
            },
            {
              kind: "list",
              label: "queue (front first)",
              nodes: ["[4,2,3,1] · [3]", "[1,4,2,3] · [4]", "[4,3,2,1] · [2,3]", "[1,4,3,2] · [2,4]"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop [4,3,2,1] and flip 4",
          body:
            "The other depth-1 states expand too, none reaching the goal, and the first depth-2 state is `[4,3,2,1]`. Pop it and flip `k = 4`: `[4,3,2,1] → [1,2,3,4]`.\n\nThat reversal is a full reverse - the array comes out perfectly ascending.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "state",
              values: [4, 3, 2, 1],
              window: { from: 0, to: 3 },
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              caption: "reverse all 4",
            },
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "flips so far", value: "[2, 3]" }] },
          ],
        },
        {
          title: "Goal reached → return [2,3,4]",
          body:
            "`[1,2,3,4]` equals the goal, so return `flips + [4] = [2,3,4]`.\n\nBecause BFS explores by depth, no 2-flip sequence could have worked - this is a shortest answer. The price is the search space: up to n! states, which is why the next approach is smarter.",
          pseudoLine: 8,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Checking when generating",
            text: "Testing nxt == goal right after creating it is equivalent to checking on pop - BFS order guarantees the first hit is minimal.",
          },
          visual: [
            { kind: "answer", label: "return", value: "[2,3,4]", sub: "3 flips · shortest possible" },
          ],
        },
      ],
    },
    {
      id: "find-max-flip",
      name: "Find max and flip",
      tagline: "For size n..2: bring the largest of the prefix to the front with one flip, then flip it down into its final place.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for size from n down to 2:",
        "    i = index of max(arr[0:size])",
        "    if i == size - 1: continue      # already in place",
        "    if i > 0:",
        "        flip(i + 1); result.append(i + 1)",
        "    flip(size); result.append(size)",
        "return result",
      ],
      code: `def pancake_sort(arr):
    result = []
    for size in range(len(arr), 1, -1):
        i = arr.index(max(arr[:size]))
        if i == size - 1:
            continue
        if i > 0:
            arr[:i + 1] = arr[:i + 1][::-1]
            result.append(i + 1)
        arr[:size] = arr[:size][::-1]
        result.append(size)
    return result`,
      steps: [
        {
          title: "size = 4: the max is 4 at index 2",
          body:
            "The classic pancake algorithm sorts from the back. For `size = 4`, find the largest value in the first 4 cells and where it sits: `max([3,2,4,1]) = 4` at index `i = 2`.\n\nA flip can only reverse a prefix - so the plan is: lift 4 to the front, then flip it down to the end.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 4, 1],
              window: { from: 0, to: 3 },
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
              caption: "max of arr[0:4] is 4",
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "4" },
                { name: "i", value: "2" },
                { name: "max", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2 ≠ 3 → flip 3: 4 to the front",
          body:
            "4 is not already at index `size - 1 = 3`, so flip the prefix ending at it: `k = i + 1 = 3`.\n\n`[3,2,4] → [4,2,3]`, so `arr = [4,2,3,1]` and `result = [3]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 1],
              states: { 0: "found" },
              pointers: [{ name: "max", index: 0 }],
              caption: "after flip 3",
            },
            { kind: "vars", items: [{ name: "result", value: "[3]" }] },
          ],
        },
        {
          title: "Flip 4: 4 lands at the end",
          body:
            "Now 4 is at the front, so flipping the whole prefix of length `size = 4` sends it to the back.\n\n`[4,2,3,1] → [1,3,2,4]`, `result = [3,4]`. Index 3 is final - never touched again.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 2, 4],
              states: { 3: "found" },
              caption: "4 is locked in place",
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 4]" }] },
          ],
        },
        {
          title: "size = 3: the max is 3 at index 1",
          body:
            "Shrink the working prefix: `size = 3`. Among `[1,3,2]` the largest is 3, at `i = 1`.\n\nAgain compute the position first - the flips depend entirely on `i`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 2, 4],
              window: { from: 0, to: 2 },
              states: { 1: "compare", 3: "out" },
              pointers: [{ name: "i", index: 1 }],
              caption: "max of arr[0:3] is 3",
            },
            { kind: "vars", items: [{ name: "size", value: "3" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "Flip 2: [3,1,2,4]",
          body:
            "`i = 1 ≠ 2`, so first flip `k = i + 1 = 2` to bring 3 forward: `[1,3] → [3,1]`.\n\n`arr = [3,1,2,4]`, `result = [3,4,2]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 2, 4],
              states: { 0: "found", 3: "out" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 4, 2]" }] },
          ],
        },
        {
          title: "Flip 3: 3 lands in place",
          body:
            "Flip the first `size = 3` cells: `[3,1,2] → [2,1,3]`.\n\n`arr = [2,1,3,4]`, `result = [3,4,2,3]`. Now both 3 and 4 are locked.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 4],
              states: { 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 4, 2, 3]" }] },
          ],
        },
        {
          title: "size = 2: the max is 2 at index 0",
          body:
            "Last round: `size = 2`, `max([2,1]) = 2` at `i = 0`.\n\nThis time the maximum is already at the front - the first flip would be pointless.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 4],
              window: { from: 0, to: 1 },
              states: { 0: "compare", 2: "out", 3: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "size", value: "2" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "i = 0 → skip the first flip",
          body:
            "The guard `if i > 0` fails, so no `i + 1` flip is emitted. Flipping 1 would reverse a single element - a no-op.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 4],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "i > 0", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Flip 2: [1,2,3,4]",
          body:
            "The final flip of length 2 swaps the last two unsorted cells: `[2,1] → [1,2]`.\n\n`arr = [1,2,3,4]`, `result = [3,4,2,3,2]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[3,4,2,3,2]" }] },
          ],
        },
        {
          title: "Sorted - return the flips",
          body:
            "Every size placed one value at the back, so the array is sorted. At most `2n - 3` flips are emitted, and each round scans at most `n` cells - O(n²) time, O(1) extra space beyond the output.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "[3,4,2,3,2]", sub: "5 flips · O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "inversion-count",
      name: "Inversion count (Fenwick tree)",
      tagline: "Count how many earlier values are smaller than each element - that count says exactly where it belongs, and which flips rotate it there.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "result = []; bit = Fenwick tree of zeros",
        "for i, x in enumerate(arr):",
        "    smaller = query(x - 1)        # earlier values < x",
        "    add(x)",
        "    if smaller == i: continue    # largest so far: in place",
        "    if smaller == 0:            # smallest so far: front",
        "        if i > 1: result.append(i)",
        "        result.append(i + 1)",
        "    else:                       # slot after the smaller ones",
        "        if smaller > 1: result.append(smaller)",
        "        result.append(i); result.append(i + 1); result.append(smaller + 1)",
        "return result",
      ],
      code: `def pancake_sort(arr):
    n = len(arr)
    bit = [0] * (n + 1)
    def add(v):
        while v <= n:
            bit[v] += 1
            v += v & -v
    def query(v):                      # inserted values <= v
        total = 0
        while v > 0:
            total += bit[v]
            v -= v & -v
        return total
    result = []
    for i, x in enumerate(arr):
        smaller = query(x - 1)         # earlier values < x
        add(x)
        if smaller == i: continue     # largest so far: in place
        if smaller == 0:              # smallest so far: front
            result += [i] * (i > 1) + [i + 1]
        else:                         # after the smaller ones
            result += [smaller] * (smaller > 1) + [i, i + 1, smaller + 1]
    return result`,
      steps: [
        {
          title: "Keep a sorted prefix, count smaller values",
          body:
            "After processing index `i`, the first `i + 1` cells are sorted. When `x = arr[i]` arrives, `smaller` = how many earlier values are less than `x` tells us where `x` belongs: after exactly those `smaller` values.\n\nA Fenwick tree (`bit`) answers \"how many inserted values ≤ v?\" in O(log n), so the whole pass is O(n log n).",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 4, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "inserted values", entries: [], emptyHint: "nothing yet" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "i = 0, x = 3: how many values < 3?",
          body:
            "`query(x - 1) = query(2)` counts inserted values ≤ 2. Nothing has been inserted yet, so `smaller = 0`.\n\nThen `add(3)` records the value for later elements.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 4, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "inserted values", entries: [], emptyHint: "no value ≤ 2" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "x - 1", value: "2" },
                { name: "smaller", value: "0" },
              ],
            },
          ],
        },
        {
          title: "smaller = 0 = i → skip",
          body:
            "`smaller == i` means x is the largest value seen so far - it is already at the end of the sorted prefix. Emit nothing, continue.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 4, 1],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "inserted values", entries: [{ key: "3", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "smaller", value: "0" },
                { name: "i", value: "0" },
                { name: "verdict", value: "in place", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1, x = 2: query(1) = 0",
          body:
            "The inserted values are `{3}`. Count those ≤ `x - 1 = 1`: 3 is too big, so `smaller = 0`.\n\n`add(2)` inserts it into the Fenwick tree.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 2, 4, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "inserted values",
              entries: [{ key: "3", value: "> 1", state: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "x - 1", value: "1" },
                { name: "smaller", value: "0" },
              ],
            },
          ],
        },
        {
          title: "smaller = 0 → flip 2: [2,3,4,1]",
          body:
            "`0 < i` and no earlier value is smaller, so 2 is the smallest seen value and belongs at the front. With `i = 1` a single flip of length 2 does it: `[3,2] → [2,3]`.\n\n`result = [2]`, prefix `[2,3]` now sorted.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 1],
              window: { from: 0, to: 1 },
              states: { 0: "found", 1: "found" },
              caption: "after flip 2",
            },
            { kind: "vars", items: [{ name: "result", value: "[2]" }] },
          ],
        },
        {
          title: "i = 2, x = 4: query(3) = 2",
          body:
            "Inserted `{2,3}` are both ≤ 3, so `smaller = 2`.\n\n`add(4)` records the new maximum.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "inserted values",
              entries: [
                { key: "2", value: "≤ 3", state: "found" },
                { key: "3", value: "≤ 3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "x", value: "4" }, { name: "x - 1", value: "3" }, { name: "smaller", value: "2" }] },
          ],
        },
        {
          title: "smaller = 2 = i → skip again",
          body:
            "4 is larger than everything before it, so it is already in place at the end of the prefix. No flips. `[2,3,4]` stays sorted.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "inserted values",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "smaller", value: "2" },
                { name: "i", value: "2" },
                { name: "verdict", value: "in place", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3, x = 1: query(0) = 0",
          body:
            "Now `x = 1`, so `query(x - 1) = query(0)`: no inserted value is ≤ 0, hence `smaller = 0`.\n\n1 is the smallest of all four values - it belongs at the very front.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 3, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "inserted values",
              entries: [
                { key: "2", value: "> 0", state: "muted" },
                { key: "3", value: "> 0", state: "muted" },
                { key: "4", value: "> 0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "x", value: "1" }, { name: "smaller", value: "0" }] },
          ],
        },
        {
          title: "i = 3 > 1 → flip 3 first",
          body:
            "For `smaller = 0` with `i > 1` the algorithm emits two flips: `i` then `i + 1`. Why? Reversing a prefix twice rotates the front element to the front while keeping the rest in order.\n\nFlip 3: `[2,3,4,1] → [4,3,2,1]`.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1],
              window: { from: 0, to: 2 },
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "after flip 3",
            },
            { kind: "vars", items: [{ name: "result", value: "[2, 3]" }] },
          ],
        },
        {
          title: "Then flip 4: [1,2,3,4]",
          body:
            "Flip all four: `[4,3,2,1] → [1,2,3,4]`. The double reversal rotated 1 to the front and restored the ascending order of the others.\n\n`result = [2,3,4]` - and no flip was ever actually needed to compute it: the counts alone determined the sequence.",
          pseudoLine: 8,
          codeLine: 20,
          note: {
            kind: "tip",
            title: "The middle case",
            text: "When 0 < smaller < i the value belongs in the middle; the code emits [smaller], [i], [i+1], [smaller+1] to rotate it into that slot. None occurred in this example.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[2, 3, 4]" }] },
          ],
        },
        {
          title: "Return the flip sequence",
          body:
            "The loop is done and every value sits in its sorted slot: return `[2,3,4]`.\n\nEach element costs one Fenwick query and one update, both O(log n) - O(n log n) total, the best here.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            { kind: "answer", label: "return", value: "[2,3,4]", sub: "verified: [3,2,4,1] → [1,2,3,4] · O(n log n)" },
          ],
        },
      ],
    },
  ],
};
