import type { Lesson } from "../../lib/types";

export const examRoom: Lesson = {
  question: 855,
  statement:
    "Design a class `ExamRoom` for an exam room with `n` seats numbered `0` to `n-1`. `seat()` places a student in the seat that maximizes the distance to the closest seated student (ties go to the smallest index) and returns it; `leave(p)` frees seat `p`.",
  example: {
    input: 'operations = ["ExamRoom","seat","seat","seat","seat","leave","seat"]\nargs = [[10],[],[],[],[],[4],[]]',
    output: "[null, 0, 9, 4, 2, null, 5]",
    explanation: "With room for 10 seats: seat 0, then 9, then 4, then 2. After the student at 4 leaves, seat 5 is the furthest from everyone.",
  },
  tags: ["Design", "Heap (Priority Queue)", "Ordered Set"],
  approaches: [
    {
      id: "try-every-seat",
      name: "Try every seat",
      tagline: "For each empty seat measure the distance to the nearest student; keep the best one.",
      time: "O(n²) per seat",
      space: "O(n)",
      pseudocode: [
        "init(n): taken = {}",
        "seat():",
        "    best, best_dist = 0, -1",
        "    for every empty seat p:",
        "        dist = distance from p to the nearest taken seat",
        "        if dist > best_dist: best, best_dist = p, dist",
        "    taken.add(best)",
        "    return best",
        "leave(p): taken.remove(p)",
      ],
      code: `class ExamRoom:
    def __init__(self, n):
        self.n = n
        self.taken = set()

    def seat(self):
        best, best_dist = 0, -1
        for p in range(self.n):
            if p in self.taken:
                continue
            dist = min((abs(p - q) for q in self.taken), default=self.n)
            if dist > best_dist:
                best, best_dist = p, dist
        self.taken.add(best)
        return best

    def leave(self, p):
        self.taken.remove(p)`,
      steps: [
        {
          title: "ExamRoom(10): seats 0..9",
          body:
            "The most literal design keeps `n` and a set of taken seats - nothing clever.\n\nEvery seat starts empty, so `taken = {}`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              caption: "index = seat number · highlighted = occupied",
            },
            { kind: "vars", items: [{ name: "n", value: "10" }, { name: "taken", value: "{}" }] },
          ],
        },
        {
          title: "First seat(): nobody there → 0",
          body:
            "With `taken` empty, `min(...)` has nothing to measure and falls back to `default = n = 10` for every seat - a 10-way tie.\n\n`dist > best_dist` is strict, so the first scanned seat wins: return `0`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "distance to nearest student",
              values: [10, 10, 10, 10, 10, 10, 10, 10, 10, 10],
              pointers: [{ name: "best", index: 0 }],
              caption: "all tie at the fallback 10 → smallest index wins",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Second seat(): taken {0}",
          body:
            "Now `taken = {0}`. For an empty seat `p` the nearest student is 0, so the distance is simply `p`. Compute all of them: 1 → 1, 2 → 2, … 9 → 9.\n\nThe largest is 9 at seat 9, so `best = 9`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "distance to nearest student",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found" },
              pointers: [{ name: "max", index: 9, tone: "mint" }],
              caption: "seat 0 is taken (distance 0)",
            },
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Third seat(): taken {0, 9} → 4",
          body:
            "Distances: seat 4 → `min(4, 5) = 4`, seat 5 → `min(5, 4) = 4`, seat 1 → 1, seat 8 → 1.\n\nMax is 4, shared by 4 and 5 - the strict `>` keeps the smaller: seat `4`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "distance to nearest student",
              values: [0, 1, 2, 3, 4, 4, 3, 2, 1, 0],
              states: { 0: "found", 9: "found" },
              pointers: [{ name: "best", index: 4, tone: "mint" }],
              caption: "taken: 0 and 9",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }, { name: "tie with", value: "5" }] },
          ],
        },
        {
          title: "Fourth seat(): 2, 6, 7 tie → 2",
          body:
            "`taken = {0, 4, 9}`. Compute every distance: 1 → 1, 2 → min(2, 2) = 2, 3 → 1, 5 → 1, 6 → 2, 7 → 2, 8 → 1.\n\nThe maximum 2 is shared by seats 2, 6 and 7, and the first one scanned wins: seat `2`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "distance to nearest student",
              values: [0, 1, 2, 1, 0, 1, 2, 2, 1, 0],
              states: { 0: "found", 4: "found", 9: "found" },
              pointers: [{ name: "best", index: 2, tone: "mint" }],
              caption: "taken: 0, 4, 9",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }, { name: "tie with", value: "6, 7" }] },
          ],
        },
        {
          title: "leave(4): just remove it",
          body:
            "A departure only touches the set: `taken.remove(4)` → `{0, 2, 9}`.\n\nNothing is recomputed now; the next `seat()` will measure every distance from scratch.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 2: "found", 9: "found" },
              pointers: [{ name: "left", index: 4, tone: "muted" }],
              caption: "seat 4 is empty again",
            },
            { kind: "vars", items: [{ name: "taken", value: "{0, 2, 9}" }] },
          ],
        },
        {
          title: "Last seat(): taken {0, 2, 9} → 5",
          body:
            "Distances: 1 → 1, 3 → 1, 4 → 2, 5 → `min(3, 4) = 3`, 6 → 3, 7 → 2, 8 → 1.\n\nMax 3 is shared by 5 and 6, so seat `5` is returned.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "distance to nearest student",
              values: [0, 1, 0, 1, 2, 3, 3, 2, 1, 0],
              states: { 0: "found", 2: "found", 9: "found" },
              pointers: [{ name: "best", index: 5, tone: "mint" }],
              caption: "taken: 0, 2, 9",
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "Every call answered",
          body:
            "The six calls return `0, 9, 4, 2, 5` with `null` for the constructor and for `leave`.\n\nCorrect, but each `seat()` rescans all n seats against all taken seats - O(n²).",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "returns", value: "[null, 0, 9, 4, 2, null, 5]", sub: "simple, but O(n²) per seat" },
          ],
        },
      ],
    },
    {
      id: "sorted-seats-gaps",
      name: "Sorted seats + gap scan",
      tagline: "Keep the occupied seats sorted; only the two edges and the midpoint of each gap can win.",
      time: "O(n) per call",
      space: "O(n)",
      pseudocode: [
        "seats = sorted occupied seats",
        "seat():",
        "    best = 0                              # try seat 0 first",
        "    best_dist = seats[0] if seats else 0   # distance to the first student",
        "    for each neighbouring pair (a, b):",
        "        mid = (a + b) // 2",
        "        if mid - a > best_dist: best, best_dist = mid, mid - a",
        "    if n - 1 - seats[-1] > best_dist: best = n - 1",
        "    insert best into seats; return best",
        "leave(p): seats.remove(p)",
      ],
      code: `from bisect import insort

class ExamRoom:
    def __init__(self, n):
        self.n = n
        self.seats = []          # occupied seats, sorted

    def seat(self):
        best = 0
        best_dist = self.seats[0] if self.seats else 0
        for a, b in zip(self.seats, self.seats[1:]):
            mid = (a + b) // 2
            if mid - a > best_dist:
                best, best_dist = mid, mid - a
        if self.seats and self.n - 1 - self.seats[-1] > best_dist:
            best = self.n - 1
        insort(self.seats, best)
        return best

    def leave(self, p):
        self.seats.remove(p)`,
      steps: [
        {
          title: "Only sorted seats matter",
          body:
            "Instead of checking every seat, check every **gap**. Inside a gap `(a, b)` the best seat is the midpoint, with distance `(b - a) // 2` to the nearest student; at the walls the best seats are `0` and `n-1`.\n\nKeep the occupied seats in one sorted list: `seats = []`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "list", label: "seats (sorted)", nodes: [], pointers: [] },
            { kind: "vars", items: [{ name: "n", value: "10" }] },
          ],
        },
        {
          title: "First seat(): empty → 0",
          body:
            "With no students, `best = 0` and `best_dist = 0`. No pair exists and the right-wall check is skipped, so seat `0` is returned and inserted.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "array", label: "seats", values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], pointers: [{ name: "best", index: 0 }] },
            { kind: "vars", items: [{ name: "seats", value: "[]" }, { name: "best", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Second seat(): wall 9 wins",
          body:
            "`seats = [0]`. The candidate at seat 0 has distance `seats[0] = 0` (it is taken - it can never win). No pairs exist. The right wall is seat `9`, distance `9 - 0 = 9`.\n\nCompute `9 - 0 = 9`, it beats 0 → return 9.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found" },
              pointers: [{ name: "wall", index: 9 }],
              connectors: [{ from: 0, to: 9, label: "9 − 0 = 9", tone: "amber" }],
            },
            { kind: "calc", label: "right wall distance", left: "9", op: "−", right: "0", result: "9", verdict: "match", verdictText: "9 > 0 → seat 9" },
          ],
        },
        {
          title: "Third seat(): midpoint 4",
          body:
            "`seats = [0, 9]`. For the pair `(0, 9)` the midpoint is `(0 + 9) // 2 = 4`, distance `4 - 0 = 4`. Both wall candidates give 0.\n\nCompute `4`, it wins → seat 4.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 9: "found" },
              connectors: [{ from: 0, to: 9, label: "mid 4", tone: "amber" }],
            },
            { kind: "calc", label: "midpoint", left: "(0 + 9)", op: "//", right: "2", result: "4", verdict: "match", verdictText: "4 > 0 → seat 4" },
          ],
        },
        {
          title: "Fourth seat(): 2 beats 6",
          body:
            "`seats = [0, 4, 9]`. Pair `(0, 4)`: mid `2`, distance `2`. Pair `(4, 9)`: mid `6`, distance `6 - 4 = 2`.\n\nThe distances tie, and the strict `>` keeps the candidate found first - the smaller midpoint, seat `2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 4: "found", 9: "found" },
              connectors: [
                { from: 0, to: 4, label: "mid 2", tone: "mint" },
                { from: 4, to: 9, label: "mid 6", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }, { name: "best_dist", value: "2" }, { name: "rejected", value: "6 (tie)" }] },
          ],
        },
        {
          title: "leave(4) → [0, 2, 9]",
          body:
            "Removing a seat is one list operation, and the list stays sorted: `seats = [0, 2, 9]`.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            { kind: "list", label: "seats", nodes: [0, 2, 9] },
            { kind: "vars", items: [{ name: "removed", value: "4", state: "muted" }] },
          ],
        },
        {
          title: "seat(): gap 2..9 wins → 5",
          body:
            "Pair `(0, 2)`: mid `1`, distance `1`. Pair `(2, 9)`: mid `(2 + 9) // 2 = 5`, distance `5 - 2 = 3`.\n\n`3 > 1` → seat `5`, matching the expected answer.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 2: "found", 9: "found" },
              connectors: [{ from: 2, to: 9, label: "mid 5", tone: "amber" }],
            },
            { kind: "calc", label: "widest gap", left: "(2 + 9)", op: "//", right: "2", result: "5", verdict: "match", verdictText: "distance 3 → seat 5" },
          ],
        },
        {
          title: "Same answers, less work",
          body:
            "The sequence is still `[null, 0, 9, 4, 2, null, 5]`, but `seat()` only looks at the gaps between neighbours - O(n) instead of O(n²).\n\nCan we make one call O(log n)? Put the gaps in a heap.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "returns", value: "[null, 0, 9, 4, 2, null, 5]", sub: "O(n) per seat · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "max-heap-segments",
      name: "Max-heap of segments",
      tagline: "Keep every gap in a heap ordered by distance, and delete stale gaps lazily.",
      time: "O(log n) amortized",
      space: "O(n)",
      pseudocode: [
        "nbr = {-1: [-1, n], n: [-1, n]}",
        "heap = [(-n, -1, n)]          # max-heap via negative distance",
        "dist(a, b) = b-a-1 at a wall, else (b-a)//2",
        "seat():",
        "    drop stale segments from the top",
        "    pop the best segment (a, b)",
        "    mid = 0 if a == -1 else n-1 if b == n else (a+b)//2",
        "    nbr[mid] = [a, b]; update a.right and b.left to mid",
        "    push (-dist(a, mid), a, mid) and (-dist(mid, b), mid, b)",
        "    return mid",
        "leave(p): reconnect p's neighbours and push the merged segment",
      ],
      code: `import heapq

class ExamRoom:
    def __init__(self, n):
        self.n = n
        self.nbr = {-1: [-1, n], n: [-1, n]}
        self.heap = [(-n, -1, n)]

    def dist(self, a, b):
        if a == -1 or b == self.n:
            return b - a - 1
        return (b - a) // 2

    def seat(self):
        while True:
            _, a, b = self.heap[0]
            if (self.nbr.get(a, [None, None])[1] == b
                    and self.nbr.get(b, [None, None])[0] == a):
                break
            heapq.heappop(self.heap)
        heapq.heappop(self.heap)
        mid = 0 if a == -1 else self.n - 1 if b == self.n else (a + b) // 2
        self.nbr[mid] = [a, b]
        self.nbr[a][1], self.nbr[b][0] = mid, mid
        heapq.heappush(self.heap, (-self.dist(a, mid), a, mid))
        heapq.heappush(self.heap, (-self.dist(mid, b), mid, b))
        return mid

    def leave(self, p):
        a, b = self.nbr.pop(p)
        self.nbr[a][1], self.nbr[b][0] = b, a
        heapq.heappush(self.heap, (-self.dist(a, b), a, b))`,
      steps: [
        {
          title: "Segments, not seats",
          body:
            "Track the gaps between seated neighbours. `nbr` maps a seated seat (plus sentinels -1 and n) to its `[left, right]` neighbour.\n\nThe heap stores `(-distance, left, right)`, so Python's min-heap pops the **largest distance** first. Initially one segment `(-1, 10)` with distance `10 - (-1) - 1 = 10`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "array", label: "seats", values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
            {
              kind: "hash",
              label: "heap (next pop on top)",
              entries: [{ key: "(-1, 10)", value: "dist 10", state: "active" }],
            },
            { kind: "vars", items: [{ name: "nbr[-1]", value: "[-1, 10]" }, { name: "nbr[10]", value: "[-1, 10]" }] },
          ],
        },
        {
          title: "seat(): top is valid",
          body:
            "Before trusting the top `(-10, -1, 10)`, check it is still a real segment: `nbr[-1][1] == 10` ✓ and `nbr[10][0] == -1` ✓.\n\nIt is, so pop it - no stale entries this time.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "heap",
              entries: [{ key: "(-1, 10)", value: "dist 10 · valid", state: "found" }],
            },
            { kind: "vars", items: [{ name: "left", value: "-1" }, { name: "right", value: "10" }] },
          ],
        },
        {
          title: "Seat 0 at the left wall",
          body:
            "Because `a = -1`, the best seat is the wall seat `0` - no midpoint formula. Its distance is the whole segment: 10.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            { kind: "array", label: "seats", values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], pointers: [{ name: "mid", index: 0 }] },
            { kind: "vars", items: [{ name: "a", value: "-1" }, { name: "b", value: "10" }, { name: "mid", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Push the two halves",
          body:
            "Seating 0 splits `(-1, 10)` into `(-1, 0)` and `(0, 10)`. Compute each distance before pushing: `dist(-1, 0) = 0` (no seats between -1 and 0), `dist(0, 10) = 10 - 0 - 1 = 9` (touches the right wall).\n\nThe heap now holds `(0, -1, 0)` and `(-9, 0, 10)` - the 9-segment is on top.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "heap (next pop on top)",
              entries: [
                { key: "(0, 10)", value: "dist 9", state: "active" },
                { key: "(-1, 0)", value: "dist 0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "nbr[0]", value: "[-1, 10]" }, { name: "nbr[-1]", value: "[-1, 0]" }, { name: "nbr[10]", value: "[0, 10]" }] },
          ],
        },
        {
          title: "Next: (0, 10) → seat 9",
          body:
            "Top is `(-9, 0, 10)` and it validates (`nbr[0][1] == 10`, `nbr[10][0] == 0`). It touches the right wall (`b == n`), so the seat is `n - 1 = 9`.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            { kind: "array", label: "seats", values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], states: { 0: "found" }, pointers: [{ name: "mid", index: 9 }] },
            { kind: "vars", items: [{ name: "a", value: "0" }, { name: "b", value: "10 = n" }, { name: "mid", value: "9" }] },
          ],
        },
        {
          title: "Interior: (0, 9), dist 4",
          body:
            "Seating 9 pushes `(0, 9)` with `dist = (9 - 0) // 2 = 4` and `(9, 10)` with distance 0. Top is `(-4, 0, 9)` → valid → pop.\n\nNow both ends are students, so the midpoint formula applies: `(0 + 9) // 2 = 4`.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            { kind: "array", label: "seats", values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], states: { 0: "found", 9: "found" }, pointers: [{ name: "mid", index: 4 }] },
            { kind: "calc", label: "midpoint", left: "(0 + 9)", op: "//", right: "2", result: "4", verdict: "match", verdictText: "dist 4" },
          ],
        },
        {
          title: "Tie at distance 2 → seat 2",
          body:
            "After seating 4, the top entries are `(-2, 0, 4)` and `(-2, 4, 9)`. Equal distance, so the tuple's next field decides: `0 < 4`, the `(0, 4)` segment pops first.\n\n`(0 + 4) // 2 = 2` - and the smallest index is exactly what the problem asks for on ties.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "heap (next pop on top)",
              entries: [
                { key: "(0, 4)", value: "dist 2", state: "active" },
                { key: "(4, 9)", value: "dist 2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "mid", value: "2" }] },
          ],
        },
        {
          title: "leave(4): merge neighbours",
          body:
            "Seat 4 leaves, so 2 and 9 become neighbours: `nbr[2][1] = 9`, `nbr[9][0] = 2`. Push the merged segment with `dist(2, 9) = (9 - 2) // 2 = 3` → `(-3, 2, 9)`.\n\nThe old `(-2, 4, 9)` entry is still in the heap - now **stale**.",
          pseudoLine: 11,
          codeLine: 32,
          visual: [
            { kind: "array", label: "seats", values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], states: { 0: "found", 2: "found", 9: "found" } },
            { kind: "calc", label: "merged distance", left: "(9 − 2)", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "Pop (2, 9) → return 5",
          body:
            "Top is `(-3, 2, 9)`, valid → pop. Midpoint `(2 + 9) // 2 = 5`.\n\nThe stale `(-2, 4, 9)` stays buried for now; whenever it surfaces, the validation loop discards it - that lazy deletion is why `leave` stays cheap.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            { kind: "array", label: "seats", values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], states: { 0: "found", 2: "found", 5: "found", 9: "found" } },
            { kind: "calc", label: "midpoint", left: "(2 + 9)", op: "//", right: "2", result: "5", verdict: "match", verdictText: "return 5" },
            { kind: "answer", label: "returns", value: "[null, 0, 9, 4, 2, null, 5]", sub: "O(log n) amortized per call" },
          ],
        },
      ],
    },
  ],
};
