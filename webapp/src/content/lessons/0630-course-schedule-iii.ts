import type { Lesson } from "../../lib/types";

export const courseScheduleIII: Lesson = {
  question: 630,
  statement:
    "There are `n` online courses, each described by `[duration, lastDay]`: a course must be studied continuously for `duration` days and finished on or before `lastDay`. You start on day 1, can take at most one course at a time, and may skip courses. Return the maximum number of courses you can complete.",
  example: {
    input: "courses = [[100,200],[200,1300],[1000,1250],[2000,3200]]",
    output: "3",
    explanation:
      "Take course 1 (days 1-100), course 3 (days 101-1100) and course 2 (days 1101-1300, exactly its deadline). Course 4 would end on day 3300 > 3200.",
  },
  tags: ["Array", "Greedy", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "all-subsets",
      name: "Brute force (all subsets)",
      tagline: "Try every subset, schedule it by deadline, keep the largest feasible one.",
      time: "O(2ⁿ · n log n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for mask in range(2^n):                  # every subset",
        "    chosen = courses picked by mask",
        "    total, ok = 0, True",
        "    for t, d in sorted(chosen, by deadline):",
        "        total += t",
        "        if total > d: ok = False; break",
        "    if ok: best = max(best, len(chosen))",
        "return best",
      ],
      code: `def schedule_course(courses):
    best, n = 0, len(courses)
    for mask in range(1 << n):
        chosen = [courses[i] for i in range(n) if mask >> i & 1]
        total, ok = 0, True
        for t, d in sorted(chosen, key=lambda c: c[1]):
            total += t
            if total > d:
                ok = False
                break
        if ok:
            best = max(best, len(chosen))
    return best`,
      steps: [
        {
          title: "Every subset is a candidate",
          body:
            "With `n = 4` there are only 2⁴ = 16 subsets of courses, so the most literal solution tries them all.\n\nFor a fixed subset, taking the courses in deadline order is always the best schedule (an earlier deadline never waits for a later one) - so a running total decides whether the subset fits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "courses",
              rows: [
                ["#", "dur", "end"],
                ["1", 100, 200],
                ["2", 200, 1300],
                ["3", 1000, 1250],
                ["4", 2000, 3200],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "subsets", value: "16" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Mask 0b0111 → courses 1, 2, 3",
          body:
            "This subset contains courses 1, 2 and 3. Sorted by deadline they become course 1 (end 200), course 3 (end 1250), course 2 (end 1300) - the order we will actually take them in.\n\nThe running total starts at 0 and the subset is assumed feasible until a deadline is missed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "courses",
              rows: [
                ["#", "dur", "end"],
                ["1", 100, 200],
                ["2", 200, 1300],
                ["3", 1000, 1250],
                ["4", 2000, 3200],
              ],
              states: { "1,0": "active", "2,0": "active", "3,0": "active" },
            },
            {
              kind: "array",
              label: "chosen, sorted by deadline",
              values: ["[100, 200]", "[1000, 1250]", "[200, 1300]"],
              indexLabels: ["c1", "c3", "c2"],
              pointers: [{ name: "next", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "ok", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Course 1: 0 + 100 = 100",
          body:
            "Add the first duration: `0 + 100 = 100` days used, so the course finishes on day 100. Its deadline is 200 - finishing early is always fine, so nothing stops.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chosen, sorted by deadline",
              values: ["[100, 200]", "[1000, 1250]", "[200, 1300]"],
              indexLabels: ["c1", "c3", "c2"],
              states: { 0: "active" },
              pointers: [{ name: "next", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "100",
              result: "100",
              verdict: "match",
              verdictText: "100 ≤ 200 → on time",
            },
          ],
        },
        {
          title: "Course 3: 100 + 1000 = 1100",
          body:
            "Next in deadline order is course 3: `100 + 1000 = 1100` days used, still within its deadline of 1250.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chosen, sorted by deadline",
              values: ["[100, 200]", "[1000, 1250]", "[200, 1300]"],
              indexLabels: ["c1", "c3", "c2"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "next", index: 1 }],
            },
            {
              kind: "calc",
              left: "100",
              op: "+",
              right: "1000",
              result: "1100",
              verdict: "match",
              verdictText: "1100 ≤ 1250 → on time",
            },
          ],
        },
        {
          title: "Course 2: 1100 + 200 = 1300",
          body:
            "`1100 + 200 = 1300`, and course 2's deadline is exactly 1300. Finishing **on** the last day is allowed - the check is `total > d`, strictly greater - so the subset survives.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chosen, sorted by deadline",
              values: ["[100, 200]", "[1000, 1250]", "[200, 1300]"],
              indexLabels: ["c1", "c3", "c2"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "next", index: 2 }],
            },
            {
              kind: "calc",
              left: "1100",
              op: "+",
              right: "200",
              result: "1300",
              verdict: "match",
              verdictText: "1300 ≤ 1300 → exactly on time",
            },
          ],
        },
        {
          title: "Feasible → best = 3",
          body:
            "The inner loop finished without breaking, so `ok` is still True and `best = max(0, 3) = 3` is recorded.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "chosen, sorted by deadline",
              values: ["[100, 200]", "[1000, 1250]", "[200, 1300]"],
              indexLabels: ["c1", "c3", "c2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1300" },
                { name: "ok", value: "True" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All four: 1300 + 2000 = 3300",
          body:
            "Now the only 4-course subset. The first three still cost 1300 days, then course 4 adds 2000: `1300 + 2000 = 3300`.\n\n`3300 > 3200`, so `ok` becomes False and the inner loop breaks - this subset is impossible.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "all courses, sorted by deadline",
              values: ["[100, 200]", "[1000, 1250]", "[200, 1300]", "[2000, 3200]"],
              indexLabels: ["c1", "c3", "c2", "c4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "next", index: 3 }],
            },
            {
              kind: "calc",
              left: "1300",
              op: "+",
              right: "2000",
              result: "3300",
              verdict: "too-big",
              verdictText: "3300 > 3200 → break",
            },
          ],
        },
        {
          title: "No subset beats 3 → return 3",
          body:
            "A feasible 3-course subset exists and the only 4-course subset fails, so 3 is the maximum. The answer is correct - but 2ⁿ subsets is hopeless once n is large.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "courses",
              values: ["[100, 200]", "[1000, 1250]", "[200, 1300]", "[2000, 3200]"],
              indexLabels: ["c1", "c3", "c2", "c4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "the best subset has 3 courses" },
          ],
        },
      ],
    },
    {
      id: "dp",
      name: "DP over sorted courses",
      tagline: "Sort by deadline, then keep the minimum days needed for each possible course count.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "sort courses by lastDay",
        "dp = [0, ∞, ∞, ...]          # dp[k] = min days to finish k courses",
        "for t, d in courses:",
        "    for k in range(n, 0, -1):",
        "        if dp[k-1] + t <= d:",
        "            dp[k] = min(dp[k], dp[k-1] + t)",
        "return largest k with dp[k] < ∞",
      ],
      code: `def schedule_course(courses):
    courses.sort(key=lambda c: c[1])
    n = len(courses)
    dp = [0] + [float('inf')] * n
    for t, d in courses:
        for k in range(n, 0, -1):
            if dp[k - 1] + t <= d:
                dp[k] = min(dp[k], dp[k - 1] + t)
    return max(k for k in range(n + 1) if dp[k] < float('inf'))`,
      steps: [
        {
          title: "Sort, then track the best k",
          body:
            "Instead of remembering *which* courses, ask: what is the minimum total duration needed to finish exactly k courses? That is `dp[k]`, with `dp[0] = 0` and every other entry ∞.\n\nAfter sorting by deadline, every processed course has a deadline no later than the current one, so a plan recorded in `dp` can always be extended by the current course when it fits.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "courses sorted by deadline",
              rows: [
                ["#", "dur", "end"],
                ["1", 100, 200],
                ["3", 1000, 1250],
                ["2", 200, 1300],
                ["4", 2000, 3200],
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, "∞", "∞", "∞", "∞"],
              caption: "index k = courses finished · value = minimum days",
            },
          ],
        },
        {
          title: "Course 1: dp[1] = 0 + 100 = 100",
          body:
            "For course 1 (100 days, deadline 200) try `k = 1`: `dp[0] + 100 = 100 ≤ 200`, so one course can be finished in 100 days. Larger k stay unreachable.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 100, "∞", "∞", "∞"],
              states: { 1: "found" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "calc",
              label: "dp[0] + t",
              left: "0",
              op: "+",
              right: "100",
              result: "100",
              verdict: "match",
              verdictText: "100 ≤ 200",
            },
          ],
        },
        {
          title: "Course 3: dp[2] = 100 + 1000 = 1100",
          body:
            "Course 3 has duration 1000 and deadline 1250: `dp[1] + 1000 = 1100 ≤ 1250`, so two courses can be finished in 1100 days.\n\nFor `k = 1`, taking 1000 alone also fits - but 100 is smaller, so `dp[1]` keeps 100.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 100, 1100, "∞", "∞"],
              states: { 1: "muted", 2: "found" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "calc",
              label: "dp[1] + t",
              left: "100",
              op: "+",
              right: "1000",
              result: "1100",
              verdict: "match",
              verdictText: "1100 ≤ 1250",
            },
          ],
        },
        {
          title: "Course 2: dp[3] = 1100 + 200 = 1300",
          body:
            "Course 2 (200 days, deadline 1300): `dp[2] + 200 = 1300 ≤ 1300` - finishing exactly on the deadline counts - so `dp[3] = 1300`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 100, 1100, 1300, "∞"],
              states: { 3: "found" },
              pointers: [{ name: "k", index: 3 }],
            },
            {
              kind: "calc",
              label: "dp[2] + t",
              left: "1100",
              op: "+",
              right: "200",
              result: "1300",
              verdict: "match",
              verdictText: "1300 ≤ 1300",
            },
          ],
        },
        {
          title: "Same course, k = 2: dp[2] = 100 + 200 = 300",
          body:
            "The k loop runs **downward**, so `dp[2]` is updated only after `dp[3]` has read it. Here `dp[1] + 200 = 300`, which beats 1100 - `dp[2]` becomes 300.\n\nIf k ran upward, `dp[2]` could already contain course 2 and `dp[3]` would count it twice. The backward loop is what keeps each course used at most once.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "0/1 knapsack in disguise",
            text: "One course per item, duration is the weight, deadline is the capacity, course count is the value. Iterating k downward is the classic 0/1 trick.",
          },
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 100, 300, 1300, "∞"],
              states: { 2: "found" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "calc",
              label: "dp[1] + t",
              left: "100",
              op: "+",
              right: "200",
              result: "300",
              verdict: "match",
              verdictText: "300 ≤ 1300 · improves dp[2]",
            },
          ],
        },
        {
          title: "Course 4: 1300 + 2000 = 3300 > 3200",
          body:
            "Course 4 (2000 days, deadline 3200): `dp[3] + 2000 = 3300`, which exceeds 3200, so `dp[4]` stays ∞.\n\nSmaller k are checked too, but 2000 days can never improve them - `dp[3]`, `dp[2]`, `dp[1]` already hold 1300, 300 and 100.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 100, 300, 1300, "∞"],
              states: { 4: "compare" },
              pointers: [{ name: "k", index: 4 }],
            },
            {
              kind: "calc",
              label: "dp[3] + t",
              left: "1300",
              op: "+",
              right: "2000",
              result: "3300",
              verdict: "too-big",
              verdictText: "3300 > 3200 → skip",
            },
          ],
        },
        {
          title: "Largest finite k is 3 → return 3",
          body:
            "`dp = [0, 100, 300, 1300, ∞]`: 3 is the largest course count reachable within all deadlines. The O(n²) inner work is the price - the heap approach does better.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [0, 100, 300, 1300, "∞"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "heap-greedy",
      name: "Sort + max-heap",
      tagline: "Take every course; whenever a deadline breaks, throw out the longest course taken so far.",
      time: "O(n log n)",
      space: "O(k)",
      pseudocode: [
        "sort courses by lastDay",
        "max_heap, now = [], 0",
        "for t, end in courses:",
        "    now += t",
        "    push -t into max_heap",
        "    if now > end:                  # over the deadline",
        "        now += pop(max_heap)       # drop the longest course",
        "return len(max_heap)",
      ],
      code: `import heapq

def schedule_course(courses):
    courses.sort(key=lambda c: c[1])
    heap, now = [], 0
    for t, end in courses:
        now += t
        heapq.heappush(heap, -t)
        if now > end:
            now += heapq.heappop(heap)
    return len(heap)`,
      steps: [
        {
          title: "Sort by deadline, take everything",
          body:
            "Greedy plan: walk the courses in deadline order and take each one. If the running total ever passes a deadline, something must go - and the best victim is the **longest** course taken so far: it frees the most days for exactly one lost course.\n\nA max-heap of durations (Python's min-heap with negated values) hands us that course in O(log n).",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "courses sorted by deadline",
              rows: [
                ["#", "dur", "end"],
                ["1", 100, 200],
                ["3", 1000, 1250],
                ["2", 200, 1300],
                ["4", 2000, 3200],
              ],
            },
            { kind: "stack", label: "max-heap (durations)", items: [], topLabel: "longest on top" },
            { kind: "vars", items: [{ name: "now", value: "0" }] },
          ],
        },
        {
          title: "Course 1: 0 + 100 = 100 ≤ 200",
          body:
            "Take course 1: `now = 0 + 100 = 100`, and 100 is pushed onto the heap. Its deadline is 200, so the plan still fits.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "courses sorted by deadline",
              rows: [
                ["#", "dur", "end"],
                ["1", 100, 200],
                ["3", 1000, 1250],
                ["2", 200, 1300],
                ["4", 2000, 3200],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "stack",
              label: "max-heap (durations)",
              items: [{ value: "100 · c1", state: "active" }],
              topLabel: "longest on top",
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "100",
              result: "100",
              verdict: "match",
              verdictText: "100 ≤ 200",
            },
          ],
        },
        {
          title: "Course 3: 100 + 1000 = 1100 ≤ 1250",
          body:
            "`now = 100 + 1000 = 1100`, and 1000 joins the heap. 1100 ≤ 1250, so course 3 stays.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "courses sorted by deadline",
              rows: [
                ["#", "dur", "end"],
                ["1", 100, 200],
                ["3", 1000, 1250],
                ["2", 200, 1300],
                ["4", 2000, 3200],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found", "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "stack",
              label: "max-heap (durations)",
              items: [{ value: "100 · c1" }, { value: "1000 · c3", state: "active" }],
              topLabel: "longest on top",
            },
            {
              kind: "calc",
              left: "100",
              op: "+",
              right: "1000",
              result: "1100",
              verdict: "match",
              verdictText: "1100 ≤ 1250",
            },
          ],
        },
        {
          title: "Course 2: 1100 + 200 = 1300 ≤ 1300",
          body:
            "`now = 1100 + 200 = 1300`, exactly course 2's deadline. Equality is fine - only `now > end` triggers a drop - so nothing is removed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "courses sorted by deadline",
              rows: [
                ["#", "dur", "end"],
                ["1", 100, 200],
                ["3", 1000, 1250],
                ["2", 200, 1300],
                ["4", 2000, 3200],
              ],
              states: { "1,0": "found", "2,0": "found", "3,0": "found", "3,1": "found", "3,2": "found" },
            },
            {
              kind: "stack",
              label: "max-heap (durations)",
              items: [{ value: "100 · c1" }, { value: "200 · c2", state: "active" }, { value: "1000 · c3" }],
              topLabel: "longest on top",
            },
            {
              kind: "calc",
              left: "1100",
              op: "+",
              right: "200",
              result: "1300",
              verdict: "match",
              verdictText: "1300 ≤ 1300",
            },
          ],
        },
        {
          title: "Course 4: 1300 + 2000 = 3300 > 3200",
          body:
            "`now = 1300 + 2000 = 3300`, and 2000 is pushed - the heap now holds all four courses. `3300 > 3200`, so the plan is over the deadline and exactly one course must be dropped.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "courses sorted by deadline",
              rows: [
                ["#", "dur", "end"],
                ["1", 100, 200],
                ["3", 1000, 1250],
                ["2", 200, 1300],
                ["4", 2000, 3200],
              ],
              states: { "1,0": "found", "2,0": "found", "3,0": "found", "4,0": "found", "4,1": "compare", "4,2": "compare" },
            },
            {
              kind: "stack",
              label: "max-heap (durations)",
              items: [
                { value: "100 · c1" },
                { value: "200 · c2" },
                { value: "1000 · c3" },
                { value: "2000 · c4", state: "active" },
              ],
              topLabel: "longest on top",
            },
            {
              kind: "calc",
              left: "1300",
              op: "+",
              right: "2000",
              result: "3300",
              verdict: "too-big",
              verdictText: "3300 > 3200 → repair",
            },
          ],
        },
        {
          title: "Drop the longest: 3300 − 2000 = 1300",
          body:
            "The heap top is 2000, so it is popped: `now = 3300 − 2000 = 1300` and the course count stays at 3. The plan is back within every deadline.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Sometimes an earlier course is dropped",
            text: "For [[5,5],[4,6],[2,6]]: after taking 5 and then 4, now = 9 > 6, so the 5 is popped - now = 4 - and the 2 fits: 2 courses. Dropping the longest always keeps the most remaining days.",
          },
          visual: [
            {
              kind: "stack",
              label: "max-heap after pop",
              items: [{ value: "100 · c1" }, { value: "200 · c2" }, { value: "1000 · c3" }],
              topLabel: "longest on top",
            },
            { kind: "calc", left: "3300", op: "−", right: "2000", result: "1300" },
            {
              kind: "vars",
              items: [
                { name: "now", value: "1300" },
                { name: "courses kept", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return len(heap) = 3",
          body:
            "All courses are processed. The heap holds exactly the courses we keep - 3 of them - so the answer is 3.\n\nSorting dominates: O(n log n) time, and O(k) space for the heap of kept courses.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "max-heap (final)",
              items: [
                { value: "100 · c1", state: "found" },
                { value: "200 · c2", state: "found" },
                { value: "1000 · c3", state: "found" },
              ],
              topLabel: "longest on top",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
