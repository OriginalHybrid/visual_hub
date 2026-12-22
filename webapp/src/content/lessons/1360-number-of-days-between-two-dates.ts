import type { Lesson } from "../../lib/types";

export const numberOfDaysBetweenTwoDates: Lesson = {
  question: 1360,
  statement:
    "Write a program to count the number of days between two dates. The dates are strings in the format `YYYY-MM-DD`. Return the absolute difference in days, so the order of the two inputs does not matter.",
  example: {
    input: 'date1 = "2020-01-15", date2 = "2019-12-31"',
    output: "15",
    explanation:
      "From 2019-12-31 to 2020-01-15: one day reaches 2020-01-01, then 14 more reach 2020-01-15 - 15 days in total.",
  },
  tags: ["Math", "String"],
  approaches: [
    {
      id: "walk-one-day",
      name: "Walk one day at a time",
      tagline: "Move the earlier date forward one day per loop until it equals the later date.",
      time: "O(days between)",
      space: "O(1)",
      pseudocode: [
        "start, end = sorted(date1, date2)",
        "y, m, d = ints of start;  ty, tm, td = ints of end",
        "days = 0",
        "while (y, m, d) != (ty, tm, td):",
        "    days += 1",
        "    d += 1",
        "    if d > days_in_month(y, m):",
        "        d, m = 1, m + 1",
        "        if m > 12:",
        "            m, y = 1, y + 1",
        "return days",
      ],
      code: `def days_between_dates(date1, date2):
    def month_len(y, m):
        days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
        leap = m == 2 and (y % 4 == 0 and y % 100 != 0 or y % 400 == 0)
        return days + leap

    start, end = sorted([date1, date2])
    y, m, d = map(int, start.split("-"))
    ty, tm, td = map(int, end.split("-"))
    days = 0
    while (y, m, d) != (ty, tm, td):
        days += 1
        d += 1
        if d > month_len(y, m):
            d, m = 1, m + 1
            if m > 12:
                m, y = 1, y + 1
    return days`,
      steps: [
        {
          title: "Sort the dates",
          body:
            "An ISO date compares correctly as a plain string: year first, then month, then day. So `sorted` puts the earlier date first - here `start = 2019-12-31` and `end = 2020-01-15`.\n\nWe will walk `start` forward, one day per loop, until it reaches `end`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              label: "after sorted",
              items: [
                { name: "start", value: "2019-12-31" },
                { name: "end", value: "2020-01-15", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Unpack the start date",
          body:
            '`split("-")` cuts the string into `["2019", "12", "31"]` and `map(int, ...)` turns each piece into a number: `y = 2019`, `m = 12`, `d = 31`.\n\nThese three numbers are the whole state of the walk - every iteration mutates them.',
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "date1 = 2019-12-31",
              values: ["2019", "12", "31"],
              indexLabels: ["y", "m", "d"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "y", value: "2019" },
                { name: "m", value: "12" },
                { name: "d", value: "31" },
              ],
            },
          ],
        },
        {
          title: "Unpack the target date",
          body:
            "The same for `date2`: `ty = 2020`, `tm = 1`, `td = 15`.\n\nThe loop stops exactly when `(y, m, d)` equals `(ty, tm, td)`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "date2 = 2020-01-15",
              values: ["2020", "1", "15"],
              indexLabels: ["ty", "tm", "td"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "ty", value: "2020" },
                { name: "tm", value: "1" },
                { name: "td", value: "15" },
              ],
            },
          ],
        },
        {
          title: "days = 0 · enter the loop",
          body:
            "`(2019, 12, 31)` is not `(2020, 1, 15)`, so the `while` body runs. Each pass advances the current date by exactly one day.\n\nWatch the December calendar: `d = 31` already sits on the last cell.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "December 2019",
              values: [
                1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
                29, 30, 31,
              ],
              states: { 30: "active" },
              pointers: [{ name: "d", index: 30 }],
              caption: "d = 31 is the last day of December",
            },
            { kind: "vars", items: [{ name: "days", value: "0" }] },
          ],
        },
        {
          title: "Count the day: days = 1",
          body:
            "One day is about to be consumed, so the counter goes from 0 to 1.\n\nThe date itself has not moved yet - the next line does that.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "December 2019",
              values: [
                1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
                29, 30, 31,
              ],
              states: { 30: "active" },
              pointers: [{ name: "d", index: 30 }],
            },
            { kind: "vars", items: [{ name: "days", value: "1", state: "new" }] },
          ],
        },
        {
          title: "d = 31 + 1 = 32",
          body:
            "Advance the day number: `d = 32`.\n\nBut 32 is not a real day of December - the calendar check on the next line has to repair it.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "d += 1",
              left: "31",
              op: "+",
              right: "1",
              result: "32",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "32", state: "active" },
                { name: "month_len(2019, 12)", value: "31" },
              ],
            },
          ],
        },
        {
          title: "Past December 31 → January 1",
          body:
            "`32 > 31`, so December is finished: reset `d = 1` and bump `m` to 13. A year only has 12 months, so `m = 13` wraps to `m = 1` and `y` becomes 2020.\n\nThe current date is now `2020-01-01`: the year rolled over inside the month rollover.",
          pseudoLine: 8,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Where leap years hide",
            text: "month_len knows February has 29 days when the year is divisible by 4 and not by 100 - or when it is divisible by 400. The walk only crosses that month when it has to.",
          },
          visual: [
            {
              kind: "calc",
              left: "32",
              op: ">",
              right: "31",
              result: "true",
              verdict: "too-big",
              verdictText: "day 32 does not exist → roll over",
            },
            {
              kind: "vars",
              label: "after the rollover",
              items: [
                { name: "d", value: "1", state: "new" },
                { name: "m", value: "1", state: "new" },
                { name: "y", value: "2020", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Keep walking: 14 days done",
          body:
            "Every pass repeats the same three moves - count, advance, roll over - so after 14 passes the date is `2020-01-14` and `days = 14`.\n\nJanuary has 31 days, so no rollover happens again on this run.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "January 2020",
              values: [
                1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
                29, 30, 31,
              ],
              window: { from: 0, to: 13 },
              states: { 13: "active" },
              pointers: [{ name: "d", index: 13 }],
              caption: "14 days walked",
            },
            { kind: "vars", items: [{ name: "days", value: "14" }] },
          ],
        },
        {
          title: "The 15th day reaches the target",
          body:
            "One more pass: `days = 15` and `d = 15`, so the current date is `2020-01-15` - exactly `(ty, tm, td)`. The `while` condition is now false and the walk stops.\n\nNo shortcuts were used: we literally visited every day in between.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "January 2020",
              values: [
                1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
                29, 30, 31,
              ],
              window: { from: 0, to: 14 },
              states: { 14: "found" },
              pointers: [{ name: "d", index: 14, tone: "mint" }],
              caption: "15 days walked - the window now ends on the target",
            },
            {
              kind: "vars",
              items: [
                { name: "current", value: "2020-01-15" },
                { name: "target", value: "2020-01-15" },
                { name: "days", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Return 15",
          body:
            "`return days` gives **15**.\n\nCorrect - but the work grows with the gap: two dates 100 years apart would take about 36,500 iterations. The next approaches compute the answer without walking.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "15", sub: "15 iterations, one per day" }],
        },
      ],
    },
    {
      id: "datetime",
      name: "datetime",
      tagline: "Let the standard library parse both dates and subtract them.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "from datetime import datetime",
        'd1 = parse date1 with format "%Y-%m-%d"',
        'd2 = parse date2 with format "%Y-%m-%d"',
        "delta = d1 - d2",
        "return abs(delta.days)",
      ],
      code: `from datetime import datetime

def days_between_dates(date1, date2):
    d1 = datetime.strptime(date1, "%Y-%m-%d")
    d2 = datetime.strptime(date2, "%Y-%m-%d")
    delta = d1 - d2
    return abs(delta.days)`,
      steps: [
        {
          title: "The library already knows calendars",
          body:
            "`datetime` turns a date string into a real date object - it knows which months have 30 or 31 days and when February has 29.\n\nThe format string `%Y-%m-%d` describes the layout of the input: 4-digit year, month, day, separated by dashes.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: 'date1 read as "%Y-%m-%d"',
              chars: true,
              values: ["2", "0", "2", "0", "-", "0", "1", "-", "1", "5"],
              indexLabels: ["Y", "Y", "Y", "Y", "", "m", "m", "", "d", "d"],
              caption: "2020-01-15 → year 2020, month 01, day 15",
            },
          ],
        },
        {
          title: "Parse date1",
          body:
            '`strptime` reads `"2020-01-15"` with that format and builds `datetime(2020, 1, 15)`.\n\nFrom now on it is not text any more - it is a calendar date.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [{ name: "d1", value: "datetime(2020, 1, 15)", state: "active" }],
            },
          ],
        },
        {
          title: "Parse date2",
          body:
            'Same call for `"2019-12-31"` → `datetime(2019, 12, 31)`.\n\nBoth inputs are now objects that understand month lengths and leap years.',
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d1", value: "datetime(2020, 1, 15)" },
                { name: "d2", value: "datetime(2019, 12, 31)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Subtract: d1 − d2",
          body:
            "Subtracting two datetimes produces a `timedelta` - an exact duration. Because the calendar rules live inside the objects, the month boundary and the year boundary are handled for us.\n\n`2020-01-15` is 15 days after `2019-12-31`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "d1 - d2",
              left: "2020-01-15",
              op: "−",
              right: "2019-12-31",
              result: "timedelta(days=15)",
            },
            {
              kind: "vars",
              items: [
                { name: "delta.days", value: "15", state: "new" },
                { name: "delta.seconds", value: "0" },
              ],
            },
          ],
        },
        {
          title: "abs(...) and .days",
          body:
            "`delta.days` is the whole-day part - 15 here. `abs` makes the result order-independent: had the arguments been swapped, the timedelta would be `-15 days` and `abs` would flip it.\n\nOne line handles every leap year and month length correctly.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "delta.days", value: "15" },
                { name: "abs(delta.days)", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 15",
          body:
            "Return **15**. This is the version to reach for in real code - unless the interviewer wants to see the arithmetic itself, which the next approach builds from scratch.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "15", sub: "abs(delta.days)" }],
        },
      ],
    },
    {
      id: "ordinal",
      name: "Ordinal date arithmetic",
      tagline: "Turn each date into “days since year 1” with pure arithmetic, then subtract.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "month_days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]",
        "prefix = running totals of month_days, starting from 0",
        "is_leap(y) = y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)",
        "def ordinal(date):",
        "    y, m, d = ints of date",
        "    total = (y-1)*365 + (y-1)//4 - (y-1)//100 + (y-1)//400",
        "    total += prefix[m-1] + d",
        "    if m > 2 and is_leap(y):",
        "        total += 1",
        "    return total",
        "return abs(ordinal(date1) - ordinal(date2))",
      ],
      code: `def days_between_dates(date1, date2):
    mdays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    prefix = [0]
    for days in mdays[:-1]:
        prefix.append(prefix[-1] + days)

    def is_leap(y):
        return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

    def ordinal(date):
        y, m, d = map(int, date.split("-"))
        total = (y - 1) * 365 + (y - 1) // 4 - (y - 1) // 100 + (y - 1) // 400
        total += prefix[m - 1] + d
        if m > 2 and is_leap(y):
            total += 1
        return total

    return abs(ordinal(date1) - ordinal(date2))`,
      steps: [
        {
          title: "Build the month prefix table",
          body:
            "`prefix[k]` = number of days in all months before month `k + 1`. Start from `[0]` and keep appending the running total: `0, 31, 59, 90, ...`.\n\nSo `prefix[3] = 90` is exactly January + February + March - the day-of-year offset of April 1.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 3: "active" },
              caption: "prefix[3] = 90 days before April 1",
            },
          ],
        },
        {
          title: "The leap rule",
          body:
            "A year is leap if it is divisible by 4, **unless** it is divisible by 100, **or** it is divisible by 400. So 2020 is leap, 1900 is not, 2000 is.\n\nThe rule is only applied to dates after February, when the extra 29th day has already happened.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "is_leap(y)",
              rows: [
                [1900, "no"],
                [2000, "yes"],
                [2020, "yes"],
                [2021, "no"],
              ],
              states: { "0,1": "out", "1,1": "found", "2,1": "found", "3,1": "out" },
              caption: "divisible by 4 · not by 100 · or by 400",
            },
          ],
        },
        {
          title: "Ordinal of 2019-12-31: unpack",
          body:
            "Now convert a date into one integer: how many days have passed since 0001-01-01. For `2019-12-31`: `y = 2019`, `m = 12`, `d = 31`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "2019-12-31",
              values: ["2019", "12", "31"],
              indexLabels: ["y", "m", "d"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "Whole years: 2018 × 365",
          body:
            "Years 1 through 2018 are complete, so they contribute `2018 × 365 = 736,570` days.\n\nLeap days are still missing - that is the rest of the formula.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "(y − 1) × 365",
              left: "2018",
              op: "×",
              right: "365",
              result: "736570",
            },
            { kind: "vars", items: [{ name: "y", value: "2019" }] },
          ],
        },
        {
          title: "Add the leap days: 504 − 20 + 5",
          body:
            "Every 4 years adds one day: `2018 // 4 = 504`. But centuries skip it: `2018 // 100 = 20`. And every 400 years adds it back: `2018 // 400 = 5`.\n\nNet extra days: `504 − 20 + 5 = 489`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "504", op: "−", right: "20", result: "484" },
            { kind: "calc", left: "484", op: "+", right: "5", result: "489", verdictText: "leap days before 2019" },
          ],
        },
        {
          title: "Days before 2019: 736,570 + 489",
          body:
            "Combine the two parts: 736,570 ordinary days plus 489 leap days = **737,059** days before 2019 starts.\n\nThat number is the base of the ordinal.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "736570",
              op: "+",
              right: "489",
              result: "737059",
            },
          ],
        },
        {
          title: "Add months and the day",
          body:
            "December starts after `prefix[11] = 334` days, and the 31st is the 31st day of it: `334 + 31 = 365`.\n\nThat is exactly the length of 2019 - as expected for its last day.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 11: "active" },
            },
            { kind: "calc", left: "334", op: "+", right: "31", result: "365" },
          ],
        },
        {
          title: "Leap check → no extra day",
          body:
            "`m = 12 > 2`, so the leap rule runs - but `2019 % 4 = 3`, so 2019 is not leap and nothing is added.\n\n`ordinal(2019-12-31) = 737,059 + 365 = 737,424`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "m > 2", value: "true" }, { name: "is_leap(2019)", value: "false", state: "muted" }] },
            { kind: "calc", left: "737059", op: "+", right: "365", result: "737424", verdictText: "ordinal of 2019-12-31" },
          ],
        },
        {
          title: "2020-01-15: whole years",
          body:
            "Now `2020-01-15`: `y = 2020`, so 2019 full years come first: `2019 × 365 = 736,935`.\n\nLeap days before 2020 are the same `504 − 20 + 5 = 489`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "(y − 1) × 365",
              left: "2019",
              op: "×",
              right: "365",
              result: "736935",
            },
          ],
        },
        {
          title: "Plus leap days → 737,424",
          body:
            "`736,935 + 489 = 737,424` - the same number we got for 2019-12-31!\n\nThat is no accident: 2019 had exactly 365 days, so the start of 2020 is exactly where the end of 2019 landed.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "736935", op: "+", right: "489", result: "737424", verdict: "match", verdictText: "same as ordinal(2019-12-31)" },
          ],
        },
        {
          title: "Add month and day: 0 + 15",
          body:
            "January is the first month: `prefix[0] = 0`, plus the 15th day → `737,424 + 15 = 737,439`.\n\n`m = 1` is not after February, so the leap check is skipped entirely.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "737424", op: "+", right: "15", result: "737439" },
            { kind: "vars", items: [{ name: "m > 2", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "Difference: |737,439 − 737,424|",
          body:
            "Both dates are now plain integers, so the answer is one subtraction: `737,439 − 737,424 = 15`.\n\nEach date costs a fixed handful of operations - no walking, no library.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "737439",
              op: "−",
              right: "737424",
              result: "15",
              verdict: "match",
              verdictText: "15 days apart",
            },
            { kind: "answer", label: "return", value: "15", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
