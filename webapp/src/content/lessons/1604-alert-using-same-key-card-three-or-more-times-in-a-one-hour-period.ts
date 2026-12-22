import type { Lesson } from "../../lib/types";

export const keyCardAlert: Lesson = {
  question: 1604,
  statement:
    "You are given two string arrays `keyName` and `keyTime` of equal length: person `keyName[i]` used a key-card at `keyTime[i]`, written as `HH:MM`. A person is flagged when they used the card three or more times within any one-hour period. Return the flagged names sorted alphabetically.",
  example: {
    input:
      'keyName = ["daniel","daniel","daniel","luis","luis","luis","luis"], keyTime = ["10:00","10:40","11:00","09:00","11:00","13:00","15:00"]',
    output: '["daniel"]',
    explanation:
      "daniel used the card at 10:00, 10:40 and 11:00 - three uses inside 60 minutes. luis never has three uses within one hour.",
  },
  tags: ["Array", "Hash Table", "String", "Sorting"],
  approaches: [
    {
      id: "every-start",
      name: "Try every start",
      tagline: "Treat each use as the start of an hour-long window and count what falls inside.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "by_name = group times per person (minutes)",
        "for name, times in by_name:",
        "    for start in times:",
        "        count = uses t with start <= t <= start + 60",
        "        if count >= 3:",
        "            flag name and break",
        "return sorted(flagged)",
      ],
      code: `def alert_names(keyName, keyTime):
    by_name = {}
    for name, t in zip(keyName, keyTime):
        hh, mm = map(int, t.split(":"))
        by_name.setdefault(name, []).append(hh * 60 + mm)
    flagged = []
    for name, times in by_name.items():
        for start in times:
            count = sum(1 for t in times if start <= t <= start + 60)
            if count >= 3:
                flagged.append(name)
                break
    return sorted(flagged)`,
      steps: [
        {
          title: "Clock strings become minutes",
          body:
            "`10:00` is awkward to compare, so each `HH:MM` is parsed into one number: `hh * 60 + mm`. `10:00` becomes 600, `10:40` becomes 640, `11:00` becomes 660.\n\nEvery use is appended to its person's list. Now \"within one hour\" is just \"difference ≤ 60\".",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "by_name (minutes)",
              entries: [
                { key: "daniel", value: "[600, 640, 660]", state: "new" },
                { key: "luis", value: "[540, 660, 780, 900]", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "people", value: "2" },
                { name: "uses", value: "7" },
              ],
            },
          ],
        },
        {
          title: "daniel: try 10:00 as start",
          body:
            "The brute-force idea: any use could be the **start** of the hour-long window. Take `start = 600` (10:00); the window is `[600, 660]`.\n\nNothing is decided yet - we only fix the range we are about to count in.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
              caption: "window = [start, start + 60] = [600, 660]",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "600" },
                { name: "window", value: "600..660" },
              ],
            },
          ],
        },
        {
          title: "Count uses inside: 3",
          body:
            "Check each of daniel's uses against `600 ≤ t ≤ 660`: 600 is in, 640 is in, 660 is in too - the edge counts because the comparison is `≤`.\n\nAll three cells are inside the window, so `count = 3`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "span of the window",
              left: "660",
              op: "−",
              right: "600",
              result: "60",
              verdict: "match",
              verdictText: "60 ≤ 60 · 11:00 still inside",
            },
            { kind: "vars", items: [{ name: "count", value: "3" }] },
          ],
        },
        {
          title: "3 ≥ 3 → flag daniel",
          body:
            "`count = 3` reaches the threshold, so daniel is appended to `flagged` and the inner loop breaks - daniel's other starts do not need to be tried.\n\nThe three cells turn solid green to show they were the winning window.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "by_name",
              entries: [
                { key: "daniel", value: "[600, 640, 660]", state: "found" },
                { key: "luis", value: "[540, 660, 780, 900]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "flagged", value: '["daniel"]' }] },
          ],
        },
        {
          title: "luis: window at 09:00 counts 1",
          body:
            "Now luis: `start = 540` (09:00), window `[540, 600]`. Only 540 is inside - 660 is 120 minutes later.\n\n`count = 1`, so nothing is flagged and the next start is tried.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "luis (minutes)",
              values: [540, 660, 780, 900],
              indexLabels: ["09:00", "11:00", "13:00", "15:00"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "next use after the start",
              left: "660",
              op: "−",
              right: "540",
              result: "120",
              verdict: "too-big",
              verdictText: "120 > 60 · 11:00 is outside",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Every later start also counts 1",
          body:
            "Start at 660: `[660, 720]` holds only 660. Start at 780: only 780. Start at 900: only 900. luis's uses are two hours apart, so no window ever holds more than one.\n\nNo start reaches 3 - luis is never flagged.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "luis (minutes)",
              values: [540, 660, 780, 900],
              indexLabels: ["09:00", "11:00", "13:00", "15:00"],
              states: { 0: "out", 1: "compare", 2: "muted", 3: "muted" },
              pointers: [{ name: "start", index: 1 }],
              window: { from: 1, to: 1 },
              caption: "each remaining window holds exactly one use",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "max count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return the flagged names",
          body:
            "Both people were fully checked: daniel hit three uses in an hour, luis did not. The result is sorted alphabetically: `[\"daniel\"]`.\n\nThe cost: every start re-counts every use, which is O(k²) per person in the worst case.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "by_name",
              entries: [
                { key: "daniel", value: "[600, 640, 660]", state: "found" },
                { key: "luis", value: "[540, 660, 780, 900]", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: '["daniel"]', sub: "the only name with 3 uses in an hour" },
          ],
        },
      ],
    },
    {
      id: "sort-triples",
      name: "Sort + consecutive triples",
      tagline: "After sorting, it is enough to check every three consecutive uses.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "by_name = group times per person (minutes)",
        "for name, times in by_name:",
        "    times.sort()",
        "    for i in range(len(times) - 2):",
        "        if times[i+2] - times[i] <= 60:",
        "            flag name and break",
        "return sorted(flagged)",
      ],
      code: `def alert_names(keyName, keyTime):
    by_name = {}
    for name, t in zip(keyName, keyTime):
        hh, mm = map(int, t.split(":"))
        by_name.setdefault(name, []).append(hh * 60 + mm)
    flagged = []
    for name, times in by_name.items():
        times.sort()
        for i in range(len(times) - 2):
            if times[i + 2] - times[i] <= 60:
                flagged.append(name)
                break
    return sorted(flagged)`,
      steps: [
        {
          title: "Sort so close times touch",
          body:
            "After sorting, the closest uses sit next to each other. If **any** three uses fit in an hour, then the tightest three in that group are consecutive in sorted order - shrinking the window can only decrease its span.\n\nSo we only need to test `times[i + 2] - times[i]` for each `i`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "by_name, sorted",
              entries: [
                { key: "daniel", value: "[600, 640, 660]", state: "active" },
                { key: "luis", value: "[540, 660, 780, 900]", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
            },
            { kind: "vars", items: [{ name: "triples to check", value: "len(times) − 2" }] },
          ],
        },
        {
          title: "daniel: first triple, 660 − 600",
          body:
            "`i = 0` covers the uses 600, 640 and 660. Before deciding anything, compute the span of the widest pair: `660 - 600 = 60`.\n\nThe two ends are connected by the arc - the middle value never needs to be checked separately.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "i = 0", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "660",
              op: "−",
              right: "600",
              result: "60",
              verdict: "match",
              verdictText: "60 ≤ 60 · three uses fit",
            },
          ],
        },
        {
          title: "Fits → flag daniel",
          body:
            "60 is within the hour, so daniel is flagged and we break out of the triple loop. No other triple for daniel can change the verdict.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "60 min", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "flagged",
              entries: [{ key: "daniel", value: "3 uses in 60 min", state: "found" }],
            },
          ],
        },
        {
          title: "luis: first triple spans 240",
          body:
            "For luis, `i = 0` covers 540, 660 and 780: `780 - 540 = 240` minutes, far more than an hour.\n\n240 > 60, so this triple fails and `i` advances.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "luis (minutes)",
              values: [540, 660, 780, 900],
              indexLabels: ["09:00", "11:00", "13:00", "15:00"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "muted" },
              connectors: [{ from: 0, to: 2, label: "i = 0", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "780",
              op: "−",
              right: "540",
              result: "240",
              verdict: "too-big",
              verdictText: "240 > 60 · not an hour",
            },
          ],
        },
        {
          title: "luis: next triple spans 240 too",
          body:
            "`i = 1` covers 660, 780 and 900: `900 - 660 = 240`. Also too wide.\n\n`range(4 - 2)` gives `i = 0, 1` only, so luis is done - no flag for him.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "luis (minutes)",
              values: [540, 660, 780, 900],
              indexLabels: ["09:00", "11:00", "13:00", "15:00"],
              states: { 0: "out", 1: "compare", 2: "compare", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "i = 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "900",
              op: "−",
              right: "660",
              result: "240",
              verdict: "too-big",
              verdictText: "240 > 60 · not an hour",
            },
          ],
        },
        {
          title: "Return the flagged names",
          body:
            "Only daniel survived the triple check. Sorting the names alphabetically gives `[\"daniel\"]`.\n\nSorting costs O(k log k) per person, and the triple scan is linear afterwards.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "flagged",
              entries: [
                { key: "daniel", value: "3 uses in 60 min", state: "found" },
                { key: "luis", value: "no 3-in-60", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: '["daniel"]', sub: "sorted alphabetically" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sort + sliding window",
      tagline: "Keep a window of at most one hour and grow it one use at a time.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "by_name = group times per person (minutes)",
        "for name, times in by_name:",
        "    times.sort()",
        "    left = 0",
        "    for right in range(len(times)):",
        "        while times[right] - times[left] > 60:",
        "            left += 1",
        "        if right - left + 1 >= 3:",
        "            flag name and break",
        "return sorted(flagged)",
      ],
      code: `def alert_names(keyName, keyTime):
    by_name = {}
    for name, t in zip(keyName, keyTime):
        hh, mm = map(int, t.split(":"))
        by_name.setdefault(name, []).append(hh * 60 + mm)
    flagged = []
    for name, times in by_name.items():
        times.sort()
        left = 0
        for right, t in enumerate(times):
            while t - times[left] > 60:
                left += 1
            if right - left + 1 >= 3:
                flagged.append(name)
                break
    return sorted(flagged)`,
      steps: [
        {
          title: "Group and sort the uses",
          body:
            "Same preparation as before: convert `HH:MM` to minutes and sort each person's list. Sorted input is what lets a window grow and shrink monotonically.\n\n`left` will mark the oldest use still allowed in the window; `right` walks forward.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "by_name, sorted",
              entries: [
                { key: "daniel", value: "[600, 640, 660]", state: "active" },
                { key: "luis", value: "[540, 660, 780, 900]", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
            },
          ],
        },
        {
          title: "right = 1: 640 − 600 = 40",
          body:
            "Start with `left = 0`. When `right` reaches 1, the while check is `640 - 600 = 40`.\n\n40 is not greater than 60, so nothing shrinks - the window `[0..1]` has size 2.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "640",
              op: "−",
              right: "600",
              result: "40",
              verdict: "match",
              verdictText: "40 ≤ 60 · no shrink",
            },
            { kind: "vars", items: [{ name: "window size", value: "2" }] },
          ],
        },
        {
          title: "right = 2: 660 − 600 = 60",
          body:
            "At `right = 2` the check is `660 - 600 = 60`. The condition is strict - `while ... > 60` - so exactly 60 keeps the window intact.\n\nNow `right - left + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "660",
              op: "−",
              right: "600",
              result: "60",
              verdict: "match",
              verdictText: "60 ≤ 60 · still legal",
            },
            { kind: "vars", items: [{ name: "window size", value: "3" }] },
          ],
        },
        {
          title: "Size ≥ 3 → flag daniel",
          body:
            "Three uses inside the hour: daniel is flagged and the loop breaks.\n\nNotice the window never needed to look at pairs - it just tracks how many sorted uses fit in 60 minutes.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "daniel (minutes)",
              values: [600, 640, 660],
              indexLabels: ["10:00", "10:40", "11:00"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "flagged",
              entries: [{ key: "daniel", value: "3 uses in 60 min", state: "found" }],
            },
          ],
        },
        {
          title: "luis: right = 1, 660 − 540 = 120",
          body:
            "For luis, `left` starts at 0 again. At `right = 1` the check is `660 - 540 = 120`.\n\n120 > 60, so the window is too wide and must shrink.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "luis (minutes)",
              values: [540, 660, 780, 900],
              indexLabels: ["09:00", "11:00", "13:00", "15:00"],
              states: { 0: "compare", 1: "compare", 2: "muted", 3: "muted" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "660",
              op: "−",
              right: "540",
              result: "120",
              verdict: "too-big",
              verdictText: "120 > 60 · shrink",
            },
          ],
        },
        {
          title: "Drop 540: left = 1",
          body:
            "The while loop advances `left` until the difference is at most 60: `660 - 660 = 0` stops it immediately.\n\n540 leaves the window forever - it is too old to ever be part of a valid hour again.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "luis (minutes)",
              values: [540, 660, 780, 900],
              indexLabels: ["09:00", "11:00", "13:00", "15:00"],
              states: { 0: "out", 1: "compare", 2: "muted", 3: "muted" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "window size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "The rest repeats: 120 every time",
          body:
            "At `right = 2` the check is `780 - 660 = 120` → drop 660. At `right = 3` it is `900 - 780 = 120` → drop 780. `left` chases `right` forever and the window never holds more than one use.\n\nluis is never flagged.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "luis (minutes)",
              values: [540, 660, 780, 900],
              indexLabels: ["09:00", "11:00", "13:00", "15:00"],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
            {
              kind: "calc",
              left: "780",
              op: "−",
              right: "660",
              result: "120",
              verdict: "too-big",
              verdictText: "> 60 → left = 2",
            },
            {
              kind: "calc",
              left: "900",
              op: "−",
              right: "780",
              result: "120",
              verdict: "too-big",
              verdictText: "> 60 → left = 3",
            },
          ],
        },
        {
          title: "Return the flagged names",
          body:
            "The final list is `[\"daniel\"]`. Sorting dominates: O(n log n) time, O(n) space for the grouped times.\n\nCompared with re-counting every start, `left` never moves backwards - each use enters and leaves the window at most once.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "flagged",
              entries: [
                { key: "daniel", value: "3 uses in 60 min", state: "found" },
                { key: "luis", value: "no 3-in-60", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: '["daniel"]', sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
