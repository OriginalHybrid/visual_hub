import type { Lesson } from "../../lib/types";

export const minimumTimeDifference: Lesson = {
  question: 539,
  statement:
    "Given a list of 24-hour clock times in `\"HH:MM\"` format, return the smallest number of minutes between any two of them. The clock is a circle, so `\"23:59\"` and `\"00:00\"` are only 1 minute apart - not 1439.",
  example: {
    input: 'timePoints = ["23:59", "00:00"]',
    output: "1",
    explanation: "23:59 is minute 1439 and 00:00 is minute 0 - around midnight the gap is 1440 − 1439 = 1 minute.",
  },
  tags: ["Array", "Math", "Sorting"],
  approaches: [
    {
      id: "brute-pairs",
      name: "Brute force pairs",
      tagline: "Convert every time to minutes, then measure the circular gap for each pair.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "minutes = [to_minutes(t) for t in timePoints]",
        "best = infinity",
        "for i in range(len(minutes)):",
        "    for j in range(i + 1, len(minutes)):",
        "        gap = abs(minutes[i] - minutes[j])",
        "        gap = min(gap, 1440 - gap)    # shorter way around the clock",
        "        best = min(best, gap)",
        "return best",
      ],
      code: `def find_min_difference(time_points):
    minutes = [int(t[:2]) * 60 + int(t[3:]) for t in time_points]
    best = float("inf")
    for i in range(len(minutes)):
        for j in range(i + 1, len(minutes)):
            gap = abs(minutes[i] - minutes[j])
            gap = min(gap, 1440 - gap)
            best = min(best, gap)
    return best`,
      steps: [
        {
          title: "Convert both times to minutes",
          body:
            "A time is just a number of minutes after midnight: `hours * 60 + minutes`.\n\n`\"23:59\"` becomes 23·60 + 59 = **1439**, and `\"00:00\"` becomes 0. Working in minutes turns every gap into a plain subtraction.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "23:59", value: "1439" },
                { key: "00:00", value: "0" },
              ],
            },
            { kind: "calc", label: "HH:MM → minutes", left: "23 × 60", op: "+", right: "59", result: "1439" },
          ],
        },
        {
          title: "i = 0, j = 1 - the only pair",
          body:
            "The double loop visits every unordered pair once: `i` is the first index and `j` starts at `i + 1`. With two time points there is exactly one pair to check.\n\nBoth cells are highlighted on the converted array.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "minutes",
              values: [1439, 0],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              indexLabels: ["23:59", "00:00"],
            },
          ],
        },
        {
          title: "Raw gap: 1439 − 0 = 1439",
          body:
            "First the plain distance on the number line: `abs(1439 - 0) = 1439` minutes.\n\nThe arc connects the two cells that were subtracted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "minutes",
              values: [1439, 0],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "|1439 − 0|", tone: "amber" }],
            },
            { kind: "calc", left: "1439", op: "−", right: "0", result: "1439" },
          ],
        },
        {
          title: "The clock wraps: 1440 − 1439 = 1",
          body:
            "A day has 24·60 = **1440** minutes, so the clock is a circle: 1 minute after 1439 comes 0. Going the other way around is `1440 - 1439 = 1` minute.\n\nAlways keep the shorter of the two directions.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "minutes",
              values: [1439, 0],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 1, to: 0, label: "wrap: 1 min", tone: "mint" }],
              indexLabels: ["23:59", "00:00"],
              caption: "on the circle, 1439 and 0 are neighbours",
            },
            { kind: "calc", label: "other way around", left: "1440", op: "−", right: "1439", result: "1" },
          ],
        },
        {
          title: "best = min(∞, 1) = 1",
          body: "The pair's circular gap is 1, so `best` drops from infinity to 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "best", value: "1", state: "found" }] }],
        },
        {
          title: "No more pairs → return 1",
          body:
            "`i = 0` has no further `j`, so the outer loop ends too. Every pair was checked and the minimum is final: **1 minute**.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "minutes",
              values: [1439, 0],
              states: { 0: "found", 1: "found" },
              indexLabels: ["23:59", "00:00"],
            },
            { kind: "answer", label: "return", value: "1", sub: "23:59 → 00:00 is 1 minute" },
          ],
        },
      ],
    },
    {
      id: "sort-circular-gap",
      name: "Sort + circular gap",
      tagline: "On a circle the closest pair is always neighbours in sorted order - including the last and the first.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "minutes = sorted(to_minutes(t) for t in timePoints)",
        "best = 1440                      # a full day is the worst gap",
        "for i in range(1, len(minutes)):",
        "    best = min(best, minutes[i] - minutes[i - 1])",
        "wrap = minutes[0] + 1440 - minutes[-1]   # last → first across midnight",
        "return min(best, wrap)",
      ],
      code: `def find_min_difference(time_points):
    minutes = sorted(int(t[:2]) * 60 + int(t[3:]) for t in time_points)
    best = 1440
    for i in range(1, len(minutes)):
        best = min(best, minutes[i] - minutes[i - 1])
    wrap = minutes[0] + 1440 - minutes[-1]
    return min(best, wrap)`,
      steps: [
        {
          title: "Convert both times to minutes",
          body:
            "Same parsing as before: `\"23:59\"` → 23·60 + 59 = 1439, `\"00:00\"` → 0. The list of minutes is then sorted.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "23:59", value: "1439" },
                { key: "00:00", value: "0" },
              ],
            },
            { kind: "calc", label: "HH:MM → minutes", left: "23 × 60", op: "+", right: "59", result: "1439" },
          ],
        },
        {
          title: "Sorted: [0, 1439]",
          body:
            "After sorting, 00:00 = 0 comes first and 23:59 = 1439 last.\n\nThe key insight: the two times that minimise the circular gap must be **neighbours** in this order - any pair with something in between has a smaller gap on one of its sides.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "minutes (sorted)",
              values: [0, 1439],
              indexLabels: ["00:00", "23:59"],
              states: { 0: "visited", 1: "visited" },
              caption: "the small label under each cell is the clock time",
            },
            { kind: "vars", items: [{ name: "best", value: "1440", state: "active" }] },
          ],
        },
        {
          title: "Neighbour gap: 1439 − 0 = 1439",
          body:
            "Walk the sorted list and subtract each neighbour pair: `minutes[1] - minutes[0] = 1439 - 0 = 1439`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "minutes (sorted)",
              values: [0, 1439],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i−1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1439 − 0", tone: "amber" }],
            },
            { kind: "calc", left: "1439", op: "−", right: "0", result: "1439" },
          ],
        },
        {
          title: "best = min(1440, 1439) = 1439",
          body: "The first real gap beats the initial worst case: `best` becomes 1439.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gap", value: "1439" },
                { name: "best", value: "1439", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Close the circle: 0 + 1440 − 1439 = 1",
          body:
            "Sorted neighbours cover every pair except one: the **last and the first**. Across midnight the distance is `minutes[0] + 1440 - minutes[-1] = 0 + 1440 - 1439 = 1`.\n\nThis wrap gap is exactly why the clock is a circle and not a line.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "minutes (sorted)",
              values: [0, 1439],
              states: { 0: "active", 1: "active" },
              connectors: [{ from: 1, to: 0, label: "wrap: 1 min", tone: "mint" }],
              indexLabels: ["00:00", "23:59"],
            },
            { kind: "calc", label: "0 + 1440", left: "0", op: "+", right: "1440", result: "1440" },
            { kind: "calc", label: "minus last", left: "1440", op: "−", right: "1439", result: "1" },
          ],
        },
        {
          title: "min(1439, 1) = 1 → return",
          body:
            "The wrap gap is smaller than the only neighbour gap, so the answer is **1**. Sorting cost O(n log n); the scan afterwards is O(n).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "1439" },
                { name: "wrap", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "min(1439, 1)" },
          ],
        },
      ],
    },
    {
      id: "clock-buckets",
      name: "1440-slot clock",
      tagline: "Only 1440 minutes exist - mark them on the clock and the closest pair is one scan away.",
      time: "O(n + 1440)",
      space: "O(1440)",
      pseudocode: [
        "slots = [False] * 1440",
        "for t in timePoints:",
        "    m = to_minutes(t)",
        "    if slots[m]: return 0        # the same time twice",
        "    slots[m] = True",
        "marks = sorted minutes with slots[m] == True",
        "best = 1440",
        "for a, b in consecutive pairs of marks:",
        "    best = min(best, b - a)",
        "wrap = marks[0] + 1440 - marks[-1]",
        "return min(best, wrap)",
      ],
      code: `def find_min_difference(time_points):
    slots = [False] * 1440
    for t in time_points:
        m = int(t[:2]) * 60 + int(t[3:])
        if slots[m]:
            return 0
        slots[m] = True
    marks = [m for m in range(1440) if slots[m]]
    best = 1440
    for a, b in zip(marks, marks[1:]):
        best = min(best, b - a)
    wrap = marks[0] + 1440 - marks[-1]
    return min(best, wrap)`,
      steps: [
        {
          title: "1440 slots, one per minute",
          body:
            "Instead of comparing times, reserve a slot for every minute of the day: a boolean array of length 1440, all `False`.\n\nNothing is marked yet, so every slot is empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "slots", value: "1440" }, { name: "marked", value: "0" }] },
            { kind: "hash", label: "marked minutes", entries: [], emptyHint: "no minute marked yet" },
          ],
        },
        {
          title: "23:59 is minute 1439",
          body:
            "Parse the first time: `23 * 60 + 59 = 1439`. This minute is about to be marked in its slot.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "HH:MM → minutes", left: "23 × 60", op: "+", right: "59", result: "1439" },
            { kind: "hash", label: "marked minutes", entries: [], emptyHint: "1439 not marked yet" },
          ],
        },
        {
          title: "Mark 1439, then 0",
          body:
            "Set `slots[1439] = True` for 23:59 and `slots[0] = True` for 00:00.\n\nBefore marking, the code checks `if slots[m]`. If a slot is already taken, two time points are identical and the answer is immediately **0** - here 1439 ≠ 0, so both marks are new.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "marked minutes",
              entries: [
                { key: "0", value: "taken", state: "new" },
                { key: "1439", value: "taken", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "marked", value: "2" }] },
          ],
        },
        {
          title: "Collect the marks: [0, 1439]",
          body:
            "A single sweep over the 1440 slots gathers every marked minute in ascending order: `[0, 1439]`.\n\nFrom here on the problem is identical to the sorted approach - the marks are the sorted minutes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "marks",
              values: [0, 1439],
              indexLabels: ["00:00", "23:59"],
              states: { 0: "visited", 1: "visited" },
            },
          ],
        },
        {
          title: "Forward gap: 1439 − 0 = 1439",
          body: "Between consecutive marks, the distance is `1439 - 0 = 1439` minutes.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "marks",
              values: [0, 1439],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "1439 − 0", tone: "amber" }],
            },
            { kind: "calc", left: "1439", op: "−", right: "0", result: "1439" },
          ],
        },
        {
          title: "best = min(1440, 1439) = 1439",
          body: "The running minimum becomes 1439.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gap", value: "1439" },
                { name: "best", value: "1439", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Wrap: 0 + 1440 − 1439 = 1",
          body:
            "The scan visits marks in order, so the gap from the last mark back to the first across midnight is never seen - compute it explicitly: `0 + 1440 - 1439 = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "marks",
              values: [0, 1439],
              states: { 0: "active", 1: "active" },
              connectors: [{ from: 1, to: 0, label: "wrap: 1 min", tone: "mint" }],
              indexLabels: ["00:00", "23:59"],
            },
            { kind: "calc", label: "0 + 1440", left: "0", op: "+", right: "1440", result: "1440" },
            { kind: "calc", label: "minus last", left: "1440", op: "−", right: "1439", result: "1" },
          ],
        },
        {
          title: "min(1439, 1) = 1 → return",
          body:
            "The answer is **1** minute.\n\nThe marking pass is O(n) and the sweep is a fixed 1440 steps - linear overall, using a constant-size array instead of sorting. That is why it can beat O(n log n) when the list is huge.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "1439" },
                { name: "wrap", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n + 1440) time · O(1440) space" },
          ],
        },
      ],
    },
  ],
};
