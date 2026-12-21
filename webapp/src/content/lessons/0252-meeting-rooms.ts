import type { Lesson } from "../../lib/types";

export const meetingRooms: Lesson = {
  question: 252,
  statement:
    "Given an array of meeting time intervals `intervals[i] = [start_i, end_i]`, return `true` if a person can attend every meeting - that is, no two intervals overlap. A meeting that ends exactly when the next begins is fine: `[1,2]` and `[2,3]` do not conflict.",
  example: {
    input: "intervals = [[0,30],[5,10],[15,20]]",
    output: "false",
    explanation:
      "[0,30] overlaps both [5,10] and [15,20], so all three cannot be attended. On [[7,10],[2,4]] there is no overlap and the answer would be true.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "check-every-pair",
      name: "Check every pair",
      tagline: "Compare all pairs of meetings - the first overlap proves the answer is false.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for every pair i < j:",
        "    a, b = intervals[i], intervals[j]",
        "    if a[0] < b[1] and b[0] < a[1]:",
        "        return False        # a and b overlap",
        "return True                 # no pair overlaps",
      ],
      code: `def can_attend_meetings(intervals):
    for i in range(len(intervals)):
        for j in range(i + 1, len(intervals)):
            a, b = intervals[i], intervals[j]
            if a[0] < b[1] and b[0] < a[1]:
                return False
    return True`,
      steps: [
        {
          title: "Three meetings, three pairs",
          body:
            "A conflict is always between two meetings, so the literal solution tests every pair `i < j`. With `n = 3` that is 3·2/2 = **3 pairs**.\n\nEach test uses the same overlap rule: `a` and `b` share time when `a` starts before `b` ends **and** `b` starts before `a` ends.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "pairs", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Boundary: [1,2] and [2,3] do not overlap",
          body:
            "Before the trace, pin down the rule. For `a = [1,2]`, `b = [2,3]`: `a[0] < b[1]` is `1 < 3` → true, but `b[0] < a[1]` is `2 < 2` → false.\n\nOne meeting ends exactly when the other starts, so both inequalities must hold - here they do not, and this pair is fine.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 2]", "[2, 3]"],
              caption: "touching at time 2 - allowed",
            },
            {
              kind: "calc",
              label: "a[0] < b[1]",
              left: "1",
              op: "<",
              right: "3",
              result: "True",
            },
            {
              kind: "calc",
              label: "b[0] < a[1]",
              left: "2",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "2 is not before 2 → no overlap",
            },
          ],
        },
        {
          title: "First pair: [0,30] vs [5,10]",
          body:
            "Now the real example. `i = 0`, `j = 1` gives `a = [0,30]` and `b = [5,10]`. Both rows are highlighted - nothing is decided yet, the inequalities are computed first.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "overlap?", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "[0, 30]" },
                { name: "b", value: "[5, 10]" },
              ],
            },
          ],
        },
        {
          title: "Compute a[0] < b[1]: 0 < 10",
          body: "First half of the test: does `a` start before `b` ends? `0 < 10` is true.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "0 < 10", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "<", right: "10", result: "True" },
          ],
        },
        {
          title: "Compute b[0] < a[1]: 5 < 30",
          body:
            "Second half: does `b` start before `a` ends? `5 < 30` is true as well.\n\nBoth inequalities hold, so the two meetings really do share time - [5,10] sits completely inside [0,30].",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "5 < 30", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "30",
              result: "True",
              verdict: "match",
              verdictText: "both true → the meetings overlap",
            },
          ],
        },
        {
          title: "Overlap → return False",
          body:
            "The `if` fires on the very first pair, so the function returns false immediately - [15,20] is never even examined. One conflict is enough.\n\nThe brute force is correct but can test all n(n-1)/2 pairs when there is no conflict, like [[7,10],[2,4]] where every pair passes and the answer is true.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The cost",
            text: "For n = 10,000 meetings with no conflicts that is about 50 million pair tests. Sorting will fix that.",
          },
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "found", 1: "found", 2: "out" },
              connectors: [{ from: 0, to: 1, label: "overlap", tone: "mint" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "False",
              sub: "[[0,30],[5,10],[15,20]] · [[7,10],[2,4]] → True",
            },
          ],
        },
      ],
    },
    {
      id: "sort-starts-ends",
      name: "Sort starts and ends separately",
      tagline: "Two sorted lists: if the i-th start is before the (i-1)-th end, two meetings overlap.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "starts = sorted start of every interval",
        "ends = sorted end of every interval",
        "for i in 1..len(starts)-1:",
        "    if starts[i] < ends[i-1]:",
        "        return False        # a meeting starts before one ends",
        "return True",
      ],
      code: `def can_attend_meetings(intervals):
    starts = sorted(s for s, e in intervals)
    ends = sorted(e for s, e in intervals)
    for i in range(1, len(starts)):
        if starts[i] < ends[i - 1]:
            return False
    return True`,
      steps: [
        {
          title: "Split the columns",
          body:
            "Every interval is just a start and an end. Pull the two columns apart: `starts = [0, 5, 15]`, `ends = [10, 20, 30]`.\n\nNow the question becomes: does any start happen before an earlier end?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "starts", values: [0, 5, 15] },
            { kind: "array", label: "ends", values: [10, 20, 30] },
          ],
        },
        {
          title: "Sort both lists",
          body:
            "After sorting, `starts[i]` is the i-th smallest start and `ends[i-1]` is the i-th smallest end. If the i-th start comes before the i-th end, then i+1 meetings have already begun while at most i-1 have finished - so at least two run at the same time.\n\nIf no such i exists, no two meetings ever overlap.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              indexLabels: ["0th", "1st", "2nd"],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              indexLabels: ["0th", "1st", "2nd"],
            },
          ],
        },
        {
          title: "i = 1: compare starts[1] with ends[0]",
          body:
            "The loop starts at `i = 1`, because `i = 0` has nothing before it. Line up `starts[1] = 5` with `ends[0] = 10`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [0, 5, 15],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "ends",
              values: [10, 20, 30],
              states: { 0: "compare" },
              pointers: [{ name: "i-1", index: 0 }],
            },
          ],
        },
        {
          title: "Compute 5 < 10",
          body: "A meeting starts at 5 while the earliest-ending one runs until 10. `5 < 10` is true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [0, 5, 15],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "ends",
              values: [10, 20, 30],
              states: { 0: "compare" },
              pointers: [{ name: "i-1", index: 0 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "a meeting starts before one ends",
            },
          ],
        },
        {
          title: "If we kept going: 15 < 20",
          body:
            "The code returns right away, but the next comparison would be `starts[2] = 15` against `ends[1] = 20` → `15 < 20`, also true. The example has more than one conflict; the first one is enough.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [0, 5, 15],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "ends",
              values: [10, 20, 30],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i-1", index: 1 }],
            },
            {
              kind: "calc",
              left: "15",
              op: "<",
              right: "20",
              result: "True",
            },
          ],
        },
        {
          title: "Return False",
          body:
            "The condition fired, so the answer is false.\n\nOn [[7,10],[2,4]] the lists are starts [2, 7] and ends [4, 10]; `7 < 4` is false, the loop ends, and the function returns true.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [0, 5, 15],
              states: { 0: "muted", 1: "found", 2: "muted" },
            },
            {
              kind: "array",
              label: "ends",
              values: [10, 20, 30],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "False",
              sub: "5 starts before 10 ends",
            },
          ],
        },
      ],
    },
    {
      id: "sort-adjacent",
      name: "Sort by start, check neighbours",
      tagline: "After sorting by start, a meeting can only clash with the one right before it.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "intervals.sort by start",
        "for i in 1..len(intervals)-1:",
        "    if intervals[i][0] < intervals[i-1][1]:",
        "        return False        # starts before the previous ends",
        "return True",
      ],
      code: `def can_attend_meetings(intervals):
    intervals.sort(key=lambda iv: iv[0])
    for i in range(1, len(intervals)):
        if intervals[i][0] < intervals[i - 1][1]:
            return False
    return True`,
      steps: [
        {
          title: "Sort by start",
          body:
            "Sort the intervals by their start time. This example is already in order, but the sort is what makes the rest work: meetings that could possibly overlap become neighbours.\n\nOne sort replaces every pairwise comparison.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              caption: "already sorted here · on [[7,10],[2,4]] it would become [[2,4],[7,10]]",
            },
          ],
        },
        {
          title: "Why only neighbours matter",
          body:
            "After sorting by start, suppose two non-neighbours overlap: meeting `i` and an older meeting `j < i-1`, so `starts[i] < ends[j]`.\n\nIf every adjacent pair so far was clean, `starts[j+1] >= ends[j]`, and since starts only grow, `starts[i] >= starts[j+1] >= ends[j]` - a contradiction. So any overlap must appear between neighbours.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              connectors: [
                { from: 0, to: 1, tone: "muted", label: "adjacent" },
                { from: 1, to: 2, tone: "muted", label: "adjacent" },
              ],
              caption: "only neighbouring pairs need a test",
            },
          ],
        },
        {
          title: "Touching is allowed",
          body:
            "The test is strict `<`, not `<=`. For [1,2] and [2,3]: `intervals[i][0] = 2` and `intervals[i-1][1] = 2`, so `2 < 2` is false.\n\nBack-to-back meetings are fine - only real overlap returns false.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "intervals", values: ["[1, 2]", "[2, 3]"] },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "equal ends are not an overlap",
            },
          ],
        },
        {
          title: "i = 1: compare [0,30] with [5,10]",
          body:
            "Now the canonical example. Neighbour pair: previous `[0,30]`, current `[5,10]`. Read the current start and the previous end first.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "5 vs 30", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "intervals[i][0]", value: "5" },
                { name: "intervals[i-1][1]", value: "30" },
              ],
            },
          ],
        },
        {
          title: "Compute 5 < 30",
          body: "The current meeting starts at 5, the previous one runs until 30. `5 < 30` is true - the start falls inside the earlier meeting.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "5 < 30", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "30",
              result: "True",
              verdict: "match",
              verdictText: "overlap with the previous meeting",
            },
          ],
        },
        {
          title: "Overlap → return False",
          body:
            "Return false on the first conflict.\n\nFor contrast, on [[7,10],[2,4]] the sort gives [[2,4],[7,10]]; then `7 < 4` is false, no return happens, the loop ends and the function returns true.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "Sorting dominates at O(n log n) and the scan after it is O(n). The same sorted-start idea powers the follow-up problem, Meeting Rooms II (how many rooms are needed).",
          },
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "found", 1: "found", 2: "out" },
              connectors: [{ from: 0, to: 1, label: "overlap", tone: "mint" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "False",
              sub: "O(n log n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
