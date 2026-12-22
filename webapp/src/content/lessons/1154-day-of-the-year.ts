import type { Lesson } from "../../lib/types";

export const dayOfTheYear: Lesson = {
  question: 1154,
  statement:
    "Given a date string `date` in the form `YYYY-MM-DD`, return the day number of the year - the count of days from January 1 up to and including `date`. February has 29 days in leap years.",
  example: {
    input: 'date = "2019-01-09"',
    output: "9",
    explanation: "January 9 is the ninth day of 2019, and 2019 is not a leap year.",
  },
  tags: ["Math", "String"],
  approaches: [
    {
      id: "month-loop",
      name: "Loop over the months",
      tagline: "Add the full months that come before the date, then the day itself.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "year, month, day = ints of date.split('-')",
        "leap = year is a leap year",
        "lengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]",
        "total = day",
        "for m in 1 .. month - 1:",
        "    total += lengths[m - 1]",
        "    if m == 2 and leap: total += 1",
        "return total",
      ],
      code: `def day_of_year(date):
    year, month, day = map(int, date.split("-"))
    leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
    lengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    total = day
    for m in range(1, month):
        total += lengths[m - 1]
        if m == 2 and leap:
            total += 1
    return total`,
      steps: [
        {
          title: "Split the date into three numbers",
          body:
            "`date` is plain text. `date.split('-')` cuts it at the dashes into `'2019'`, `'01'`, `'09'`, and `map(int, ...)` turns each piece into a number.\n\nNothing is computed yet - we only unpack year, month and day.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "date parts",
              values: ["2019", "01", "09"],
              indexLabels: ["year", "month", "day"],
              caption: 'date.split("-")',
            },
            {
              kind: "vars",
              items: [
                { name: "year", value: "2019" },
                { name: "month", value: "1" },
                { name: "day", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Is 2019 a leap year?",
          body:
            "Leap rule: divisible by 4, but century years only when divisible by 400. `2019 % 4 = 3`, so the first test already fails - `leap` is `False` and the `% 100` / `% 400` checks are skipped.\n\nThis matters because a leap day shifts every date after February by one.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "2019",
              op: "mod",
              right: "4",
              result: "3",
              verdictText: "remainder 3 ≠ 0 → not a leap year",
            },
            { kind: "vars", items: [{ name: "leap", value: "False" }] },
          ],
        },
        {
          title: "Month lengths table",
          body:
            "`lengths[m - 1]` is the number of days in month `m`: 31 for January, 28 for February, and so on. February stays at 28 here - the extra leap day is added by the loop only when needed.\n\nIndex 1 is highlighted: February is the only month whose length can change.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "lengths",
              values: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
              states: { 1: "compare" },
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              caption: "common-year month lengths",
            },
          ],
        },
        {
          title: "Start from the day itself",
          body:
            "`total = day = 9`: January 9 is already 9 days into the year. The loop only adds the full months that come *before* the given month.\n\nWith `month = 1` there are none - but the loop still has to run to prove it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "9" },
                { name: "month", value: "1" },
              ],
            },
          ],
        },
        {
          title: "range(1, 1) - the loop is empty",
          body:
            "`range(1, month)` with `month = 1` is `range(1, 1)`: zero iterations. January has no earlier months, so `total` stays 9.\n\nFor `2019-02-10` the same loop would run once: `m = 1` adds 31, and since 2019 is not leap February gets no extra day - giving 41.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "range(1, 1)", op: "=", right: "[]", result: "0 iterations" },
            { kind: "vars", items: [{ name: "total", value: "9" }] },
          ],
        },
        {
          title: "Return total = 9",
          body:
            "The loop added nothing, so `total` is still 9. January 9 is simply the 9th day of 2019.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "day 9 of 2019" }],
        },
      ],
    },
    {
      id: "prefix-table",
      name: "Prefix-sum table",
      tagline: "Where each month starts, stored once: offset + day + leap day.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "OFFSET = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]",
        "year, month, day = ints of date.split('-')",
        "leap = year is a leap year",
        "extra = 1 if leap and month > 2 else 0",
        "return OFFSET[month - 1] + day + extra",
      ],
      code: `MONTH_OFFSET = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]

def day_of_year(date):
    year, month, day = map(int, date.split("-"))
    leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
    extra = 1 if leap and month > 2 else 0
    return MONTH_OFFSET[month - 1] + day + extra`,
      steps: [
        {
          title: "Store where each month starts",
          body:
            "`OFFSET[m - 1]` is the number of days before month `m`. It is built once by adding month lengths: January starts at 0, February at 31, March at 31 + 28 = 59 ... December at 334.\n\nThen any date is `OFFSET[month - 1] + day`, plus one if a leap day has already passed.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "MONTH_OFFSET",
              values: [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              caption: "days before each month (common year)",
            },
          ],
        },
        {
          title: "Unpack the date",
          body: "`'2019-01-09'` → `year = 2019`, `month = 1`, `day = 9`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "year", value: "2019" },
                { name: "month", value: "1" },
                { name: "day", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Leap check: 2019 mod 4 = 3",
          body:
            "Same rule as before: `2019 % 4 = 3`, so `leap = False` without even looking at the century rules.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "2019",
              op: "mod",
              right: "4",
              result: "3",
              verdictText: "≠ 0 → leap = False",
            },
            { kind: "vars", items: [{ name: "leap", value: "False" }] },
          ],
        },
        {
          title: "Does the leap day even apply?",
          body:
            "The leap day lives inside February, so it shifts dates only from March 1 onward. `month > 2` is `False` for January, so `extra = 0`.\n\nFor a March-or-later date in a leap year, `extra` would be 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "2",
              result: "False",
              verdictText: "January → extra = 0",
            },
            { kind: "vars", items: [{ name: "extra", value: "0" }] },
          ],
        },
        {
          title: "Lookup + add: 0 + 9 + 0",
          body:
            "`OFFSET[0]` is 0 - nothing comes before January. Add the day and the leap extra: `0 + 9 + 0 = 9`.\n\nAll that is left is one array index and two additions - no loop at all.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "MONTH_OFFSET",
              values: [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
              states: { 0: "active" },
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            },
            {
              kind: "calc",
              left: "0 + 9",
              op: "+",
              right: "0",
              result: "9",
              verdict: "match",
              verdictText: "OFFSET[month-1] + day + extra",
            },
          ],
        },
        {
          title: "Return 9",
          body: "Constant work for any date: one split, one leap check and one table lookup.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "O(1) time · O(1) space" }],
        },
      ],
    },
  ],
};
