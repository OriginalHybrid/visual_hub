import type { Lesson } from "../../lib/types";

export const numberOfDaysInAMonth: Lesson = {
  question: 1118,
  statement:
    "Given a `year` and a `month`, return the number of days in that month. February has 29 days in leap years and 28 otherwise - a year is leap when it is divisible by 4 but not by 100, or when it is divisible by 400.",
  example: {
    input: "year = 1992, month = 7",
    output: "31",
    explanation:
      "July always has 31 days. February is the only month that depends on the year - year = 2000, month = 2 gives 29.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "if-elif",
      name: "Month-by-month if/elif",
      tagline: "Ask the questions a person would: is it February? is it a 30-day month? otherwise 31.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if month == 2:",
        "    leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0",
        "    return 29 if leap else 28",
        "if month in (4, 6, 9, 11):",
        "    return 30",
        "return 31",
      ],
      code: `def number_of_days(year, month):
    if month == 2:
        leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
        return 29 if leap else 28
    if month in (4, 6, 9, 11):
        return 30
    return 31`,
      steps: [
        {
          title: "month = 7: is it February?",
          body:
            "The example is `year = 1992, month = 7`. February is the only month whose length depends on the year, so the code checks it first.\n\n`7 == 2` is false - the pointer sits on July, and the February branch is skipped entirely.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "months",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 1: "compare" },
              pointers: [{ name: "month", index: 6 }],
              caption: "February is checked first; the pointer marks the actual month, July",
            },
            {
              kind: "vars",
              items: [
                { name: "year", value: "1992" },
                { name: "month", value: "7" },
                { name: "month == 2", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The skipped branch: February 2000",
          body:
            "Even though July never uses it, this is the interesting branch. A leap year adds one day to February: `year % 4 == 0 and year % 100 != 0` **or** `year % 400 == 0`.\n\nFor year = 2000: 2000 % 4 = 0, but 2000 % 100 = 0 too, so the first half fails. Then 2000 % 400 = 0 rescues it - leap is true, and February returns `29 if leap else 28` = 29.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why 100 and 400 both exist",
            text: "A year divisible by 100 is leap only if it is also divisible by 400: 1900 is not leap, 2000 is. The two tests together encode exactly that rule.",
          },
          visual: [
            { kind: "calc", label: "2000 % 4", left: "2000", op: "%", right: "4", result: "0" },
            {
              kind: "calc",
              label: "2000 % 100",
              left: "2000",
              op: "%",
              right: "100",
              result: "0",
              verdictText: "century year - the first half fails",
            },
            {
              kind: "calc",
              label: "2000 % 400",
              left: "2000",
              op: "%",
              right: "400",
              result: "0",
              verdict: "match",
              verdictText: "divisible by 400 → leap",
            },
            {
              kind: "vars",
              items: [
                { name: "leap", value: "true", state: "found" },
                { name: "days in Feb 2000", value: "29", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Is 7 in the 30-day months?",
          body:
            "The second check handles April, June, September and November - the four months with 30 days.\n\n`7 in (4, 6, 9, 11)` is false, so this branch is skipped as well. The four 30-day cells are highlighted for comparison.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "months",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 3: "compare", 5: "compare", 8: "compare", 10: "compare", 6: "active" },
              pointers: [{ name: "month", index: 6 }],
              caption: "month = 7 is compared against every 30-day month",
            },
            {
              kind: "vars",
              items: [
                { name: "month", value: "7" },
                { name: "7 in (4, 6, 9, 11)", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Nothing matched → 31",
          body:
            "Both special cases failed, so July falls through to the last line: `return 31`.\n\nThe default covers January, March, May, July, August, October and December - every month that is neither February nor 30 days.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "months",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 6: "found" },
              pointers: [{ name: "month", index: 6, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "31", sub: "July has 31 days" },
          ],
        },
      ],
    },
    {
      id: "table-leap",
      name: "Calendar table + leap check",
      tagline: "Store the twelve normal lengths in a list, then patch February only when the leap test says so.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]",
        "leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0",
        "if month == 2 and leap:",
        "    return 29",
        "return DAYS[month - 1]",
      ],
      code: `DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

def number_of_days(year, month):
    leap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
    if month == 2 and leap:
        return 29
    return DAYS[month - 1]`,
      steps: [
        {
          title: "One table, twelve answers",
          body:
            "Index `month - 1` and the list answers instantly: position 0 is January, position 6 is July. February is stored as 28 - it is the only entry that may need a patch.\n\nThe table replaces a pile of comparisons with a single index.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "DAYS",
              values: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 1: "active" },
              caption: "index = month - 1; February is the only cell that can be wrong",
            },
          ],
        },
        {
          title: "Leap check: 1992 % 4 = 0",
          body:
            "The leap flag is computed before anything touches February. First test: `1992 % 4 = 0`, so this part is true.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "year % 4", left: "1992", op: "%", right: "4", result: "0" },
            {
              kind: "vars",
              items: [{ name: "year % 4 == 0", value: "true", state: "active" }],
            },
          ],
        },
        {
          title: "1992 % 100 = 92 → leap = true",
          body:
            "Century years get the stricter test: if a year is divisible by 100, it is leap only when also divisible by 400. `1992 % 100 = 92`, so 1992 is not a century year and the first half of the `or` already decides: leap = true.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "year % 100", left: "1992", op: "%", right: "100", result: "92" },
            {
              kind: "vars",
              items: [
                { name: "year % 100 != 0", value: "true", state: "active" },
                { name: "leap", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "month = 7 → leap is ignored",
          body:
            "The condition is `month == 2 and leap`. `7 == 2` is false, so the whole condition is false no matter how `leap` came out - short-circuit `and` never even needs it.\n\nJuly's table entry is already correct.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "DAYS",
              values: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 1: "muted", 6: "active" },
              pointers: [{ name: "month", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "month == 2", value: "false" },
                { name: "leap", value: "true" },
                { name: "month == 2 and leap", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "February 2000: 28 becomes 29",
          body:
            "For `year = 2000, month = 2` the patch fires. 2000 % 100 = 0, but 2000 % 400 = 0, so leap is true: the table says 28 and the branch returns 29.\n\nThis is the case that makes the extra `% 400` test worth having.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "2000 % 100", left: "2000", op: "%", right: "100", result: "0" },
            {
              kind: "calc",
              label: "2000 % 400",
              left: "2000",
              op: "%",
              right: "400",
              result: "0",
              verdict: "match",
              verdictText: "leap → February gets 29",
            },
            {
              kind: "array",
              label: "DAYS",
              values: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 1: "found" },
              pointers: [{ name: "month", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "DAYS[1]", value: "28" },
                { name: "returned", value: "29", state: "found" },
              ],
            },
          ],
        },
        {
          title: "DAYS[7 - 1] = DAYS[6] = 31",
          body:
            "Back to the example: index `7 - 1 = 6` reads the table at July, and the table says 31.\n\nOne subtraction and one lookup - no branching at all.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "month - 1", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "array",
              label: "DAYS",
              values: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 6: "found" },
              pointers: [{ name: "month - 1", index: 6, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "31", sub: "DAYS[6] for July" },
          ],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed-form arithmetic",
      tagline: "No branch per month: 31 minus a parity trick, with February patched by 28 + leap.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "leap = 1 if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0 else 0",
        "if month == 2:",
        "    return 28 + leap",
        "return 31 - (month - 1) % 7 % 2",
      ],
      code: `def number_of_days(year, month):
    leap = 1 if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0 else 0
    if month == 2:
        return 28 + leap
    return 31 - (month - 1) % 7 % 2`,
      steps: [
        {
          title: "1992 % 4 = 0",
          body:
            "Same leap test, but now `leap` is a number: 1 for a leap year, 0 otherwise. First the divisibility by 4 - 1992 gives remainder 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "year % 4", left: "1992", op: "%", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "first half", value: "true", state: "active" }] },
          ],
        },
        {
          title: "1992 % 100 = 92 → leap = 1",
          body:
            "1992 is not a century year (92 is not 0), so the `and` is satisfied and `leap = 1`. The `or` never has to look at `% 400`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "year % 100", left: "1992", op: "%", right: "100", result: "92" },
            { kind: "vars", items: [{ name: "leap", value: "1", state: "found" }] },
          ],
        },
        {
          title: "month = 7 is not 2",
          body:
            "The February branch is checked now: `7 == 2` is false, so the pointer moves past it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "months",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 1: "compare", 6: "active" },
              pointers: [{ name: "month", index: 6 }],
            },
            { kind: "vars", items: [{ name: "month == 2", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "The skipped branch: 28 + 1 = 29",
          body:
            "Had the month been 2, the answer would be `28 + leap` = `28 + 1 = 29`.\n\nFor year = 2000 the same line gives 29 as well: 2000 % 400 = 0 makes leap 1, so February 2000 has 29 days.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "28 + leap", left: "28", op: "+", right: "1", result: "29" },
            { kind: "vars", items: [{ name: "February", value: "29 days", state: "found" }] },
          ],
        },
        {
          title: "month - 1 = 6",
          body:
            "Now the clever line: `31 - (month - 1) % 7 % 2`. Start inside the brackets: `7 - 1 = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "month - 1", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "array",
              label: "months",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
              states: { 6: "active" },
              pointers: [{ name: "month - 1", index: 6 }],
            },
          ],
        },
        {
          title: "6 % 7 = 6",
          body:
            "The first modulo wraps the position into 0..6. For July, 6 is already in range, so nothing changes - but for August (position 7) it would wrap to 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "calc", left: "6", op: "%", right: "7", result: "6" }],
        },
        {
          title: "6 % 2 = 0",
          body:
            "The second modulo keeps only the parity: 0 for a 31-day month, 1 for a 30-day month. July gets 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "calc", left: "6", op: "%", right: "2", result: "0" }],
        },
        {
          title: "31 - 0 = 31",
          body:
            "Finally subtract: `31 - 0 = 31` days for July. The whole month is decided by two modulos and one subtraction - constant time, constant space.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the double modulo works",
            text: "(month - 1) % 7 % 2 walks 0,1,0,1,... in the exact rhythm of 31/30-day months, and % 7 resets it after the July-August pair of 31s. February is the one month that breaks the rhythm, which is why it is handled before this line.",
          },
          visual: [
            {
              kind: "calc",
              left: "31",
              op: "−",
              right: "0",
              result: "31",
              verdict: "match",
              verdictText: "July has 31 days",
            },
            { kind: "answer", label: "return", value: "31", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
