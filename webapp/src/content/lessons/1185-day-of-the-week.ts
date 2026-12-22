import type { Lesson } from "../../lib/types";

export const dayOfTheWeek: Lesson = {
  question: 1185,
  statement:
    "Given a valid date as three integers `day`, `month` and `year`, return the name of its day of the week: `\"Sunday\"`, `\"Monday\"`, ..., `\"Saturday\"`. Every date lies between 1971 and 2100.",
  example: {
    input: "day = 31, month = 8, year = 2019",
    output: '"Saturday"',
    explanation: "31 August 2019 was a Saturday.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "count-days",
      name: "Count days from a known date",
      tagline: "Start at a date whose weekday we know and add up every year, month and day until the target.",
      time: "O(years)",
      space: "O(1)",
      pseudocode: [
        "total = 0                    # days after 1971-01-01, a Friday",
        "for y in 1971..year-1: total += 366 if leap else 365",
        "for m in 1..month-1: total += length of m (Feb +1 in a leap year)",
        "total += day - 1",
        'return WEEKDAYS[total % 7]    # WEEKDAYS[0] = "Friday"',
      ],
      code: `def day_of_the_week(day, month, year):
    month_days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    total = 0
    for y in range(1971, year):
        leap = y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
        total += 366 if leap else 365
    for m in range(1, month):
        total += month_days[m - 1]
        if m == 2 and (year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)):
            total += 1
    total += day - 1
    names = ["Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"]
    return names[total % 7]`,
      steps: [
        {
          title: "Anchor: 1 Jan 1971 was a Friday",
          body:
            "No formula yet - just a fact we can trust: January 1, 1971 was a Friday. Count how many days separate that anchor from our date, then step forward that many weekdays around the cycle [Friday, Saturday, Sunday, ...].\n\n`total = 0` means “still standing on the anchor”.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "anchor", value: "1971-01-01" },
                { name: "anchor weekday", value: "Friday" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "48 years → 17,532 days",
          body:
            "From 1971 up to (not including) 2019 there are 2019 − 1971 = 48 years. Each contributes 365 days, plus one extra day per leap year: 1972, 1976, ..., 2016 - twelve of them.\n\n`48 × 365 + 12 = 17,520 + 12 = 17,532`. A year is leap when it is divisible by 4, except centuries that are not divisible by 400 (2000 was leap, 1900 was not).",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "years", value: "2019 − 1971 = 48" },
                { name: "leap years", value: "12" },
              ],
            },
            { kind: "calc", left: "48 × 365", op: "+", right: "12", result: "17,532" },
            {
              kind: "vars",
              items: [{ name: "total", value: "17,532", state: "found" }],
            },
          ],
        },
        {
          title: "Jan-Jul → 212 more days",
          body:
            "Then add the months before August: 31 + 28 + 31 + 30 + 31 + 30 + 31 = 212. 2019 is not a leap year, so February keeps its usual 28 days.\n\nRunning total: `17,532 + 212 = 17,744`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "month lengths",
              values: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "active",
              },
              caption: "2019 is not leap - February has 28",
            },
            {
              kind: "vars",
              items: [{ name: "Jan..Jul", value: "31+28+31+30+31+30+31 = 212" }],
            },
            { kind: "calc", left: "17,532", op: "+", right: "212", result: "17,744" },
          ],
        },
        {
          title: "Inside August: +30 days",
          body:
            "The 1st of August already counts as day 1 of the year, so for the 31st only `day - 1 = 30` days remain to add.\n\n`17,744 + 30 = 17,774` days since the anchor.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "day", value: "31" },
                { name: "day - 1", value: "30" },
              ],
            },
            { kind: "calc", left: "17,744", op: "+", right: "30", result: "17,774" },
            {
              kind: "vars",
              items: [{ name: "total", value: "17,774", state: "found" }],
            },
          ],
        },
        {
          title: "17,774 % 7 = 1",
          body:
            "Weekdays repeat every 7 days, so only the remainder matters: `7 × 2,539 = 17,773`, and `17,774 - 17,773 = 1`.\n\nOne day after Friday - compute the remainder first, look the name up second.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "17,774", op: "%", right: "7", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "quotient", value: "2,539" },
                { name: "remainder", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'names[1] = "Saturday"',
          body:
            "Index into the rotated list: `[Friday, Saturday, Sunday, Monday, Tuesday, Wednesday, Thursday][1]` is Saturday.\n\nThe calendar agrees: 31 August 2019 was indeed a Saturday.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 1: "found" },
              pointers: [{ name: "total % 7", index: 1, tone: "mint" }],
              caption: "index 0 is Friday because the anchor was a Friday",
            },
            { kind: "answer", label: "return", value: "Saturday", sub: "31 August 2019" },
          ],
        },
      ],
    },
    {
      id: "zeller",
      name: "Zeller's congruence",
      tagline: "One formula folds years, months and days into a single number mod 7.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        'NAMES = ["Sunday", ..., "Saturday"]',
        "if month < 3: month += 12; year -= 1    # Jan/Feb become months 13/14",
        "century, yy = divmod(year, 100)",
        "w = (century//4 - 2*century + yy + yy//4 + 13*(month+1)//5 + day - 1) % 7",
        "return NAMES[w]",
      ],
      code: `def day_of_the_week(day, month, year):
    names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    if month < 3:
        month += 12
        year -= 1
    century, yy = divmod(year, 100)
    w = (century // 4 - 2 * century + yy + yy // 4 + 13 * (month + 1) // 5 + day - 1) % 7
    return names[w]`,
      steps: [
        {
          title: "A table of day names",
          body:
            "Zeller's congruence reduces the whole date to one number `w` in 0..6, then uses it as an index. `names[0]` is Sunday, so `names[6]` is Saturday.\n\nOur target: 31 August 2019.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "31" },
                { name: "month", value: "8" },
                { name: "year", value: "2019" },
              ],
            },
          ],
        },
        {
          title: "August stays 8: 8 < 3 is false",
          body:
            "January and February are awkward - they sit at the turn of the year - so Zeller counts them as months 13 and 14 of the previous year. The check is `month < 3`: for 8 that is false, so nothing shifts.\n\nThe comparison is computed before any decision is taken.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "month", value: "8" },
                { name: "month < 3?", value: "8 < 3 → false" },
                { name: "year", value: "2019" },
              ],
            },
          ],
        },
        {
          title: "Split 2019: century 20, yy 19",
          body:
            "`divmod(2019, 100)` gives quotient 20 and remainder 19 - twenty full centuries plus 19 years. The formula needs them separately: the century terms handle the 100-year cycle, `yy` the 4-year cycle.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "century = 2019 // 100", value: "20" },
                { name: "yy = 2019 % 100", value: "19" },
              ],
            },
          ],
        },
        {
          title: "Evaluate every term",
          body:
            "Plug the numbers into the formula, one piece at a time: `century//4 = 20//4 = 5`, `-2*century = -40`, `yy = 19`, `yy//4 = 19//4 = 4`, `13*(month+1)//5 = 13*9//5 = 117//5 = 23`, `day - 1 = 30`.\n\nNothing is added yet - first collect all the pieces.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "century // 4", value: "20 // 4 = 5" },
                { name: "-2 * century", value: "-40" },
                { name: "yy", value: "19" },
                { name: "yy // 4", value: "19 // 4 = 4" },
                { name: "13 * (month + 1) // 5", value: "117 // 5 = 23" },
                { name: "day - 1", value: "30" },
              ],
            },
          ],
        },
        {
          title: "Add the terms: 41",
          body:
            "`5 - 40 + 19 + 4 + 23 + 30`: 5 − 40 = −35, then + 19 = −16, + 4 = −12, + 23 = 11, + 30 = 41.\n\n41 is only an intermediate total - the formula still reduces it mod 7.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [{ name: "5 - 40 + 19 + 4 + 23 + 30", value: "41", state: "found" }],
            },
          ],
        },
        {
          title: "41 % 7 = 6",
          body:
            "`41 = 7 × 5 + 6`, so the remainder is 6. That is the weekday index - computed before anything is looked up.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [{ kind: "calc", left: "41", op: "%", right: "7", result: "6" }],
        },
        {
          title: 'names[6] = "Saturday"',
          body:
            "Index 6 of `[Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday]` is Saturday.\n\nSame answer as counting days, but in constant time.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 6: "found" },
              pointers: [{ name: "w", index: 6, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "Saturday", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "datetime",
      name: "datetime library",
      tagline: "Let Python's standard library do the calendar math.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: ["d = date(year, month, day)", 'return d.strftime("%A")'],
      code: `from datetime import date

def day_of_the_week(day, month, year):
    return date(year, month, day).strftime("%A")`,
      steps: [
        {
          title: "Build the date object",
          body:
            "Python ships a full calendar in `datetime`. First construct the date - `date(2019, 8, 31)` - which validates the input (month 1-12, day fits the month) while storing the day count internally.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "date(2019, 8, 31)", value: "✓ valid", state: "found" },
                { name: "month", value: "8" },
                { name: "day", value: "31" },
              ],
            },
          ],
        },
        {
          title: "Python numbers it: weekday 5",
          body:
            "Internally the date maps to `weekday()`: Monday = 0 ... Sunday = 6. For 31 August 2019 that number is 5 - Friday is 4, Saturday is 5.\n\nNumber first, name second: `strftime` is what turns 5 into a word.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "weekday()",
              values: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 5: "active" },
              pointers: [{ name: "weekday()", index: 5, tone: "mint" }],
              caption: "Monday = 0",
            },
          ],
        },
        {
          title: 'strftime("%A") → "Saturday"',
          body:
            '`%A` asks for the full weekday name, so the call returns `"Saturday"`.\n\nNo arithmetic of our own - the library tables do the work.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "weekday()",
              values: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 5: "found" },
              pointers: [{ name: "weekday()", index: 5, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "Saturday", sub: 'strftime("%A")' },
          ],
        },
      ],
    },
  ],
};
