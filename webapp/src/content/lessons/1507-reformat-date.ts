import type { Lesson } from "../../lib/types";

export const reformatDate: Lesson = {
  question: 1507,
  statement:
    "Given a date string in the form `Day Month Year` - for example `20th Oct 2052` - return it in the ISO format `YYYY-MM-DD`. The day carries an ordinal suffix (`st`, `nd`, `rd` or `th`) and the month is a three-letter abbreviation.",
  example: {
    input: 'date = "20th Oct 2052"',
    output: '"2052-10-20"',
    explanation: "Day 20, Oct is month 10, year 2052.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "split-map",
      name: "Split + month map",
      tagline: "Cut the string into three tokens, clean each one, then format with zero padding.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "day, month, year = date.split()",
        'day_num = int(day[:-2])        # drop "st"/"nd"/"rd"/"th"',
        "month_num = MONTHS[month]",
        'return f"{year}-{month_num:02d}-{day_num:02d}"',
      ],
      code: `def reformat_date(date):
    months = {"Jan": 1, "Feb": 2, "Mar": 3, "Apr": 4,
              "May": 5, "Jun": 6, "Jul": 7, "Aug": 8,
              "Sep": 9, "Oct": 10, "Nov": 11, "Dec": 12}
    day, month, year = date.split()
    day_num = int(day[:-2])
    month_num = months[month]
    return f"{year}-{month_num:02d}-{day_num:02d}"`,
      steps: [
        {
          title: "One string, three tokens",
          body:
            '`date.split()` cuts on spaces: `["20th", "Oct", "2052"]`. The order is fixed - day, month, year - so unpacking into three names is safe.\n\nEach token still needs work: the day has a suffix and the month is a name.',
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "date",
              chars: true,
              values: ["2", "0", "t", "h", " ", "O", "c", "t", " ", "2", "0", "5", "2"],
              states: { 4: "compare", 8: "compare" },
              caption: "spaces at index 4 and 8 are the split points",
            },
            {
              kind: "array",
              label: "tokens",
              values: ["20th", "Oct", "2052"],
              indexLabels: ["day", "month", "year"],
            },
          ],
        },
        {
          title: "Day: 20th → 20",
          body:
            'The day always ends with two suffix characters, so `day[:-2]` keeps everything before them: `"20th"[:-2]` = `"20"`. Then `int` gives 20.\n\nThe same slice removes `st`, `nd`, `rd` and `th` - no special cases.',
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: 'day = "20th"',
              chars: true,
              values: ["2", "0", "t", "h"],
              states: { 0: "active", 1: "active", 2: "out", 3: "out" },
              caption: "the last two characters are thrown away",
            },
            { kind: "vars", items: [{ name: "day_num", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Month: Oct → 10",
          body:
            'The month is a name, not a number, so use a lookup table: `months["Oct"]` is 10.\n\nTwelve rows cover the whole year, and a dictionary lookup is O(1) - no arithmetic on month names.',
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "months (excerpt)",
              entries: [
                { key: "Sep", value: "9", state: "muted" },
                { key: "Oct", value: "10", state: "found" },
                { key: "Nov", value: "11", state: "muted" },
                { key: "Dec", value: "12", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "month_num", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Year: 2052 needs nothing",
          body:
            'The year token is already four digits in the right order, so it goes into the result untouched.\n\nIt stays the string `"2052"` - we never do arithmetic on it.',
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "year",
              chars: true,
              values: ["2", "0", "5", "2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "year", value: '"2052"' }] },
          ],
        },
        {
          title: "Glue with dashes",
          body:
            'An f-string assembles the parts: `f"{year}-{month_num:02d}-{day_num:02d}"`. The `:02d` format forces **two digits**, so 10 and 20 pass through unchanged.\n\nResult: `2052-10-20`.',
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "0", "5", "2", "-", "1", "0", "-", "2", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "muted", 5: "active", 6: "active", 7: "muted", 8: "active", 9: "active" },
              caption: "year - month - day",
            },
            {
              kind: "vars",
              items: [
                { name: "year", value: '"2052"' },
                { name: "month_num:02d", value: '"10"', state: "active" },
                { name: "day_num:02d", value: '"20"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Why :02d matters",
          body:
            'Without padding, `6th Jun 1933` would become `1933-6-6`. With `:02d`, 6 turns into `06` for both month and day: `1933-06-06`.\n\nFor our input the function returns `2052-10-20`.',
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: '6th Jun 1933',
              chars: true,
              values: ["1", "9", "3", "3", "-", "0", "6", "-", "0", "6"],
              states: { 5: "found", 6: "found", 8: "found", 9: "found" },
              caption: "the padded zeros",
            },
            {
              kind: "answer",
              label: "return",
              value: "2052-10-20",
              sub: "canonical input · 6th Jun 1933 → 1933-06-06",
            },
          ],
        },
      ],
    },
    {
      id: "fixed-slices",
      name: "Fixed-position slices",
      tagline: "The format never changes width - read year, month and day straight from known offsets.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "year = int(date[-4:])",
        "month = MONTHS[date[-8:-5]]",
        "space = date.index(' ')",
        "day = int(date[:space - 2])",
        'return f"{year:04d}-{month:02d}-{day:02d}"',
      ],
      code: `def reformat_date(date):
    months = {"Jan": 1, "Feb": 2, "Mar": 3, "Apr": 4, "May": 5, "Jun": 6,
              "Jul": 7, "Aug": 8, "Sep": 9, "Oct": 10, "Nov": 11, "Dec": 12}
    year = int(date[-4:])
    month = months[date[-8:-5]]
    space = date.index(' ')
    day = int(date[:space - 2])
    return f"{year:04d}-{month:02d}-{day:02d}"`,
      steps: [
        {
          title: "Year lives in the last 4",
          body:
            "Every date has the same shape: `<day><suffix> <Mon> <YYYY>`. The year is always the last four characters, so `date[-4:]` grabs it without any split.\n\nNegative indexes count from the end - -4 is index 9 here.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "date",
              chars: true,
              values: ["2", "0", "t", "h", " ", "O", "c", "t", " ", "2", "0", "5", "2"],
              states: { 9: "active", 10: "active", 11: "active", 12: "active" },
              window: { from: 9, to: 12 },
              caption: "date[-4:]",
            },
            { kind: "vars", items: [{ name: "year", value: "2052" }] },
          ],
        },
        {
          title: "Month: date[-8:-5]",
          body:
            'Slice from -8 to -5: it starts at the beginning of the month and stops just before the space after it → `"Oct"`. Look it up: 10.\n\nCount on the tiles: indices 5, 6 and 7.',
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "date",
              chars: true,
              values: ["2", "0", "t", "h", " ", "O", "c", "t", " ", "2", "0", "5", "2"],
              states: { 5: "active", 6: "active", 7: "active" },
              window: { from: 5, to: 7 },
              caption: "date[-8:-5]",
            },
            {
              kind: "hash",
              label: "months (excerpt)",
              entries: [
                { key: "Sep", value: "9", state: "muted" },
                { key: "Oct", value: "10", state: "found" },
                { key: "Nov", value: "11", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "month", value: "10", state: "found" }] },
          ],
        },
        {
          title: "The first space is at 4",
          body:
            '`date.index(\' \')` returns 4 - the position right after `"20th"`.\n\nEverything before it is the day token; everything after it is month and year.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "date",
              chars: true,
              values: ["2", "0", "t", "h", " ", "O", "c", "t", " ", "2", "0", "5", "2"],
              states: { 4: "compare" },
              pointers: [{ name: "space", index: 4 }],
            },
            { kind: "vars", items: [{ name: "space", value: "4" }] },
          ],
        },
        {
          title: "Day ends two before the space",
          body:
            '`date[:space]` is `"20th"`; the suffix is exactly two characters, so `date[:space - 2]` = `date[:2]` = `"20"` → 20.\n\nFor a single-digit day like `6th`, space is 3 and the slice is `date[:1] = "6"` - still correct.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "date",
              chars: true,
              values: ["2", "0", "t", "h", " ", "O", "c", "t", " ", "2", "0", "5", "2"],
              states: { 0: "active", 1: "active", 2: "out", 3: "out" },
              window: { from: 0, to: 1 },
              caption: "date[:2]",
            },
            { kind: "vars", items: [{ name: "day", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Format and return",
          body:
            '`f"{year:04d}-{month:02d}-{day:02d}"` → `2052-10-20`.\n\nSame string as before, with fewer moves: no split list was ever built, so the extra space is O(1).',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "0", "5", "2", "-", "1", "0", "-", "2", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 5: "found", 6: "found", 8: "found", 9: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2052-10-20",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
