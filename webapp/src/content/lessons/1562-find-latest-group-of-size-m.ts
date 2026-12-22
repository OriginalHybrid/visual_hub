import type { Lesson } from "../../lib/types";

export const findLatestGroupOfSizeM: Lesson = {
  question: 1562,
  statement:
    "You are given a permutation `arr` of `1..n` and an integer `m`. A binary string of length `n` starts as all zeros; at step `i` (1-indexed) the bit at position `arr[i-1]` becomes `1`. A group is a maximal block of consecutive `1`s. Return the latest step at which some group has exactly `m` ones, or `-1` if that never happens.",
  example: {
    input: "arr = [3,5,1,2,4], m = 1",
    output: "4",
    explanation:
      "After step 4 the string is 11101 - the lone 1 at position 5 is still a group of size 1. After step 5 it is 11111, one group of size 5.",
  },
  tags: ["Array", "Union Find", "Simulation"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate + scan",
      tagline: "Flip one bit per step, then rescan the whole string for a run of exactly m.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "latest = -1",
        "for step in 0 .. n-1:",
        "    filled[arr[step] - 1] = 1        # flip one bit",
        "    collect the length of every run of 1s",
        "    if m is one of those lengths:",
        "        latest = step + 1",
        "return latest",
      ],
      code: `def find_latest_step(arr, m):
    n = len(arr)
    filled = [0] * n
    latest = -1
    for step in range(n):
        filled[arr[step] - 1] = 1
        runs, run = [], 0
        for bit in filled + [0]:
            if bit:
                run += 1
            else:
                if run:
                    runs.append(run)
                run = 0
        if m in runs:
            latest = step + 1
    return latest`,
      steps: [
        {
          title: "An empty strip and a counter",
          body:
            "`filled` is the binary string - five zeros at the start. `latest` remembers the last step at which some run of 1s had length exactly `m = 1`.\n\nAfter every flip we rescan the whole strip and collect every run length. That rescan is what makes this approach slow.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "filled",
              values: [0, 0, 0, 0, 0],
              indexLabels: [1, 2, 3, 4, 5],
              caption: "positions 1..5, all 0",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "1" },
                { name: "latest", value: "−1" },
                { name: "runs", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Step 1: flip position 3",
          body:
            "`arr[0] = 3`, so position 3 turns on: `00000 → 00100`.\n\nThis single write is the only change the step makes to the strip - everything else is reading.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "filled",
              values: [0, 0, 1, 0, 0],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "active" },
              pointers: [{ name: "arr[0]", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "step", value: "1" },
                { name: "latest", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "Scan: runs = [1] → latest = 1",
          body:
            "Walking the strip (with a sentinel 0 appended so the last run closes) yields exactly one run of 1s: `[1]`.\n\nSince `1` is among the run lengths, `latest` becomes `1`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "filled",
              values: [0, 0, 1, 0, 0],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "found" },
              caption: "the only run has length 1",
            },
            {
              kind: "vars",
              items: [
                { name: "runs", value: "[1]" },
                { name: "latest", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Step 2: flip position 5",
          body:
            "`arr[1] = 5` → `00101`. Position 5 is isolated, so a second run of length 1 appears next to the first.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "filled",
              values: [0, 0, 1, 0, 1],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "visited", 4: "active" },
              pointers: [{ name: "arr[1]", index: 4 }],
            },
            { kind: "vars", items: [{ name: "step", value: "2" }] },
          ],
        },
        {
          title: "Scan: runs = [1, 1] → latest = 2",
          body:
            "Two runs, both of length 1. `m = 1` is present again, so `latest` moves to `2`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "filled",
              values: [0, 0, 1, 0, 1],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "runs", value: "[1, 1]" },
                { name: "latest", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Steps 3-4: a run of 3 grows, one 1 survives",
          body:
            "Step 3 flips position 1 → `10101`, three runs of 1, so `latest = 3`. Step 4 flips position 2 and joins 1-2-3 into one run: `11101`.\n\nThe run lengths are now `[3, 1]`. The big run no longer counts, but the lone 1 at position 5 still has length 1, so `latest = 4`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "filled",
              values: [1, 1, 1, 0, 1],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "muted", 4: "found" },
              pointers: [{ name: "arr[3]", index: 1 }],
              caption: "runs: 111 (length 3) and 1 (length 1)",
            },
            {
              kind: "vars",
              items: [
                { name: "runs", value: "[3, 1]" },
                { name: "latest", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Step 5: one run of 5 - no update",
          body:
            "The last flip fills position 4: `11111`. The only run has length 5, so `m = 1` is not present and `latest` stays at 4.\n\n`[3, 1]` from the previous step was the last time a run of length 1 existed.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "filled",
              values: [1, 1, 1, 1, 1],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "runs", value: "[5]" },
                { name: "latest", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The latest step with a group of exactly `m = 1` ones was step 4 - the state after it still had the lone 1 at position 5.\n\nEvery step rescanned all `n` positions, so the total work is O(n²). The next approaches avoid the rescan.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "after step 4",
              values: [1, 1, 1, 0, 1],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 4: "found" },
              caption: "the size-1 group at position 5",
            },
            { kind: "answer", label: "return", value: "4", sub: "latest step with a group of size 1" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Activated positions merge with active neighbours; a counter tracks how many groups have each size.",
      time: "O(n α(n))",
      space: "O(n)",
      pseudocode: [
        "parent = [0 .. n-1], size = [1] * n, active = [False] * n",
        "count = {}                 # group size -> how many groups",
        "latest = -1",
        "for step, x in enumerate(arr):",
        "    i = x - 1",
        "    active[i] = True; count[1] += 1",
        "    for j in (i - 1, i + 1):",
        "        if j is active:",
        "            merge the two groups, updating count",
        "    if count[m] > 0: latest = step + 1",
        "return latest",
      ],
      code: `def find_latest_step(arr, m):
    n = len(arr)
    parent, size, active = list(range(n)), [1] * n, [False] * n
    count, latest = {}, -1

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for step, x in enumerate(arr):
        i = x - 1
        active[i] = True
        count[1] = count.get(1, 0) + 1
        for j in (i - 1, i + 1):
            if 0 <= j < n and active[j]:
                a, b = find(i), find(j)
                if size[a] < size[b]:
                    a, b = b, a
                count[size[a]] -= 1
                count[size[b]] -= 1
                parent[b] = a
                size[a] += size[b]
                count[size[a]] = count.get(size[a], 0) + 1
        if count.get(m, 0) > 0:
            latest = step + 1
    return latest`,
      steps: [
        {
          title: "Every position starts alone",
          body:
            "`parent[i] = i` and `size[i] = 1`: each position is its own group of one. `active` is still all `False` and `count` is empty.\n\n`count` is the key idea: `count[s]` says how many current groups have size `s`. Then “is there a group of size m?” is a single dictionary lookup.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              caption: "nothing activated yet",
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "no groups yet" },
            { kind: "vars", items: [{ name: "latest", value: "−1" }] },
          ],
        },
        {
          title: "Step 1: activate 3",
          body:
            "`x = 3 → i = 2`. Position 3 becomes active and starts as a group of size 1: `count[1] = 1`.\n\nNeither neighbour is active, so nothing merges. `count[m] = count[1] = 1 > 0`, so `latest = 1`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1 group", state: "new" }] },
            { kind: "vars", items: [{ name: "latest", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Step 2: activate 5",
          body:
            "`x = 5 → i = 4`. A second isolated group of size 1 appears: `count[1] = 2`.\n\nAgain `count[1] > 0`, so `latest = 2`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "muted", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "2 groups", state: "active" }] },
            { kind: "vars", items: [{ name: "latest", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Step 3: activate 1",
          body:
            "`x = 1 → i = 0`. Position 1 is active but position 2 is not, so it stays alone: `count[1] = 3`.\n\n`latest = 3`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "muted", 2: "visited", 3: "muted", 4: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "3 groups", state: "active" }] },
            { kind: "vars", items: [{ name: "latest", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Step 4: activate 2, merge with 1",
          body:
            "`x = 2 → i = 1`. Left neighbour 1 is active, so the two groups merge: size 1 + 1 = 2. `count[1]` drops from 3 to 2 and `count[2]` becomes 1.\n\nOne neighbour is left to check - the merge with position 3 is next.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "active", 2: "visited", 3: "muted", 4: "visited" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "1 + 1", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2 groups" },
                { key: "2", value: "1 group", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Step 4: merge with 3 as well",
          body:
            "The right neighbour 3 is active too, so the size-2 group joins the size-1 group: `count[2]` drops to 0, `count[1]` drops to 1, and `count[3]` becomes 1.\n\n`count[1] > 0` (the group at position 5), so `latest = 4`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "visited" },
              connectors: [{ from: 1, to: 2, label: "2 + 1", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1 group" },
                { key: "3", value: "1 group", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "latest", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Step 5: activate 4 - everything merges",
          body:
            "`i = 3` activates and touches both sides: the size-3 group on the left and the size-1 group on the right.\n\nMerging gives one group of size 5: `count = {5: 1}`. `count[1]` is now 0, so no group of size 1 exists and `latest` stays 4.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "5", value: "1 group", state: "new" }] },
            { kind: "vars", items: [{ name: "latest", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Each activation touches at most two neighbours, and a merge is two `find` calls. With path compression and union by size that is O(α(n)) per operation - near constant - for O(n α(n)) overall.\n\nThe answer is still the last step where `count[m]` was positive.",
          pseudoLine: 11,
          codeLine: 28,
          visual: [
            { kind: "hash", label: "final count", entries: [{ key: "5", value: "1 group" }] },
            { kind: "answer", label: "return", value: "4", sub: "O(n α(n)) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "boundary-lengths",
      name: "Boundary lengths",
      tagline: "Store each group's size just outside its two ends, so a flip reads and rewrites it in O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if m == n: return n          # the final group is never split",
        "length = [0] * (n + 2)       # sentinels at index 0 and n + 1",
        "latest = -1",
        "for step, x in enumerate(arr):",
        "    left, right = length[x - 1], length[x + 1]",
        "    if left == m or right == m:",
        "        latest = step        # the size-m group is about to die",
        "    length[x - left] = length[x + right] = left + right + 1",
        "return latest",
      ],
      code: `def find_latest_step(arr, m):
    n = len(arr)
    if m == n:
        return n
    length = [0] * (n + 2)
    latest = -1
    for step, x in enumerate(arr):
        left, right = length[x - 1], length[x + 1]
        if left == m or right == m:
            latest = step
        length[x - left] = length[x + right] = left + right + 1
    return latest`,
      steps: [
        {
          title: "Sizes live just outside each group",
          body:
            "`length[p]` stores the size of a group at its endpoints: if a group spans `[L..R]`, then `length[L] = length[R] = R - L + 1`.\n\nWhy endpoints? When position `x` activates, a group directly on its left must end at `x - 1`, and a group on its right must start at `x + 1` - so `length[x - 1]` and `length[x + 1]` are exactly the two neighbouring sizes. Index 0 and index `n + 1` are sentinels that stay 0, so those reads never go out of range.",
          pseudoLine: 2,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Special case m == n",
            text: "If m equals n, the final row is one group of size n and it is never destroyed, so the answer is n - that is the early return on lines 3-4.",
          },
          visual: [
            {
              kind: "array",
              label: "length",
              values: [0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "n = 5 · indices 0 and 6 are sentinels",
            },
            { kind: "vars", items: [{ name: "m", value: "1" }, { name: "latest", value: "−1" }] },
          ],
        },
        {
          title: "Step 0: activate 3",
          body:
            "Read the neighbours of position 3: `length[2] = 0` and `length[4] = 0` - no group on either side.\n\nThe merged group has size `0 + 0 + 1 = 1`, written at its two endpoints (both are index 3 for a single cell): `length[3] = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "length",
              values: [0, 0, 0, 1, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 2: "compare", 3: "found", 4: "compare" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", label: "new size", left: "0 + 0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Steps 1-2: activate 5 and 1",
          body:
            "`x = 5`: neighbours are `length[4] = 0` and `length[6] = 0` → `length[5] = 1`.\n\n`x = 1`: neighbours are `length[0] = 0` and `length[2] = 0` → `length[1] = 1`.\n\nThree isolated groups of size 1, each recorded at its own boundaries.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "length",
              values: [0, 1, 0, 1, 0, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 1: "found", 3: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "latest", value: "−1" }] },
          ],
        },
        {
          title: "Step 3: x = 2 - both neighbours are 1",
          body:
            "`left = length[1] = 1` and `right = length[3] = 1`. Both equal `m = 1`, so the group of size 1 is about to be swallowed.\n\n`latest = step` records **3**, not 4: after 3 flips the size-1 group existed, and this 4th flip destroys it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "length",
              values: [0, 1, 0, 1, 0, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 1: "compare", 3: "compare", 5: "visited" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "1" },
                { name: "latest", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Merge: [1..3] has size 3",
          body:
            "The new group spans positions 1 to 3, so its size is written at its two endpoints: `length[1] = length[3] = 1 + 1 + 1 = 3`.\n\nThe old entries at 1 and 3 are overwritten - they described the two smaller groups.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "length",
              values: [0, 3, 0, 3, 0, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 1: "found", 3: "found", 5: "visited" },
            },
            { kind: "calc", label: "new size", left: "1 + 1", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Step 4: x = 4 - the right side is 1",
          body:
            "`left = length[3] = 3`, `right = length[5] = 1`. The right neighbour equals `m = 1`, so `latest = 4`: the group at position 5 existed after 4 flips and dies now.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "length",
              values: [0, 3, 0, 3, 0, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 3: "compare", 5: "compare" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "1" },
                { name: "latest", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Merge: [1..5] has size 5",
          body:
            "`length[4 - 3] = length[4 + 1] = 3 + 1 + 1 = 5`, so `length[1] = length[5] = 5`.\n\nOne group of five remains, and no group of size 1 is left.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "length",
              values: [0, 5, 0, 3, 0, 5, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 1: "found", 5: "found" },
            },
            { kind: "calc", label: "new size", left: "3 + 1", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every flip does a constant amount of work - two reads, up to two writes - so the whole pass is O(n) time with O(n) extra space.\n\n`latest` was last updated at step 4, which is the answer.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "length", values: [0, 5, 0, 3, 0, 5, 0], indexLabels: [0, 1, 2, 3, 4, 5, 6] },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
