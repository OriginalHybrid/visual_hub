import type { Lesson } from "../../lib/types";

export const minimumCostToHireKWorkers: Lesson = {
  question: 857,
  statement:
    "There are `n` workers; worker `i` has `quality[i]` and expects at least `wage[i]`. Hire exactly `k` workers and pay everyone the same rate per quality unit - worker `i` receives `rate × quality[i]` - while nobody earns less than expected. Return the minimum total cost.",
  example: {
    input: "quality = [10,20,5], wage = [70,50,30], k = 2",
    output: "105.00000",
    explanation: "Hire workers 0 and 2 at rate 7: they get 7 × 10 = 70 and 7 × 5 = 35 ≥ 30, for a total of 7 × 15 = 105.",
  },
  tags: ["Array", "Greedy", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "brute-force-groups",
      name: "Brute force groups",
      tagline: "Try every group of k workers, pay its highest ratio, keep the cheapest total.",
      time: "O(C(n, k) · k)",
      space: "O(k)",
      pseudocode: [
        "best = infinity",
        "for every group of k workers:",
        "    rate = max(wage[i] / quality[i]) in the group",
        "    qsum = sum(quality[i]) in the group",
        "    best = min(best, rate * qsum)",
        "return best",
      ],
      code: `from itertools import combinations

def min_cost(quality, wage, k):
    best = float("inf")
    for group in combinations(range(len(quality)), k):
        rate = max(wage[i] / quality[i] for i in group)
        qsum = sum(quality[i] for i in group)
        best = min(best, rate * qsum)
    return best`,
      steps: [
        {
          title: "A group costs rate × quality sum",
          body:
            "Once a group is chosen, everyone is paid the same rate per quality point: `pay[i] = rate × quality[i]`. To satisfy every minimum wage, `rate` must be the largest `wage[i] / quality[i]` in the group, so the group costs `rate × sum(quality)`.\n\nWith 3 workers and k = 2 there are only C(3, 2) = 3 groups - just try them all.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "quality", values: [10, 20, 5] },
            { kind: "array", label: "wage", values: [70, 50, 30] },
            { kind: "hash", label: "groups tried", entries: [], emptyHint: "3 groups to try" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Group {0,1}: compare the rates",
          body:
            "Worker 0 needs `70 / 10 = 7` per quality unit, worker 1 needs `50 / 20 = 2.5`. The group must pay the larger rate, or worker 0 would earn less than expected.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "quality", values: [10, 20, 5], states: { 0: "active", 1: "active" } },
            { kind: "array", label: "wage", values: [70, 50, 30], states: { 0: "active", 1: "active" } },
            { kind: "calc", label: "worker 0", left: "70", op: "÷", right: "10", result: "7" },
            { kind: "calc", label: "worker 1", left: "50", op: "÷", right: "20", result: "2.5" },
            { kind: "vars", items: [{ name: "rate", value: "max(7, 2.5) = 7", state: "active" }] },
          ],
        },
        {
          title: "Group {0,1}: 7 × 30 = 210",
          body:
            "Total quality is `10 + 20 = 30`, so the group costs `7 × 30 = 210`. That is the best answer so far.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "quality", values: [10, 20, 5], states: { 0: "active", 1: "active" } },
            { kind: "array", label: "wage", values: [70, 50, 30], states: { 0: "active", 1: "active" } },
            { kind: "calc", label: "qsum", left: "10", op: "+", right: "20", result: "30" },
            { kind: "calc", label: "cost", left: "7", op: "×", right: "30", result: "210" },
            { kind: "hash", label: "groups tried", entries: [{ key: "{0,1}", value: "rate 7 · qsum 30 → 210", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "210", state: "new" }] },
          ],
        },
        {
          title: "Group {0,2}: compare the rates",
          body:
            "Worker 0 again needs 7, worker 2 needs `30 / 5 = 6`. The group rate is `max(7, 6) = 7`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "quality", values: [10, 20, 5], states: { 0: "active", 1: "muted", 2: "active" } },
            { kind: "array", label: "wage", values: [70, 50, 30], states: { 0: "active", 1: "muted", 2: "active" } },
            { kind: "calc", label: "worker 0", left: "70", op: "÷", right: "10", result: "7" },
            { kind: "calc", label: "worker 2", left: "30", op: "÷", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "rate", value: "max(7, 6) = 7", state: "active" }] },
          ],
        },
        {
          title: "Group {0,2}: 7 × 15 = 105",
          body:
            "Total quality is `10 + 5 = 15`, so the cost is `7 × 15 = 105`.\n\n`105 < 210` - a new best.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "quality", values: [10, 20, 5], states: { 0: "found", 2: "found", 1: "muted" } },
            { kind: "array", label: "wage", values: [70, 50, 30], states: { 0: "found", 2: "found", 1: "muted" } },
            { kind: "calc", label: "qsum", left: "10", op: "+", right: "5", result: "15" },
            { kind: "calc", label: "cost", left: "7", op: "×", right: "15", result: "105" },
            { kind: "calc", label: "compare", left: "105", op: "<", right: "210", result: "True", verdict: "match", verdictText: "new best" },
            {
              kind: "hash",
              label: "groups tried",
              entries: [
                { key: "{0,1}", value: "rate 7 · qsum 30 → 210", state: "muted" },
                { key: "{0,2}", value: "rate 7 · qsum 15 → 105", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "105", state: "found" }] },
          ],
        },
        {
          title: "Group {1,2}: compare the rates",
          body:
            "Worker 1 needs 2.5, worker 2 needs 6, so the rate is `max(2.5, 6) = 6`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "quality", values: [10, 20, 5], states: { 1: "active", 2: "active" } },
            { kind: "array", label: "wage", values: [70, 50, 30], states: { 1: "active", 2: "active" } },
            { kind: "calc", label: "worker 1", left: "50", op: "÷", right: "20", result: "2.5" },
            { kind: "calc", label: "worker 2", left: "30", op: "÷", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "rate", value: "max(2.5, 6) = 6", state: "active" }] },
          ],
        },
        {
          title: "Group {1,2}: 6 × 25 = 150",
          body:
            "Total quality is `20 + 5 = 25`, so the cost is `6 × 25 = 150`.\n\n`150 > 105`, so `best` stays 105.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "quality", values: [10, 20, 5], states: { 1: "active", 2: "active", 0: "muted" } },
            { kind: "array", label: "wage", values: [70, 50, 30], states: { 1: "active", 2: "active", 0: "muted" } },
            { kind: "calc", label: "qsum", left: "20", op: "+", right: "5", result: "25" },
            { kind: "calc", label: "cost", left: "6", op: "×", right: "25", result: "150" },
            { kind: "calc", label: "compare", left: "150", op: ">", right: "105", result: "True", verdict: "too-big", verdictText: "keep 105" },
            {
              kind: "hash",
              label: "groups tried",
              entries: [
                { key: "{0,1}", value: "rate 7 · qsum 30 → 210", state: "muted" },
                { key: "{0,2}", value: "rate 7 · qsum 15 → 105", state: "found" },
                { key: "{1,2}", value: "rate 6 · qsum 25 → 150", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "105", state: "found" }] },
          ],
        },
        {
          title: "Return best = 105",
          body:
            "All three groups were priced, and {0,2} is the cheapest. The brute force is correct but tries every group - with n = 100 and k = 50 that is astronomically many.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "groups tried",
              entries: [
                { key: "{0,1}", value: "→ 210", state: "muted" },
                { key: "{0,2}", value: "→ 105", state: "found" },
                { key: "{1,2}", value: "→ 150", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "105.00000", sub: "rate 7 × total quality 15" },
          ],
        },
      ],
    },
    {
      id: "sorted-prefix",
      name: "Sort by ratio + prefix",
      tagline: "Sort by ratio. For each captain, take the k smallest qualities seen so far from a sorted prefix.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "workers = sort by wage / quality",
        "best, prefix = infinity, []",
        "for (q, w) in workers:",
        "    insert q into prefix, keeping it sorted",
        "    if len(prefix) >= k:",
        "        qsum = sum of the k smallest qualities",
        "        best = min(best, (w / q) * qsum)",
        "return best",
      ],
      code: `import bisect

def min_cost(quality, wage, k):
    workers = sorted(zip(quality, wage), key=lambda w: w[1] / w[0])
    best = float("inf")
    prefix = []
    for q, w in workers:
        bisect.insort(prefix, q)
        if len(prefix) >= k:
            qsum = sum(prefix[:k])
            best = min(best, (w / q) * qsum)
    return best`,
      steps: [
        {
          title: "Fix the rate, then pick cheap qualities",
          body:
            "Sort workers by `wage / quality`. For the worker at position i, treat their ratio as the group's rate: everyone before them is affordable at that rate. Among the affordable workers we only want the `k` smallest qualities, because quality is what drives the cost.\n\nKeep every seen quality in a sorted list and read off the first k.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "quality, sorted by ratio",
              values: [20, 5, 10],
              indexLabels: ["w1", "w2", "w0"],
              caption: "ratios: 2.5 → 6 → 7",
            },
            { kind: "array", label: "prefix (sorted qualities)", values: [] },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "best", value: "∞" }] },
          ],
        },
        {
          title: "w1: insert 20, only 1 worker",
          body:
            "`bisect.insort` keeps the prefix sorted. With one worker we cannot hire k = 2, so no cost is computed.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "quality, sorted by ratio",
              values: [20, 5, 10],
              indexLabels: ["w1", "w2", "w0"],
              states: { 0: "active" },
              pointers: [{ name: "captain", index: 0 }],
            },
            { kind: "array", label: "prefix (sorted qualities)", values: [20], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "rate", value: "2.5" }, { name: "len(prefix)", value: "1 < 2 → skip", state: "muted" }] },
          ],
        },
        {
          title: "w2: insert 5 → [5, 20]",
          body:
            "5 is smaller, so it lands at the front. Now `len(prefix) = 2 >= k` and the captain's rate is 6.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "quality, sorted by ratio",
              values: [20, 5, 10],
              indexLabels: ["w1", "w2", "w0"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "captain", index: 1 }],
            },
            { kind: "array", label: "prefix (sorted qualities)", values: [5, 20], states: { 0: "active", 1: "visited" } },
            { kind: "vars", items: [{ name: "rate", value: "6" }] },
          ],
        },
        {
          title: "Take the 2 smallest: 5 + 20",
          body: "`prefix[:2]` is `[5, 20]`, so the quality sum of the cheapest pair is `5 + 20 = 25`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "prefix (sorted qualities)", values: [5, 20], states: { 0: "compare", 1: "compare" } },
            { kind: "calc", label: "qsum", left: "5", op: "+", right: "20", result: "25" },
          ],
        },
        {
          title: "Cost at rate 6: 6 × 25 = 150",
          body:
            "The captain earns `6 × 5 = 30` (exactly their wage) and worker w1 earns `6 × 20 = 120 ≥ 50`. Total `6 × 25 = 150` - the first complete candidate.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "cost", left: "6", op: "×", right: "25", result: "150" },
            { kind: "vars", items: [{ name: "best", value: "150", state: "new" }] },
          ],
        },
        {
          title: "w0: insert 10 → [5, 10, 20]",
          body:
            "The last captain has rate 7 and every worker is affordable by then. The sorted prefix holds all three qualities.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "quality, sorted by ratio",
              values: [20, 5, 10],
              indexLabels: ["w1", "w2", "w0"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "captain", index: 2 }],
            },
            {
              kind: "array",
              label: "prefix (sorted qualities)",
              values: [5, 10, 20],
              states: { 0: "visited", 1: "active", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "rate", value: "7" }] },
          ],
        },
        {
          title: "2 smallest: 5 + 10",
          body:
            "`prefix[:2]` is now `[5, 10]` - the 20 is pushed out by cheaper workers.\n\n`qsum = 5 + 10 = 15`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "prefix (sorted qualities)", values: [5, 10, 20], states: { 0: "compare", 1: "compare", 2: "muted" } },
            { kind: "calc", label: "qsum", left: "5", op: "+", right: "10", result: "15" },
          ],
        },
        {
          title: "Cost at rate 7: 7 × 15 = 105",
          body:
            "`7 × 15 = 105`, which beats 150.\n\nThis is the group {w0, w2}: rate 7, total quality 15.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "cost", left: "7", op: "×", right: "15", result: "105" },
            { kind: "calc", label: "compare", left: "105", op: "<", right: "150", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "105", state: "found" }] },
          ],
        },
        {
          title: "Return best = 105",
          body:
            "Every worker became the captain once, and the sorted prefix always offered the k cheapest qualities. Correct - but `insort` and the slice sum cost O(n) each iteration.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "prefix at the end", values: [5, 10, 20] },
            { kind: "answer", label: "return", value: "105.00000", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sort-max-heap",
      name: "Sort by ratio + max-heap",
      tagline: "Maintain the k smallest qualities incrementally: push each one, evict the largest when the heap overflows.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort workers by wage / quality",
        "best, qsum, heap = infinity, 0, []",
        "for (q, w) in workers:",
        "    qsum += q",
        "    push q onto the max-heap",
        "    if heap size > k:",
        "        qsum -= pop the largest quality",
        "    if heap size == k:",
        "        best = min(best, (w / q) * qsum)",
        "return best",
      ],
      code: `import heapq

def min_cost(quality, wage, k):
    workers = sorted(zip(quality, wage), key=lambda w: w[1] / w[0])
    best, qsum, heap = float("inf"), 0, []
    for q, w in workers:
        qsum += q
        heapq.heappush(heap, -q)
        if len(heap) > k:
            largest = -heapq.heappop(heap)
            qsum -= largest
        if len(heap) == k:
            best = min(best, (w / q) * qsum)
    return best`,
      steps: [
        {
          title: "Keep only the k smallest qualities",
          body:
            "Same sorted order, but instead of re-reading the prefix we maintain the running sum of the k smallest qualities. A **max-heap** of the chosen qualities makes the most expensive one easy to evict: it always sits at the front.\n\nPush each quality; whenever the heap grows past k, pop the largest and subtract it from `qsum`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "quality, sorted by ratio",
              values: [20, 5, 10],
              indexLabels: ["w1", "w2", "w0"],
              caption: "ratios: 2.5 → 6 → 7",
            },
            { kind: "array", label: "max-heap (qualities)", values: [] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "qsum", value: "0" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "w1: push 20 → qsum 20",
          body:
            "The heap holds 20 and `qsum = 0 + 20 = 20`. With only one worker we cannot hire k = 2, so no cost is computed yet.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "quality, sorted by ratio",
              values: [20, 5, 10],
              indexLabels: ["w1", "w2", "w0"],
              states: { 0: "active" },
              pointers: [{ name: "captain", index: 0 }],
            },
            { kind: "array", label: "max-heap (qualities)", values: [20], states: { 0: "active" }, pointers: [{ name: "max", index: 0 }] },
            { kind: "calc", label: "qsum", left: "0", op: "+", right: "20", result: "20" },
            { kind: "vars", items: [{ name: "size", value: "1 < 2 → skip", state: "muted" }] },
          ],
        },
        {
          title: "w2: push 5 → qsum 25",
          body:
            "`qsum = 20 + 5 = 25` and the heap is `[20, 5]` - 20 still on top. Size 2 equals k, so the next step prices this group at rate 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "quality, sorted by ratio",
              values: [20, 5, 10],
              indexLabels: ["w1", "w2", "w0"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "captain", index: 1 }],
            },
            {
              kind: "array",
              label: "max-heap (qualities)",
              values: [20, 5],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "calc", label: "qsum", left: "20", op: "+", right: "5", result: "25" },
          ],
        },
        {
          title: "Cost at rate 6: 6 × 25 = 150",
          body: "Heap size equals k, so the captain's ratio prices the whole group: `6 × 25 = 150`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "cost", left: "6", op: "×", right: "25", result: "150" },
            { kind: "vars", items: [{ name: "best", value: "150", state: "new" }] },
          ],
        },
        {
          title: "w0: push 10 → qsum 35",
          body:
            "`qsum = 25 + 10 = 35` and the heap becomes `[20, 5, 10]`. Now it holds 3 qualities - one too many.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "quality, sorted by ratio",
              values: [20, 5, 10],
              indexLabels: ["w1", "w2", "w0"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "captain", index: 2 }],
            },
            {
              kind: "array",
              label: "max-heap (qualities)",
              values: [20, 5, 10],
              states: { 0: "compare", 1: "visited", 2: "active" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "calc", label: "qsum", left: "25", op: "+", right: "10", result: "35" },
          ],
        },
        {
          title: "Evict the largest: 35 − 20 = 15",
          body:
            "The heap root is the largest quality, 20. Pop it and subtract: `qsum = 35 - 20 = 15`, leaving `[10, 5]`.\n\nThis is exactly the `[5, 10]` prefix from the previous approach, but the eviction cost only O(log k).",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "max-heap (qualities) after pop",
              values: [10, 5],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "calc", label: "qsum", left: "35", op: "−", right: "20", result: "15" },
            { kind: "vars", items: [{ name: "popped", value: "20", state: "muted" }] },
          ],
        },
        {
          title: "Cost at rate 7: 7 × 15 = 105",
          body:
            "Heap size is back to k, so price the group: `7 × 15 = 105`. That beats 150.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "cost", left: "7", op: "×", right: "15", result: "105" },
            { kind: "calc", label: "compare", left: "105", op: "<", right: "150", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "105", state: "found" }] },
          ],
        },
        {
          title: "Return best = 105",
          body:
            "One sort plus one heap push/pop per worker - O(n log n) time, O(n) space. This is the expected interview solution.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "max-heap at the end",
              values: [10, 5],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "105.00000", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
