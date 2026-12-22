import type { Lesson } from "../../lib/types";

export const maximumValueAtAGivenIndex: Lesson = {
  question: 1802,
  statement:
    "You are given three positive integers `n`, `index`, and `maxSum`. Build a 0-indexed array `nums` of length `n` where every value is a positive integer, adjacent values differ by at most 1, and the total sum is at most `maxSum`. Return the largest possible value of `nums[index]`.",
  example: {
    input: "n = 4, index = 2, maxSum = 6",
    output: "2",
    explanation:
      "nums = [1, 2, 2, 1] satisfies every rule and sums to 6. A peak of 3 is impossible: its cheapest shape [1, 2, 3, 2] already sums to 8.",
  },
  tags: ["Array", "Binary Search", "Greedy"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan on the peak",
      tagline: "Try peak = 1, 2, 3, ... and keep the last value whose cheapest mountain still fits the budget.",
      time: "O(n · maxSum)",
      space: "O(1)",
      pseudocode: [
        "def max_value(n, index, max_sum):",
        "    def needed(v):",
        "        total = 0",
        "        for i in range(n):",
        "            total += max(v - abs(i - index), 1)",
        "        return total",
        "    v = 1",
        "    while needed(v + 1) <= max_sum:",
        "        v += 1",
        "    return v",
      ],
      code: `def max_value(n, index, max_sum):
    def needed(v):
        total = 0
        for i in range(n):
            total += max(v - abs(i - index), 1)
        return total
    v = 1
    while needed(v + 1) <= max_sum:
        v += 1
    return v`,
      steps: [
        {
          title: "A peak forces a mountain",
          body:
            "`index = 2` splits the 4 cells into 2 on the left and 1 on the right. Once the peak is fixed, the cheapest valid array drops by 1 per step away from it - never below 1.\n\nStart at `v = 1`: every cell can be 1, so the cheapest sum is `1 + 1 + 1 + 1 = 4`, well inside `maxSum = 6`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums · peak v = 1",
              values: [1, 1, 1, 1],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
              caption: "distance from index: 2, 1, 0, 1",
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "1" },
                { name: "cheapest sum", value: "4" },
                { name: "maxSum", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Try peak 2",
          body:
            "For `v = 2`, each cell takes `max(2 - distance, 1)`: the peak is 2, its neighbours may be 1, and anything further is still 1.\n\nThe cheapest array becomes `[1, 1, 2, 1]`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums · peak v = 2",
              values: [1, 1, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
              caption: "each cell = max(2 − distance, 1)",
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "2" },
                { name: "cheapest sum", value: "5" },
              ],
            },
          ],
        },
        {
          title: "5 ≤ 6 → keep 2",
          body:
            "The cheapest array with peak 2 costs 5, which fits the budget of 6. Leftover budget can be spent raising other cells - `[1, 2, 2, 1]` uses all 6 - so peak 2 is feasible and we try one higher.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums · peak v = 2",
              values: [1, 1, 2, 1],
              states: { 2: "found" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best so far", value: "2", state: "found" },
                { name: "cheapest sum", value: "5" },
                { name: "budget", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Try peak 3",
          body:
            "Now `v = 3`: the cells are `max(3 - distance, 1)` → `[1, 2, 3, 2]`.\n\nAdd them up: `(1 + 2) + (3 + 2) = 8`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums · peak v = 3",
              values: [1, 2, 3, 2],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "1 + 2",
              op: "+",
              right: "3 + 2",
              result: "8",
            },
          ],
        },
        {
          title: "8 > 6 → stop",
          body:
            "The cheapest array with peak 3 already costs 8, over `maxSum = 6`. A taller peak costs even more, so nothing above 2 can work - the `while` condition fails and the loop ends.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums · peak v = 3",
              values: [1, 2, 3, 2],
              states: { 2: "out" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "6",
              result: "True",
              verdict: "too-big",
              verdictText: "needed(3) exceeds maxSum",
            },
          ],
        },
        {
          title: "Return v = 2",
          body:
            "The last peak that fit is 2, and `[1, 2, 2, 1]` is a valid array with that peak. Return `2`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 2: "found" },
              pointers: [{ name: "index", index: 2 }],
              caption: "1 + 2 + 2 + 1 = 6",
            },
            { kind: "answer", label: "return", value: "2", sub: "the largest peak that fits in 6" },
          ],
        },
      ],
    },
    {
      id: "binary-search-loop",
      name: "Binary search + loop check",
      tagline: "If a peak fits, every smaller peak fits too - so binary search it, checking each candidate cell by cell.",
      time: "O(n log maxSum)",
      space: "O(1)",
      pseudocode: [
        "def max_value(n, index, max_sum):",
        "    def needed(v):",
        "        total = 0",
        "        for i in range(n):",
        "            total += max(v - abs(i - index), 1)",
        "        return total",
        "    lo, hi = 1, max_sum",
        "    while lo < hi:",
        "        mid = (lo + hi + 1) // 2",
        "        if needed(mid) <= max_sum:",
        "            lo = mid",
        "        else:",
        "            hi = mid - 1",
        "    return lo",
      ],
      code: `def max_value(n, index, max_sum):
    def needed(v):
        total = 0
        for i in range(n):
            total += max(v - abs(i - index), 1)
        return total
    lo, hi = 1, max_sum
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if needed(mid) <= max_sum:
            lo = mid
        else:
            hi = mid - 1
    return lo`,
      steps: [
        {
          title: "Search the peak range",
          body:
            "`needed(v)` only grows with `v`, so feasibility is monotone: if peak `v` fits, every smaller peak fits. The answer lives in `[1, maxSum]` - start with `lo = 1`, `hi = 6`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 1],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "6" },
                { name: "maxSum", value: "6" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 6 + 1) // 2 = 4",
          body:
            "Always round the midpoint up (`(lo + hi + 1) // 2`) when searching for the maximum - it guarantees progress when `lo` and `hi` are neighbours.\n\nSo the first candidate peak is 4.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 4",
              values: [2, 3, 4, 3],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "(1 + 6 + 1)",
              op: "//",
              right: "2",
              result: "4",
            },
          ],
        },
        {
          title: "Cheapest sum for 4",
          body:
            "The check builds the mountain cell by cell - `max(4 - distance, 1)` - and adds it up: `(2 + 3) + (4 + 3) = 12`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 4",
              values: [2, 3, 4, 3],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "2 + 3",
              op: "+",
              right: "4 + 3",
              result: "12",
            },
          ],
        },
        {
          title: "12 > 6 → hi = 3",
          body:
            "Peak 4 needs at least 12, more than the budget, so 4 is infeasible - and so is everything above it. Shrink the range: `hi = mid - 1 = 3`.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "12",
              op: ">",
              right: "6",
              result: "True",
              verdict: "too-big",
              verdictText: "4 cannot fit · search 1..3",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 3 + 1) // 2 = 2",
          body: "Round up again: the next candidate peak is 2.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 2",
              values: [1, 1, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "(1 + 3 + 1)",
              op: "//",
              right: "2",
              result: "2",
            },
          ],
        },
        {
          title: "Cheapest sum for 2",
          body: "Build the mountain for peak 2 and add: `(1 + 1) + (2 + 1) = 5`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 2",
              values: [1, 1, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "2 + 1",
              result: "5",
            },
          ],
        },
        {
          title: "5 ≤ 6 → lo = 2",
          body:
            "Peak 2 fits, so it is a valid answer - but a larger one might exist. Keep it as the new lower bound: `lo = mid = 2`.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "≤",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "2 fits · search 2..3",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2", state: "found" },
                { name: "hi", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mid = (2 + 3 + 1) // 2 = 3",
          body: "The last candidate is 3.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 3",
              values: [1, 2, 3, 2],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "(2 + 3 + 1)",
              op: "//",
              right: "2",
              result: "3",
            },
          ],
        },
        {
          title: "Cheapest sum for 3",
          body: "Mountain for peak 3: `(1 + 2) + (3 + 2) = 8`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 3",
              values: [1, 2, 3, 2],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "1 + 2",
              op: "+",
              right: "3 + 2",
              result: "8",
            },
          ],
        },
        {
          title: "8 > 6 → hi = 2",
          body: "Peak 3 is infeasible too, so `hi = mid - 1 = 2`. Now `lo = hi = 2` and the loop stops.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "6",
              result: "True",
              verdict: "too-big",
              verdictText: "3 cannot fit · search 2..2",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return lo = 2",
          body:
            "The range collapsed to a single value, so `lo = 2` is the largest feasible peak. Return it.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 2: "found" },
              pointers: [{ name: "index", index: 2 }],
              caption: "1 + 2 + 2 + 1 = 6",
            },
            { kind: "answer", label: "return", value: "2", sub: "binary search converged on 2" },
          ],
        },
      ],
    },
    {
      id: "binary-search-formula",
      name: "Binary search + pyramid sum",
      tagline: "Same binary search, but each side of the mountain is one arithmetic-series formula - O(1) per check.",
      time: "O(log maxSum)",
      space: "O(1)",
      pseudocode: [
        "def max_value(n, index, max_sum):",
        "    def side(h, length):",
        "        if h >= length:",
        "            return length * (2 * h - length + 1) // 2",
        "        return h * (h + 1) // 2 + (length - h)",
        "    def needed(v):",
        "        left = side(v - 1, index)",
        "        right = side(v - 1, n - index - 1)",
        "        return left + v + right",
        "    lo, hi = 1, max_sum",
        "    while lo < hi:",
        "        mid = (lo + hi + 1) // 2",
        "        if needed(mid) <= max_sum:",
        "            lo = mid",
        "        else:",
        "            hi = mid - 1",
        "    return lo",
      ],
      code: `def max_value(n, index, max_sum):
    def side(h, length):
        if h >= length:
            return length * (2 * h - length + 1) // 2
        return h * (h + 1) // 2 + (length - h)
    def needed(v):
        left = side(v - 1, index)
        right = side(v - 1, n - index - 1)
        return left + v + right
    lo, hi = 1, max_sum
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if needed(mid) <= max_sum:
            lo = mid
        else:
            hi = mid - 1
    return lo`,
      steps: [
        {
          title: "Measure the two slopes",
          body:
            "`index = 2` leaves **2 cells on the left** and **1 cell on the right**. For a peak `v`, each side is a slope `v-1, v-2, ...` that stops at 1.\n\nA slope of height `h` over `length` cells is just an arithmetic series - no loop needed. Search `[1, 6]`, first midpoint `(1 + 6 + 1) // 2 = 4`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 1],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left length", value: "2" },
                { name: "right length", value: "1" },
                { name: "lo", value: "1" },
                { name: "hi", value: "6" },
              ],
            },
            { kind: "calc", left: "(1 + 6 + 1)", op: "//", right: "2", result: "4", label: "first mid" },
          ],
        },
        {
          title: "Left slope of 4: h = 3, length = 2",
          body:
            "Here `h = 3 ≥ length = 2`, so the slope fills both cells: `2, 3`. The formula `length × (2h − length + 1) / 2` gives `2 × (6 − 2 + 1) / 2 = 5`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 4",
              values: [2, 3, 4, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "2 × (2×3 − 2 + 1)",
              op: "//",
              right: "2",
              result: "5",
            },
          ],
        },
        {
          title: "Right slope of 4: h = 3, length = 1",
          body:
            "`h = 3 ≥ length = 1`, so the single cell on the right is `3`: `1 × (2×3 − 1 + 1) / 2 = 3`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 4",
              values: [2, 3, 4, 3],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "1 × (2×3 − 1 + 1)",
              op: "//",
              right: "2",
              result: "3",
            },
          ],
        },
        {
          title: "Total for 4: 5 + 4 + 3 = 12",
          body:
            "Add the left slope, the peak itself, and the right slope: `5 + 4 + 3 = 12`.\n\nSince `12 > 6`, peak 4 is infeasible and the upper bound drops to 3.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 4",
              values: [2, 3, 4, 3],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "5" },
                { name: "peak", value: "4", state: "active" },
                { name: "right", value: "3" },
                { name: "total", value: "12", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "12 > 6 → hi = 3",
          body: "Peak 4 cannot fit, so everything ≥ 4 is out: `hi = 3`.",
          pseudoLine: 16,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "12",
              op: ">",
              right: "6",
              result: "True",
              verdict: "too-big",
              verdictText: "4 cannot fit · search 1..3",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Next mid = (1 + 3 + 1) // 2 = 2",
          body: "The next candidate peak is 2. Its left slope has `h = 1` and `length = 2`.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 2",
              values: [1, 1, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "(1 + 3 + 1)",
              op: "//",
              right: "2",
              result: "2",
            },
          ],
        },
        {
          title: "Left slope of 2: h = 1 < length = 2",
          body:
            "Now the slope runs out of height before it runs out of cells: the ramp is just `1`, and the remaining `2 − 1 = 1` cell stays at 1.\n\n`1 × (1 + 1) / 2 + (2 − 1) = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 2",
              values: [1, 1, 2, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted" },
              pointers: [{ name: "index", index: 2 }],
            },
            { kind: "calc", left: "1 × 2", op: "÷", right: "2", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "2 − 1", result: "2" },
          ],
        },
        {
          title: "Right slope and total for 2",
          body:
            "The right side is one cell at height 1: `1 × (2 − 1 + 1) / 2 = 1`.\n\nTotal: `2 + 2 + 1 = 5 ≤ 6` - peak 2 is feasible, so `lo = 2`.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 2",
              values: [1, 1, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            { kind: "calc", left: "1 × (2 − 1 + 1)", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "peak", value: "2", state: "active" },
                { name: "right", value: "1" },
                { name: "total", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "5 ≤ 6 → lo = 2",
          body: "Peak 2 fits, so keep it as the lower bound: `lo = 2`. The range is now `[2, 3]`.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "≤",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "2 fits · search 2..3",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2", state: "found" },
                { name: "hi", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Last mid = (2 + 3 + 1) // 2 = 3",
          body: "The final candidate is 3: left slope `h = 2` over 2 cells, right slope `h = 2` over 1 cell.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 3",
              values: [1, 2, 3, 2],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "calc",
              left: "(2 + 3 + 1)",
              op: "//",
              right: "2",
              result: "3",
            },
          ],
        },
        {
          title: "Total for 3: 3 + 3 + 2 = 8",
          body:
            "Left: `2 × (4 − 2 + 1) / 2 = 3`. Right: `1 × (4 − 1 + 1) / 2 = 2`. Total: `3 + 3 + 2 = 8`.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate · peak 3",
              values: [1, 2, 3, 2],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            { kind: "calc", left: "2 × (2×2 − 2 + 1)", op: "//", right: "2", result: "3" },
            { kind: "calc", left: "1 × (2×2 − 1 + 1)", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "peak", value: "3", state: "active" },
                { name: "right", value: "2" },
                { name: "total", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "8 > 6 → hi = 2 → return 2",
          body:
            "Peak 3 is infeasible, so `hi = 2`; now `lo = hi = 2` and the loop ends. Return `2`.\n\nThe whole search took 3 checks, each O(1) - that is `O(log maxSum)`.",
          pseudoLine: 16,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Why the formula matters",
            text: "With maxSum up to 10^9, a linear scan could try a billion peaks. The closed-form side sum makes each check constant time, so binary search needs only ~30 of them.",
          },
          visual: [
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "6",
              result: "True",
              verdict: "too-big",
              verdictText: "3 cannot fit · lo = hi = 2",
            },
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 1],
              states: { 2: "found" },
              pointers: [{ name: "index", index: 2 }],
              caption: "1 + 2 + 2 + 1 = 6",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(log maxSum) checks of an O(1) sum" },
          ],
        },
      ],
    },
  ],
};
