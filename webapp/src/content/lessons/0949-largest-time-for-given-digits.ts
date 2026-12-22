import type { Lesson } from "../../lib/types";

export const largestTimeForGivenDigits: Lesson = {
  question: 949,
  statement:
    "Given an array `arr` of 4 digits, return the largest 24-hour time in `HH:MM` format that can be made using each digit exactly once. Hours must be between 00 and 23 and minutes between 00 and 59. If no valid time exists, return an empty string.",
  example: {
    input: "arr = [1, 2, 3, 4]",
    output: '"23:41"',
    explanation:
      "23:41 is the latest valid time: 23 < 24 hours, 41 < 60 minutes, and every digit 1, 2, 3, 4 is used exactly once.",
  },
  tags: ["Array", "String", "Enumeration"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations, keep the max",
      tagline: "Form every one of the 24 orderings, throw away invalid times, and remember the biggest string.",
      time: "O(4!) = O(1)",
      space: "O(1)",
      pseudocode: [
        'best = ""',
        "for (h1, h2, m1, m2) in permutations(arr):",
        "    hours = 10*h1 + h2",
        "    mins = 10*m1 + m2",
        "    if hours < 24 and mins < 60:",
        '        time = "HH:MM"',
        "        best = max(best, time)",
        "return best",
      ],
      code: `import itertools
def largest_time_from_digits(arr):
    best = ""
    for h1, h2, m1, m2 in itertools.permutations(arr):
        hours = 10 * h1 + h2
        mins = 10 * m1 + m2
        if hours < 24 and mins < 60:
            time = f"{hours:02}:{mins:02}"
            if time > best:
                best = time
    return best`,
      steps: [
        {
          title: "24 orderings, one best",
          body:
            "Four digits can be arranged in `4! = 4 × 3 × 2 × 1 = 24` orders. Each order `(h1, h2, m1, m2)` spells a candidate time `h1h2:m1m2`.\n\nThe plan is literal: score all 24 candidates, keep the largest valid one in `best`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "best", value: '""' }, { name: "candidates", value: "24" }] },
          ],
        },
        {
          title: "First ordering: hours = 10·1 + 2",
          body:
            "`itertools.permutations` starts with the digits in their original order: `1, 2, 3, 4`. The hour digits are the first two, so compute `hours = 10 × 1 + 2 = 12` before deciding anything.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "current ordering",
              values: [1, 2, 3, 4],
              pointers: [
                { name: "h1", index: 0 },
                { name: "h2", index: 1 },
                { name: "m1", index: 2, tone: "mint" },
                { name: "m2", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "hours", left: "10 × 1", op: "+", right: "2", result: "12" },
          ],
        },
        {
          title: "minutes = 10·3 + 4 = 34",
          body:
            "The last two digits form the minutes: `mins = 10 × 3 + 4 = 34`. Now the candidate is fully known: 12:34.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "current ordering",
              values: [1, 2, 3, 4],
              pointers: [
                { name: "h1", index: 0, tone: "muted" },
                { name: "h2", index: 1, tone: "muted" },
                { name: "m1", index: 2 },
                { name: "m2", index: 3 },
              ],
            },
            { kind: "calc", label: "mins", left: "10 × 3", op: "+", right: "4", result: "34" },
          ],
        },
        {
          title: "Check 12 < 24 and 34 < 60",
          body:
            "Only now does the `if` run: `12 < 24` is True and `34 < 60` is True, so 12:34 is a real clock time.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "hours", left: "12", op: "<", right: "24", result: "True" },
            { kind: "calc", label: "mins", left: "34", op: "<", right: "60", result: "True" },
            { kind: "vars", items: [{ name: "candidate", value: '"12:34"' }] },
          ],
        },
        {
          title: "Valid → best = 12:34",
          body:
            'Build the string `"12:34"` and compare it with the current best `""`. Anything is bigger than the empty string, so `best` becomes `"12:34"`.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "time > best?", left: '"12:34"', op: ">", right: '""', result: "True" },
            { kind: "vars", items: [{ name: "best", value: '"12:34"', state: "found" }] },
          ],
        },
        {
          title: "2,4,1,3 → hours 24 → reject",
          body:
            "Later the order `(2, 4, 1, 3)` appears. Compute the hours first: `10 × 2 + 4 = 24`. Then test: `24 < 24` is False - there is no 24th hour.\n\nBecause of short-circuit evaluation, the minutes `13` are never even checked.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Short-circuit",
            text: "Python stops at the first False in `hours < 24 and mins < 60`, so an impossible hour rejects the candidate immediately.",
          },
          visual: [
            {
              kind: "array",
              label: "current ordering",
              values: [2, 4, 1, 3],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "h1", index: 0 }, { name: "h2", index: 1 }],
            },
            { kind: "calc", label: "hours", left: "10 × 2", op: "+", right: "4", result: "24" },
            { kind: "calc", label: "hours < 24?", left: "24", op: "<", right: "24", result: "False", verdict: "too-big", verdictText: "no 24th hour → reject" },
          ],
        },
        {
          title: "2,3,4,1 → 23:41 is valid",
          body:
            "The ordering `(2, 3, 4, 1)` gives `hours = 10 × 2 + 3 = 23` and `mins = 10 × 4 + 1 = 41`. Both checks pass: `23 < 24` and `41 < 60`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "current ordering",
              values: [2, 3, 4, 1],
              pointers: [
                { name: "h1", index: 0 },
                { name: "h2", index: 1 },
                { name: "m1", index: 2, tone: "mint" },
                { name: "m2", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "hours", left: "10 × 2", op: "+", right: "3", result: "23", verdict: "match", verdictText: "23 < 24 ✓" },
            { kind: "calc", label: "mins", left: "10 × 4", op: "+", right: "1", result: "41", verdict: "match", verdictText: "41 < 60 ✓" },
          ],
        },
        {
          title: "23:41 > 12:34 → best updates",
          body:
            'String comparison works like clock comparison here, because `"HH:MM"` is zero-padded: `"23:41" > "12:34"` is True. `best` becomes `"23:41"`.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "time > best?", left: '"23:41"', op: ">", right: '"12:34"', result: "True" },
            { kind: "vars", items: [{ name: "best", value: '"23:41"', state: "found" }] },
          ],
        },
        {
          title: "Return best = 23:41",
          body:
            'The remaining orderings start with 3 or 4 (hours 3x or 4x - impossible) or are smaller 2x times, so nothing beats `"23:41"`.',
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"23:41"', sub: "largest valid time among 24 orderings" },
          ],
        },
      ],
    },
    {
      id: "countdown-clock",
      name: "Count down real clock times",
      tagline: "Walk actual times from 23:59 downwards and return the first whose four digits match the multiset.",
      time: "O(24 × 60) = O(1)",
      space: "O(1)",
      pseudocode: [
        "digits = sorted(arr)",
        "for h from 23 down to 0:",
        "    for m from 59 down to 0:",
        '        clock = "HHMM" for h, m',
        "        if sorted digits of clock == digits:",
        '            return "HH:MM"',
        'return ""',
      ],
      code: `def largest_time_from_digits(arr):
    digits = sorted(arr)
    for h in range(23, -1, -1):
        for m in range(59, -1, -1):
            clock = f"{h:02}{m:02}"
            if sorted(map(int, clock)) == digits:
                return clock[:2] + ":" + clock[2:]
    return ""`,
      steps: [
        {
          title: "Start at 23:59 and walk backwards",
          body:
            "Instead of building times from digits, visit every real time in decreasing order - 23:59, 23:58, ..., 00:00 - and ask: are its four digits exactly the ones we hold?\n\nThe first match is automatically the largest. Keep the digits sorted so comparing is easy: `[1, 2, 3, 4]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "digits (sorted)", values: [1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "h", value: "23" }, { name: "m", value: "59" }] },
          ],
        },
        {
          title: "23:59 → 2,3,5,9 ≠ 1,2,3,4",
          body:
            'The clock reads 23:59, so its digit multiset is `[2, 3, 5, 9]`. Compare it with `[1, 2, 3, 4]`: 5 and 9 are not ours, and 1 and 4 are missing. No match - the inner loop moves on.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "23:59 → digits",
              values: ["2", "3", "5", "9"],
              states: { 0: "compare", 1: "compare", 2: "out", 3: "out" },
              caption: "5 and 9 are not in [1,2,3,4]",
            },
            { kind: "array", label: "target", values: [1, 2, 3, 4], states: { 0: "muted", 3: "muted" } },
          ],
        },
        {
          title: "23:58 → 2,3,5,8 - still no",
          body:
            "One minute earlier the digits are `[2, 3, 5, 8]` - again 5 and 8 are foreign and 1, 4 missing. The loop keeps decrementing `m`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "23:58 → digits",
              values: ["2", "3", "5", "8"],
              states: { 0: "compare", 1: "compare", 2: "out", 3: "out" },
            },
            { kind: "vars", items: [{ name: "m", value: "58" }] },
          ],
        },
        {
          title: "23:42 → 2,3,4,2 - a duplicate",
          body:
            "At 23:42 the digits are `[2, 2, 3, 4]`: two 2s but no 1. Multisets must match exactly, so this is rejected too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "23:42 → digits",
              values: ["2", "2", "3", "4"],
              states: { 0: "compare", 1: "out", 2: "compare", 3: "compare" },
              caption: "the second 2 is a duplicate; 1 is missing",
            },
          ],
        },
        {
          title: "23:41 → 2,3,4,1 ✓ match",
          body:
            "Finally `[2, 3, 4, 1]` sorted is exactly `[1, 2, 3, 4]`. Every digit is used once, hour 23 is valid and minute 41 is valid.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "23:41 → digits",
              values: ["2", "3", "4", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "sorted", value: "[1,2,3,4]", state: "found" }, { name: "matches digits", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Return 23:41",
          body:
            'Return the matching clock formatted as `HH:MM`: `"23:41"`. If the loop ever reaches 00:00 without a match (for example `[5,5,5,5]`), it falls through and returns `""`.\n\nAt most 24 × 60 = 1440 clocks are checked, each in constant time.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: '"23:41"', sub: "first matching clock while counting down" },
          ],
        },
      ],
    },
    {
      id: "sorted-descending",
      name: "Sorted digits, first valid permutation",
      tagline: "Visit the permutations in descending order and stop at the first valid time - it must be the largest.",
      time: "O(4! log 4!) = O(1)",
      space: "O(1)",
      pseudocode: [
        "perms = permutations(arr), sorted descending",
        "for (h1, h2, m1, m2) in perms:",
        "    hours = 10*h1 + h2",
        "    mins = 10*m1 + m2",
        "    if hours < 24 and mins < 60:",
        '        return "HH:MM"',
        'return ""',
      ],
      code: `import itertools
def largest_time_from_digits(arr):
    perms = sorted(itertools.permutations(arr), reverse=True)
    for h1, h2, m1, m2 in perms:
        hours = 10 * h1 + h2
        mins = 10 * m1 + m2
        if hours < 24 and mins < 60:
            return f"{hours:02}:{mins:02}"
    return ""`,
      steps: [
        {
          title: "Biggest digits first",
          body:
            "Sort the 24 orderings descending. The very first one is `(4, 3, 2, 1)`, spelling 43:21 - the largest string any arrangement can produce.\n\nIf we walk this list in order and return the first valid time, we cannot miss a larger one: everything after it is smaller.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 4] },
            {
              kind: "array",
              label: "perms[0]",
              values: [4, 3, 2, 1],
              pointers: [
                { name: "h1", index: 0 },
                { name: "h2", index: 1 },
                { name: "m1", index: 2, tone: "mint" },
                { name: "m2", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "4,3,2,1 → hours = 40 + 3 = 43",
          body: "Compute the hours of the first ordering: `10 × 4 + 3 = 43`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "hours", left: "10 × 4", op: "+", right: "3", result: "43" },
          ],
        },
        {
          title: "43 < 24 is False → skip",
          body:
            "Test the hour before anything else: `43 < 24` is False, so 43:21 is not a time. Move to the next ordering.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "hours < 24?", left: "43", op: "<", right: "24", result: "False", verdict: "too-big", verdictText: "no 43rd hour" },
          ],
        },
        {
          title: "Every 4x and 3x ordering fails",
          body:
            "The whole block starting with 4 gives hours 40-49, and the block starting with 3 gives 30-39 - all at least 24. So the first candidate that can possibly work starts with 2: `(2, 4, 3, 1)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "perms (descending)",
              values: ["43:21", "43:12", "…", "34:21", "…", "24:31"],
              states: { 0: "out", 1: "out", 2: "muted", 3: "out", 4: "muted", 5: "active" },
              caption: "only orderings starting with 2 can beat 24 hours",
            },
          ],
        },
        {
          title: "2,4,3,1 → hours 24 → reject",
          body:
            "Compute: `10 × 2 + 4 = 24`. Then test: `24 < 24` is False. The next ordering `(2, 4, 1, 3)` also has hours 24 and is rejected the same way.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "hours", left: "10 × 2", op: "+", right: "4", result: "24" },
            { kind: "calc", label: "hours < 24?", left: "24", op: "<", right: "24", result: "False", verdict: "too-big", verdictText: "24 is not less than 24" },
          ],
        },
        {
          title: "2,3,4,1 → 23:41 ✓ return",
          body:
            "The next ordering is `(2, 3, 4, 1)`: `hours = 23 < 24` and `mins = 41 < 60`. Both checks pass, so return immediately - every remaining permutation is smaller.\n\nThis is the reference solution, cleaned up: descending order plus early exit.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "current ordering",
              values: [2, 3, 4, 1],
              pointers: [
                { name: "h1", index: 0 },
                { name: "h2", index: 1 },
                { name: "m1", index: 2, tone: "mint" },
                { name: "m2", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "hours", left: "10 × 2", op: "+", right: "3", result: "23", verdict: "match", verdictText: "23 < 24 ✓" },
            { kind: "calc", label: "mins", left: "10 × 4", op: "+", right: "1", result: "41", verdict: "match", verdictText: "41 < 60 ✓" },
            { kind: "answer", label: "return", value: '"23:41"', sub: "first valid permutation in descending order" },
          ],
        },
      ],
    },
  ],
};
