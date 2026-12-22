import type { Lesson } from "../../lib/types";

export const oddEvenJump: Lesson = {
  question: 975,
  statement:
    "You are given an integer array `arr`. Starting at some index you make numbered jumps: on the 1st, 3rd, 5th... jumps (odd) you jump to the smallest value to the right that is ≥ the current value; on the 2nd, 4th... jumps (even) you jump to the largest value to the right that is ≤ the current value. Return how many starting indices can reach the last index.",
  example: {
    input: "arr = [10,13,12,14,15]",
    output: "2",
    explanation:
      "Only starts 3 and 4 reach the end: from 3 (14) the odd jump goes to 15 at index 4, and index 4 is already the last index. From 1 (13) the odd jump lands on 14 at index 3, but the even jump from 14 has nothing ≤ 14 on its right (15 is bigger).",
  },
  tags: ["Array", "Dynamic Programming", "Monotonic Stack", "Sorting"],
  approaches: [
    {
      id: "simulate-every-start",
      name: "Simulate every start",
      tagline: "For each start, jump one at a time - scan right on every jump to pick the next target.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "good = 0",
        "for start in range(n):",
        "    i, odd = start, True",
        "    while i < n - 1:",
        "        nxt = best jump target from i",
        "        if nxt is None: break",
        "        i, odd = nxt, not odd",
        "    if i == n - 1: good += 1",
        "return good",
      ],
      code: `def odd_even_jumps(arr):
    n = len(arr)
    good = 0
    for start in range(n):
        i, odd = start, True
        while i < n - 1:
            nxt = -1
            for j in range(i + 1, n):
                if odd and arr[j] >= arr[i]:
                    if nxt == -1 or arr[j] < arr[nxt]:
                        nxt = j
                elif not odd and arr[j] <= arr[i]:
                    if nxt == -1 or arr[j] > arr[nxt]:
                        nxt = j
            if nxt == -1:
                break
            i, odd = nxt, not odd
        if i == n - 1:
            good += 1
    return good`,
      steps: [
        {
          title: "Try start 0",
          body:
            "Every start begins with jump #1, which is **odd**. An odd jump looks right for the smallest value that is at least the current value; an even jump looks for the largest value that is at most the current value.\n\nWe simulate one start at a time and count the ones that end on the last index.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "jump", value: "1 · odd" },
                { name: "good", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Odd jump from 10: candidates ≥ 10",
          body:
            "Look at everything right of index 0: `13, 12, 14, 15` - all are at least 10.\n\nThe odd jump takes the **smallest** of them: `12` at index 2. Note the choice is about values, not positions.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "candidates ≥ 10", value: "13, 12, 14, 15" },
                { name: "smallest", value: "12 @ index 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Jump to index 2 (12)",
          body:
            "The chosen index becomes the new position, and the next jump flips to **even**.\n\nFrom 12 we now look for the largest value ≤ 12 to the right.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 0: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "12", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "jump", value: "2 · even" },
              ],
            },
          ],
        },
        {
          title: "Even jump from 12: candidates ≤ 12",
          body:
            "Right of index 2 the values are `14` and `15` - both are **bigger** than 12, so there is no candidate at all.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 2: "active", 3: "compare", 4: "compare", 0: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "candidates ≤ 12", value: "none" },
                { name: "largest", value: "–", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "No target → start 0 fails",
          body:
            "With no even jump available the simulation stops at index 2, not at the end.\n\n`good` stays 0 and we move to the next start.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 0: "out", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "good", value: "0" },
                { name: "outcome", value: "stuck at 2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Start 1: odd jump from 13",
          body:
            "Reset to `start = 1`, `i = 1`, odd again. Values to the right: `12, 14, 15`; the ones ≥ 13 are `14, 15`, and the smallest is `14` at index 3.\n\n`12` is ignored - it is smaller than 13.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 0: "out", 1: "active", 2: "muted", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "jump", value: "1 · odd" },
                { name: "smallest ≥ 13", value: "14 @ index 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Jump to 14, then even jump?",
          body:
            "The odd jump lands on 14 at index 3. Now the even jump wants the largest value ≤ 14 to the right - `15` is bigger, and there is nothing else.\n\nSo start 1 dies too. (Start 2 behaves the same: 12 also jumps to 14 at index 3.)",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 0: "out", 1: "out", 2: "muted", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "jump", value: "2 · even" },
                { name: "candidates ≤ 14", value: "none", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Start 3: odd jump from 14",
          body:
            "Skip to `start = 3` (value 14). The only value to the right is `15`, and `15 ≥ 14`, so the odd jump target is `15` at index 4.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "3" },
                { name: "smallest ≥ 14", value: "15 @ index 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Jump to the last index",
          body:
            "Index 4 is `n - 1`, so the simulation stops on the end: `i == n - 1` and `good` becomes 1.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 3, to: 4, label: "15", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "good", value: "1", state: "found" },
                { name: "outcome", value: "reached 4" },
              ],
            },
          ],
        },
        {
          title: "Start 4 is already at the end",
          body:
            "The last start needs no jump at all - it begins on the last index, so it counts immediately: `good = 2`.\n\nNo other start reaches the end, so the answer is 2.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "good", value: "2", state: "found" },
                { name: "outcome", value: "at the end" },
              ],
            },
          ],
        },
        {
          title: "Return good = 2",
          body:
            "Starts 0, 1 and 2 get stuck; starts 3 and 4 reach the last index.\n\nScanning right on every jump is wasteful though - the next approach precomputes the jump targets once.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "starts 3 and 4 reach the end" },
          ],
        },
      ],
    },
    {
      id: "precompute-then-dp",
      name: "Precompute jumps + DP",
      tagline: "Find every next jump once by scanning, then fill reachability from the end backwards.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for i in range(n): precompute higher[i], lower[i] by scanning right",
        "odd[n-1] = even[n-1] = True",
        "for i from n-2 down to 0:",
        "    if higher[i] exists:",
        "        odd[i] = even[higher[i]]",
        "    if lower[i] exists:",
        "        even[i] = odd[lower[i]]",
        "return sum(odd)",
      ],
      code: `def odd_even_jumps(arr):
    n = len(arr)
    higher = [None] * n
    lower = [None] * n
    for i in range(n):
        for j in range(i + 1, n):
            if arr[j] >= arr[i] and (higher[i] is None or arr[j] < arr[higher[i]]):
                higher[i] = j
            if arr[j] <= arr[i] and (lower[i] is None or arr[j] > arr[lower[i]]):
                lower[i] = j
    odd, even = [False] * n, [False] * n
    odd[-1] = even[-1] = True
    for i in range(n - 2, -1, -1):
        if higher[i] is not None:
            odd[i] = even[higher[i]]
        if lower[i] is not None:
            even[i] = odd[lower[i]]
    return sum(odd)`,
      steps: [
        {
          title: "Precompute every odd jump",
          body:
            "For each index scan right and keep the smallest value that is at least `arr[i]`: these are the odd-jump targets.\n\n`higher = [2, 3, 3, 4, –]` - for example 10 goes to 12, and 13 goes to 14.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 4: "muted" },
              connectors: [
                { from: 0, to: 2, label: "12", tone: "mint" },
                { from: 1, to: 3, label: "14", tone: "mint" },
                { from: 2, to: 3, label: "14", tone: "mint" },
                { from: 3, to: 4, label: "15", tone: "mint" },
              ],
              caption: "arrows: target of the next odd jump",
            },
            { kind: "vars", items: [{ name: "higher", value: "[2, 3, 3, 4, –]" }] },
          ],
        },
        {
          title: "Precompute every even jump",
          body:
            "The same scan, but now keep the largest value that is at most `arr[i]`: `lower = [–, 2, –, –, –]`.\n\nOnly index 1 (13) has one - 12 at index 2. From 12, 14 and 15 are bigger; from 14, 15 is bigger; from 10 nothing is smaller or equal.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 1: "active", 0: "muted", 3: "muted", 4: "muted" },
              connectors: [{ from: 1, to: 2, label: "12", tone: "amber" }],
              caption: "arrow: target of the next even jump",
            },
            { kind: "vars", items: [{ name: "lower", value: "[–, 2, –, –, –]" }] },
          ],
        },
        {
          title: "Seed the last index",
          body:
            "`odd[i]` means \"starting at i on an odd jump, can I reach the end?\"; `even[i]` is the same for an even jump.\n\nThe last index needs no jump, so `odd[4] = even[4] = True`.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["·", "·", "·", "·", "T"],
                ["·", "·", "·", "·", "T"],
              ],
              states: { "0,4": "found", "1,4": "found" },
              caption: "top row: odd jumps · bottom row: even jumps",
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "odd[4]", value: "True" }, { name: "even[4]", value: "True" }] },
          ],
        },
        {
          title: "i = 3: odd[3] = even[4]",
          body:
            "From index 3 the odd jump goes to `higher[3] = 4`. Reaching the end from there on an even jump is `even[4] = True`.\n\nOnly after reading that value do we mark `odd[3] = True`.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["·", "·", "·", "T", "T"],
                ["·", "·", "·", "·", "T"],
              ],
              states: { "0,3": "active", "1,4": "found" },
              caption: "odd[3] reads even[4]",
            },
            {
              kind: "vars",
              items: [
                { name: "higher[3]", value: "4" },
                { name: "even[4]", value: "True", state: "found" },
                { name: "odd[3]", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: no even jump",
          body:
            "`lower[3]` is `None` - nothing right of 14 is ≤ 14. The `if` is skipped, so `even[3]` keeps its initial `False`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["·", "·", "·", "T", "T"],
                ["·", "·", "·", "F", "T"],
              ],
              states: { "1,3": "muted" },
              caption: "no even target → False",
            },
            { kind: "vars", items: [{ name: "lower[3]", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "i = 2: odd[2] = even[3] = False",
          body:
            "`higher[2] = 3`, and `even[3]` is now False, so `odd[2] = False`.\n\n`lower[2]` is `None` as well, so `even[2]` stays False.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["·", "·", "F", "T", "T"],
                ["·", "·", "F", "F", "T"],
              ],
              states: { "0,2": "active", "0,3": "found", "1,2": "muted" },
              caption: "odd[2] reads even[3]",
            },
            {
              kind: "vars",
              items: [
                { name: "higher[2]", value: "3" },
                { name: "even[3]", value: "False" },
                { name: "odd[2]", value: "False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: odd[1] = even[3] = False",
          body:
            "`higher[1] = 3` and `even[3] = False`, so the odd path from 13 dies at 14.\n\nMark `odd[1] = False`.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["·", "F", "F", "T", "T"],
                ["·", "·", "F", "F", "T"],
              ],
              states: { "0,1": "active", "0,3": "found" },
              caption: "odd[1] reads even[3]",
            },
            {
              kind: "vars",
              items: [
                { name: "higher[1]", value: "3" },
                { name: "even[3]", value: "False" },
                { name: "odd[1]", value: "False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: even[1] = odd[2] = False",
          body:
            "The even jump from index 1 goes to `lower[1] = 2`. From there an odd jump would be needed: `odd[2] = False`.\n\nSo `even[1] = False` too.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["·", "F", "F", "T", "T"],
                ["·", "F", "F", "F", "T"],
              ],
              states: { "1,1": "active", "0,2": "found" },
              caption: "even[1] reads odd[2]",
            },
            {
              kind: "vars",
              items: [
                { name: "lower[1]", value: "2" },
                { name: "odd[2]", value: "False" },
                { name: "even[1]", value: "False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0: odd[0] = even[2] = False",
          body:
            "`higher[0] = 2`, and `even[2] = False` - the path 10 → 12 cannot continue on an even jump.\n\n`lower[0]` is `None`, so `even[0]` is False as well.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["F", "F", "F", "T", "T"],
                ["F", "F", "F", "F", "T"],
              ],
              states: { "0,0": "active", "0,2": "found", "1,0": "muted" },
              caption: "odd[0] reads even[2]",
            },
            {
              kind: "vars",
              items: [
                { name: "higher[0]", value: "2" },
                { name: "even[2]", value: "False" },
                { name: "odd[0]", value: "False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Sum odd = 2",
          body:
            "Every start begins on an odd jump, so the answer is the number of `True` cells in the odd row: indices 3 and 4 → **2**.\n\nPrecomputing the jumps took O(n²) scans; the next approach gets the same jumps in O(n log n).",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "final DP table",
              rows: [
                ["F", "F", "F", "T", "T"],
                ["F", "F", "F", "F", "T"],
              ],
              states: { "0,3": "found", "0,4": "found" },
              caption: "odd row True at 3 and 4",
            },
            { kind: "answer", label: "return", value: "2", sub: "sum of the odd row" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack-dp",
      name: "Monotonic stack + DP",
      tagline: "Sort indices by value and let a stack assign every next jump in one pass - then the same backward DP.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "order = indices sorted by arr value",
        "higher = next index in order via monotonic stack",
        "order = indices sorted by arr value descending",
        "lower = next index in order via monotonic stack",
        "odd[n-1] = even[n-1] = True",
        "for i from n-2 down to 0:",
        "    odd[i] = even[higher[i]] if higher[i] exists",
        "    even[i] = odd[lower[i]] if lower[i] exists",
        "return sum(odd)",
      ],
      code: `def odd_even_jumps(arr):
    n = len(arr)
    def next_target(order):
        nxt, stack = [None] * n, []
        for i in order:
            while stack and stack[-1] < i:
                nxt[stack.pop()] = i
            stack.append(i)
        return nxt
    order = sorted(range(n), key=lambda i: arr[i])
    higher = next_target(order)
    order.sort(key=lambda i: -arr[i])
    lower = next_target(order)
    odd, even = [False] * n, [False] * n
    odd[-1] = even[-1] = True
    for i in range(n - 2, -1, -1):
        if higher[i] is not None:
            odd[i] = even[higher[i]]
        if lower[i] is not None:
            even[i] = odd[lower[i]]
    return sum(odd)`,
      steps: [
        {
          title: "Sort indices by value",
          body:
            "To get every odd-jump target at once, visit indices in **increasing value** order: `[0, 2, 1, 3, 4]` (values 10, 12, 13, 14, 15).\n\nA stack will hold indices whose target is not known yet - always in increasing index order.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [10, 12, 13, 14, 15],
              indexLabels: [0, 2, 1, 3, 4],
              caption: "small number under each cell = original index",
            },
            { kind: "vars", items: [{ name: "order", value: "[0, 2, 1, 3, 4]" }] },
          ],
        },
        {
          title: "Stack: 2 pops 0",
          body:
            "Push 0. Next comes 2: since `0 < 2`, index 2 is the first index to its right in sorted order - the smallest value ≥ `arr[0]`.\n\nPop 0 and record `higher[0] = 2`, then push 2.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 0: "found", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "12", tone: "mint" }],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "2" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "higher[0]", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Stack: 3 pops 1 and 2",
          body:
            "Index 1 is pushed (2 > 1, nothing to pop). Then 3 arrives: `1 < 3` → `higher[1] = 3`; `2 < 3` → `higher[2] = 3`. Both are popped, and 3 is pushed.\n\nA popped index always gets the nearest larger index in the sorted order - exactly its best odd jump.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 1: "found", 2: "found", 3: "active" },
              connectors: [
                { from: 1, to: 3, label: "14", tone: "mint" },
                { from: 2, to: 3, label: "14", tone: "mint" },
              ],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "3" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "higher[1]", value: "3", state: "found" },
                { name: "higher[2]", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Stack: 4 pops 3",
          body:
            "Last comes 4: `3 < 4`, so pop 3 and record `higher[3] = 4`. Push 4 - it has no target.\n\n`higher = [2, 3, 3, 4, –]`, built with one pass of pushes and pops.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [10, 13, 12, 14, 15],
              states: { 3: "found", 4: "active" },
              connectors: [{ from: 3, to: 4, label: "15", tone: "mint" }],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "4" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "higher", value: "[2, 3, 3, 4, –]" }] },
          ],
        },
        {
          title: "Repeat for even jumps",
          body:
            "Sort the indices by **decreasing** value: `[4, 3, 1, 2, 0]`, then run the same stack pass.\n\nThe first pop happens when 2 arrives: `1 < 2` → `lower[1] = 2`. Everything else stays on the stack, so `lower = [–, 2, –, –, –]`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr (sorted ↓)",
              values: [15, 14, 13, 12, 10],
              indexLabels: [4, 3, 1, 2, 0],
              caption: "small number under each cell = original index",
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "4" }, { value: "3" }, { value: "2" }, { value: "0" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "lower", value: "[–, 2, –, –, –]" }] },
          ],
        },
        {
          title: "Seed the last index",
          body:
            "The DP is identical to the previous approach. The last index is reachable for free: `odd[4] = even[4] = True`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["·", "·", "·", "·", "T"],
                ["·", "·", "·", "·", "T"],
              ],
              states: { "0,4": "found", "1,4": "found" },
              caption: "top row: odd jumps · bottom row: even jumps",
            },
          ],
        },
        {
          title: "i = 3: odd[3] = even[4] = True",
          body:
            "`higher[3] = 4` and `even[4] = True`, so an odd jump from 3 reaches the end: `odd[3] = True`.\n\n`lower[3]` is `None`, so `even[3]` stays False.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["·", "·", "·", "T", "T"],
                ["·", "·", "·", "F", "T"],
              ],
              states: { "0,3": "active", "1,4": "found" },
              caption: "odd[3] reads even[4]",
            },
            {
              kind: "vars",
              items: [
                { name: "higher[3]", value: "4" },
                { name: "even[4]", value: "True", state: "found" },
                { name: "odd[3]", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2, 1, 0: all the rest are False",
          body:
            "Each index reads the cell its jump points at: `odd[2] = even[3] = False`, `odd[1] = even[3] = False` with `even[1] = odd[2] = False`, and `odd[0] = even[2] = False`. Where a jump is missing (`lower[0]`, `lower[2]`) the cell simply stays False.\n\nNo new reachable index appears.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "reachability",
              rows: [
                ["F", "F", "F", "T", "T"],
                ["F", "F", "F", "F", "T"],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "odd row False for 0, 1, 2",
            },
            {
              kind: "vars",
              items: [
                { name: "even[3]", value: "False" },
                { name: "odd[2]", value: "False" },
                { name: "even[2]", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Return sum(odd) = 2",
          body:
            "The odd row is `[F, F, F, T, T]`, so `sum(odd) = 2`.\n\nSorting is O(n log n), the stack passes are O(n), and the DP is O(n) - the optimal bound for this problem.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "final DP table",
              rows: [
                ["F", "F", "F", "T", "T"],
                ["F", "F", "F", "F", "T"],
              ],
              states: { "0,3": "found", "0,4": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
