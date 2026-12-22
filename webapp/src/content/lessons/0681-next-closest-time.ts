import type { Lesson } from "../../lib/types";

export const nextClosestTime: Lesson = {
  question: 681,
  statement:
    "Given a time in `\"HH:MM\"` format, return the next closest time by reusing only the digits that already appear in it. There is no limit on how many times a digit may be reused. If no later time today can be built, wrap around to the smallest valid time tomorrow.",
  example: {
    input: 'time = "19:34"',
    output: '"19:39"',
    explanation: 'The available digits are 1, 9, 3 and 4. "19:39" is the smallest valid time strictly after "19:34".',
  },
  tags: ["String", "Enumeration"],
  approaches: [
    {
      id: "all-combinations",
      name: "Try every combination",
      tagline: "Four nested loops build every string, keep the real clock times, sort, then take the first one after now.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "digits = sorted(set of digits in time)",
        "candidates = []",
        "for h1, h2, m1, m2 in digits × digits × digits × digits:",
        "    t = h1h2:m1m2",
        "    if hour < 24 and minute < 60: candidates.append(t)",
        "candidates.sort()",
        "for t in candidates:",
        "    if t > time: return t",
        "return candidates[0]    # wrap to the smallest time",
      ],
      code: `def next_closest_time(time):
    digits = sorted(set(time) - {":"})
    candidates = []
    for h1 in digits:
        for h2 in digits:
            for m1 in digits:
                for m2 in digits:
                    t = h1 + h2 + ":" + m1 + m2
                    if int(h1 + h2) < 24 and int(m1 + m2) < 60:
                        candidates.append(t)
    candidates.sort()
    for t in candidates:
        if t > time:
            return t
    return candidates[0]`,
      steps: [
        {
          title: "Collect the four digits",
          body:
            'The answer may only use digits already on the clock. `set("19:34")` minus the colon gives `{1, 3, 4, 9}` - four choices for each of the four positions, so 4⁴ = **256** strings will be tried.\n\nSorted, the menu is 1, 3, 4, 9.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "time",
              chars: true,
              values: ["1", "9", "3", "4"],
              indexLabels: ["h1", "h2", "m1", "m2"],
            },
            {
              kind: "hash",
              label: "digits",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "9", value: "✓" },
              ],
            },
            { kind: "calc", label: "combinations", left: "4", op: "^", right: "4", result: "256" },
          ],
        },
        {
          title: "Keep only real clock times",
          body:
            'A combination is a real time only if the hour is below 24 and the minute below 60. `39:14` fails on the hour, `19:91` fails on the minute, `19:34` survives.\n\nWith these digits only hours 11, 13, 14, 19 are legal and 12 minutes are legal, leaving 4 × 12 = **48** candidates.',
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "filter",
              entries: [
                { key: "39:14", value: "hour 39 ≥ 24", state: "muted" },
                { key: "19:91", value: "minute 91 ≥ 60", state: "muted" },
                { key: "19:34", value: "kept", state: "found" },
              ],
            },
            { kind: "calc", label: "valid times", left: "4", op: "×", right: "12", result: "48" },
          ],
        },
        {
          title: "Sort the candidates",
          body:
            "Sorting puts every time in clock order. Around the input the list reads `19:31, 19:33, 19:34, 19:39, 19:41` - note that `19:34` itself is present.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates (middle of the sorted list)",
              values: ["19:31", "19:33", "19:34", "19:39", "19:41"],
              states: { 2: "visited" },
              caption: "48 times in total",
            },
          ],
        },
        {
          title: 'Compare "19:34" > "19:34"',
          body:
            'Scan from the start and compare each candidate with the input. Fixed-width `HH:MM` strings compare in clock order, and `"19:34" > "19:34"` is **False** - equal is not *after* - so skip it.\n\nThe next candidate is `19:39`.',
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["19:31", "19:33", "19:34", "19:39", "19:41"],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "t", index: 2 }],
            },
            {
              kind: "calc",
              left: "19:34",
              op: ">",
              right: "19:34",
              result: "False",
              verdictText: "not after - skip",
            },
          ],
        },
        {
          title: 'Accept "19:39"',
          body:
            '`"19:39" > "19:34"` is **True**, so this is the first candidate strictly after the input: return it.\n\nHad no candidate been greater, the loop would end and return `candidates[0]` - the wrap case, e.g. `"23:59"` → `"22:22"`.',
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["19:31", "19:33", "19:34", "19:39", "19:41"],
              states: { 2: "out", 3: "found" },
              pointers: [{ name: "t", index: 3 }],
            },
            {
              kind: "calc",
              left: "19:39",
              op: ">",
              right: "19:34",
              result: "True",
              verdict: "match",
              verdictText: "first time after 19:34",
            },
            { kind: "answer", label: "return", value: "19:39", sub: "smallest valid time after 19:34" },
          ],
        },
      ],
    },
    {
      id: "minute-scan",
      name: "Minute-by-minute scan",
      tagline: "Walk the clock one minute at a time and stop at the first time whose digits are all allowed.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "allowed = set of characters in time",
        "curr = hours × 60 + minutes",
        "for i from curr + 1 to curr + 1440:      # at most one full day",
        "    t = i mod 1440",
        "    cand = format t as HH:MM",
        "    if every character of cand is in allowed:",
        "        return cand",
      ],
      code: `def next_closest_time(time):
    allowed = set(time)
    h, m = int(time[:2]), int(time[3:])
    curr = h * 60 + m
    for i in range(curr + 1, curr + 1441):
        t = i % 1440
        hh, mm = t // 60, t % 60
        cand = "%02d:%02d" % (hh, mm)
        if set(cand) <= allowed:
            return cand`,
      steps: [
        {
          title: "Allowed characters",
          body:
            "Take the set of characters in the input: `{1, 9, 3, 4, :}`. A candidate is valid when every character it contains is in this set - the colon is always there, so only the digits really matter.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "time",
              chars: true,
              values: ["1", "9", ":", "3", "4"],
              states: { 2: "muted" },
              caption: "the colon keeps its position",
            },
            {
              kind: "hash",
              label: "allowed",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "9", value: "✓" },
                { key: ":", value: "fixed", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Convert 19:34 to minutes",
          body:
            "`h = 19` and `m = 34`, so the current time is `19 × 60 + 34` minutes. First 19 × 60 = 1140, then 1140 + 34 = 1174.\n\nCounting in minutes makes \"one minute later\" just `+ 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "19", op: "×", right: "60", result: "1140" },
            { kind: "calc", left: "1140", op: "+", right: "34", result: "1174" },
            { kind: "vars", items: [{ name: "curr", value: "1174" }] },
          ],
        },
        {
          title: "i = 1175 → candidate 19:35",
          body:
            "The loop starts at `curr + 1`. Take `i = 1175`: `t = 1175 % 1440 = 1175` (still today), then split it - `1175 // 60 = 19` hours and `1175 % 60 = 35` minutes - and format it as `19:35`.\n\nThis step only computes the candidate; the digit check comes next.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "hh", left: "1175", op: "//", right: "60", result: "19" },
            { kind: "calc", label: "mm", left: "1175", op: "%", right: "60", result: "35" },
            {
              kind: "vars",
              items: [
                { name: "t", value: "1175" },
                { name: "cand", value: "19:35", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Check 19:35: 5 is not allowed",
          body:
            '`set("19:35") = {1, 9, 3, 5}`. Compare it with the allowed set: 1, 9 and 3 are fine, but **5** never appears in `19:34`.\n\nThe subset test `{1,9,3,5} <= allowed` is False, so skip this minute.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["1", "9", "3", "5"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
            },
            {
              kind: "hash",
              label: "set(cand)",
              entries: [
                { key: "1", value: "allowed", state: "found" },
                { key: "9", value: "allowed", state: "found" },
                { key: "3", value: "allowed", state: "found" },
                { key: "5", value: "missing", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "subset", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "1176-1178 also rejected",
          body:
            "The next minutes give `19:36`, `19:37`, `19:38`. Each introduces a digit - 6, 7, 8 - that is not on the clock, so all three fail the same test.\n\nWe keep walking one minute at a time.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "rejected",
              entries: [
                { key: "19:36", value: "6 ∉ allowed", state: "muted" },
                { key: "19:37", value: "7 ∉ allowed", state: "muted" },
                { key: "19:38", value: "8 ∉ allowed", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "1176 → 1178" }] },
          ],
        },
        {
          title: "i = 1179 → candidate 19:39",
          body:
            "`1179 // 60 = 19` and `1179 % 60 = 39`, so the next candidate is `19:39`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "hh", left: "1179", op: "//", right: "60", result: "19" },
            { kind: "calc", label: "mm", left: "1179", op: "%", right: "60", result: "39" },
            { kind: "vars", items: [{ name: "cand", value: "19:39", state: "active" }] },
          ],
        },
        {
          title: "All digits allowed → return",
          body:
            '`set("19:39") = {1, 9, 3}` - every digit is allowed, so the subset test is True and the loop returns `19:39`.\n\nAt worst the loop runs a full day (1440 minutes) and lands back on the original time, which is always valid, so it always terminates.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["1", "9", "3", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "hash",
              label: "allowed",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "unused" },
                { key: "9", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "19:39", sub: "4 minutes after 19:34" },
          ],
        },
      ],
    },
  ],
};
