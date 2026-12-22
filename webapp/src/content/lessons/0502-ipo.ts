import type { Lesson } from "../../lib/types";

export const ipo: Lesson = {
  question: 502,
  statement:
    "You are given `k` (the most projects you may start), `w` (your starting capital), and arrays `profits` and `capital`: project `i` needs `capital[i]` to start and adds `profits[i]` to your capital once finished. Pick at most `k` distinct projects to maximize your final capital, and return that maximum.",
  example: {
    input: "k = 2, w = 0, profits = [1, 2, 3], capital = [0, 1, 1]",
    output: "4",
    explanation:
      "With w = 0 only project 0 can start: w = 0 + 1 = 1. Then projects 1 (profit 2) and 2 (profit 3) are affordable, so take project 2: w = 1 + 3 = 4.",
  },
  tags: ["Array", "Greedy", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "brute-rescan",
      name: "Brute force rescan",
      tagline: "In each of the k rounds, scan every unused project and take the affordable one with the biggest profit.",
      time: "O(k · n)",
      space: "O(n)",
      pseudocode: [
        "used = [False] * n",
        "for _ in range(k):",
        "    best = -1",
        "    for i in range(n):",
        "        if not used[i] and capital[i] <= w and (best == -1 or profits[i] > profits[best]):",
        "            best = i",
        "    if best == -1:",
        "        break",
        "    used[best] = True",
        "    w += profits[best]",
        "return w",
      ],
      code: `def find_maximized_capital(k, w, profits, capital):
    used = [False] * len(profits)
    for _ in range(k):
        best = -1
        for i in range(len(profits)):
            if not used[i] and capital[i] <= w and (best == -1 or profits[i] > profits[best]):
                best = i
        if best == -1:
            break
        used[best] = True
        w += profits[best]
    return w`,
      steps: [
        {
          title: "Round 1: w = 0, best = -1",
          body:
            "We may pick at most `k = 2` projects. In each round we scan every project, remember the affordable one with the largest profit, then add that profit to `w`.\n\n`capital = [0, 1, 1]`, `profits = [1, 2, 3]`, nothing is used yet, and `best` starts at -1 meaning 'no candidate'.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1] },
            { kind: "array", label: "profits", values: [1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "w", value: "0" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Project 0: 0 ≤ 0 → best = 0",
          body:
            "Check the condition in order: not used ✓, `capital[0] = 0 ≤ w = 0` ✓, and `best == -1` so it wins by default. Set `best = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 0: "active" } },
            { kind: "array", label: "profits", values: [1, 2, 3], states: { 0: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "need", value: "0" },
                { name: "w", value: "0" },
                { name: "affordable", value: "0 ≤ 0 ✓", state: "found" },
                { name: "best", value: "-1 → 0" },
              ],
            },
          ],
        },
        {
          title: "Projects 1 and 2 are locked",
          body:
            "For i = 1: `capital[1] = 1 ≤ 0`? No. For i = 2: `capital[2] = 1 ≤ 0`? No. Neither can start with zero capital, so `best` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 0: "visited", 1: "compare", 2: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "project 1", value: "1 ≤ 0 ✗" },
                { name: "project 2", value: "1 ≤ 0 ✗" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Take project 0: w = 0 + 1 = 1",
          body: "The scan is done, so `best = 0` is chosen: mark it used and add its profit. `w = 0 + 1 = 1`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "profits", values: [1, 2, 3], states: { 0: "found" } },
            { kind: "calc", label: "w += profits[0]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "w", value: "1", state: "found" },
                { name: "used", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Round 2: best resets to -1",
          body:
            "One more round runs because `k = 2`. `best` restarts at -1 and `w` is now 1 - more projects may be affordable.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 0: "visited" } },
            { kind: "vars", items: [{ name: "w", value: "1" }, { name: "best", value: "-1" }] },
          ],
        },
        {
          title: "Project 0 is used → skip",
          body: "The first clause `not used[0]` is false, so the rest of the condition is not even checked. `best` stays -1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 0: "muted" } },
            { kind: "vars", items: [{ name: "used[0]", value: "True" }, { name: "best", value: "-1" }] },
          ],
        },
        {
          title: "Project 1: 1 ≤ 1 → best = 1",
          body:
            "`capital[1] = 1 ≤ w = 1` ✓ and `best == -1`, so `best = 1`. Its profit 2 is the candidate to beat.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 0: "muted", 1: "active" } },
            { kind: "array", label: "profits", values: [1, 2, 3], states: { 1: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "1 ≤ 1", value: "✓", state: "found" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Project 2: 1 ≤ 1 and 3 > 2 → best = 2",
          body:
            "Project 2 is affordable too. Before replacing the candidate, compare profits: `profits[2] = 3 > profits[1] = 2` ✓ → `best = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 0: "muted", 1: "compare", 2: "active" } },
            { kind: "array", label: "profits", values: [1, 2, 3], states: { 1: "compare", 2: "active" } },
            {
              kind: "vars",
              items: [
                { name: "3 > 2", value: "✓", state: "found" },
                { name: "best", value: "1 → 2" },
              ],
            },
          ],
        },
        {
          title: "Take project 2: w = 1 + 3 = 4",
          body: "Mark project 2 used and add its profit: `w = 1 + 3 = 4`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "profits", values: [1, 2, 3], states: { 0: "visited", 2: "found" } },
            { kind: "calc", label: "w += profits[2]", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "w", value: "4", state: "found" }, { name: "used", value: "[0, 2]" }] },
          ],
        },
        {
          title: "k rounds done → return 4",
          body:
            "Both rounds are spent. Rescanning all n projects every round costs O(k · n) - fine for tiny inputs, far too slow when k and n are both 100,000.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 0: "found", 1: "out", 2: "found" } },
            { kind: "answer", label: "return", value: "4", sub: "0 + 1 + 3" },
          ],
        },
      ],
    },
    {
      id: "profit-greedy-scan",
      name: "Profit-sorted greedy scan",
      tagline: "Always take the most profitable project you can afford - keep the projects sorted by profit.",
      time: "O(k · n)",
      space: "O(n)",
      pseudocode: [
        "order = sorted(range(n), key=lambda i: -profits[i])",
        "chosen = [False] * n",
        "for _ in range(k):",
        "    pick = -1",
        "    for i in order:",
        "        if not chosen[i] and capital[i] <= w:",
        "            pick = i",
        "            break",
        "    if pick == -1:",
        "        break",
        "    chosen[pick] = True",
        "    w += profits[pick]",
        "return w",
      ],
      code: `def find_maximized_capital(k, w, profits, capital):
    order = sorted(range(len(profits)), key=lambda i: -profits[i])
    chosen = [False] * len(profits)
    for _ in range(k):
        pick = -1
        for i in order:
            if not chosen[i] and capital[i] <= w:
                pick = i
                break
        if pick == -1:
            break
        chosen[pick] = True
        w += profits[pick]
    return w`,
      steps: [
        {
          title: "Sort projects by profit, best first",
          body:
            "Greedy idea: always start the most profitable project you can afford. Sort the project indexes by profit descending: profits 3, 2, 1 → `order = [2, 1, 0]`.\n\nEach round scans this order and takes the first affordable, unused project.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "profits in greedy order",
              values: [3, 2, 1],
              indexLabels: ["p2", "p1", "p0"],
              states: { 0: "active" },
              caption: "highest profit first",
            },
            { kind: "array", label: "capital", values: [0, 1, 1] },
            { kind: "vars", items: [{ name: "order", value: "[2, 1, 0]" }, { name: "w", value: "0" }] },
          ],
        },
        {
          title: "Round 1: pick = -1, w = 0",
          body: "Start the round with no candidate. `w = 0` means only projects with capital 0 can start.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "vars", items: [{ name: "pick", value: "-1" }, { name: "w", value: "0" }] }],
        },
        {
          title: "p2 (profit 3): capital 1 ≤ 0? No",
          body: "The most profitable project is checked first, but `capital[2] = 1 > w = 0` - it cannot start yet. Skip it; it stays a candidate for later rounds.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 2: "compare" } },
            { kind: "vars", items: [{ name: "i", value: "p2" }, { name: "1 ≤ 0", value: "✗", state: "muted" }] },
          ],
        },
        {
          title: "p1 (profit 2): capital 1 ≤ 0? No",
          body: "Same story: `capital[1] = 1 > 0`. Skip.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 1: "compare", 2: "muted" } },
            { kind: "vars", items: [{ name: "i", value: "p1" }, { name: "1 ≤ 0", value: "✗", state: "muted" }] },
          ],
        },
        {
          title: "p0 (profit 1): 0 ≤ 0 → pick = 0",
          body:
            "`capital[0] = 0 ≤ 0` ✓ and p0 is unused → `pick = 0`, then `break`. No need to look further down a profit-sorted list.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 0: "found" } },
            { kind: "array", label: "profits in greedy order", values: [3, 2, 1], indexLabels: ["p2", "p1", "p0"], states: { 2: "active" } },
            { kind: "vars", items: [{ name: "pick", value: "0" }] },
          ],
        },
        {
          title: "Take it: w = 0 + 1 = 1",
          body: "`chosen[0] = True` and `w = 0 + 1 = 1`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "w", value: "1", state: "found" }, { name: "chosen", value: "[0]" }] },
          ],
        },
        {
          title: "Round 2: pick resets to -1",
          body: "Second round: no candidate again, but now `w = 1` unlocks more projects.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "vars", items: [{ name: "pick", value: "-1" }, { name: "w", value: "1" }] }],
        },
        {
          title: "p2: 1 ≤ 1 → pick = 2",
          body:
            "Scan from the top: p2 has `capital 1 ≤ w 1` ✓ → `pick = 2` and break. The most profitable project is finally reachable.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "capital", values: [0, 1, 1], states: { 0: "visited", 2: "found" } },
            { kind: "vars", items: [{ name: "i", value: "p2" }, { name: "1 ≤ 1", value: "✓", state: "found" }, { name: "pick", value: "2" }] },
          ],
        },
        {
          title: "w = 1 + 3 = 4",
          body: "Add the largest profit: `w = 1 + 3 = 4`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "w", value: "4", state: "found" }, { name: "chosen", value: "[0, 2]" }] },
          ],
        },
        {
          title: "Return w = 4",
          body:
            "Both rounds are used. The greedy choice is safe because capital only grows: taking the best affordable project never locks you out of anything.\n\nBut each round rescans the whole order - the next approach fixes that with a heap.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "array", label: "chosen projects", values: ["p0: +1", "p2: +3"], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "4", sub: "w after two projects" },
          ],
        },
      ],
    },
    {
      id: "sort-heap",
      name: "Sort by capital + max-heap",
      tagline: "Unlock projects into a heap as capital grows, then pop the most profitable one each round.",
      time: "O(n log n + k log n)",
      space: "O(n)",
      pseudocode: [
        "projects = sorted(zip(capital, profits))",
        "heap = []",
        "i = 0",
        "for _ in range(k):",
        "    while i < len(projects) and projects[i][0] <= w:",
        "        heappush(heap, -projects[i][1])",
        "        i += 1",
        "    if not heap:",
        "        break",
        "    w -= heappop(heap)",
        "return w",
      ],
      code: `import heapq

def find_maximized_capital(k, w, profits, capital):
    projects = sorted(zip(capital, profits))
    heap = []
    i = 0
    for _ in range(k):
        while i < len(projects) and projects[i][0] <= w:
            heapq.heappush(heap, -projects[i][1])
            i += 1
        if not heap:
            break
        w -= heapq.heappop(heap)
    return w`,
      steps: [
        {
          title: "Sort projects by capital",
          body:
            "Keep a pool of projects we can already afford. Sorting by capital lets one pointer push projects into the pool exactly when they become affordable: `projects = [(0, 1), (1, 2), (1, 3)]`.\n\n`w = 0`, `heap = []`, `i = 0`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "projects (capital, profit)", values: ["(0, 1)", "(1, 2)", "(1, 3)"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "w", value: "0" },
                { name: "heap", value: "[]" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1: project 0 needs 0 ≤ w 0",
          body: "The while condition checks the cheapest locked project: `projects[0][0] = 0 ≤ w = 0` ✓ - it can start.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "projects (capital, profit)", values: ["(0, 1)", "(1, 2)", "(1, 3)"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "need", value: "0" }, { name: "w", value: "0" }, { name: "affordable", value: "0 ≤ 0 ✓", state: "found" }] },
          ],
        },
        {
          title: "Push profit 1 → heap = [-1]",
          body:
            "Push the **negated** profit so Python's min-heap behaves like a max-heap: `heappush(heap, -1)`. The smallest value (-1) now represents the best profit (1). Then `i = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap (negated profits)", values: [-1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "top", value: "−1 → profit 1" }] },
          ],
        },
        {
          title: "Project 1: 1 ≤ 0? No → while ends",
          body: "The next cheapest project needs capital 1, but `w = 0`. The while loop stops and the pool stays `[-1]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "projects (capital, profit)", values: ["(0, 1)", "(1, 2)", "(1, 3)"], states: { 0: "visited", 1: "compare" } },
            { kind: "array", label: "heap (negated profits)", values: [-1] },
            { kind: "vars", items: [{ name: "1 ≤ 0", value: "✗", state: "muted" }] },
          ],
        },
        {
          title: "Pop the best: w = 0 − (−1) = 1",
          body:
            "The pool is not empty, so pop its top: `-1` means profit 1. The heap stores negatives, so the code adds it back with a minus: `w = w - (-1) = 0 + 1 = 1`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "w -= heappop(heap)", left: "0", op: "−", right: "(−1)", result: "1" },
            { kind: "vars", items: [{ name: "popped", value: "−1 → profit 1" }, { name: "w", value: "1", state: "found" }, { name: "heap", value: "[]" }] },
          ],
        },
        {
          title: "Round 2: project 1 needs 1 ≤ 1",
          body: "Now `w = 1`, so the next cheapest project becomes affordable: `1 ≤ 1` ✓.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "projects (capital, profit)", values: ["(0, 1)", "(1, 2)", "(1, 3)"], states: { 0: "visited", 1: "active" } },
            { kind: "vars", items: [{ name: "need", value: "1" }, { name: "w", value: "1" }, { name: "affordable", value: "✓", state: "found" }] },
          ],
        },
        {
          title: "Push profit 2 → heap = [-2]",
          body: "`heappush(heap, -2)` - the pool holds one candidate worth profit 2. `i` moves to 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap (negated profits)", values: [-2], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "top", value: "−2 → profit 2" }] },
          ],
        },
        {
          title: "Project 2: 1 ≤ 1 also ✓",
          body: "The last project needs capital 1 too - affordable as well, so it enters the pool next.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "projects (capital, profit)", values: ["(0, 1)", "(1, 2)", "(1, 3)"], states: { 1: "visited", 2: "active" } },
            { kind: "array", label: "heap (negated profits)", values: [-2] },
            { kind: "vars", items: [{ name: "1 ≤ 1", value: "✓", state: "found" }] },
          ],
        },
        {
          title: "Push profit 3 → heap = [-3, -2]",
          body:
            "`heappush(heap, -3)` sifts -3 to the top, so the heap list becomes `[-3, -2]`. The most profitable project (3) is now the pool's top.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap (negated profits)", values: [-3, -2], states: { 0: "found", 1: "muted" } },
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "top", value: "−3 → profit 3", state: "found" }] },
          ],
        },
        {
          title: "Pop the best: w = 1 − (−3) = 4",
          body:
            "`i` has reached the end of `projects`, so the while loop stops. Pop the top: `-3` → profit 3, and `w = 1 - (-3) = 4`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "w -= heappop(heap)", left: "1", op: "−", right: "(−3)", result: "4" },
            { kind: "array", label: "heap (after pop)", values: [-2], states: { 0: "muted" } },
            { kind: "vars", items: [{ name: "w", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return w = 4",
          body:
            "Both rounds are spent. Every project is pushed at most once and popped at most once, so the total work is O(n log n + k log n) instead of rescanning n projects per round.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n log n + k log n) time · O(n) space" }],
        },
      ],
    },
  ],
};
