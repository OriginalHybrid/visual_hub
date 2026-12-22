import type { Lesson } from "../../lib/types";

export const twoCityScheduling: Lesson = {
  question: 1029,
  statement:
    "A company is interviewing `2n` people: exactly `n` fly to city A and `n` fly to city B. `costs[i] = [a, b]` is the price of sending person i to A or B. Return the minimum total cost of a valid split.",
  example: {
    input: "costs = [[10,20],[30,200],[400,50],[30,20]]",
    output: "110",
    explanation:
      "Send 0 and 1 to A (10 + 30 = 40) and 2 and 3 to B (50 + 20 = 70): 40 + 70 = 110.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy", "Sorting"],
  approaches: [
    {
      id: "try-every-split",
      name: "Try every split",
      tagline: "Choose which n people go to A, price each choice, keep the cheapest.",
      time: "O(C(2n, n) · n)",
      space: "O(n)",
      pseudocode: [
        "n = len(costs) // 2",
        "best = ∞",
        "for group_a in combinations(range(2n), n):",
        "    total = 0",
        "    for i, (a, b) in enumerate(costs):",
        "        total += a if i in group_a else b",
        "    best = min(best, total)",
        "return best",
      ],
      code: `from itertools import combinations

def two_city_sched_cost(costs):
    n = len(costs) // 2
    best = float("inf")
    for group_a in combinations(range(2 * n), n):
        in_a = set(group_a)
        total = 0
        for i, (a, b) in enumerate(costs):
            total += a if i in in_a else b
        best = min(best, total)
    return best`,
      steps: [
        {
          title: "Enumerate every way to pick n people",
          body:
            "A valid plan is just a choice of which `n` of the `2n` people go to A - everyone else goes to B. With `n = 2` there are `C(4,2) = 6` choices.\n\nWe price all of them and keep the minimum. Column 0 is city A, column 1 is city B.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              caption: "row = person · column 0 = city A · column 1 = city B",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "splits", value: "C(4,2) = 6" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Split {0, 1} → total 110",
          body:
            "First choice: persons 0 and 1 go to A, so 2 and 3 go to B.\n\nA pays `10 + 30 = 40`, B pays `50 + 20 = 70`, total `40 + 70 = 110`. It becomes the best so far.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: {
                "0,0": "active",
                "1,0": "active",
                "2,1": "muted",
                "3,1": "muted",
              },
              caption: "A uses column 0 for rows 0-1 · B uses column 1 for rows 2-3",
            },
            {
              kind: "vars",
              items: [
                { name: "A: 10 + 30", value: "40" },
                { name: "B: 50 + 20", value: "70" },
                { name: "best", value: "110", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "40",
              op: "+",
              right: "70",
              result: "110",
              verdictText: "first total → best = 110",
            },
          ],
        },
        {
          title: "Split {0, 3} → total 290",
          body:
            "Now 0 and 3 go to A, 1 and 2 to B: `10 + 30 = 40` for A and `200 + 50 = 250` for B.\n\n`40 + 250 = 290` is larger than the current best 110, so nothing changes.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: {
                "0,0": "active",
                "1,1": "muted",
                "2,1": "muted",
                "3,0": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "A: 10 + 30", value: "40" },
                { name: "B: 200 + 50", value: "250" },
                { name: "best", value: "110", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "40",
              op: "+",
              right: "250",
              result: "290",
              verdict: "too-big",
              verdictText: "290 > best 110 → keep 110",
            },
          ],
        },
        {
          title: "Split {1, 3} → total 130",
          body:
            "The closest competitor: 1 and 3 to A gives `30 + 30 = 60`, and 0 and 2 to B gives `20 + 50 = 70`.\n\n`60 + 70 = 130` - still more than 110.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: {
                "0,1": "muted",
                "1,0": "active",
                "2,1": "muted",
                "3,0": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "A: 30 + 30", value: "60" },
                { name: "B: 20 + 50", value: "70" },
                { name: "best", value: "110", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "60",
              op: "+",
              right: "70",
              result: "130",
              verdict: "too-big",
              verdictText: "130 > best 110 → keep 110",
            },
          ],
        },
        {
          title: "Split {2, 3} → total 650",
          body:
            "The last split sends 2 and 3 to A: `400 + 30 = 430`, and 0 and 1 to B: `20 + 200 = 220` → 650.\n\nThe remaining splits were {0,2} = 630 and {1,2} = 470 - none of them beat 110.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: { "0,1": "muted", "1,1": "muted", "2,0": "active", "3,0": "active" },
            },
            {
              kind: "calc",
              left: "430",
              op: "+",
              right: "220",
              result: "650",
              verdict: "too-big",
              verdictText: "650 > best 110 → keep 110",
            },
          ],
        },
        {
          title: "Return best = 110",
          body:
            "All 6 splits were priced and the minimum was 110. This is correct but exponential - for `n = 50` there are more than `10^29` splits, so we need a smarter idea.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "110", sub: "split {0,1} → A · {2,3} → B" },
          ],
        },
      ],
    },
    {
      id: "dynamic-programming",
      name: "Dynamic programming",
      tagline: "Process people one by one, keeping the best cost for every possible count sent to A.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(costs) // 2",
        "dp = [0, ∞, …]              # dp[j] = best cost with j sent to A",
        "for each person i with (a, b):",
        "    nxt = [∞] * (n + 1)",
        "    for j in 0..n:",
        "        if dp[j] is ∞: skip",
        "        if city B has room (i − j < n): nxt[j] = min(nxt[j], dp[j] + b)",
        "        if city A has room (j < n): nxt[j+1] = min(nxt[j+1], dp[j] + a)",
        "    dp = nxt",
        "return dp[n]",
      ],
      code: `def two_city_sched_cost(costs):
    n = len(costs) // 2
    INF = float("inf")
    dp = [0] + [INF] * n
    for i, (a, b) in enumerate(costs):
        nxt = [INF] * (n + 1)
        for j in range(n + 1):
            if dp[j] == INF:
                continue
            if i - j < n:
                nxt[j] = min(nxt[j], dp[j] + b)
            if j < n:
                nxt[j + 1] = min(nxt[j + 1], dp[j] + a)
        dp = nxt
    return dp[n]`,
      steps: [
        {
          title: "State: dp[j] after i people",
          body:
            "Instead of remembering whole splits, remember only what matters: after the first `i` people, `j` were sent to A (so `i − j` went to B), and `dp[j]` is the cheapest cost for that.\n\nInitially nobody is assigned: `dp = [0, ∞, ∞]` for `j = 0, 1, 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp (j = people sent to A)",
              values: ["0", "∞", "∞"],
              indexLabels: ["j=0", "j=1", "j=2"],
              states: { 0: "active" },
            },
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              caption: "n = 2 · at most 2 people per city",
            },
          ],
        },
        {
          title: "Person 0 → city B: 0 + 20 = 20",
          body:
            "Only `dp[0] = 0` is reachable so far. City B still has room (`i − j = 0 < n`), so person 0 can go there: `nxt[0] = 0 + 20 = 20`.\n\nThe city A option is handled on the next line - it writes a different slot of the new layer.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: { "0,1": "active" },
            },
            { kind: "calc", label: "j=0 → B", left: "0", op: "+", right: "20", result: "20" },
            {
              kind: "array",
              label: "nxt so far",
              values: ["20", "∞", "∞"],
              indexLabels: ["j=0", "j=1", "j=2"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Person 0 → city A: 0 + 10 = 10",
          body:
            "The second option: city A is not full either (`j = 0 < n`), so `nxt[1] = 0 + 10 = 10`.\n\nThe layer is complete: `dp = [20, 10, ∞]` - both placements of the first person are remembered.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", label: "j=0 → A", left: "0", op: "+", right: "10", result: "10" },
            {
              kind: "array",
              label: "dp after person 0",
              values: ["20", "10", "∞"],
              indexLabels: ["j=0", "j=1", "j=2"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Person 1 (30, 200): four candidates",
          body:
            "Now two states are reachable. From `j = 0` (cost 20): B → 220, A → 50. From `j = 1` (cost 10): B → 210, A → 40.\n\nEach `j` keeps the cheapest: `dp = [220, min(50,210), 40] = [220, 50, 40]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: { "1,0": "active", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "j=0 → B", value: "20 + 200 = 220" },
                { name: "j=0 → A", value: "20 + 30 = 50", state: "found" },
                { name: "j=1 → B", value: "10 + 200 = 210" },
                { name: "j=1 → A", value: "10 + 30 = 40", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "dp after person 1",
              values: ["220", "50", "40"],
              indexLabels: ["j=0", "j=1", "j=2"],
              states: { 0: "active", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Person 2, j=0: 2 − 0 = 2 = n → B is full",
          body:
            "Before offering city B, check its capacity: `i − j` people are already there. At person 2, `j = 0`: `2 − 0 = 2 = n`, so B cannot take another - only city A is allowed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp before person 2",
              values: ["220", "50", "40"],
              indexLabels: ["j=0", "j=1", "j=2"],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "people already in B = i − j",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "= n → city B is full",
            },
          ],
        },
        {
          title: "Person 2 (400, 50): fill the next layer",
          body:
            "`j = 0`: only A → `220 + 400 = 620` at `j = 1`.\n\n`j = 1`: B → `50 + 50 = 100` (beats 620), A → `50 + 400 = 450` at `j = 2`.\n\n`j = 2`: B → `40 + 50 = 90` (beats 450) → `dp = [∞, 100, 90]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: { "2,0": "active", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "j=0 → A", value: "220 + 400 = 620" },
                { name: "j=1 → B", value: "50 + 50 = 100", state: "found" },
                { name: "j=1 → A", value: "50 + 400 = 450" },
                { name: "j=2 → B", value: "40 + 50 = 90", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "dp after person 2",
              values: ["∞", "100", "90"],
              indexLabels: ["j=0", "j=1", "j=2"],
              states: { 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Person 3 (30, 20): last layer",
          body:
            "`j = 1` has B full (`3 − 1 = 2`), so only A → `100 + 30 = 130` at `j = 2`.\n\n`j = 2` can still use B → `90 + 20 = 110`, which is cheaper than 130 → `dp = [∞, ∞, 110]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: { "3,0": "active", "3,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "j=1 → A", value: "100 + 30 = 130" },
                { name: "j=2 → B", value: "90 + 20 = 110", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "dp after person 3",
              values: ["∞", "∞", "110"],
              indexLabels: ["j=0", "j=1", "j=2"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Return dp[2] = 110",
          body:
            "All 4 people are processed, and `dp[2]` means exactly 2 were sent to A - hence 2 to B as well.\n\nEvery layer touches `n + 1` states for `2n` people: `O(n²)` time, `O(n)` space.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: ["∞", "∞", "110"],
              indexLabels: ["j=0", "j=1", "j=2"],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "110", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sort-by-difference",
      name: "Sort by difference",
      tagline: "Compare each person's two prices: send the ones who gain most from A to A, and let the sort do the rest.",
      time: "O(n log n)",
      space: "O(n) for the sort",
      pseudocode: [
        "sort costs by (a − b) ascending",
        "n = len(costs) // 2",
        "total = 0",
        "for i, (a, b) in enumerate(costs):",
        "    total += a if i < n else b",
        "return total",
      ],
      code: `def two_city_sched_cost(costs):
    costs.sort(key=lambda c: c[0] - c[1])
    n = len(costs) // 2
    total = 0
    for i, (a, b) in enumerate(costs):
        total += a if i < n else b
    return total`,
      steps: [
        {
          title: "Compute a − b for each person",
          body:
            "Start with one number per person: how much **extra** city A costs compared to B, `a − b`.\n\nA negative difference means A is actually cheaper; a positive one means B is cheaper.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "costs",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              caption: "row = person · [cost to A, cost to B]",
            },
            {
              kind: "hash",
              label: "difference a − b",
              entries: [
                { key: "person 0", value: "10 − 20 = −10" },
                { key: "person 1", value: "30 − 200 = −170" },
                { key: "person 2", value: "400 − 50 = +350" },
                { key: "person 3", value: "30 − 20 = +10" },
              ],
            },
          ],
        },
        {
          title: "Sort ascending by the difference",
          body:
            "The people with the most negative difference benefit most from going to A, so they go first: order `1 (−170), 0 (−10), 3 (+10), 2 (+350)`.\n\nThe sorted rows are `[30,200]`, `[10,20]`, `[30,20]`, `[400,50]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "costs (sorted)",
              rows: [
                [30, 200],
                [10, 20],
                [30, 20],
                [400, 50],
              ],
              caption: "person order: 1, 0, 3, 2 · differences: −170, −10, +10, +350",
            },
            {
              kind: "array",
              label: "differences in sorted order",
              values: [-170, -10, 10, 350],
              indexLabels: ["p1", "p0", "p3", "p2"],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
            },
          ],
        },
        {
          title: "Why sorting works: a swap saves 20",
          body:
            "Suppose person 3 (difference +10) is in A while person 0 (difference −10) is in B: cost `30 + 20 = 50`.\n\nSwap them: `10 + 20 = 30`. The saving is exactly the gap between the differences: `10 − (−10) = 20`. Any out-of-order pair can be improved this way, so sorted order is optimal.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Exchange argument",
            text: "If a larger difference sits in A while a smaller one sits in B, swapping them never increases the total. Repeating removes every inversion.",
          },
          visual: [
            {
              kind: "matrix",
              label: "costs (original order)",
              rows: [
                [10, 20],
                [30, 200],
                [400, 50],
                [30, 20],
              ],
              states: { "0,1": "active", "3,0": "active" },
              caption: "person 3 is in A, person 0 is in B",
            },
            {
              kind: "calc",
              label: "saving of swapping them",
              left: "10",
              op: "−",
              right: "(−10)",
              result: "20",
              verdictText: "diff(p3) − diff(p0) = 20 saved",
            },
          ],
        },
        {
          title: "First n = 2 rows go to A",
          body:
            "With `n = 2`, the first two sorted people (1 and 0) take city A and the last two (3 and 2) take city B.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "costs (sorted)",
              rows: [
                [30, 200],
                [10, 20],
                [30, 20],
                [400, 50],
              ],
              states: { "0,0": "active", "1,0": "active", "2,1": "muted", "3,1": "muted" },
              caption: "rows 0-1 → A · rows 2-3 → B",
            },
            { kind: "vars", items: [{ name: "n", value: "2" }] },
          ],
        },
        {
          title: "City A: 30 + 10 = 40",
          body:
            "Add the A prices of the first half: `30 + 10 = 40`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "costs (sorted)",
              rows: [
                [30, 200],
                [10, 20],
                [30, 20],
                [400, 50],
              ],
              states: { "0,0": "found", "1,0": "found", "2,1": "muted", "3,1": "muted" },
            },
            { kind: "calc", label: "city A", left: "30", op: "+", right: "10", result: "40" },
          ],
        },
        {
          title: "City B: 20 + 50 = 70",
          body:
            "And the B prices of the second half: `20 + 50 = 70`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "costs (sorted)",
              rows: [
                [30, 200],
                [10, 20],
                [30, 20],
                [400, 50],
              ],
              states: { "0,0": "muted", "1,0": "muted", "2,1": "found", "3,1": "found" },
            },
            { kind: "calc", label: "city B", left: "20", op: "+", right: "50", result: "70" },
          ],
        },
        {
          title: "Total = 40 + 70 = 110",
          body:
            "`40 + 70 = 110` - the same answer as the exhaustive search, found in one sort.\n\nSorting is `O(n log n)`; everything else is a single pass.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "total", left: "40", op: "+", right: "70", result: "110" },
            { kind: "answer", label: "return", value: "110", sub: "O(n log n) time · one pass after the sort" },
          ],
        },
      ],
    },
  ],
};
