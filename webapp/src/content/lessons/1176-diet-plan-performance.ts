import type { Lesson } from "../../lib/types";

export const dietPlanPerformance: Lesson = {
  question: 1176,
  statement:
    "On day `i` the dieter eats `calories[i]`. For every consecutive block of `k` days, sum the calories: below `lower` costs 1 point, above `upper` earns 1 point, and anything in between is neutral. Return the total points after all blocks.",
  example: {
    input: "calories = [1,2,3,4,5], k = 1, lower = 3, upper = 3",
    output: "0",
    explanation:
      "The window sums are 1, 2, 3, 4, 5: 1 and 2 are below 3 (−1 each), 3 is neutral, 4 and 5 are above 3 (+1 each): −1 −1 +0 +1 +1 = 0.",
  },
  tags: ["Array", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "re-sum-every-window",
      name: "Re-sum every window",
      tagline: "For each k-day block add its calories from scratch, then score it.",
      time: "O(n · k)",
      space: "O(1)",
      pseudocode: [
        "points = 0",
        "for i in 0..n-k:",
        "    total = sum(calories[i..i+k-1])",
        "    if total < lower: points -= 1",
        "    elif total > upper: points += 1",
        "return points",
      ],
      code: `def diet_plan_performance(calories, k, lower, upper):
    points = 0
    for i in range(len(calories) - k + 1):
        total = 0
        for j in range(i, i + k):
            total += calories[j]
        if total < lower:
            points -= 1
        elif total > upper:
            points += 1
    return points`,
      steps: [
        {
          title: "Five windows to score",
          body:
            "With 5 days and `k = 1` every window is a single day - easy to follow by hand - but the code works for any k. There are `n − k + 1 = 5` windows, starting at 0, 1, 2, 3, 4.\n\nEach window is summed and then scored: below `lower` = −1, above `upper` = +1, in between = 0. `points` starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "calories", values: [1, 2, 3, 4, 5], window: { from: 0, to: 0 } },
            {
              kind: "vars",
              items: [
                { name: "points", value: "0" },
                { name: "windows", value: "5" },
                { name: "lower", value: "3" },
                { name: "upper", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 0: sum the window",
          body:
            "The inner loop starts `total = 0` and adds every day of the window. For the first window that is just `calories[0] = 1`.\n\nNothing is decided yet - the sum comes first.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calories",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "total += calories[0]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "i = 0: 1 < 3 → −1",
          body:
            "Now compare with the bounds. `1 < lower = 3` is True, so one point is subtracted: `points = 0 − 1 = −1`.\n\nThe `elif` is skipped because the first branch already fired.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdict: "too-small", verdictText: "below lower → −1" },
            { kind: "vars", items: [{ name: "points", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "i = 1, 2: sums 2 and 3",
          body:
            "The next two windows are summed from scratch again: `0 + 2 = 2` and `0 + 3 = 3`.\n\nBoth sums are computed before either is scored.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calories",
              values: [1, 2, 3, 4, 5],
              states: { 1: "active", 2: "visited" },
              caption: "windows [1..1] and [2..2]",
            },
            { kind: "calc", label: "window 1", left: "0", op: "+", right: "2", result: "2" },
            { kind: "calc", label: "window 2", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "i = 1: 2 < 3 → −1 again",
          body: "`2 < 3` is True → `points = −1 − 1 = −2`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "too-small", verdictText: "below lower → −1" },
            { kind: "vars", items: [{ name: "points", value: "−2", state: "active" }] },
          ],
        },
        {
          title: "i = 2: 3 is in range",
          body:
            "`3 < 3` is False and `3 > 3` is False - the sum sits exactly between the bounds, so neither branch fires and `points` stays −2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "3", result: "False", verdictText: "not below lower" },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False", verdictText: "not above upper" },
            { kind: "vars", items: [{ name: "points", value: "−2" }] },
          ],
        },
        {
          title: "i = 3, 4: sums 4 and 5",
          body: "The last two windows: `0 + 4 = 4` and `0 + 5 = 5`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calories",
              values: [1, 2, 3, 4, 5],
              states: { 3: "active", 4: "visited" },
              caption: "windows [3..3] and [4..4]",
            },
            { kind: "calc", label: "window 3", left: "0", op: "+", right: "4", result: "4" },
            { kind: "calc", label: "window 4", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "i = 3: 4 > 3 → +1",
          body: "`4 > upper = 3` is True → `points = −2 + 1 = −1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "above upper → +1" },
            { kind: "vars", items: [{ name: "points", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "i = 4: 5 > 3 → +1",
          body: "`5 > 3` is True as well → `points = −1 + 1 = 0`. All five windows are scored.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "5", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "above upper → +1" },
            { kind: "vars", items: [{ name: "points", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return 0",
          body:
            "Summing each window from scratch costs O(k) per window, O(n·k) overall. With k close to n that is quadratic - the next approaches reuse the overlap instead.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "0", sub: "−1 −1 +0 +1 +1" }],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "Store every running total once, then any k-day block is a single subtraction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for c in calories:",
        "    prefix.append(prefix[-1] + c)",
        "points = 0",
        "for i in 0..n-k:",
        "    total = prefix[i + k] - prefix[i]",
        "    if total < lower: points -= 1",
        "    elif total > upper: points += 1",
        "return points",
      ],
      code: `def diet_plan_performance(calories, k, lower, upper):
    prefix = [0]
    for c in calories:
        prefix.append(prefix[-1] + c)
    points = 0
    for i in range(len(calories) - k + 1):
        total = prefix[i + k] - prefix[i]
        if total < lower:
            points -= 1
        elif total > upper:
            points += 1
    return points`,
      steps: [
        {
          title: "Overlapping windows share data",
          body:
            "Consecutive windows differ by one day, so re-summing repeats almost all the work. A prefix array stores every running total once: `prefix[i]` is the sum of the first `i` calories.\n\nThen any window sum is `prefix[i + k] − prefix[i]` - one subtraction, whatever k is.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "calories", values: [1, 2, 3, 4, 5] },
            {
              kind: "array",
              label: "prefix",
              values: [0],
              indexLabels: [0],
              caption: "prefix[i] = sum of the first i calories",
            },
          ],
        },
        {
          title: "Append every running sum",
          body:
            "Walk the calories and append `prefix[-1] + c`: 0+1=1, 1+2=3, 3+3=6, 6+4=10, then `10 + 5 = 15`.\n\nThe result is `[0, 1, 3, 6, 10, 15]` - one entry longer than calories.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "calories", values: [1, 2, 3, 4, 5] },
            { kind: "array", label: "prefix", values: [0, 1, 3, 6, 10, 15], indexLabels: [0, 1, 2, 3, 4, 5] },
            { kind: "calc", label: "last append", left: "10", op: "+", right: "5", result: "15" },
          ],
        },
        {
          title: "i = 0: prefix[1] − prefix[0]",
          body:
            "The window `[0..0]` is bracketed by prefix entries 0 and 1: `1 − 0 = 1`.\n\nSame sum as the brute force, but read off instead of added up.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "calories", values: [1, 2, 3, 4, 5], window: { from: 0, to: 0 } },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 6, 10, 15],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "window", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "i = 0: 1 < 3 → −1",
          body: "Scoring is unchanged: `1 < 3` → `points = −1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdict: "too-small", verdictText: "below lower → −1" },
            { kind: "vars", items: [{ name: "points", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "i = 1: prefix[2] − prefix[1]",
          body: "`3 − 1 = 2` - the sum of `calories[1..1]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "calories", values: [1, 2, 3, 4, 5], states: { 0: "out" }, window: { from: 1, to: 1 } },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 6, 10, 15],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "compare", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "window", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 1: 2 < 3 → −1",
          body: "`2 < 3` is True → `points = −2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "too-small", verdictText: "below lower → −1" },
            { kind: "vars", items: [{ name: "points", value: "−2", state: "active" }] },
          ],
        },
        {
          title: "i = 2: prefix[3] − prefix[2]",
          body: "`6 − 3 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "calories", values: [1, 2, 3, 4, 5], states: { 0: "out", 1: "out" }, window: { from: 2, to: 2 } },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 6, 10, 15],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "compare", 3: "compare" },
              connectors: [{ from: 2, to: 3, label: "window", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3" },
          ],
        },
        {
          title: "i = 2: 3 is in range",
          body: "Neither `3 < 3` nor `3 > 3` holds, so no points change.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "3", result: "False", verdictText: "not below lower" },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False", verdictText: "not above upper" },
            { kind: "vars", items: [{ name: "points", value: "−2" }] },
          ],
        },
        {
          title: "i = 3, 4: sums 4 and 5",
          body: "`prefix[4] − prefix[3] = 10 − 6 = 4` and `prefix[5] − prefix[4] = 15 − 10 = 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 6, 10, 15],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 3: "compare", 4: "compare", 5: "compare" },
              connectors: [
                { from: 3, to: 4, label: "w3", tone: "amber" },
                { from: 4, to: 5, label: "w4", tone: "amber" },
              ],
            },
            { kind: "calc", label: "window 3", left: "10", op: "−", right: "6", result: "4" },
            { kind: "calc", label: "window 4", left: "15", op: "−", right: "10", result: "5" },
          ],
        },
        {
          title: "Both above 3 → +2",
          body: "`4 > 3` gives +1 and `5 > 3` gives +1, so `points = −2 + 2 = 0`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "above upper → +1" },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "above upper → +1" },
            { kind: "vars", items: [{ name: "points", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return 0",
          body:
            "O(n) to build the prefix and O(1) per window - O(n) total time, at the cost of O(n) extra space. The last approach drops even that.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "0", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Keep one running sum: add the entering day, drop the leaving day, score each window.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(calories[0..k-1])",
        "points = 0",
        "if total < lower: points -= 1",
        "elif total > upper: points += 1",
        "for i in k..n-1:",
        "    total += calories[i] - calories[i - k]",
        "    if total < lower: points -= 1",
        "    elif total > upper: points += 1",
        "return points",
      ],
      code: `def diet_plan_performance(calories, k, lower, upper):
    total = sum(calories[:k])
    points = 0
    if total < lower:
        points -= 1
    elif total > upper:
        points += 1
    for i in range(k, len(calories)):
        total += calories[i] - calories[i - k]
        if total < lower:
            points -= 1
        elif total > upper:
            points += 1
    return points`,
      steps: [
        {
          title: "First window: total = 1",
          body:
            "Keep one running sum instead of storing all prefixes. Seed it with the first k days - here just `calories[0] = 1`.\n\nThe window is `[0..0]` and `points` starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "calories", values: [1, 2, 3, 4, 5], states: { 0: "active" }, window: { from: 0, to: 0 } },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "points", value: "0" }] },
          ],
        },
        {
          title: "Score it: 1 < 3 → −1",
          body: "The first window is scored exactly like every other: `1 < 3` → `points = −1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "3", result: "True", verdict: "too-small", verdictText: "below lower → −1" },
            { kind: "vars", items: [{ name: "points", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "i = 1: += 2 − 1",
          body:
            "Now slide. The entering day is `calories[1] = 2`, the leaving day is `calories[0] = 1`: `total = 1 + (2 − 1) = 2`.\n\nOne add and one subtract replace re-summing the whole window.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "calories", values: [1, 2, 3, 4, 5], states: { 0: "out", 1: "active" }, window: { from: 1, to: 1 } },
            { kind: "calc", label: "total += 2 − 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Score: 2 < 3 → −2",
          body: "`2 < 3` → `points = −2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "too-small", verdictText: "below lower → −1" },
            { kind: "vars", items: [{ name: "points", value: "−2", state: "active" }] },
          ],
        },
        {
          title: "i = 2: += 3 − 2",
          body: "Enter 3, leave 2: `total = 2 + (3 − 2) = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "calories",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "active" },
              window: { from: 2, to: 2 },
            },
            { kind: "calc", label: "total += 3 − 2", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Score: 3 is in range",
          body: "`3 < 3` and `3 > 3` are both False - the window sits exactly on the bounds, so nothing changes.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "3", result: "False", verdictText: "not below lower" },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False", verdictText: "not above upper" },
            { kind: "vars", items: [{ name: "points", value: "−2" }] },
          ],
        },
        {
          title: "i = 3: += 4 − 3",
          body: "Enter 4, leave 3: `total = 3 + (4 − 3) = 4`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "calories",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              window: { from: 3, to: 3 },
            },
            { kind: "calc", label: "total += 4 − 3", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Score: 4 > 3 → −1",
          body: "`4 > 3` → `points = −2 + 1 = −1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "above upper → +1" },
            { kind: "vars", items: [{ name: "points", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "i = 4: += 5 − 4",
          body: "The last slide: `total = 4 + (5 − 4) = 5`. The window has reached the end of the array.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "calories",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
              window: { from: 4, to: 4 },
            },
            { kind: "calc", label: "total += 5 − 4", left: "4", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Score: 5 > 3 → 0",
          body: "`5 > 3` → `points = −1 + 1 = 0`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "5", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "above upper → +1" },
            { kind: "vars", items: [{ name: "points", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return 0",
          body:
            "Each day enters and leaves the window once, so the total work is O(n) with O(1) extra space - the optimal shape for this problem.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "0", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
