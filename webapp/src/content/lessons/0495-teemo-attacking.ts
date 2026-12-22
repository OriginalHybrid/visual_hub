import type { Lesson } from "../../lib/types";

export const teemoAttacking: Lesson = {
  question: 495,
  statement:
    "Teemo attacks Ashe with poison: an attack at second `t` poisons her for `duration` seconds, covering the inclusive interval `[t, t + duration - 1]`. A new attack before the poison wears off resets the timer. Given the non-decreasing attack times `timeSeries`, return the total number of seconds Ashe is poisoned.",
  example: {
    input: "timeSeries = [1, 4], duration = 2",
    output: "4",
    explanation: "The poison runs during [1, 2] and [4, 5] - the two intervals do not overlap, so 2 + 2 = 4.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "simulate-seconds",
      name: "Simulate every second",
      tagline: "Mark each poisoned second in a set - overlaps collapse on their own.",
      time: "O(n × duration)",
      space: "O(n × duration)",
      pseudocode: [
        "poisoned = set()",
        "for t in timeSeries:",
        "    for s in range(t, t + duration):",
        "        poisoned.add(s)",
        "return len(poisoned)",
      ],
      code: `def find_poisoned_duration(time_series, duration):
    poisoned = set()
    for t in time_series:
        for s in range(t, t + duration):
            poisoned.add(s)
    return len(poisoned)`,
      steps: [
        {
          title: "First attack: t = 1",
          body:
            "An attack at `t` poisons the seconds `t, t+1, ..., t+duration-1`. Before marking anything, compute the end of the interval: `1 + 2 = 3` - exclusive, so the poisoned seconds are 1 and 2.\n\nThe outer loop has just picked the first attack time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "active" },
              pointers: [{ name: "t", index: 0 }],
            },
            {
              kind: "calc",
              label: "end = t + duration",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdictText: "exclusive end → covers 1, 2",
            },
          ],
        },
        {
          title: "Mark seconds 1 and 2",
          body:
            "The inner loop inserts every second of the interval into the set: `poisoned = {1, 2}`. A set, not a list, because an overlapping attack may poison the same second twice - and it must still count once.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "visited" },
              pointers: [{ name: "t", index: 0 }],
            },
            {
              kind: "hash",
              label: "poisoned",
              entries: [
                { key: "1", value: "✓", state: "new" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second attack: t = 4",
          body:
            "Move to the next attack and again compute its interval first: `4 + 2 = 6`, exclusive → seconds 4 and 5.\n\nNote that 4 is already past the previous end (3), so the two intervals do not touch.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "t", index: 1 }],
            },
            {
              kind: "calc",
              label: "end = t + duration",
              left: "4",
              op: "+",
              right: "2",
              result: "6",
              verdictText: "covers 4, 5",
            },
          ],
        },
        {
          title: "Mark 4 and 5 - all new",
          body:
            "Neither 4 nor 5 is in the set yet, so it grows to `{1, 2, 4, 5}`. Had the second attack landed at 2, the poisoned second 2 would already be in the set - the overlap collapses silently. That is the brute-force charm and its cost.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "t", index: 1 }],
            },
            {
              kind: "hash",
              label: "poisoned",
              entries: [
                { key: "1", value: "✓", state: "muted" },
                { key: "2", value: "✓", state: "muted" },
                { key: "4", value: "✓", state: "new" },
                { key: "5", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count: len = 4",
          body:
            "The set holds exactly the seconds Ashe spent poisoned: 1, 2, 4 and 5, so the answer is 4.\n\nCorrect - but we did `duration` insertions per attack. With long durations and many attacks most of that work is redundant.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "poisoned",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "4 distinct poisoned seconds" },
          ],
        },
      ],
    },
    {
      id: "merge-intervals",
      name: "Merge the intervals",
      tagline: "Treat each attack as [t, t + duration) and merge overlapping intervals before summing.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "start, end = timeSeries[0], timeSeries[0] + duration",
        "for t in timeSeries[1:]:",
        "    if t >= end:                # gap: close the interval",
        "        total += end - start",
        "        start, end = t, t + duration",
        "    else:                       # overlap: extend it",
        "        end = t + duration",
        "total += end - start            # last interval",
        "return total",
      ],
      code: `def find_poisoned_duration(time_series, duration):
    total = 0
    start, end = time_series[0], time_series[0] + duration
    for t in time_series[1:]:
        if t >= end:
            total += end - start
            start, end = t, t + duration
        else:
            end = t + duration
    total += end - start
    return total`,
      steps: [
        {
          title: "Open the first interval",
          body:
            "Think of each attack as the half-open interval `[t, t + duration)`: poisoned from `t` up to, but not including, `t + duration`. The first attack at 1 gives `[1, 3)` - compute `1 + 2 = 3`.\n\n`start` and `end` always describe the interval we are currently building.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "end", value: "3" },
                { name: "total", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdictText: "[1, 3) covers seconds 1 and 2" },
          ],
        },
        {
          title: "Next attack: compare 4 with end = 3",
          body:
            "Before deciding anything, compute the distance from the open interval to the new attack: `4 - 3 = 1` second of gap. The condition `t >= end` is `4 >= 3` → True, so this interval cannot grow any further.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "start", index: 0 },
                { name: "t", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "gap", left: "4", op: "−", right: "3", result: "1" },
            { kind: "calc", label: "t >= end", left: "4", op: "≥", right: "3", result: "True", verdictText: "disjoint → close" },
          ],
        },
        {
          title: "Close it: 3 − 1 = 2",
          body:
            "The gap means the first poison interval is complete. Add its length to the running total: `end - start = 3 - 1 = 2`, so `total = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "What if they overlapped?",
            text: "If the second attack were at 2, the check would be 2 >= 3 → False, the else branch would run end = 2 + 2 = 4, and [1, 4) would cover both attacks - the final answer would be 3, not 4.",
          },
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "t", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "end − start", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Start [4, 6)",
          body:
            "The second attack opens a fresh interval: `start, end = 4, 4 + 2 = 6`. The old interval now lives only inside `total`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "4", state: "new" },
                { name: "end", value: "6", state: "new" },
                { name: "total", value: "2" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "Loop over: add [4, 6)",
          body:
            "No more attacks, but the last interval is still open. Add it too: `6 - 4 = 2`, giving `total = 2 + 2 = 4`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "end − start", left: "6", op: "−", right: "4", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The union of [1, 3) and [4, 6) is 2 + 2 = 4 seconds. Every attack is visited once and only two numbers are kept - O(n) time, O(1) space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "merged poison seconds" },
          ],
        },
      ],
    },
    {
      id: "overlap-min",
      name: "Overlap min",
      tagline: "Assume every attack poisons fully, then subtract the overlap with the previous attack.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = duration * len(timeSeries)   # every attack counts fully",
        "for i in 1 .. n-1:",
        "    gap = timeSeries[i] - timeSeries[i-1]",
        "    overlap = max(0, duration - gap)",
        "    total -= overlap",
        "return total",
      ],
      code: `def find_poisoned_duration(time_series, duration):
    total = duration * len(time_series)
    for i in range(1, len(time_series)):
        gap = time_series[i] - time_series[i - 1]
        overlap = max(0, duration - gap)
        total -= overlap
    return total`,
      steps: [
        {
          title: "Start with the upper bound",
          body:
            "Assume each attack poisons a full `duration` seconds and nothing overlaps: `2 × 2 = 4`. Any overlap was counted twice, so we subtract it attack by attack.\n\nThere are 2 attacks, each worth 2 seconds.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "duration × attacks", left: "2", op: "×", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "Gap to the previous attack",
          body:
            "For the second attack, compute how far it is from the first: `4 - 1 = 3` seconds. The poison from attack 1 would have ended after only 2 of them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "gap", tone: "amber" }],
            },
            { kind: "calc", label: "gap", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Overlap = max(0, 2 − 3) = 0",
          body:
            "The double-counted part is `duration - gap`, floored at 0: first `2 - 3 = -1`, then `max(0, -1) = 0`. A gap longer than the duration means the intervals are disjoint - nothing to subtract.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "duration − gap",
              left: "2",
              op: "−",
              right: "3",
              result: "−1",
            },
            {
              kind: "calc",
              label: "overlap = max(0, duration − gap)",
              left: "overlap",
              op: "=",
              right: "max(0, −1)",
              result: "0",
              verdictText: "no overlap",
            },
          ],
        },
        {
          title: "Subtract: total stays 4",
          body:
            "`total -= 0` leaves 4. If the second attack had come at 2 instead, the gap would be 1, the overlap `2 - 1 = 1`, and total would fall to 3 - exactly the merged length.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "total − overlap", left: "4", op: "−", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "One pass over the attacks with O(1) extra space: for every neighbouring pair we subtracted only the seconds that were counted twice. Here 4 - 0 = 4.\n\nThe same idea reads additively as `total = duration + Σ min(duration, gap)` - count the first attack fully, then only the new seconds each later attack adds.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "timeSeries",
              values: [1, 4],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
