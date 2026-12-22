import type { Lesson } from "../../lib/types";

export const numOfSubarrays: Lesson = {
  question: 1343,
  statement:
    "Given an integer array `arr`, an integer `k` and a `threshold`, return the number of sub-arrays of size `k` whose average is greater than or equal to `threshold`.",
  example: {
    input: "arr = [2,2,2,2,5,5,5,8], k = 3, threshold = 4",
    output: "3",
    explanation:
      "The windows [2,5,5], [5,5,5] and [5,5,8] average 4, 5 and 6 - all reach 4. The earlier windows average 2 or 3.",
  },
  tags: ["Array", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Sum every window from scratch and compare it with the target.",
      time: "O(n·k)",
      space: "O(1)",
      pseudocode: [
        "target = k * threshold      # avg >= t  is the same as  sum >= k*t",
        "count = 0",
        "for start in range(n - k + 1):",
        "    total = sum(arr[start : start + k])",
        "    if total >= target:",
        "        count += 1",
        "return count",
      ],
      code: `def num_of_subarrays(arr, k, threshold):
    count = 0
    target = k * threshold
    for start in range(len(arr) - k + 1):
        total = 0
        for i in range(start, start + k):
            total += arr[i]
        if total >= target:
            count += 1
    return count`,
      steps: [
        {
          title: "Average or sum?",
          body:
            "A window passes when `sum / k >= threshold`. Multiply both sides by k and the division disappears: `sum >= k * threshold`.\n\nWith `k = 3` and `threshold = 4` the bar is `12`. Every window of 3 cells simply has to reach 12.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 0, to: 2 },
              caption: "the first window of size k = 3",
            },
            { kind: "calc", label: "target", left: "3", op: "×", right: "4", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "threshold", value: "4" },
                { name: "target", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Window 0: add the 3 cells",
          body:
            "The inner loop walks the current window and adds every cell: `2 + 2 + 2 = 6`.\n\n`total` now holds the window sum - nothing has been decided yet.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            { kind: "calc", label: "total", left: "2 + 2", op: "+", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "6 < 12 → not counted",
          body:
            "Compare the sum with the target: `6 >= 12` is False, so `count` stays 0.\n\nThe average (6 / 3 = 2) never has to be computed - the sum comparison says the same thing without division.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "12",
              result: "False",
              verdict: "too-small",
              verdictText: "average 2 < 4",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Window 1: another flat 2s window",
          body:
            "Slide one step right: the window is [2, 2, 2] again, so the sum is `2 + 2 + 2 = 6` and `6 >= 12` is still False.\n\nRebuilding the sum from scratch is exactly what makes this approach slow - the next one fixes that.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 1, to: 3 },
              states: { 0: "muted", 1: "active", 2: "compare", 3: "compare" },
            },
            { kind: "calc", label: "total", left: "2 + 2", op: "+", right: "2", result: "6" },
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "12",
              result: "False",
              verdict: "too-small",
              verdictText: "average 2 < 4",
            },
          ],
        },
        {
          title: "Window 2: 2 + 2 + 5 = 9",
          body:
            "The first window containing a 5: `2 + 2 + 5 = 9`.\n\n`9 >= 12` is False - average 3 is still below 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 2, to: 4 },
              states: { 0: "muted", 1: "muted", 2: "active", 3: "compare", 4: "compare" },
            },
            { kind: "calc", label: "total", left: "2 + 2", op: "+", right: "5", result: "9" },
            {
              kind: "calc",
              left: "9",
              op: "≥",
              right: "12",
              result: "False",
              verdict: "too-small",
              verdictText: "average 3 < 4",
            },
          ],
        },
        {
          title: "Window 3: 2 + 5 + 5 = 12 ✓",
          body:
            "Now two 5s: `2 + 5 + 5 = 12`.\n\n`12 >= 12` is True - the average is exactly 4 - so `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 3, to: 5 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "compare", 5: "compare" },
            },
            { kind: "calc", label: "total", left: "2 + 5", op: "+", right: "5", result: "12" },
            {
              kind: "calc",
              left: "12",
              op: "≥",
              right: "12",
              result: "True",
              verdict: "match",
              verdictText: "average 4 ≥ 4",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Window 4: 5 + 5 + 5 = 15",
          body:
            "All three cells are 5: `5 + 5 + 5 = 15`.\n\n`15 >= 12` is True again - `count` becomes 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 4, to: 6 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "compare", 6: "compare" },
            },
            { kind: "calc", label: "total", left: "5 + 5", op: "+", right: "5", result: "15" },
            {
              kind: "calc",
              left: "15",
              op: "≥",
              right: "12",
              result: "True",
              verdict: "match",
              verdictText: "average 5 ≥ 4",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Window 5: 5 + 5 + 8 = 18",
          body:
            "The last window: `5 + 5 + 8 = 18`.\n\n`18 >= 12` is True - `count` becomes 3 and the array is exhausted.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 5, to: 7 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active", 6: "compare", 7: "compare" },
            },
            { kind: "calc", label: "total", left: "5 + 5", op: "+", right: "8", result: "18" },
            {
              kind: "calc",
              left: "18",
              op: "≥",
              right: "12",
              result: "True",
              verdict: "match",
              verdictText: "average 6 ≥ 4",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "All 6 windows were summed and checked; 3 of them reached the target.\n\nEvery window added k numbers, so the work grows with n·k.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
              caption: "the 3 matching windows live in indices 3-7",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n·k) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "Precompute running totals once, then every window sum is a single subtraction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for x in arr: prefix.append(prefix[-1] + x)",
        "target = k * threshold",
        "count = 0",
        "for start in range(n - k + 1):",
        "    window_sum = prefix[start + k] - prefix[start]",
        "    if window_sum >= target: count += 1",
        "return count",
      ],
      code: `def num_of_subarrays(arr, k, threshold):
    prefix = [0]
    for x in arr:
        prefix.append(prefix[-1] + x)
    target = k * threshold
    count = 0
    for start in range(len(arr) - k + 1):
        if prefix[start + k] - prefix[start] >= target:
            count += 1
    return count`,
      steps: [
        {
          title: "prefix[i] = sum of the first i",
          body:
            "Start the table with one 0 - the sum of zero elements. Then each array cell is added on top of the previous total, so `prefix[i]` always equals `arr[0] + ... + arr[i-1]`.\n\nWhy bother? Any window sum becomes one subtraction: `prefix[end] - prefix[start]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0],
              caption: "one entry so far: the empty sum",
            },
          ],
        },
        {
          title: "One pass builds the whole table",
          body:
            "For every cell x we append `prefix[-1] + x`. For example the 5 at index 4 turns the previous total 8 into 13.\n\nNow `prefix = [0, 2, 4, 6, 8, 13, 18, 23, 31]` - and `prefix[8] = 31` is the sum of the entire array.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 4, 6, 8, 13, 18, 23, 31],
              states: { 5: "compare" },
              pointers: [{ name: "i = 5", index: 5 }],
              caption: "prefix[i] is the sum of the first i cells of arr",
            },
            { kind: "calc", left: "8", op: "+", right: "5", result: "13", verdictText: "prefix[5] = prefix[4] + arr[4]" },
          ],
        },
        {
          title: "Window 0: 6 − 0 = 6",
          body:
            "The first window covers arr[0..2], so its sum is `prefix[3] - prefix[0]`.\n\nCompute it: `6 - 0 = 6`. Compare with `target = 12`: too small.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 4, 6, 8, 13, 18, 23, 31],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "start", index: 0 },
                { name: "start+k", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "6 − 0", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "−", right: "0", result: "6" },
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "12",
              result: "False",
              verdict: "too-small",
              verdictText: "average 2 < 4",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Window 1: 8 − 2 = 6",
          body:
            "Slide the window: now it covers arr[1..3], so the sum is `prefix[4] - prefix[1]`.\n\n`8 - 2 = 6`, still below 12.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 4, 6, 8, 13, 18, 23, 31],
              states: { 0: "muted", 1: "active", 4: "compare" },
              pointers: [
                { name: "start", index: 1 },
                { name: "start+k", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 4, label: "8 − 2", tone: "amber" }],
            },
            { kind: "calc", left: "8", op: "−", right: "2", result: "6" },
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "12",
              result: "False",
              verdict: "too-small",
              verdictText: "average 2 < 4",
            },
          ],
        },
        {
          title: "Window 2: 13 − 4 = 9",
          body:
            "Window arr[2..4]: `prefix[5] - prefix[2] = 13 - 4 = 9`.\n\nAverage 3 - still short of 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 2, to: 4 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 4, 6, 8, 13, 18, 23, 31],
              states: { 0: "muted", 1: "muted", 2: "active", 5: "compare" },
              pointers: [
                { name: "start", index: 2 },
                { name: "start+k", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 5, label: "13 − 4", tone: "amber" }],
            },
            { kind: "calc", left: "13", op: "−", right: "4", result: "9" },
            {
              kind: "calc",
              left: "9",
              op: "≥",
              right: "12",
              result: "False",
              verdict: "too-small",
              verdictText: "average 3 < 4",
            },
          ],
        },
        {
          title: "Window 3: 18 − 6 = 12 ✓",
          body:
            "Window arr[3..5]: `prefix[6] - prefix[3] = 18 - 6 = 12`.\n\n`12 >= 12` is True - `count` becomes 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 3, to: 5 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 4, 6, 8, 13, 18, 23, 31],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 6: "compare" },
              pointers: [
                { name: "start", index: 3 },
                { name: "start+k", index: 6, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 6, label: "18 − 6", tone: "mint" }],
            },
            { kind: "calc", left: "18", op: "−", right: "6", result: "12" },
            {
              kind: "calc",
              left: "12",
              op: "≥",
              right: "12",
              result: "True",
              verdict: "match",
              verdictText: "average 4 ≥ 4",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Window 4: 23 − 8 = 15",
          body:
            "Window arr[4..6]: `prefix[7] - prefix[4] = 23 - 8 = 15`.\n\nAverage 5 - `count` becomes 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 4, to: 6 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 4, 6, 8, 13, 18, 23, 31],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 7: "compare" },
              pointers: [
                { name: "start", index: 4 },
                { name: "start+k", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 7, label: "23 − 8", tone: "mint" }],
            },
            { kind: "calc", left: "23", op: "−", right: "8", result: "15" },
            {
              kind: "calc",
              left: "15",
              op: "≥",
              right: "12",
              result: "True",
              verdict: "match",
              verdictText: "average 5 ≥ 4",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Window 5: 31 − 13 = 18",
          body:
            "Last window arr[5..7]: `prefix[8] - prefix[5] = 31 - 13 = 18`.\n\nAverage 6 - `count` becomes 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 5, to: 7 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 4, 6, 8, 13, 18, 23, 31],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active", 8: "compare" },
              pointers: [
                { name: "start", index: 5 },
                { name: "start+k", index: 8, tone: "mint" },
              ],
              connectors: [{ from: 5, to: 8, label: "31 − 13", tone: "mint" }],
            },
            { kind: "calc", left: "31", op: "−", right: "13", result: "18" },
            {
              kind: "calc",
              left: "18",
              op: "≥",
              right: "12",
              result: "True",
              verdict: "match",
              verdictText: "average 6 ≥ 4",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Each of the 6 window sums was a single subtraction - no inner loop. The price is the extra prefix array.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 4, 6, 8, 13, 18, 23, 31],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Keep one running sum and update it as the window moves: add the entering cell, drop the leaving one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "target = k * threshold",
        "window = sum(arr[:k])",
        "count = 1 if window >= target else 0",
        "for right in range(k, n):",
        "    window += arr[right] - arr[right - k]",
        "    if window >= target:",
        "        count += 1",
        "return count",
      ],
      code: `def num_of_subarrays(arr, k, threshold):
    target = k * threshold
    window = sum(arr[:k])
    count = 1 if window >= target else 0
    for right in range(k, len(arr)):
        window += arr[right] - arr[right - k]
        if window >= target:
            count += 1
    return count`,
      steps: [
        {
          title: "First window: 2 + 2 + 2 = 6",
          body:
            "Instead of resumming every window, keep one running total. Sum the first k cells once: `window = 6`.\n\nEvery later window differs from this one by exactly two cells - one enters on the right, one leaves on the left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            { kind: "calc", label: "window", left: "2 + 2", op: "+", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "window", value: "6" },
                { name: "target", value: "12" },
              ],
            },
          ],
        },
        {
          title: "6 < 12 → count = 0",
          body:
            "Check the first window before the loop: `6 >= 12` is False, so `count` starts at 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "12",
              result: "False",
              verdict: "too-small",
              verdictText: "average 2 < 4",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Slide: +2 in, −2 out",
          body:
            "Move one step right: `arr[3] = 2` enters and `arr[0] = 2` leaves, so `window += 2 - 2`.\n\nThe total is unchanged at 6 - and `6 >= 12` is still False.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 1, to: 3 },
              states: { 0: "out", 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "in", index: 3 },
                { name: "out", index: 0, tone: "muted" },
              ],
            },
            { kind: "calc", left: "6 + 2", op: "−", right: "2", result: "6" },
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "12",
              result: "False",
              verdict: "too-small",
            },
          ],
        },
        {
          title: "Slide: 6 + 5 − 2 = 9",
          body:
            "Now `arr[4] = 5` enters and `arr[1] = 2` leaves: `window = 6 + 5 - 2 = 9`.\n\nAverage 3 - below 4, so `count` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 2, to: 4 },
              states: { 0: "out", 1: "out", 2: "active", 3: "compare", 4: "compare" },
              pointers: [
                { name: "in", index: 4 },
                { name: "out", index: 1, tone: "muted" },
              ],
            },
            { kind: "calc", left: "6 + 5", op: "−", right: "2", result: "9" },
            {
              kind: "calc",
              left: "9",
              op: "≥",
              right: "12",
              result: "False",
              verdict: "too-small",
            },
          ],
        },
        {
          title: "Slide: 9 + 5 − 2 = 12 ✓",
          body:
            "`arr[5] = 5` enters, `arr[2] = 2` leaves: `window = 9 + 5 - 2 = 12`.\n\n`12 >= 12` is True - `count` becomes 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 3, to: 5 },
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "compare", 5: "compare" },
              pointers: [
                { name: "in", index: 5 },
                { name: "out", index: 2, tone: "muted" },
              ],
            },
            { kind: "calc", left: "9 + 5", op: "−", right: "2", result: "12" },
            {
              kind: "calc",
              left: "12",
              op: "≥",
              right: "12",
              result: "True",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Slide: 12 + 5 − 2 = 15",
          body:
            "`arr[6] = 5` enters, `arr[3] = 2` leaves: `window = 12 + 5 - 2 = 15`.\n\n`15 >= 12` - `count` becomes 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 4, to: 6 },
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "compare", 6: "compare" },
              pointers: [
                { name: "in", index: 6 },
                { name: "out", index: 3, tone: "muted" },
              ],
            },
            { kind: "calc", left: "12 + 5", op: "−", right: "2", result: "15" },
            {
              kind: "calc",
              left: "15",
              op: "≥",
              right: "12",
              result: "True",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Slide: 15 + 8 − 5 = 18",
          body:
            "Last slide: `arr[7] = 8` enters, `arr[4] = 5` leaves: `window = 15 + 8 - 5 = 18`.\n\n`18 >= 12` - `count` becomes 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              window: { from: 5, to: 7 },
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "active", 6: "compare", 7: "compare" },
              pointers: [
                { name: "in", index: 7 },
                { name: "out", index: 4, tone: "muted" },
              ],
            },
            { kind: "calc", left: "15 + 8", op: "−", right: "5", result: "18" },
            {
              kind: "calc",
              left: "18",
              op: "≥",
              right: "12",
              result: "True",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "One addition and one subtraction per slide - each cell enters the window once and leaves once. That is O(n) time with a single integer of extra space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 2, 2, 5, 5, 5, 8],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
              caption: "3 windows reached the target",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
