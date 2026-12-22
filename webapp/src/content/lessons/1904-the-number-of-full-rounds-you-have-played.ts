import type { Lesson } from "../../lib/types";

export const numberOfFullRounds: Lesson = {
  question: 1904,
  statement:
    "You are given two strings `startTime` and `finishTime` in 24-hour `HH:MM` format. A round is a 15-minute game that starts on a multiple of 15 minutes (09:45 → 10:00). Return the number of full rounds played; if `finishTime` is earlier than `startTime`, the finish happens on the next day.",
  example: {
    input: 'startTime = "09:31", finishTime = "10:14"',
    output: "1",
    explanation: "The first full round runs 09:45 → 10:00. The next one would end at 10:15, after 10:14.",
  },
  tags: ["Math", "String"],
  approaches: [
    {
      id: "simulate-slots",
      name: "Simulate 15-minute slots",
      tagline: "Align the start to the next quarter-hour, then count slots while they still fit before the finish.",
      time: "O(k)",
      space: "O(1)",
      pseudocode: [
        "h1, m1 = hour and minute of start_time",
        "h2, m2 = hour and minute of finish_time",
        "start = h1*60 + m1;  finish = h2*60 + m2",
        "if finish < start: finish += 1440",
        "t = smallest multiple of 15 that is >= start",
        "rounds = 0",
        "while t + 15 <= finish:",
        "    rounds += 1",
        "    t += 15",
        "return rounds",
      ],
      code: `def number_of_rounds(start_time, finish_time):
    h1, m1 = map(int, start_time.split(":"))
    h2, m2 = map(int, finish_time.split(":"))
    start = h1 * 60 + m1
    finish = h2 * 60 + m2
    if finish < start:
        finish += 1440
    t = (start + 14) // 15 * 15
    rounds = 0
    while t + 15 <= finish:
        rounds += 1
        t += 15
    return rounds`,
      steps: [
        {
          title: "Read the start time",
          body:
            "`09:31` splits on `:` into hour `9` and minute `31`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              label: "startTime",
              items: [
                { name: "h1", value: "9" },
                { name: "m1", value: "31" },
              ],
            },
          ],
        },
        {
          title: "Read the finish time",
          body:
            "`10:14` gives hour `10` and minute `14`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "finishTime",
              items: [
                { name: "h2", value: "10" },
                { name: "m2", value: "14" },
              ],
            },
          ],
        },
        {
          title: "start = 9×60 + 31 = 571",
          body:
            "Everything is easier on one number line: minutes since midnight. Multiply the hour by 60 and add the minute part.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "h1 × 60", left: "9", op: "×", right: "60", result: "540" },
            { kind: "calc", label: "540 + m1", left: "540", op: "+", right: "31", result: "571" },
          ],
        },
        {
          title: "finish = 10×60 + 14 = 614",
          body:
            "Same conversion for the finish time.\n\nNow the problem is simply: how many 15-minute slots lie inside [571, 614]?",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "h2 × 60", left: "10", op: "×", right: "60", result: "600" },
            { kind: "calc", label: "600 + m2", left: "600", op: "+", right: "14", result: "614" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "571" },
                { name: "finish", value: "614" },
              ],
            },
          ],
        },
        {
          title: "No overnight wrap",
          body:
            "The wrap rule only applies when the finish is earlier than the start. `614 >= 571`, so both times are on the same day and nothing is added.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "571" },
                { name: "finish", value: "614" },
                { name: "finish < start?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Round the start up to a slot",
          body:
            "A round can only begin on a multiple of 15. Adding 14 before the integer division makes any remainder round **up**: `(571 + 14) // 15 = 39`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "start + 14", left: "571", op: "+", right: "14", result: "585" },
            { kind: "calc", label: "585 // 15", left: "585", op: "//", right: "15", result: "39" },
          ],
        },
        {
          title: "t = 39 × 15 = 585 → 09:45",
          body:
            "Slot 39 starts at `39 × 15 = 585` minutes, which is 09:45. That is the first possible round start after 09:31.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "slot start", left: "39", op: "×", right: "15", result: "585" },
            { kind: "vars", items: [{ name: "t", value: "585 (09:45)", state: "new" }] },
          ],
        },
        {
          title: "First round: 585 → 600",
          body:
            "Check whether the whole slot fits: the round ends at `585 + 15 = 600` (10:00), and `600 <= 614`. Yes - it is completely inside the playing time.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "slot end",
              left: "585",
              op: "+",
              right: "15",
              result: "600",
              verdict: "too-small",
              verdictText: "600 ≤ finish 614 → fits",
            },
          ],
        },
        {
          title: "Count it: rounds = 1",
          body:
            "The slot fits, so increment the counter. One full round has been played.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "round boundaries",
              values: ["09:30", "09:45", "10:00", "10:15"],
              window: { from: 1, to: 2 },
              states: { 1: "found", 2: "found" },
              caption: "one full round between 09:31 and 10:14",
            },
            { kind: "vars", items: [{ name: "rounds", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Advance: t = 600",
          body:
            "Move to the next boundary so the loop can test the following slot.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "t", value: "600 (10:00)" },
                { name: "rounds", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Next slot: 600 → 615 > 614",
          body:
            "`600 + 15 = 615` (10:15), which is past 10:14. The condition `t + 15 <= finish` fails, so the loop stops.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "slot end",
              left: "600",
              op: "+",
              right: "15",
              result: "615",
              verdict: "too-big",
              verdictText: "615 > finish 614 → stop",
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Exactly one full round fit between the two times.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "09:45 → 10:00 is the only full round" },
          ],
        },
      ],
    },
    {
      id: "ceil-floor",
      name: "Total minutes + ceil/floor",
      tagline: "Count round boundaries instead of rounds: the first at or after start, the last at or before finish.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "start, finish = the two times in total minutes",
        "if finish < start: finish += 1440",
        "first = (start + 14) // 15    # round start up to a slot",
        "last = finish // 15          # round finish down to a slot",
        "return max(last - first, 0)",
      ],
      code: `def number_of_rounds(start_time, finish_time):
    h1, m1 = map(int, start_time.split(":"))
    h2, m2 = map(int, finish_time.split(":"))
    start = h1 * 60 + m1
    finish = h2 * 60 + m2
    if finish < start:
        finish += 1440
    first = (start + 14) // 15
    last = finish // 15
    return max(last - first, 0)`,
      steps: [
        {
          title: "start = 571 minutes",
          body:
            "Convert `09:31` once more: `9 × 60 + 31 = 571`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "start", value: "9×60+31 = 571" }] },
          ],
        },
        {
          title: "finish = 614 minutes",
          body:
            "And `10:14` becomes `10 × 60 + 14 = 614`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "571" },
                { name: "finish", value: "10×60+14 = 614" },
              ],
            },
          ],
        },
        {
          title: "No overnight wrap",
          body:
            "`614 >= 571`, so no day is added. In a case like 21:00 → 03:00 the finish would become `180 + 1440 = 1620`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "finish < start?", value: "614 < 571 · no", state: "muted" },
                { name: "finish", value: "614" },
              ],
            },
          ],
        },
        {
          title: "first = (571 + 14) // 15 = 39",
          body:
            "Slot 39 starts at 09:45. Everything before it is wasted time, so the first round can only start there.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "571", op: "+", right: "14", result: "585" },
            { kind: "calc", left: "585", op: "//", right: "15", result: "39" },
            { kind: "vars", items: [{ name: "first", value: "39", state: "new" }] },
          ],
        },
        {
          title: "last = 614 // 15 = 40",
          body:
            "Slot 40 starts at `40 × 15 = 600` (10:00) - the last boundary that still fits before 10:14. The leftover 14 minutes cannot complete another round.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "614", op: "//", right: "15", result: "40" },
            { kind: "calc", left: "40", op: "×", right: "15", result: "600" },
            { kind: "vars", items: [{ name: "last", value: "40", state: "new" }] },
          ],
        },
        {
          title: "last − first = 40 − 39 = 1",
          body:
            "Boundaries 39 and 40 are the only quarter-hour marks inside the interval, and two boundaries enclose exactly one round.\n\nThe `max(..., 0)` guards the case where no boundary fits (for example 00:47 → 00:57 gives `3 − 4 = -1` → 0).",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "40", op: "−", right: "39", result: "1" },
            { kind: "vars", items: [{ name: "rounds", value: "1", state: "found" }] },
          ],
        },
        {
          title: "The boundaries on a timeline",
          body:
            "`first = 39` is 09:45 and `last = 40` is 10:00 - the highlighted span is the one full round.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "round boundaries",
              values: ["09:30", "09:45", "10:00", "10:15"],
              window: { from: 1, to: 2 },
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
              caption: "09:31 sits after 09:30; 10:14 sits before 10:15",
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "One subtraction gives the answer - no loop needed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "hour-minute-math",
      name: "Hour + minute math",
      tagline: "Borrow an hour so the minutes compare cleanly, then count quarter-hours: 4 per hour plus the minute parts.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "h1, m1 = hour and minute of start_time",
        "h2, m2 = hour and minute of finish_time",
        "if m1 > m2: h2 -= 1;  m2 += 60",
        "hours = (h2 - h1) % 24",
        "rounds = hours*4 + m2//15 - (m1 + 14)//15",
        "return max(rounds, 0)",
      ],
      code: `def number_of_rounds(start_time, finish_time):
    h1, m1 = map(int, start_time.split(":"))
    h2, m2 = map(int, finish_time.split(":"))
    if m1 > m2:
        h2 -= 1
        m2 += 60
    hours = (h2 - h1) % 24
    return max(hours * 4 + m2 // 15 - (m1 + 14) // 15, 0)`,
      steps: [
        {
          title: "Split the start time",
          body:
            "`09:31` gives `h1 = 9`, `m1 = 31`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              label: "startTime",
              items: [
                { name: "h1", value: "9" },
                { name: "m1", value: "31" },
              ],
            },
          ],
        },
        {
          title: "Split the finish time",
          body:
            "`10:14` gives `h2 = 10`, `m2 = 14`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "finishTime",
              items: [
                { name: "h2", value: "10" },
                { name: "m2", value: "14" },
              ],
            },
          ],
        },
        {
          title: "31 > 14 → borrow an hour",
          body:
            "Subtracting minute parts only works when `m2 >= m1`. Here `31 > 14`, so shift one hour from the finish into its minutes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "m1 > m2", value: "31 > 14 → true", state: "active" },
                { name: "h2", value: "10" },
                { name: "m2", value: "14" },
              ],
            },
          ],
        },
        {
          title: "h2 = 10 − 1 = 9",
          body:
            "Take one hour away from the finish hour.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [{ kind: "calc", left: "10", op: "−", right: "1", result: "9" }],
        },
        {
          title: "m2 = 14 + 60 = 74",
          body:
            "Give those 60 minutes to the minute part. `09:74` is just `10:14` written differently - now `m2 >= m1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "14", op: "+", right: "60", result: "74" },
            { kind: "vars", items: [{ name: "09:74", value: "= 10:14", state: "muted" }] },
          ],
        },
        {
          title: "hours = (9 − 9) % 24 = 0",
          body:
            "The hour distance is `9 - 9 = 0`. The `% 24` is what makes overnight times work: 21:00 → 03:00 gives `(3 - 21) % 24 = 6`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "9", result: "0" },
            { kind: "vars", items: [{ name: "hours", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Whole hours: 0 × 4 = 0 rounds",
          body:
            "Every hour contains four quarter-hour marks, so each whole hour contributes 4 rounds.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "calc", left: "0", op: "×", right: "4", result: "0" }],
        },
        {
          title: "Finish side: 74 // 15 = 4",
          body:
            "In 74 minutes the boundaries at 15, 30, 45 and 60 are all crossed - 4 of them.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "74", op: "//", right: "15", result: "4" },
            {
              kind: "array",
              label: "finish boundaries",
              values: ["15", "30", "45", "60", "75"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
              caption: "74 crosses four marks; 75 would be the fifth",
            },
          ],
        },
        {
          title: "Start side rounds up: (31 + 14) // 15 = 3",
          body:
            "The start itself wastes the marks up to it: `31 + 14 = 45`, and `45 // 15 = 3` marks are already behind 09:31. Rounding up is why we add 14 first.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "31", op: "+", right: "14", result: "45" },
            { kind: "calc", left: "45", op: "//", right: "15", result: "3" },
          ],
        },
        {
          title: "Total: 0 + 4 − 3 = 1",
          body:
            "Whole hours add 0, the finish side has 4 marks, the start side already used 3 - exactly one full round remains.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "rounds", value: "0 + 4 − 3 = 1", state: "found" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "The hour/minute split handles the day wrap for free, so no `+1440` branch is needed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "max(rounds, 0) guards negative counts" },
          ],
        },
      ],
    },
  ],
};
