import type { Lesson } from "../../lib/types";

export const validMountainArray: Lesson = {
  question: 941,
  statement:
    "Given an array of integers `arr`, return `true` if and only if it is a valid mountain array. An array is a mountain if it has at least 3 elements and there is some index `i` with `0 < i < n-1` such that `arr[0] < arr[1] < ... < arr[i]` and `arr[i] > arr[i+1] > ... > arr[n-1]`. In words: one strict climb, then one strict descent, with the peak strictly inside the array.",
  example: {
    input: "arr = [0, 3, 2, 1]",
    output: "true",
    explanation: "It climbs 0 → 3, then descends 3 → 2 → 1. The peak 3 sits at index 1, strictly inside.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "try-every-peak",
      name: "Try every peak",
      tagline: "The literal definition: for each possible peak index, check a strict climb on its left and a strict fall on its right.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "if len(arr) < 3: return False",
        "for peak in 1 .. n-2:",
        "    up = arr[0] < ... < arr[peak]",
        "    down = arr[peak] > ... > arr[n-1]",
        "    if up and down: return True",
        "return False",
      ],
      code: `def valid_mountain_array(arr):
    n = len(arr)
    if n < 3:
        return False
    for peak in range(1, n - 1):
        up = all(arr[i] < arr[i + 1] for i in range(peak))
        down = all(arr[i] > arr[i + 1] for i in range(peak, n - 1))
        if up and down:
            return True
    return False`,
      steps: [
        {
          title: "A mountain needs three elements",
          body:
            "A climb, a peak and a descent need at least 3 slots, so `[2, 1]` or shorter can never be a mountain - the guard rejects them immediately.\n\nHere `n = 4`, so we may continue. The peak must also be strictly inside: index 0 or `n - 1` is not allowed, which is exactly the range `1 .. n-2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "candidate peaks", value: "1, 2" },
              ],
            },
          ],
        },
        {
          title: "Try peak = 1",
          body:
            "Take the first candidate, `peak = 1`. If 3 is the peak, everything before it must strictly climb and everything from it must strictly descend.\n\nCheck the climb side first: only the pair `arr[0] → arr[1]`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "peak", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "peak", value: "1" },
                { name: "up", value: "?" },
                { name: "down", value: "?" },
              ],
            },
          ],
        },
        {
          title: "Climb side: 0 < 3",
          body:
            "For `up` we need every step to the peak to increase. The only pair is `0 < 3`, which is true.\n\n`up = True`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "peak", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "0 → 3", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "<", right: "3", result: "True", verdict: "match", verdictText: "strictly increasing" },
            { kind: "vars", items: [{ name: "up", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Descend side: 3 > 2",
          body:
            "Now `down`: from the peak to the end every step must decrease. First pair: `3 > 2` - true.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "peak", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "3 → 2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "match", verdictText: "strictly decreasing" },
          ],
        },
        {
          title: "Descend side: 2 > 1",
          body:
            "Second pair of the descent: `2 > 1` - true as well. Both checks passed, so `down = True`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              states: { 1: "compare", 2: "compare", 3: "active" },
              pointers: [{ name: "peak", index: 1 }],
              connectors: [{ from: 2, to: 3, label: "2 → 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "still strictly decreasing" },
            { kind: "vars", items: [{ name: "down", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Both sides hold → return True",
          body:
            "`up and down` is true for `peak = 1`, so index 1 is a valid peak and we return immediately - peak 2 is never tried.\n\nOn `[0, 1, 2, 3]` this loop returns false: every peak has `up` true but `down` false (e.g. `2 > 3` is false), and no peak may sit at the last index.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              states: { 1: "found" },
              pointers: [{ name: "peak", index: 1 }],
              caption: "one peak · strict climb on the left · strict fall on the right",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "climb-then-descend",
      name: "Climb, then descend",
      tagline: "Walk once: climb while it rises, then descend while it falls, and check you land exactly on the last element.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if len(arr) < 3: return False",
        "i = 0",
        "while i+1 < n and arr[i] < arr[i+1]: i += 1",
        "if i == 0 or i == n-1: return False",
        "while i+1 < n and arr[i] > arr[i+1]: i += 1",
        "return i == n-1",
      ],
      code: `def valid_mountain_array(arr):
    n = len(arr)
    if n < 3:
        return False
    i = 0
    while i + 1 < n and arr[i] < arr[i + 1]:
        i += 1
    if i == 0 or i == n - 1:
        return False
    while i + 1 < n and arr[i] > arr[i + 1]:
        i += 1
    return i == n - 1`,
      steps: [
        {
          title: "One walker, starting at index 0",
          body:
            "Instead of testing peaks one by one, walk the array once. Phase 1 climbs while the next value is bigger; phase 2 descends while the next value is smaller.\n\n`i` is the only pointer: `i = 0`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "0 < 3 → climb to i = 1",
          body:
            "Compare the current pair: `arr[0] = 0 < arr[1] = 3` - true, so we are still climbing and `i` moves right.\n\nAlways compute the comparison before moving.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "visited", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "0 < 3", tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "<", right: "3", result: "True", verdict: "match", verdictText: "rising → keep climbing" },
          ],
        },
        {
          title: "3 < 2 → stop climbing",
          body:
            "Next pair: `arr[1] = 3 < arr[2] = 2` is false. The climb is over, and `i = 1` is the candidate peak - the last index that was still rising.\n\nWe have not descended yet; that is phase 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "visited", 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "3 < 2 ?", tone: "muted" }],
            },
            { kind: "calc", left: "3", op: "<", right: "2", result: "False", verdict: "too-big", verdictText: "not rising → peak found at i = 1" },
          ],
        },
        {
          title: "Is i a real peak?",
          body:
            "Two bad endings are possible: `i == 0` (the array starts by falling - `[3, 2, 1]`) or `i == n-1` (it never falls - `[0, 1, 2, 3]`). Both mean no mountain.\n\nHere `i = 1`, and `0 < 1 < 3`, so we continue.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [{ name: "i", index: 1 }],
              states: { 1: "active" },
              caption: "peak candidate must have something on both sides",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "i == 0", value: "False" },
                { name: "i == n-1", value: "False" },
              ],
            },
          ],
        },
        {
          title: "3 > 2 → descend to i = 2",
          body:
            "Phase 2: `arr[1] = 3 > arr[2] = 2` - true, so the fall is real and `i` moves on.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [{ name: "i", index: 2 }],
              states: { 0: "visited", 1: "visited", 2: "active" },
              connectors: [{ from: 1, to: 2, label: "3 > 2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "match", verdictText: "falling → keep descending" },
          ],
        },
        {
          title: "2 > 1 → descend to i = 3",
          body:
            "Next pair: `2 > 1` - true. `i` reaches the last index, 3.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [{ name: "i", index: 3 }],
              states: { 1: "visited", 2: "visited", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "2 > 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "still falling" },
          ],
        },
        {
          title: "Landed on the end → True",
          body:
            "`i + 1 = 4` is no longer `< n`, so the descent loop ends. If every step after the peak fell, the only possible resting place is `n - 1` - and indeed `i == 3`.\n\nA single pass, so `O(n)` time and `O(1)` space.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "answer", label: "return", value: "true", sub: "i == n - 1 · climbed then descended" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers from both ends",
      tagline: "Climb from the left and climb from the right; a mountain is exactly when both walkers meet on the same peak.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i, j = 0, n-1",
        "while i+1 < n and arr[i] < arr[i+1]: i += 1",
        "while j > 0 and arr[j-1] > arr[j]: j -= 1",
        "return 0 < i == j < n-1",
      ],
      code: `def valid_mountain_array(arr):
    n = len(arr)
    i, j = 0, n - 1
    while i + 1 < n and arr[i] < arr[i + 1]:
        i += 1
    while j > 0 and arr[j - 1] > arr[j]:
        j -= 1
    return 0 < i == j < n - 1`,
      steps: [
        {
          title: "Two climbers, one per side",
          body:
            "Send one pointer up from the left (`i`) and one up from the right (`j`, walking backwards). On a mountain they must stop at the **same** peak - and that peak must be inside.\n\nStart: `i = 0`, `j = 3`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              states: { 0: "active", 3: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "j", value: "3" }] },
          ],
        },
        {
          title: "Left: 0 < 3 → i = 1",
          body:
            "From the left we climb while the next value is bigger: `arr[0] = 0 < arr[1] = 3` - true, so `i` advances.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              states: { 0: "visited", 1: "active", 3: "active" },
              connectors: [{ from: 0, to: 1, label: "0 < 3", tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "<", right: "3", result: "True", verdict: "match", verdictText: "left climber moves" },
          ],
        },
        {
          title: "Left: 3 < 2 → stop at i = 1",
          body:
            "`3 < 2` is false - the left climber has reached the top from its side and stays at `i = 1`.\n\nAlways show the comparison before deciding to stop.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              states: { 0: "visited", 1: "active", 2: "compare", 3: "active" },
              connectors: [{ from: 1, to: 2, label: "3 < 2 ?", tone: "muted" }],
            },
            { kind: "calc", left: "3", op: "<", right: "2", result: "False", verdict: "too-big", verdictText: "not rising → left stops" },
          ],
        },
        {
          title: "Right: 2 > 1 → j = 2",
          body:
            "Now the right climber, walking backwards: it moves while the element to its left is bigger. `arr[2] = 2 > arr[3] = 1` - true, so `j` moves to 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              states: { 1: "active", 2: "active", 3: "visited" },
              connectors: [{ from: 3, to: 2, label: "2 > 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "right climber moves" },
          ],
        },
        {
          title: "Right: 3 > 2 → j = 1",
          body:
            "Next comparison for the right side: `arr[1] = 3 > arr[2] = 2` - true, so `j` moves to 1.\n\nBoth climbers are now standing on index 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              states: { 1: "compare", 2: "visited", 3: "visited" },
              connectors: [{ from: 2, to: 1, label: "3 > 2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "match", verdictText: "right climber moves" },
          ],
        },
        {
          title: "Right: 0 > 3 → stop at j = 1",
          body:
            "`arr[0] = 0 > arr[1] = 3` is false, so the right climber stops at `j = 1` as well. (The `j > 0` guard would also stop it at the left edge.)",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 3, 2, 1],
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              states: { 0: "compare", 1: "active", 2: "visited", 3: "visited" },
              connectors: [{ from: 1, to: 0, label: "0 > 3 ?", tone: "muted" }],
            },
            { kind: "calc", left: "0", op: ">", right: "3", result: "False", verdict: "too-small", verdictText: "not falling → right stops" },
          ],
        },
        {
          title: "Same peak, inside → True",
          body:
            "Check the final condition piece by piece: `0 < i` is true (the left climber moved at least once), `i == j` is `1 == 1` true, and `j < n-1` is `1 < 3` true.\n\nBoth climbers met on the same interior peak, so the array climbs to it and falls from it: a mountain. On `[0, 1, 2, 3]` the right climber never moves and `j < n-1` fails; on `[2, 1]` the left one never moves and `0 < i` fails.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [0, 3, 2, 1],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 1, tone: "mint" }],
              caption: "one peak · both climbers meet exactly there",
            },
            {
              kind: "vars",
              items: [
                { name: "0 < i", value: "True" },
                { name: "i == j", value: "1 == 1 → True" },
                { name: "j < n-1", value: "1 < 3 → True" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
