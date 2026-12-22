import type { Lesson } from "../../lib/types";

export const minimumNumberOfIncrementsOnSubarraysToFormTargetArray: Lesson = {
  question: 1526,
  statement:
    "You start with an array of zeros the same length as `target`. In one operation, pick any subarray and add 1 to every element in it. Return the minimum number of operations needed to build `target`.",
  example: {
    input: "target = [1,2,3,2,1]",
    output: "3",
    explanation:
      "[0,0,0,0,0] → [1,1,1,1,1] → [1,2,2,2,1] → [1,2,3,2,1] takes exactly 3 operations.",
  },
  tags: ["Array", "Greedy", "Stack"],
  approaches: [
    {
      id: "peel-layers",
      name: "Peel layers",
      tagline: "Undo the operations: each round removes the bottom layer of every positive run.",
      time: "O(n · max(target))",
      space: "O(n)",
      pseudocode: [
        "remaining = target[:]          # heights still missing",
        "ops = 0",
        "while any(remaining):",
        "    i = 0",
        "    while i < len(remaining):",
        "        if remaining[i] > 0:",
        "            # one operation covers this whole positive run",
        "            while i < len(remaining) and remaining[i] > 0:",
        "                remaining[i] -= 1",
        "                i += 1",
        "            ops += 1",
        "        else:",
        "            i += 1",
        "return ops",
      ],
      code: `def min_operations(target):
    remaining = target[:]
    ops = 0
    while any(remaining):
        i = 0
        while i < len(remaining):
            if remaining[i] > 0:
                while i < len(remaining) and remaining[i] > 0:
                    remaining[i] -= 1
                    i += 1
                ops += 1
            else:
                i += 1
    return ops`,
      steps: [
        {
          title: "Reverse the operations",
          body:
            "Building `target` from zeros with `+1` on subarrays is the same process as shrinking `target` back to zeros with `-1` on subarrays. So simulate the reverse: keep a copy `remaining` and count the rounds until it is empty.\n\nIn one round, every maximal run of positive cells can be decremented together - a run is contiguous, exactly like a subarray - so each run costs one operation.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 2, 1],
            },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "[1,2,3,2,1]" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1 · one run",
          body:
            "Scan from index 0: cell 0 is positive, so a run starts and keeps going while cells stay positive. All five cells qualify, so the whole array is one run.\n\nOne run means one operation can cover it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [1, 2, 3, 2, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 4 },
              caption: "the whole array is one positive run",
            },
          ],
        },
        {
          title: "Round 1 · peel",
          body:
            "Decrement every cell of the run and count the operation: `remaining = [0,1,2,1,0]`, `ops = 1`.\n\nThe zeros at the ends now split the array - the next round works on a shorter run.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [0, 1, 2, 1, 0],
              states: { 0: "out", 1: "active", 2: "active", 3: "active", 4: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "1", state: "active" },
                { name: "round", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 2 · run 1..3",
          body:
            "Scan again: index 0 is zero, so it is skipped; indexes 1, 2 and 3 are positive and form one run. Decrement it: `remaining = [0,0,1,0,0]`, `ops = 2`.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [0, 0, 1, 0, 0],
              states: { 0: "out", 1: "out", 2: "active", 3: "out", 4: "out" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "2", state: "active" },
                { name: "round", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Round 3 · the last peak",
          body:
            "Only index 2 is still positive - a run of length one. Decrement it: `remaining = [0,0,0,0,0]`, `ops = 3`.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: [0, 0, 0, 0, 0],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "3", state: "active" },
                { name: "round", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Nothing left · return 3",
          body:
            "`any(remaining)` is false, so the loop stops and we return `ops = 3`.\n\nThe count is minimal because each round peels exactly the operations that must exist at that layer - but the simulation repeats one round per layer, which is slow when the heights are large.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "three peeled layers",
            },
          ],
        },
      ],
    },
    {
      id: "divide-at-minimum",
      name: "Divide at the minimum",
      tagline: "The lowest column fixes how many full-width layers exist - then recurse on each taller block.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "solve(lo, hi, base):",
        "    if lo >= hi:",
        "        return 0",
        "    low = min(target[lo:hi])",
        "    ops = low - base              # layers base+1..low span [lo, hi)",
        "    i = lo",
        "    while i < hi:",
        "        if target[i] == low:",
        "            i += 1                # nothing above low here",
        "        else:",
        "            j = i",
        "            while j < hi and target[j] > low:",
        "                j += 1            # a block strictly above low",
        "            ops += solve(i, j, low)",
        "            i = j",
        "    return ops",
        "return solve(0, len(target), 0)",
      ],
      code: `def min_operations(target):
    def solve(lo, hi, base):
        if lo >= hi:
            return 0
        low = min(target[lo:hi])
        ops = low - base
        i = lo
        while i < hi:
            if target[i] == low:
                i += 1
                continue
            j = i
            while j < hi and target[j] > low:
                j += 1
            ops += solve(i, j, low)
            i = j
        return ops

    return solve(0, len(target), 0)`,
      steps: [
        {
          title: "Layers become runs",
          body:
            "Think of the skyline as horizontal layers: at height `y`, the columns with `target[i] >= y` form runs, and each run is one operation. So the answer is the total number of runs over all heights.\n\n`solve(lo, hi, base)` counts the layers above `base` inside `[lo, hi)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 2, 1],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 5, 0)", state: "active" }],
            },
          ],
        },
        {
          title: "Split at the lowest column",
          body:
            "The minimum of the segment is `low = 1`. Every layer from `base+1` to `low` covers the whole segment, which costs `low - base = 1` operation.\n\nAbove `low`, the segment breaks at each column equal to `low` - here one block, `[2,3,2]` at indexes 1..3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 2, 1],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "found" },
              window: { from: 1, to: 3 },
              caption: "the block above the minimum",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 5, 0)", state: "active" }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "low", value: "1" },
                { name: "ops", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Recurse on [2,3,2]",
          body:
            "Call `solve(1, 4, 1)`. Its minimum is `low = 2`, so `2 - 1 = 1` more operation; above 2 only index 2 (value 3) remains.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 2, 1],
              states: { 0: "muted", 1: "active", 2: "active", 3: "active", 4: "muted" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 4, 1)", state: "active" },
                { name: "solve(0, 5, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "low", value: "2" },
                { name: "ops (total)", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Recurse on [3]",
          body:
            "Call `solve(2, 3, 2)`: minimum 3, so `3 - 2 = 1` operation, and no column rises above it - the inner while loop will find no block.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2, 3, 2)", state: "active" },
                { name: "solve(1, 4, 1)", state: "waiting" },
                { name: "solve(0, 5, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "No block above",
          body:
            "Scanning `[2, 3)`, every column equals `low`, so `i` walks past `hi` without a recursive call. Return `ops = 1`.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2, 3, 2)", state: "returning" },
                { name: "solve(1, 4, 1)", state: "waiting" },
                { name: "solve(0, 5, 0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Unwind · 1 + 1",
          body: "Back in `solve(1, 4, 1)`: its block returned 1, so `ops = 1 + 1 = 2`. Return 2.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 4, 1)", state: "returning" },
                { name: "solve(0, 5, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Unwind · 1 + 2 = 3",
          body:
            "Back in the top call: `ops = 1 + 2 = 3`. Return 3 - the same answer as the layer simulation, but each block is scanned once per nesting level instead of once per height.",
          pseudoLine: 17,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 5, 0)", state: "done" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) worst case · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "count-the-rises",
      name: "Count the rises",
      tagline: "Each rise forces exactly that many new operations - add them up.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "ops = target[0]",
        "for i from 1 to n-1:",
        "    rise = target[i] - target[i-1]",
        "    if rise > 0:",
        "        ops += rise",
        "return ops",
      ],
      code: `def min_operations(target):
    ops = target[0]
    for i in range(1, len(target)):
        rise = target[i] - target[i - 1]
        if rise > 0:
            ops += rise
    return ops`,
      steps: [
        {
          title: "Count where segments start",
          body:
            "Each operation is a horizontal segment at one height. Column 0 must be covered by `target[0]` segments, and a segment that covers column `i` but not `i-1` has to start exactly at `i` - that only happens at a rise.\n\nSo `ops = target[0]` plus every positive rise. Start: `ops = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 2, 1],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "ops", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 1 · compute the rise",
          body:
            "The column grows from 1 to 2. Subtract to see how much new height appears: `2 - 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 2, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Rise 1 → add it",
          body: "`rise = 1 > 0`, so add it: `ops = 1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "positive rise → add" },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 2 · 3 − 2 = 1",
          body: "One more step up. Compute first: `3 - 2 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 2, 1],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "Rise 1 → ops = 3",
          body: "Positive again, so `ops = 2 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "positive rise → add" },
            { kind: "vars", items: [{ name: "ops", value: "3", state: "active" }] },
          ],
        },
        {
          title: "i = 3 · 2 − 3 = −1",
          body:
            "The column shrinks. Compute: `2 - 3 = -1`. A drop needs no new operation - the segments covering the taller column simply end here. Add nothing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 2, 1],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "2", op: "−", right: "3", result: "−1" },
            { kind: "vars", items: [{ name: "ops", value: "3" }] },
          ],
        },
        {
          title: "i = 4 · 1 − 2 = −1",
          body: "Same story: negative rise, add nothing. `ops` stays 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 2, 3, 2, 1],
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "1", op: "−", right: "2", result: "−1" },
            { kind: "vars", items: [{ name: "ops", value: "3" }] },
          ],
        },
        {
          title: "Answer · 3 operations",
          body:
            "Starting column 1, plus rises `+1` and `+1`: `1 + 1 + 1 = 3`. One pass, no extra memory - the optimal approach.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
