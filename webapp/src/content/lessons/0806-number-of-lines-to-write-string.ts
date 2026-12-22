import type { Lesson } from "../../lib/types";

export const numberOfLinesToWriteString: Lesson = {
  question: 806,
  statement:
    "You are given `widths`, the pen width of each lowercase letter (`widths[0]` for 'a', …, `widths[25]` for 'z'), and a string `s`. Write `s` left to right on lines that hold at most 100 units. Return `[number of lines used, width used by the last line]`.",
  example: {
    input: 'widths = [4,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10], s = "bbbcccdddaaa"',
    output: "[2, 4]",
    explanation: "bbbcccddd = 90 units, then the first two a's reach 98; the last a would make 102, so it wraps to line 2 with width 4.",
  },
  tags: ["Array", "String", "Simulation"],
  approaches: [
    {
      id: "expand-then-fill",
      name: "Expand widths, then fill lines",
      tagline: "First turn the string into a list of pen widths, then pack them greedily into 100-unit lines.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "per_char = [widths[ord(c) - ord('a')] for c in s]",
        "lines, used = 1, 0",
        "for w in per_char:",
        "    if used + w > 100:          # would overflow the line",
        "        lines += 1",
        "        used = w               # this char starts the next line",
        "    else:",
        "        used += w",
        "return [lines, used]",
      ],
      code: `def number_of_lines(widths, s):
    per_char = [widths[ord(c) - ord('a')] for c in s]
    lines, used = 1, 0
    for w in per_char:
        if used + w > 100:
            lines += 1
            used = w
        else:
            used += w
    return [lines, used]`,
      steps: [
        {
          title: "Translate every character to a width",
          body:
            "A character `c` lives at index `ord(c) - ord('a')`, so its pen width is a single array lookup. Expanding first makes the packing loop trivial - it only sees numbers.\n\nFor `\"bbbcccdddaaa\"` with `widths[0] = 4` (for 'a') and the rest 10, the list is `[10,10,10,10,10,10,10,10,10,4,4,4]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              indexLabels: [10, 10, 10, 10, 10, 10, 10, 10, 10, 4, 4, 4],
              caption: "the number under each tile is its pen width",
            },
          ],
        },
        {
          title: "First tile: 0 + 10 fits",
          body:
            "We start on line 1 with 0 units used. Before placing a character, check whether `used + w` would overflow: `0 + 10 = 10`, and 10 ≤ 100, so it fits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "lines", value: "1" }, { name: "used", value: "10", state: "new" }] },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10", verdict: "too-small", verdictText: "10 ≤ 100 → fits on line 1" },
          ],
        },
        {
          title: "Nine tiles → 90 units",
          body:
            "`bbbcccddd` is nine characters of width 10, so line 1 is at `9 × 10 = 90` units. Still under the limit, so nothing wraps.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            { kind: "vars", items: [{ name: "lines", value: "1" }, { name: "used", value: "90", state: "new" }] },
            { kind: "calc", left: "9", op: "×", right: "10", result: "90" },
          ],
        },
        {
          title: "First a: 90 + 4 = 94",
          body:
            "`'a'` has width 4. The candidate width is `90 + 4 = 94` - still ≤ 100, so it stays on line 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
            },
            { kind: "vars", items: [{ name: "lines", value: "1" }, { name: "used", value: "94", state: "new" }] },
            { kind: "calc", left: "90", op: "+", right: "4", result: "94", verdict: "too-small", verdictText: "94 ≤ 100 → fits" },
          ],
        },
        {
          title: "Second a: 94 + 4 = 98",
          body: "Another 4 units: `94 + 4 = 98`, still on line 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "active" },
            },
            { kind: "vars", items: [{ name: "lines", value: "1" }, { name: "used", value: "98", state: "new" }] },
            { kind: "calc", left: "94", op: "+", right: "4", result: "98", verdict: "too-small", verdictText: "98 ≤ 100 → fits" },
          ],
        },
        {
          title: "Last a: 98 + 4 = 102 → wrap",
          body:
            "The candidate width is `98 + 4 = 102`, which is greater than 100 - it would overflow. So a new line starts: `lines` becomes 2 and `used` resets to this character's width, 4.\n\nResetting to `w` (not 0) is important: the overflowing character is already written on the new line.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why used = w and not used = 0",
            text: "A character is atomic - it cannot be split across lines. The one that overflowed belongs entirely to the next line, so that line starts at width w.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "compare" },
            },
            { kind: "vars", items: [{ name: "lines", value: "2", state: "found" }, { name: "used", value: "4", state: "found" }] },
            { kind: "calc", left: "98", op: "+", right: "4", result: "102", verdict: "too-big", verdictText: "102 > 100 → line 2, used = 4" },
          ],
        },
        {
          title: "Return [2, 4]",
          body:
            "Two lines were used and the last line holds 4 units. On the all-10 example `\"abcdefghijklmnopqrstuvwxyz\"` the same code returns `[3, 60]`: 100 units per line, ten letters each.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "lines", value: "2", state: "found" }, { name: "used", value: "4", state: "found" }] },
            { kind: "answer", label: "return", value: "[2, 4]", sub: "2 lines, last line 4 units wide" },
          ],
        },
      ],
    },
    {
      id: "single-scan",
      name: "Single scan",
      tagline: "Add each width as you go; the moment the running total passes 100, start a new line at that character.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "lines, used = 1, 0",
        "for c in s:",
        "    w = widths[ord(c) - ord('a')]",
        "    used += w",
        "    if used > 100:",
        "        lines += 1",
        "        used = w",
        "return [lines, used]",
      ],
      code: `def number_of_lines(widths, s):
    lines, used = 1, 0
    for c in s:
        w = widths[ord(c) - ord('a')]
        used += w
        if used > 100:
            lines += 1
            used = w
    return [lines, used]`,
      steps: [
        {
          title: "First b: used = 10",
          body:
            "No per-character list is stored - each character's width is added straight to `used`.\n\nFirst `b` has width 10: `used = 0 + 10 = 10`, which does not exceed 100, so line 1 continues.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "lines", value: "1" }, { name: "used", value: "10", state: "new" }] },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10", verdict: "too-small", verdictText: "10 ≤ 100 → keep line 1" },
          ],
        },
        {
          title: "Nine characters → 90",
          body: "After `bbbcccddd` the running total is `9 × 10 = 90`, still within the 100-unit line.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            { kind: "vars", items: [{ name: "lines", value: "1" }, { name: "used", value: "90", state: "new" }] },
            { kind: "calc", left: "9", op: "×", right: "10", result: "90" },
          ],
        },
        {
          title: "First a: 90 + 4 = 94",
          body: "`used` becomes 94. Not over 100, so no wrap yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
            },
            { kind: "vars", items: [{ name: "lines", value: "1" }, { name: "used", value: "94", state: "new" }] },
            { kind: "calc", left: "90", op: "+", right: "4", result: "94", verdict: "too-small", verdictText: "94 ≤ 100 → keep line 1" },
          ],
        },
        {
          title: "Second a: 94 + 4 = 98",
          body: "`used` becomes 98 - the last units that still fit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "active" },
            },
            { kind: "vars", items: [{ name: "lines", value: "1" }, { name: "used", value: "98", state: "new" }] },
            { kind: "calc", left: "94", op: "+", right: "4", result: "98", verdict: "too-small", verdictText: "98 ≤ 100 → keep line 1" },
          ],
        },
        {
          title: "Last a: 98 + 4 = 102 > 100",
          body:
            "The running total is now `102`, which exceeds 100. The if-branch fires: `lines` becomes 2 and `used` is reset to `w = 4`, because this 'a' already belongs to line 2.\n\nThis is exactly the reference solution - one pass, two counters.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why O(1) space",
            text: "The expanded width list is never materialized: each width is consumed immediately, so only lines and used are stored.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "compare" },
            },
            { kind: "vars", items: [{ name: "lines", value: "2", state: "found" }, { name: "used", value: "4", state: "found" }] },
            { kind: "calc", left: "98", op: "+", right: "4", result: "102", verdict: "too-big", verdictText: "102 > 100 → line 2, used = 4" },
          ],
        },
        {
          title: "Return [2, 4]",
          body:
            "The loop ends: `[2, 4]`. Every character was touched once with constant extra work, so this single scan is already optimal for both time and space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s (packed)",
              chars: true,
              values: ["b", "b", "b", "c", "c", "c", "d", "d", "d", "a", "a", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found", 11: "found" },
              caption: "line 1 = 98 units, line 2 = 4 units",
            },
            { kind: "answer", label: "return", value: "[2, 4]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
