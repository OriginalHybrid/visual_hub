import type { Lesson } from "../../lib/types";

export const rotateFunction: Lesson = {
  question: 396,
  statement:
    "Given an integer array `nums` of length `n`, let `arr_k` be `nums` rotated right by `k` positions and define `F(k) = 0·arr_k[0] + 1·arr_k[1] + ... + (n-1)·arr_k[n-1]`. Return the maximum of `F(0), F(1), ..., F(n-1)`.",
  example: {
    input: "nums = [4, 3, 2, 6]",
    output: "26",
    explanation:
      "F(0) = 0·4 + 1·3 + 2·2 + 3·6 = 25, F(1) = 16, F(2) = 23, F(3) = 26 - the maximum is 26.",
  },
  tags: ["Array", "Math", "Dynamic Programming"],
  approaches: [
    {
      id: "simulate-rotations",
      name: "Simulate every rotation",
      tagline: "For each k, read each element at its rotated position and build the weighted sum from scratch.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = None",
        "for k in 0..n-1:",
        "    total = 0",
        "    for i in 0..n-1:",
        "        total += i * nums[(i - k) mod n]",
        "    best = max(best, total)",
        "return best",
      ],
      code: `def max_rotate_function(nums):
    n = len(nums)
    best = None
    for k in range(n):
        total = 0
        for i in range(n):
            total += i * nums[(i - k) % n]
        best = total if best is None else max(best, total)
    return best`,
      steps: [
        {
          title: "k = 0: value × index",
          body:
            "Rotating right by `k` shifts every element `k` places later (wrapping), so there is no need to copy: `arr_k[i] = nums[(i - k) % n]`.\n\nAt `k = 0` nothing is rotated and each weight is just the index: `0·4 + 1·3 + 2·2 + 3·6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 6],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "small number = weight i",
            },
            {
              kind: "vars",
              label: "terms",
              items: [
                { name: "0·4", value: "0" },
                { name: "1·3", value: "3" },
                { name: "2·2", value: "4" },
                { name: "3·6", value: "18" },
                { name: "total", value: "25", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best = 25",
          body:
            "The weighted sum is `0 + 3 + 4 + 18 = 25`. It is the first candidate, so `best = 25`.\n\nEvery other rotation must beat 25 to replace it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "best", value: "25", state: "found" }] }],
        },
        {
          title: "k = 1: rotate right by one",
          body:
            "A right rotation by 1 moves the last element to the front: `[4, 3, 2, 6] → [6, 4, 3, 2]`. Now weight each value by its new index: `0·6 + 1·4 + 2·3 + 3·2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 6],
              states: { 3: "active" },
              connectors: [{ from: 3, to: 0, label: "wraps to front", tone: "amber" }],
              caption: "the last element moves to index 0",
            },
            {
              kind: "array",
              label: "arr_1",
              values: [6, 4, 3, 2],
              indexLabels: [0, 1, 2, 3],
              caption: "small number = weight i",
            },
            {
              kind: "vars",
              label: "terms",
              items: [
                { name: "0·6", value: "0" },
                { name: "1·4", value: "4" },
                { name: "2·3", value: "6" },
                { name: "3·2", value: "6" },
                { name: "total", value: "16", state: "found" },
              ],
            },
          ],
        },
        {
          title: "16 < 25 → best stays",
          body:
            "Compute first: `0 + 4 + 6 + 6 = 16`. Compare with the current best: `16 < 25`, so the maximum is still 25.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "16",
              op: "<",
              right: "25",
              result: "True",
              verdict: "too-small",
              verdictText: "16 cannot replace 25",
            },
            { kind: "vars", items: [{ name: "best", value: "25" }] },
          ],
        },
        {
          title: "k = 2: rotate again",
          body: "Rotate one more step: `[2, 6, 4, 3]`. Weighted sum: `0·2 + 1·6 + 2·4 + 3·3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr_2",
              values: [2, 6, 4, 3],
              indexLabels: [0, 1, 2, 3],
              caption: "two right rotations",
            },
            {
              kind: "vars",
              label: "terms",
              items: [
                { name: "0·2", value: "0" },
                { name: "1·6", value: "6" },
                { name: "2·4", value: "8" },
                { name: "3·3", value: "9" },
                { name: "total", value: "23", state: "found" },
              ],
            },
          ],
        },
        {
          title: "23 < 25 → best stays",
          body: "`0 + 6 + 8 + 9 = 23`, and `23 < 25` - no change to the maximum.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "23",
              op: "<",
              right: "25",
              result: "True",
              verdict: "too-small",
              verdictText: "23 cannot replace 25",
            },
            { kind: "vars", items: [{ name: "best", value: "25" }] },
          ],
        },
        {
          title: "k = 3: last rotation",
          body: "`[3, 2, 6, 4]`: `0·3 + 1·2 + 2·6 + 3·4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr_3",
              values: [3, 2, 6, 4],
              indexLabels: [0, 1, 2, 3],
              caption: "three right rotations",
            },
            {
              kind: "vars",
              label: "terms",
              items: [
                { name: "0·3", value: "0" },
                { name: "1·2", value: "2" },
                { name: "2·6", value: "12" },
                { name: "3·4", value: "12" },
                { name: "total", value: "26", state: "found" },
              ],
            },
          ],
        },
        {
          title: "26 > 25 → best = 26",
          body: "`0 + 2 + 12 + 12 = 26`, and `26 > 25`, so the maximum finally improves to 26.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "26",
              op: ">",
              right: "25",
              result: "True",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "26", state: "found" }] },
          ],
        },
        {
          title: "Return 26",
          body:
            "All `n = 4` rotations were evaluated. Return 26.\n\nCorrect, but every rotation redoes a full weighted sum: O(n²).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "26", sub: "F(3) = 26 · O(n²) time" }],
        },
      ],
    },
    {
      id: "roll-forward",
      name: "Roll the sum forward",
      tagline: "One rotation changes every weight by exactly one step, so F(k) = F(k-1) + total - n·nums[n-k].",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(nums)",
        "f = Σ i·nums[i]                    # F(0)",
        "best = f",
        "for k in 1..n-1:",
        "    f += total - n * nums[n-k]     # F(k) from F(k-1)",
        "    best = max(best, f)",
        "return best",
      ],
      code: `def max_rotate_function(nums):
    n = len(nums)
    total = sum(nums)
    f = sum(i * x for i, x in enumerate(nums))
    best = f
    for k in range(1, n):
        f += total - n * nums[n - k]
        best = max(best, f)
    return best`,
      steps: [
        {
          title: "Compute total and F(0)",
          body:
            "Two ingredients are computed once: `total = 4 + 3 + 2 + 6 = 15`, and `f = F(0) = 0·4 + 1·3 + 2·2 + 3·6 = 25`. Set `best = f`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 6],
              indexLabels: [0, 1, 2, 3],
              caption: "weight i",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "15" },
                { name: "f", value: "25", state: "found" },
                { name: "best", value: "25" },
              ],
            },
          ],
        },
        {
          title: "One rotation = shift every weight",
          body:
            "After a right rotation every element's weight grows by 1 - except the last element, which jumps from weight `n-1` to `0`. So the sum gains one extra copy of every value (`total`) and loses `n · nums[n-1]`.\n\nThat gives `F(k) = F(k-1) + total - n · nums[n-k]`: one O(1) update instead of a full sum.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 6],
              indexLabels: [1, 2, 3, 0],
              caption: "new weight of each element after one right rotation",
            },
            {
              kind: "vars",
              label: "corrections",
              items: [
                { name: "gain", value: "total = 15" },
                { name: "lose", value: "n·nums[3] = 24" },
              ],
            },
          ],
        },
        {
          title: "k = 1: 25 + 15 - 24",
          body:
            "The element that wrapped is `nums[n-k] = nums[3] = 6`; its weight drops by `n = 4`, so compute `4·6 = 24`. Then `f = 25 + 15 - 24 = 16`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "weight loss", left: "4", op: "×", right: "6", result: "24" },
            { kind: "calc", label: "new f", left: "25 + 15", op: "−", right: "24", result: "16" },
            { kind: "vars", items: [{ name: "f", value: "16", state: "active" }, { name: "best", value: "25" }] },
          ],
        },
        {
          title: "16 < 25 → best stays",
          body: "`f = 16` does not beat `best = 25`, so the maximum is unchanged.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "16",
              op: "<",
              right: "25",
              result: "True",
              verdict: "too-small",
              verdictText: "keep best = 25",
            },
            { kind: "vars", items: [{ name: "best", value: "25" }] },
          ],
        },
        {
          title: "k = 2: 16 + 15 - 8",
          body: "Now `nums[n-k] = nums[2] = 2`, so the loss is `4·2 = 8`: `f = 16 + 15 - 8 = 23`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "weight loss", left: "4", op: "×", right: "2", result: "8" },
            { kind: "calc", label: "new f", left: "16 + 15", op: "−", right: "8", result: "23" },
            { kind: "vars", items: [{ name: "f", value: "23", state: "active" }] },
          ],
        },
        {
          title: "23 < 25 → best stays",
          body: "Still not better: `23 < 25`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "23",
              op: "<",
              right: "25",
              result: "True",
              verdict: "too-small",
              verdictText: "keep best = 25",
            },
            { kind: "vars", items: [{ name: "best", value: "25" }] },
          ],
        },
        {
          title: "k = 3: 23 + 15 - 12",
          body: "Last update: `nums[n-k] = nums[1] = 3`, loss `4·3 = 12`: `f = 23 + 15 - 12 = 26`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "weight loss", left: "4", op: "×", right: "3", result: "12" },
            { kind: "calc", label: "new f", left: "23 + 15", op: "−", right: "12", result: "26" },
            { kind: "vars", items: [{ name: "f", value: "26", state: "active" }] },
          ],
        },
        {
          title: "26 > 25 → best = 26",
          body: "This one beats the record: `26 > 25`, so `best` becomes 26.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "26",
              op: ">",
              right: "25",
              result: "True",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "26", state: "found" }] },
          ],
        },
        {
          title: "Return 26",
          body:
            "Every rotation is covered by one O(1) update after the initial weighted sum: **O(n)** time, **O(1)** extra space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "26", sub: "F(3) = 26 · O(n) time" }],
        },
      ],
    },
  ],
};
