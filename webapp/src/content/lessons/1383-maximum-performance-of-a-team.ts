import type { Lesson } from "../../lib/types";

export const maximumPerformanceOfATeam: Lesson = {
  question: 1383,
  statement:
    "Engineer `i` has `speed[i]` and `efficiency[i]`. Pick at most `k` engineers: the team's performance is (sum of chosen speeds) × (minimum efficiency in the team). Return the maximum possible performance, modulo `10^9 + 7`.",
  example: {
    input: "n = 6, k = 2, speed = [2, 10, 3, 1, 5, 8], efficiency = [5, 4, 3, 9, 7, 2]",
    output: "60",
    explanation:
      "Engineers 1 and 4 give speed 10 + 5 = 15 with minimum efficiency min(4, 7) = 4, so 15 × 4 = 60.",
  },
  tags: ["Array", "Greedy", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every team of size up to k and keep the best score.",
      time: "O(2ⁿ · n)",
      space: "O(k)",
      pseudocode: [
        "best = 0",
        "for size in 1..k:",
        "    for team in combinations(range(n), size):",
        "        total = sum of speeds in team",
        "        minimum = min efficiencies in team",
        "        best = max(best, total × minimum)",
        "return best % (10⁹ + 7)",
      ],
      code: `from itertools import combinations

def max_performance(speed, efficiency, k):
    best = 0
    n = len(speed)
    for size in range(1, k + 1):
        for team in combinations(range(n), size):
            total = sum(speed[i] for i in team)
            minimum = min(efficiency[i] for i in team)
            best = max(best, total * minimum)
    return best % (10**9 + 7)`,
      steps: [
        {
          title: "21 possible teams",
          body:
            "A team is any subset of at most `k = 2` engineers. With `n = 6` that is 6 single engineers plus 15 pairs - 21 candidates.\n\nEach cell shows `speed·efficiency`, and a team scores (sum of speeds) × (minimum efficiency).",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "engineers",
              values: ["2·5", "10·4", "3·3", "1·9", "5·7", "8·2"],
              caption: "speed·efficiency",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "k", value: "2" },
                { name: "candidates", value: "21" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Single engineer 1: total 10, min 4",
          body:
            "Start with teams of size 1. Engineer 1 has speed 10 and efficiency 4, so `total = 10` and `minimum = 4`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "engineers",
              values: ["2·5", "10·4", "3·3", "1·9", "5·7", "8·2"],
              states: { 1: "active" },
              caption: "speed·efficiency",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "10" },
                { name: "min eff", value: "4" },
              ],
            },
          ],
        },
        {
          title: "10 × 4 = 40 → best = 40",
          body:
            "Score the team: `10 × 4 = 40`. That beats the empty team, so `best = 40`.\n\nThe other singles score 10, 9, 9, 35 and 16 - none reaches 40.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "engineers",
              values: ["2·5", "10·4", "3·3", "1·9", "5·7", "8·2"],
              states: { 1: "found" },
              caption: "speed·efficiency",
            },
            {
              kind: "calc",
              left: "10",
              op: "×",
              right: "4",
              result: "40",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "40", state: "found" }] },
          ],
        },
        {
          title: "Pair {0, 1}: 12 × 4 = 48",
          body:
            "Now teams of size 2. Engineers 0 and 1 have speeds 2 and 10 → `total = 12`, and efficiencies 5 and 4 → `minimum = 4`.\n\nScore `12 × 4 = 48`, a new best.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "engineers",
              values: ["2·5", "10·4", "3·3", "1·9", "5·7", "8·2"],
              states: { 0: "active", 1: "active" },
              caption: "speed·efficiency",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "12" },
                { name: "min eff", value: "4" },
              ],
            },
            {
              kind: "calc",
              left: "12",
              op: "×",
              right: "4",
              result: "48",
              verdict: "match",
              verdictText: "beats 40",
            },
          ],
        },
        {
          title: "Pair {0, 2}: 5 × 3 = 15",
          body:
            "Engineers 0 and 2: speeds `2 + 3 = 5`, minimum efficiency `min(5, 3) = 3`.\n\n`5 × 3 = 15` - far below 48, so `best` stays.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "engineers",
              values: ["2·5", "10·4", "3·3", "1·9", "5·7", "8·2"],
              states: { 0: "active", 2: "active" },
              caption: "speed·efficiency",
            },
            { kind: "calc", left: "5", op: "×", right: "3", result: "15", verdictText: "15 < 48 - no change" },
          ],
        },
        {
          title: "Pair {1, 4}: 15 × 4 = 60",
          body:
            "Engineers 1 and 4: speeds `10 + 5 = 15`, minimum efficiency `min(4, 7) = 4`.\n\n`15 × 4 = 60` - the best pair so far.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "engineers",
              values: ["2·5", "10·4", "3·3", "1·9", "5·7", "8·2"],
              states: { 1: "active", 4: "active" },
              caption: "speed·efficiency",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "15" },
                { name: "min eff", value: "4" },
              ],
            },
            {
              kind: "calc",
              left: "15",
              op: "×",
              right: "4",
              result: "60",
              verdict: "match",
              verdictText: "new best 60",
            },
          ],
        },
        {
          title: "Pair {3, 4}: 6 × 7 = 42",
          body:
            "Engineer 3 has the best efficiency (9), but only speed 1. With engineer 4 the team is `6 × 7 = 42` - high efficiency alone is not enough.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "engineers",
              values: ["2·5", "10·4", "3·3", "1·9", "5·7", "8·2"],
              states: { 3: "active", 4: "active" },
              caption: "speed·efficiency",
            },
            { kind: "calc", left: "6", op: "×", right: "7", result: "42", verdictText: "42 < 60 - no change" },
          ],
        },
        {
          title: "Pair {4, 5}: 13 × 2 = 26",
          body:
            "One more pair: speeds `5 + 8 = 13`, but the weakest efficiency is 2, so `13 × 2 = 26`.\n\nThe full scan of 21 teams ends with `best = 60`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "engineers",
              values: ["2·5", "10·4", "3·3", "1·9", "5·7", "8·2"],
              states: { 4: "active", 5: "active" },
              caption: "speed·efficiency",
            },
            { kind: "calc", left: "13", op: "×", right: "2", result: "26", verdictText: "26 < 60 - no change" },
          ],
        },
        {
          title: "Return 60",
          body:
            "`60 % (10⁹ + 7) = 60` - the modulo only matters when the score is huge.\n\nThe brute force is correct but exponential: every extra engineer doubles the number of teams.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "engineers",
              values: ["2·5", "10·4", "3·3", "1·9", "5·7", "8·2"],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 4: "found", 5: "muted" },
              caption: "the winning pair",
            },
            {
              kind: "answer",
              label: "return",
              value: "60",
              sub: "best over all 21 teams · 60 mod (10⁹ + 7) = 60",
            },
          ],
        },
      ],
    },
    {
      id: "sort-prefix",
      name: "Sort by efficiency + re-sort",
      tagline: "Fix each engineer as the weakest link, then pick the fastest k from everyone at least that efficient.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "engineers = sorted by efficiency, desc",
        "best = 0",
        "for i in range(n):",
        "    e = engineers[i].efficiency",
        "    prefix = speeds of engineers[0..i], sorted desc",
        "    total = sum(prefix[:k])",
        "    best = max(best, total × e)",
        "return best % (10⁹ + 7)",
      ],
      code: `def max_performance(speed, efficiency, k):
    engineers = sorted(zip(efficiency, speed), reverse=True)
    best = 0
    for i in range(len(engineers)):
        e = engineers[i][0]
        prefix = sorted((s for _, s in engineers[:i + 1]), reverse=True)
        best = max(best, sum(prefix[:k]) * e)
    return best % (10**9 + 7)`,
      steps: [
        {
          title: "Sort by efficiency, highest first",
          body:
            "Rearrange the engineers as `(efficiency, speed)` descending. The index label under each cell is the engineer's original id.\n\nWhy this order? A team's score is capped by its **weakest** efficiency - sweeping this order makes the current engineer the weakest one seen so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              caption: "speed·efficiency · small label = original id",
            },
          ],
        },
        {
          title: "Fix the weakest, take the fastest",
          body:
            "Suppose engineer `i` is the team's weakest member. Every teammate must come from the prefix `0..i` (efficiency ≥ e).\n\nAmong that prefix the best teammates are simply the `k` fastest speeds - here the code re-sorts the prefix at every step and slices the top `k`.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why this is exact",
            text: "The optimal team has some weakest member, and when i is that member the prefix contains the whole team - so one of the n candidates is the true optimum.",
          },
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "speed·efficiency · small label = original id",
            },
          ],
        },
        {
          title: "i = 0: prefix [1] → 1 × 9 = 9",
          body:
            "Prefix speeds: just `[1]`. Top 2 = `[1]`, total 1, and the weakest efficiency is 9.\n\nCandidate `1 × 9 = 9` → `best = 9`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "bars", label: "prefix speeds", values: [1], states: { 0: "found" }, caption: "green = the k fastest" },
            { kind: "calc", left: "1", op: "×", right: "9", result: "9" },
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
          ],
        },
        {
          title: "i = 1: prefix [5, 1] → 6 × 7 = 42",
          body:
            "Add speed 5: the sorted prefix is `[5, 1]`, top 2 keeps both, total 6.\n\n`6 × 7 = 42` → new best.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "bars",
              label: "prefix speeds",
              values: [5, 1],
              states: { 0: "found", 1: "found" },
              caption: "green = the k fastest",
            },
            { kind: "calc", left: "6", op: "×", right: "7", result: "42" },
            { kind: "vars", items: [{ name: "best", value: "42", state: "found" }] },
          ],
        },
        {
          title: "i = 2: prefix [5, 2, 1] → 7 × 5 = 35",
          body:
            "Prefix `[5, 2, 1]`: the two fastest are 5 and 2, total 7. With efficiency 5 the candidate is 35 - below 42, so `best` stays.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "bars",
              label: "prefix speeds",
              values: [5, 2, 1],
              states: { 0: "found", 1: "found" },
              caption: "green = the k fastest",
            },
            { kind: "calc", left: "7", op: "×", right: "5", result: "35", verdictText: "35 < 42 - no change" },
            { kind: "vars", items: [{ name: "best", value: "42" }] },
          ],
        },
        {
          title: "i = 3: prefix [10, 5, 2, 1] → 15 × 4 = 60",
          body:
            "Speed 10 arrives: top 2 = `[10, 5]`, total 15, weakest efficiency 4.\n\n`15 × 4 = 60` → new best.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "bars",
              label: "prefix speeds",
              values: [10, 5, 2, 1],
              states: { 0: "found", 1: "found" },
              caption: "green = the k fastest",
            },
            { kind: "calc", left: "15", op: "×", right: "4", result: "60", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "60", state: "found" }] },
          ],
        },
        {
          title: "i = 4: prefix [10, 5, 3, 2, 1] → 15 × 3 = 45",
          body:
            "The two fastest are still 10 and 5, so total 15 - but the weakest efficiency dropped to 3.\n\n`15 × 3 = 45` does not beat 60.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "bars",
              label: "prefix speeds",
              values: [10, 5, 3, 2, 1],
              states: { 0: "found", 1: "found" },
              caption: "green = the k fastest",
            },
            { kind: "calc", left: "15", op: "×", right: "3", result: "45", verdictText: "45 < 60 - no change" },
            { kind: "vars", items: [{ name: "best", value: "60" }] },
          ],
        },
        {
          title: "i = 5: prefix [10, 8, 5, 3, 2, 1] → 18 × 2 = 36",
          body:
            "Speed 8 enters the top 2: `[10, 8]`, total 18. Efficiency 2 caps it: `18 × 2 = 36`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "bars",
              label: "prefix speeds",
              values: [10, 8, 5, 3, 2, 1],
              states: { 0: "found", 1: "found" },
              caption: "green = the k fastest",
            },
            { kind: "calc", left: "18", op: "×", right: "2", result: "36", verdictText: "36 < 60 - no change" },
            { kind: "vars", items: [{ name: "best", value: "60" }] },
          ],
        },
        {
          title: "Return 60",
          body:
            "Every engineer was tried as the weakest link, so the maximum is exact: 60.\n\nBut re-sorting the prefix each time costs `O(n² log n)` - the next approach removes that waste.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "muted" },
              caption: "the winning team: engineers 1 and 4, weakest link 4",
            },
            {
              kind: "answer",
              label: "return",
              value: "60",
              sub: "15 × 4 · engineers 1 and 4",
            },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Sort + min-heap",
      tagline: "Keep the k fastest in a min-heap while sweeping efficiency downwards - no re-sorting.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "engineers = sorted by efficiency, desc",
        "heap = []            # min-heap of speeds, size ≤ k",
        "speed_sum = best = 0",
        "for e, s in engineers:",
        "    push s into heap, speed_sum += s",
        "    if len(heap) > k: speed_sum −= pop smallest",
        "    best = max(best, speed_sum × e)",
        "return best % (10⁹ + 7)",
      ],
      code: `import heapq

def max_performance(speed, efficiency, k):
    engineers = sorted(zip(efficiency, speed), reverse=True)
    heap, speed_sum, best = [], 0, 0
    for e, s in engineers:
        heapq.heappush(heap, s)
        speed_sum += s
        if len(heap) > k:
            speed_sum -= heapq.heappop(heap)
        best = max(best, speed_sum * e)
    return best % (10**9 + 7)`,
      steps: [
        {
          title: "Same sort, smarter bookkeeping",
          body:
            "Again sort by efficiency descending - the current efficiency is always the team's minimum.\n\nInstead of re-sorting the prefix, keep a **min-heap** holding the `k` fastest speeds seen so far, plus their running sum. The heap's root is the slowest kept engineer, exactly the one to evict when a better one arrives.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              caption: "speed·efficiency · small label = original id",
            },
            { kind: "stack", label: "min-heap of speeds", items: [], topLabel: "min" },
            { kind: "vars", items: [{ name: "speed_sum", value: "0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "e = 9, s = 1: push 1",
          body:
            "Push speed 1 into the heap and add it to the running sum: heap `[1]`, `speed_sum = 1`.\n\nSize 1 ≤ k = 2, so nothing is evicted.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "active" },
              pointers: [{ name: "e", index: 0 }],
            },
            { kind: "stack", label: "min-heap of speeds", items: [{ value: "1", state: "active" }], topLabel: "min" },
            { kind: "vars", items: [{ name: "speed_sum", value: "1" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Score 1 × 9 = 9 → best 9",
          body:
            "The current engineer is the weakest in the team, so the candidate is `speed_sum × e = 1 × 9 = 9`.\n\n`best` becomes 9.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "min-heap of speeds", items: [{ value: "1", state: "active" }], topLabel: "min" },
            { kind: "calc", left: "1", op: "×", right: "9", result: "9", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
          ],
        },
        {
          title: "e = 7, s = 5: push 5",
          body:
            "Next engineer: efficiency 7, speed 5. Push it: heap `[1, 5]` (root 1), `speed_sum = 6`.\n\nStill 2 ≤ k, no eviction.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "e", index: 1 }],
            },
            {
              kind: "stack",
              label: "min-heap of speeds",
              items: [{ value: "5", state: "active" }, { value: "1" }],
              topLabel: "min",
            },
            { kind: "vars", items: [{ name: "speed_sum", value: "6" }, { name: "best", value: "9" }] },
          ],
        },
        {
          title: "Score 6 × 7 = 42 → best 42",
          body:
            "`6 × 7 = 42` beats 9, so `best = 42`.\n\nNotice the heap kept the two fastest of the prefix without any sorting.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "min-heap of speeds",
              items: [{ value: "5" }, { value: "1" }],
              topLabel: "min",
            },
            { kind: "calc", left: "6", op: "×", right: "7", result: "42", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "42", state: "found" }] },
          ],
        },
        {
          title: "e = 5, s = 2: push 2 → size 3",
          body:
            "Push speed 2: heap `[1, 2, 5]`, `speed_sum = 8`.\n\nNow `len(heap) = 3 > k = 2`, so one speed must be evicted - the smallest.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "e", index: 2 }],
            },
            {
              kind: "stack",
              label: "min-heap of speeds",
              items: [{ value: "5" }, { value: "2", state: "active" }, { value: "1", state: "compare" }],
              topLabel: "min",
            },
            { kind: "vars", items: [{ name: "speed_sum", value: "8" }, { name: "len(heap)", value: "3 > k" }] },
          ],
        },
        {
          title: "Pop 1 → 7 × 5 = 35",
          body:
            "The root is 1, the slowest kept speed - pop it and subtract: `speed_sum = 8 − 1 = 7`, heap `[2, 5]`.\n\nScore `7 × 5 = 35`, below 42, so `best` stays.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "min-heap of speeds",
              items: [{ value: "5" }, { value: "2", state: "active" }],
              topLabel: "min",
            },
            {
              kind: "calc",
              left: "7",
              op: "×",
              right: "5",
              result: "35",
              verdictText: "35 < 42 - no change",
            },
            { kind: "vars", items: [{ name: "speed_sum", value: "7" }, { name: "best", value: "42" }] },
          ],
        },
        {
          title: "e = 4, s = 10: swap in 10",
          body:
            "Push speed 10: heap `[2, 5, 10]`, sum 17 - then pop 2, leaving `[5, 10]` and `speed_sum = 15`.\n\nScore `15 × 4 = 60` → new best.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "e", index: 3 }],
            },
            {
              kind: "stack",
              label: "min-heap of speeds",
              items: [{ value: "10", state: "found" }, { value: "5" }],
              topLabel: "min",
            },
            {
              kind: "calc",
              left: "15",
              op: "×",
              right: "4",
              result: "60",
              verdict: "match",
              verdictText: "new best",
            },
          ],
        },
        {
          title: "e = 3, s = 3: 15 × 3 = 45",
          body:
            "Push 3, then pop 3 (the new speed is itself the smallest): heap `[5, 10]`, `speed_sum` stays 15.\n\n`15 × 3 = 45` does not beat 60.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "e", index: 4 }],
            },
            {
              kind: "stack",
              label: "min-heap of speeds",
              items: [{ value: "10" }, { value: "5" }],
              topLabel: "min",
            },
            { kind: "calc", left: "15", op: "×", right: "3", result: "45", verdictText: "45 < 60 - no change" },
            { kind: "vars", items: [{ name: "speed_sum", value: "15" }, { name: "best", value: "60" }] },
          ],
        },
        {
          title: "e = 2, s = 8: 18 × 2 = 36",
          body:
            "Push 8, pop 5: heap `[8, 10]`, `speed_sum = 18`.\n\n`18 × 2 = 36` - the efficiency is now too low to matter.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "e", index: 5 }],
            },
            {
              kind: "stack",
              label: "min-heap of speeds",
              items: [{ value: "10" }, { value: "8" }],
              topLabel: "min",
            },
            { kind: "calc", left: "18", op: "×", right: "2", result: "36", verdictText: "36 < 60 - no change" },
          ],
        },
        {
          title: "Return 60",
          body:
            "`60 % (10⁹ + 7) = 60`.\n\nEvery engineer is pushed once and popped at most once - `O(n log n)` time, `O(k)` heap space on top of the sort.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "engineers sorted",
              values: ["1·9", "5·7", "2·5", "10·4", "3·3", "8·2"],
              indexLabels: [3, 4, 0, 1, 2, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "muted" },
              caption: "engineer 1 (speed 10) and engineer 4 (speed 5) form the best team",
            },
            {
              kind: "answer",
              label: "return",
              value: "60",
              sub: "O(n log n) time · O(k) extra space",
            },
          ],
        },
      ],
    },
  ],
};
