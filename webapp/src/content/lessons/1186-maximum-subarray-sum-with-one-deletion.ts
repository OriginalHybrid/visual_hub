import type { Lesson } from "../../lib/types";

export const maximumSubarraySumWithOneDeletion: Lesson = {
  question: 1186,
  statement:
    "Given an array of integers `arr`, return the maximum sum of a non-empty subarray after deleting at most one element. Deleting is optional, but if you delete, at least one element must remain.",
  example: {
    input: "arr = [1, -2, 0, 3]",
    output: "4",
    explanation: "Take the whole array and delete -2: 1 + 0 + 3 = 4. Keeping just [0, 3] also gives 4.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "all-subarrays-all-deletions",
      name: "All subarrays, all deletions",
      tagline: "Enumerate every subarray, then every element it could delete. Keep the best.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = -inf",
        "for i in range(n):",
        "    for j in range(i, n):",
        "        total = sum(arr[i:j+1])",
        "        best = max(best, total)",
        "        for k in range(i, j+1):",
        "            if j > i:            # deleting must leave something",
        "                best = max(best, total - arr[k])",
        "return best",
      ],
      code: `def maximum_sum(arr):
    best = float("-inf")
    for i in range(len(arr)):
        for j in range(i, len(arr)):
            total = sum(arr[i:j + 1])
            best = max(best, total)
            for k in range(i, j + 1):
                if j > i:                # deleting must leave something
                    best = max(best, total - arr[k])
    return best`,
      steps: [
        {
          title: "10 subarrays to try",
          body:
            "A subarray is a start `i` and an end `j ≥ i`. For each one we take its plain sum, record it, and then try deleting each of its elements in turn.\n\nWith `n = 4` that is 4 + 3 + 2 + 1 = 10 subarrays, and up to 4 deletion variants each - hence O(n³).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "subarrays = n(n+1)/2", left: "4 × 5", op: "÷", right: "2", result: "10" },
            { kind: "vars", items: [{ name: "best", value: "−∞" }] },
          ],
        },
        {
          title: "[1]: total 1, no deletion",
          body:
            "`i = 0, j = 0`: the window is the single cell 1, so `total = 1` and `best = max(−∞, 1) = 1`.\n\nThe guard `j > i` is false, so the deletion loop is skipped - a one-element subarray must stay untouched.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "[1, −2]: 1 + (−2) = −1",
          body:
            "Extend the window to `j = 1` and resum it: `1 + (−2) = −1`. Since `max(1, −1) = 1`, `best` does not move.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "+", right: "(−2)", result: "−1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Delete one: −1 − 1, −1 − (−2)",
          body:
            "Now `j > i`, so each element of the window is tried as the deleted one: `total − arr[0] = −1 − 1 = −2` and `total − arr[1] = −1 − (−2) = 1`.\n\nThe best of those is 1 - a tie with `best`, not an improvement.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "delete arr[0]", left: "−1", op: "−", right: "1", result: "−2" },
            { kind: "calc", label: "delete arr[1]", left: "−1", op: "−", right: "(−2)", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "[1, −2, 0]: 1 + (−2) + 0 = −1",
          body:
            "`j = 2`: the window [1, −2, 0] sums to −1, so `max(1, −1) = 1`. Its deletion variants are −2, 1 and −1 - still nothing above 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "−1", op: "+", right: "0", result: "−1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "[1, −2, 0, 3]: 2 beats 1",
          body:
            "`j = 3`: the whole array sums to `−1 + 3 = 2`. This time `max(1, 2) = 2`, so `best` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "−1", op: "+", right: "3", result: "2", verdict: "match", verdictText: "2 > 1 → new best" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Delete −2: 2 − (−2) = 4",
          body:
            "Deleting each element gives `2 − 1 = 1`, `2 − (−2) = 4`, `2 − 0 = 2` and `2 − 3 = −1`. The maximum is 4, so `best` becomes 4.\n\nRemoving −2 is exactly right: a negative element only drags the sum down.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "active", 1: "out", 2: "active", 3: "active" },
              window: { from: 0, to: 3 },
              caption: "the out cell is the one being deleted",
            },
            { kind: "calc", label: "delete arr[1]", left: "2", op: "−", right: "(−2)", result: "4", verdict: "match", verdictText: "new best 4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "The other starts cannot beat 4",
          body:
            "`i = 1..3` cover [−2], [−2, 0], [−2, 0, 3], [0], [0, 3] and [3]. Their best after a deletion is 3, from [0, 3].\n\n`max(4, 3) = 4`, so the answer is already locked in.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
              caption: "best of the remaining starts: [0, 3] = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "All 10 subarrays and all of their deletion variants have been checked. The maximum is 4, achieved by [1, −2, 0, 3] with −2 deleted - or by [0, 3] unchanged.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "delete −2 from [1, −2, 0, 3]" }],
        },
      ],
    },
    {
      id: "left-right-tables",
      name: "Left/right best tables",
      tagline: "Precompute the best run ending at each index and starting at each index, then join them around the deleted cell.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "left[0] = arr[0]",
        "for i in 1..n-1:",
        "    left[i] = max(arr[i], left[i-1] + arr[i])",
        "right[n-1] = arr[n-1]",
        "for i in n-2..0:",
        "    right[i] = max(arr[i], right[i+1] + arr[i])",
        "best = max(left)                  # no deletion",
        "for i in 1..n-2:                  # delete arr[i]",
        "    best = max(best, left[i-1] + right[i+1])",
        "return best",
      ],
      code: `def maximum_sum(arr):
    n = len(arr)
    left = [0] * n
    right = [0] * n
    left[0] = arr[0]
    for i in range(1, n):
        left[i] = max(arr[i], left[i-1] + arr[i])
    right[-1] = arr[-1]
    for i in range(n - 2, -1, -1):
        right[i] = max(arr[i], right[i+1] + arr[i])
    best = max(left)
    for i in range(1, n - 1):
        best = max(best, left[i-1] + right[i+1])
    return best`,
      steps: [
        {
          title: "Seed left[0] = 1",
          body:
            "`left[i]` will answer: what is the best sum of a subarray that **ends** exactly at `i`? The first cell can only be itself: `left[0] = arr[0] = 1`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "left (best ending at i)", values: [1, "?", "?", "?"], states: { 0: "found" } },
          ],
        },
        {
          title: "left[1]: 1 + (−2) = −1",
          body:
            "Either extend the run that ended at 0 - first compute `1 + (−2) = −1` - or start a brand new run at −2.\n\n`max(−2, −1) = −1`, so extending still wins: `left[1] = −1`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "extend vs fresh", left: "1", op: "+", right: "(−2)", result: "−1" },
            { kind: "array", label: "left", values: [1, -1, "?", "?"], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "left[1]", value: "max(−2, −1) = −1" }] },
          ],
        },
        {
          title: "left[2]: −1 + 0 = −1, fresh 0 wins",
          body:
            "Extending gives `−1 + 0 = −1`; starting fresh gives 0. `max(0, −1) = 0` - dropping the negative prefix is better, so `left[2] = 0`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "muted", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "−1", op: "+", right: "0", result: "−1" },
            { kind: "array", label: "left", values: [1, -1, 0, "?"], states: { 1: "visited", 2: "found" } },
            { kind: "vars", items: [{ name: "left[2]", value: "max(0, −1) = 0" }] },
          ],
        },
        {
          title: "left[3]: 0 + 3 = 3",
          body:
            "Extend: `0 + 3 = 3`; fresh: 3. Either way `left[3] = 3`, and the table is complete: `left = [1, −1, 0, 3]`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            { kind: "array", label: "left", values: [1, -1, 0, 3], states: { 3: "found" } },
            { kind: "vars", items: [{ name: "left[3]", value: "max(3, 3) = 3" }] },
          ],
        },
        {
          title: "Mirror: seed right[3] = 3",
          body:
            "`right[i]` is the mirror question: the best sum of a subarray that **starts** at `i`. Seed the last cell with `arr[3] = 3` and sweep left.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "array", label: "right (best starting at i)", values: ["?", "?", "?", 3], states: { 3: "found" } },
          ],
        },
        {
          title: "right[2]: 3 + 0 = 3",
          body:
            "Extend the run starting at 3: `3 + 0 = 3`, or start fresh at 0. `max(0, 3) = 3`, so `right[2] = 3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 3: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
            { kind: "array", label: "right", values: ["?", "?", 3, 3], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "right[2]", value: "max(0, 3) = 3" }] },
          ],
        },
        {
          title: "right[1]: 3 + (−2) = 1",
          body:
            "Extend: `3 + (−2) = 1`; fresh: −2. `max(−2, 1) = 1` - keeping the −2 is worth it because 0 and 3 follow.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 2: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: "+", right: "(−2)", result: "1" },
            { kind: "array", label: "right", values: ["?", 1, 3, 3], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "right[1]", value: "max(−2, 1) = 1" }] },
          ],
        },
        {
          title: "right[0]: 1 + 1 = 2",
          body:
            "Extend: `1 + 1 = 2`; fresh: 1. `max(1, 2) = 2`, so `right = [2, 1, 3, 3]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 1: "visited", 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "right", values: [2, 1, 3, 3], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "right[0]", value: "max(1, 2) = 2" }] },
          ],
        },
        {
          title: "No deletion: best = max(left) = 3",
          body:
            "First consider deleting nothing. The best ordinary subarray ending anywhere is `max(left) = 3`. Now try to beat it by deleting one cell.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "left", values: [1, -1, 0, 3], states: { 3: "found" } },
            { kind: "vars", items: [{ name: "best", value: "max(left) = 3" }] },
          ],
        },
        {
          title: "Delete index 1: 1 + 3 = 4",
          body:
            "If index 1 is the deleted cell, glue the best run ending just before it to the best run starting just after it: `left[0] + right[2] = 1 + 3 = 4`.\n\nThat is [1] followed by [0, 3] with −2 removed - and `max(3, 4) = 4`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "active", 1: "out", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "join around −2", tone: "amber" }],
            },
            { kind: "calc", label: "left[0] + right[2]", left: "1", op: "+", right: "3", result: "4", verdict: "match", verdictText: "new best 4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Delete index 2: −1 + 3 = 2",
          body:
            "`left[1] + right[3] = −1 + 3 = 2` - no improvement. Every other deletion joins even smaller pieces, so 4 stands.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 1: "active", 2: "out", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "join around 0", tone: "muted" }],
            },
            {
              kind: "calc",
              label: "left[1] + right[3]",
              left: "−1",
              op: "+",
              right: "3",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < 4 → best unchanged",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every deletion index has been tried, so the answer is `best = 4`. Two linear sweeps and one linear join - O(n) time, O(n) space.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "keep-drop-dp",
      name: "Keep / delete DP",
      tagline: "One pass with two running states: best run ending here with nothing deleted, and with one deletion used.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = keep = arr[0]",
        "drop = -inf                  # best ending here with one deletion",
        "for x in arr[1:]:",
        "    drop = max(drop + x, keep)   # extend after deletion, or delete x",
        "    keep = max(keep + x, x)      # extend the run, or start at x",
        "    best = max(best, keep, drop)",
        "return best",
      ],
      code: `def maximum_sum(arr):
    best = keep = arr[0]
    drop = float("-inf")
    for x in arr[1:]:
        drop = max(drop + x, keep)
        keep = max(keep + x, x)
        best = max(best, keep, drop)
    return best`,
      steps: [
        {
          title: "Two states per ending index",
          body:
            "`keep` is the best sum ending here with **nothing** deleted; `drop` is the best ending here with **exactly one** element deleted. At index 0: `keep = 1`, `drop = −∞` (deleting the only element would leave an empty run) and `best = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "keep", value: "1" }, { name: "drop", value: "−∞" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "x = −2: drop = max(−∞, 1)",
          body:
            "`drop` is updated with the **old** `keep`. Extending a run that already deleted something: `−∞ + (−2) = −∞` - impossible so far. Deleting x itself from [1]: `keep = 1`.\n\n`max(−∞, 1) = 1`, meaning [1] with −2 deleted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 0: "active", 1: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "extend the deleted run", left: "−∞", op: "+", right: "(−2)", result: "−∞" },
            { kind: "vars", items: [{ name: "drop", value: "max(−∞, keep 1) = 1" }] },
          ],
        },
        {
          title: "x = −2: keep = max(1 + (−2), −2)",
          body:
            "For `keep`: extend the current run - first compute `1 + (−2) = −1` - or start fresh at −2.\n\n`max(−1, −2) = −1`, so `keep = −1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "keep + x", left: "1", op: "+", right: "(−2)", result: "−1" },
            { kind: "vars", items: [{ name: "keep", value: "max(−1, −2) = −1" }] },
          ],
        },
        {
          title: "best = max(1, −1, 1) = 1",
          body: "Neither state beats the best seen so far, so `best` stays 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [{ name: "best", value: "max(1, −1, 1) = 1" }, { name: "keep", value: "−1" }, { name: "drop", value: "1" }],
            },
          ],
        },
        {
          title: "x = 0: drop = max(1 + 0, −1)",
          body:
            "Extend the deleted run: `1 + 0 = 1`. Or delete 0 from the kept run: the old `keep` is −1.\n\n`max(1, −1) = 1` - the deleted run [1, 0] wins.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "extend the deleted run", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "drop", value: "max(1, keep −1) = 1" }] },
          ],
        },
        {
          title: "x = 0: keep = max(−1 + 0, 0)",
          body:
            "Extend: `−1 + 0 = −1`; fresh: 0. `max(−1, 0) = 0` - a new run at 0 is better than dragging [1, −2].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "keep + x", left: "−1", op: "+", right: "0", result: "−1" },
            { kind: "vars", items: [{ name: "keep", value: "max(−1, 0) = 0" }] },
          ],
        },
        {
          title: "best = max(1, 0, 1) = 1",
          body: "Still 1 - no state has produced a bigger sum yet.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [{ name: "best", value: "max(1, 0, 1) = 1" }, { name: "keep", value: "0" }, { name: "drop", value: "1" }],
            },
          ],
        },
        {
          title: "x = 3: drop = max(1 + 3, 0)",
          body:
            "Extend the deleted run (it holds 1): `1 + 3 = 4`. Or delete 3 from the kept run 0: 0.\n\n`max(4, 0) = 4` - that is [1, 0, 3] with −2 deleted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "extend the deleted run", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "drop", value: "max(4, keep 0) = 4", state: "found" }] },
          ],
        },
        {
          title: "x = 3: keep = max(0 + 3, 3)",
          body: "Extend: `0 + 3 = 3`; fresh: 3. `max(3, 3) = 3`, so `keep = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, -2, 0, 3],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "keep + x", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "keep", value: "max(3, 3) = 3" }] },
          ],
        },
        {
          title: "best = max(1, 3, 4) = 4",
          body: "The deleted state finally wins: 4 beats every plain subarray.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [{ name: "best", value: "max(1, 3, 4) = 4", state: "found" }, { name: "keep", value: "3" }, { name: "drop", value: "4" }],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "One pass, two numbers of state - O(n) time and O(1) extra space. That is the optimal shape for this problem.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
