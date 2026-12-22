import type { Lesson } from "../../lib/types";

export const latestTimeByReplacingHiddenDigits: Lesson = {
  question: 1736,
  statement:
    "You are given a time string in the format `HH:MM` where some digits are replaced by `?`. Replace every `?` with a digit to get the latest valid time between `00:00` and `23:59`, and return it.",
  example: {
    input: 'time = "2?:?0"',
    output: '"23:50"',
    explanation: "Hour 23 and minute 50 is the latest time that fits the pattern.",
  },
  tags: ["String", "Greedy", "Enumeration"],
  approaches: [
    {
      id: "brute-force",
      name: "Try every time, latest first",
      tagline: "Walk all 1440 valid times from 23:59 down and return the first one that fits the pattern.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "for hour from 23 down to 0:",
        "    for minute from 59 down to 0:",
        '        candidate = "HH:MM"      # zero-padded',
        "        if candidate matches time at every position:",
        "            return candidate",
      ],
      code: `def maximum_time(time):
    for hour in range(23, -1, -1):
        for minute in range(59, -1, -1):
            candidate = f"{hour:02d}:{minute:02d}"
            if all(t == '?' or t == c for t, c in zip(time, candidate)):
                return candidate`,
      steps: [
        {
          title: "Start from the latest time",
          body:
            "A valid time is just a number of minutes in [0, 1439]. The brute-force idea: walk every valid time from the largest (23:59) down, and return the first one that fits the pattern.\n\nThe pattern is `2?:?0`: two fixed digits, two hidden ones, and the colon fixed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "time (pattern)",
              chars: true,
              values: ["2", "?", ":", "?", "0"],
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["2", "3", ":", "5", "9"],
              caption: 'first candidate: "23:59"',
            },
            {
              kind: "vars",
              items: [
                { name: "hour", value: "23" },
                { name: "minute", value: "59" },
              ],
            },
          ],
        },
        {
          title: "23:59 vs the pattern",
          body:
            "Check position by position: `2`=`2`, `?` accepts anything, `:`=`:`, `?` accepts anything - then the last digit: pattern `0` vs candidate `9`.\n\nOne mismatch is enough: 23:59 is rejected.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "time (pattern)",
              chars: true,
              values: ["2", "?", ":", "?", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["2", "3", ":", "5", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
            },
            {
              kind: "calc",
              left: "'0'",
              op: "==",
              right: "'9'",
              result: "False",
              verdictText: "position 4 fails → reject",
            },
          ],
        },
        {
          title: "Step down: 23:58",
          body:
            "Rejected candidates simply lose one minute. The next try is 23:58 - identical everywhere except the final digit.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "time (pattern)",
              chars: true,
              values: ["2", "?", ":", "?", "0"],
              states: { 4: "active" },
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["2", "3", ":", "5", "8"],
              states: { 4: "compare" },
            },
            { kind: "vars", items: [{ name: "minute", value: "58", state: "new" }] },
          ],
        },
        {
          title: "Nine candidates fail on the same digit",
          body:
            "From 23:59 down to 23:51 the last digit is never `0`, so every candidate dies at position 4. The pattern fixes that digit to `0`, so only a minute ending in 0 can match.\n\nWe fast-forward to 23:51, the last of those failures.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "time (pattern)",
              chars: true,
              values: ["2", "?", ":", "?", "0"],
              states: { 4: "active" },
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["2", "3", ":", "5", "1"],
              states: { 4: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "tried", value: "23:59 … 23:51" },
                { name: "next", value: "23:50", state: "active" },
              ],
            },
          ],
        },
        {
          title: "23:50 fits everywhere",
          body:
            "Now the final digit is `0` = `0`. Every other position was already compatible - `?` accepts any digit - so this candidate matches the pattern.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why this is fast enough",
            text: "At most 24 × 60 = 1440 candidates, each checked in 5 positions - a constant amount of work, so the loops are O(1) despite the nesting.",
          },
          visual: [
            {
              kind: "array",
              label: "time (pattern)",
              chars: true,
              values: ["2", "?", ":", "?", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["2", "3", ":", "5", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "calc",
              left: "'0'",
              op: "==",
              right: "'0'",
              result: "True",
              verdict: "match",
              verdictText: "all five positions fit",
            },
          ],
        },
        {
          title: "Return 23:50",
          body:
            "The first match while walking downwards is the latest possible time. Return it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "answer",
              chars: true,
              values: ["2", "3", ":", "5", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: '"23:50"', sub: "latest valid time matching 2?:?0" },
          ],
        },
      ],
    },
    {
      id: "case-table",
      name: "Position case table",
      tagline: "Fill each ? directly with the largest digit that keeps the time valid - one left-to-right pass, no candidates.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "result = list(time)",
        "for i, c in enumerate(time):",
        "    if c != '?':",
        "        continue",
        "    if i == 0:                      # hour tens",
        "        result[i] = '2' if result[1] in '?0123' else '1'",
        "    elif i == 1:                    # hour ones",
        "        result[i] = '3' if result[0] == '2' else '9'",
        "    elif i == 3:                    # minute tens",
        "        result[i] = '5'",
        "    else:                           # minute ones",
        "        result[i] = '9'",
        "return ''.join(result)",
      ],
      code: `def maximum_time(time):
    result = list(time)
    for i, c in enumerate(time):
        if c != '?':
            continue
        if i == 0:                  # hour tens
            result[i] = '2' if result[1] in '?0123' else '1'
        elif i == 1:                # hour ones
            result[i] = '3' if result[0] == '2' else '9'
        elif i == 3:                # minute tens
            result[i] = '5'
        else:                       # minute ones
            result[i] = '9'
    return "".join(result)`,
      steps: [
        {
          title: "Copy, then scan left to right",
          body:
            "Instead of trying candidates, fill each `?` directly with the largest digit that still keeps the time valid. Copy the string into a list so positions can be overwritten.\n\nScan with index `i`; positions 0, 1, 3 and 4 are digits (position 2 is the colon).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "?", ":", "?", "0"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "a mutable copy of the pattern",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "c", value: "'2'" }] },
          ],
        },
        {
          title: "Hour tens: look one digit ahead",
          body:
            "`i = 0` holds `?`. The tens digit of the hour is at most 2 - but only when the next digit is 0-3 (hours 20-23). Here `result[1]` is still `?`, which could become 0-3, so the safe maximum is `2`.\n\nIf the next digit were 4-9, `2` would build an invalid hour like 24, and we would pick `1` instead.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "?", ":", "?", "0"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "'?'",
              op: "in",
              right: "'?0123'",
              result: "True",
              verdictText: "so result[0] = '2'",
            },
            { kind: "vars", items: [{ name: "result[0]", value: "'2'", state: "new" }] },
          ],
        },
        {
          title: "Hour ones: 3 only after a 2",
          body:
            "`i = 1` is `?` and `result[0]` is now fixed to `2`, so the hour can go up to 23 and the ones digit can be `3`.\n\nHad the tens digit been 0 or 1, the maximum would be `9` (hours 09 or 19).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "3", ":", "?", "0"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "result[0]",
              op: "==",
              right: "'2'",
              result: "True",
              verdictText: "so result[1] = '3'",
            },
            { kind: "vars", items: [{ name: "result[1]", value: "'3'", state: "new" }] },
          ],
        },
        {
          title: "The colon is skipped",
          body:
            "`i = 2` is `:` - not a `?`, so `continue` jumps to the next index. Only the four digit positions can ever be replaced.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "3", ":", "?", "0"],
              states: { 2: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "action", value: "continue", state: "muted" }] },
          ],
        },
        {
          title: "Minute tens: at most 5",
          body:
            "`i = 3` is `?`. Minutes run from 00 to 59, so the tens digit of the minute can never exceed `5` - a `6` would mean minute 60+, which does not exist.\n\nNo lookahead needed here: `5` is always safe.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "3", ":", "5", "0"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "minute",
              op: "≤",
              right: "59",
              result: "tens ≤ 5",
              verdictText: "so result[3] = '5'",
            },
          ],
        },
        {
          title: "Minute ones: already fixed",
          body:
            "`i = 4` holds `0`, not `?`, so it is skipped like the colon. Had it been hidden, the ones digit of the minute could safely be `9`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "3", ":", "5", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
          ],
        },
        {
          title: "Join and return",
          body:
            "`''.join(result)` rebuilds the string: `23:50`. One left-to-right pass, no candidates tried - constant time and constant extra space.",
          pseudoLine: 13,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "The lookahead earns its keep",
            text: "For time = '0?:3?' the first digit is fixed, so position 1 picks 9 (not 3) and position 4 picks 9: the answer is 09:39. For '1?:22' position 1 picks 9 after the 1: 19:22.",
          },
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "3", ":", "5", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: '"23:50"', sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
