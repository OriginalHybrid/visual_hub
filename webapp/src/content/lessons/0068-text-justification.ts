import type { Lesson } from "../../lib/types";

export const textJustification: Lesson = {
  question: 68,
  statement:
    "Given an array of strings `words` and a width `maxWidth`, format the text into lines that are each exactly `maxWidth` characters wide and fully justified. Pack words greedily, spread the extra spaces as evenly as possible (leftmost gaps receive the remainder), and left-justify the last line.",
  example: {
    input: 'words = ["This", "is", "an", "example", "of", "text", "justification."], maxWidth = 16',
    output: '["This    is    an", "example  of text", "justification.  "]',
    explanation:
      'Line 1 has 8 letters and 8 spaces over 2 gaps; line 2 has 13 letters and 3 spaces over 2 gaps (extra space goes left); the last line is padded on the right.',
  },
  tags: ["Array", "String", "Simulation"],
  approaches: [
    {
      id: "spread-one-by-one",
      name: "Spread spaces one at a time",
      tagline: "Pack words greedily, then hand out leftover spaces round-robin from the left.",
      time: "O(n + L · maxWidth)",
      space: "O(maxWidth)",
      pseudocode: [
        "def justify(line, letters):",
        "    gaps = [0] * (len(line) - 1)",
        "    for k in range(maxWidth - letters):",
        "        gaps[k % len(gaps)] += 1",
        "    return line interleaved with gaps",
        "res, line, letters = [], [], 0",
        "for w in words:",
        "    if letters + len(w) + len(line) > maxWidth:",
        "        res.append(justify(line, letters))",
        "        line, letters = [], 0",
        "    line.append(w)",
        "    letters += len(w)",
        "res.append(' '.join(line).ljust(maxWidth))",
        "return res",
      ],
      code: `def justify(line, letters, maxWidth):
    if len(line) == 1:
        return line[0].ljust(maxWidth)
    gaps = [0] * (len(line) - 1)
    for k in range(maxWidth - letters):
        gaps[k % len(gaps)] += 1
    out = line[0]
    for i, g in enumerate(gaps):
        out += " " * g + line[i + 1]
    return out

def full_justify(words, maxWidth):
    res, line, letters = [], [], 0
    for w in words:
        if letters + len(w) + len(line) > maxWidth:
            res.append(justify(line, letters, maxWidth))
            line, letters = [], 0
        line.append(w)
        letters += len(w)
    res.append(" ".join(line).ljust(maxWidth))
    return res`,
      steps: [
        {
          title: "Start packing the first line",
          body:
            "`line` collects the words of the current row, `letters` counts only their characters - spaces are decided later.\n\nA new word `w` fits when `letters + len(w) + len(line) <= maxWidth`: the gaps already inside the line, plus one space before `w`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
            },
            {
              kind: "vars",
              items: [
                { name: "maxWidth", value: "16" },
                { name: "line", value: "[]" },
                { name: "letters", value: "0" },
              ],
            },
          ],
        },
        {
          title: "This, is, an fit → 8 letters",
          body:
            "The first three words all pass the fit test (4 ≤ 16, 7 ≤ 16, 10 ≤ 16) and are appended.\n\n`letters` only adds their characters: `4 + 2 + 2 = 8`. The line now holds 3 words, so there are 2 gaps waiting for spaces.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "begin", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "letters", left: "4 + 2", op: "+", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "letters", value: "8", state: "active" }, { name: "gaps", value: "2" }] },
          ],
        },
        {
          title: "example would need 18 → too wide",
          body:
            "`letters = 8`, `len(example) = 7`, and 3 spaces are required (2 between the words in the line + 1 before `example`).\n\nFirst `8 + 7 = 15`, then `15 + 3 = 18`. Since 18 > 16, `example` cannot join - the line is full.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "begin", index: 0 },
                { name: "i", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "8", op: "+", right: "7", result: "15" },
            {
              kind: "calc",
              left: "15",
              op: "+",
              right: "3",
              result: "18",
              verdict: "too-big",
              verdictText: "18 > maxWidth 16",
            },
          ],
        },
        {
          title: "Line is full → justify it",
          body:
            "Flush the line: 3 words, 8 letters, so `maxWidth - letters = 16 - 8 = 8` spaces must be spread over `3 - 1 = 2` gaps.\n\nThe helper starts with an empty gap list `[0, 0]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "spaces", left: "16", op: "−", right: "8", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "gaps", value: "2" },
                { name: "gaps list", value: "[0, 0]" },
              ],
            },
          ],
        },
        {
          title: "Hand out 8 spaces round-robin",
          body:
            "`k` runs from 0 to 7 and each space goes to gap `k % 2`: gap 0, gap 1, gap 0, gap 1...\n\nAfter 8 spaces each gap holds exactly 4. Because gaps are filled left to right, leftover spaces always land on the left.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why the left gap gets the remainder",
            text: "With 3 spaces over 2 gaps the cycle is 0, 1, 0 - so gap 0 ends with 2 and gap 1 with 1. The round-robin is exactly the evenness rule.",
          },
          visual: [
            {
              kind: "array",
              label: "gaps",
              values: [4, 4],
              indexLabels: ["gap 0", "gap 1"],
              states: { 0: "found", 1: "found" },
              caption: "spaces per gap after 8 turns",
            },
            { kind: "vars", items: [{ name: "spaces handed out", value: "8" }, { name: "k", value: "0..7" }] },
          ],
        },
        {
          title: "Line 1 is exactly 16 characters",
          body:
            "Interleave the words and the gaps: `This` + 4 spaces + `is` + 4 spaces + `an`.\n\n4 + 4 + 2 + 4 + 2 = 16 - the line is complete and goes into `res`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "res[0]",
              chars: true,
              values: ["T", "h", "i", "s", " ", " ", " ", " ", "i", "s", " ", " ", " ", " ", "a", "n"],
              states: {
                0: "active",
                1: "active",
                2: "active",
                3: "active",
                8: "active",
                9: "active",
                14: "active",
                15: "active",
              },
              caption: "16 characters",
            },
          ],
        },
        {
          title: "Pack line 2 → 13 letters",
          body:
            "Reset `line = []` and `letters = 0`, then pack again: `example` (7), `of` (2), `text` (4).\n\n`7 + 2 + 4 = 13` letters across 3 words - and `text` fit at the limit: `9 + 4 + 2 = 15 ≤ 16`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "visited", 5: "active" },
              pointers: [
                { name: "begin", index: 3 },
                { name: "i", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", label: "letters", left: "7 + 2", op: "+", right: "4", result: "13" },
          ],
        },
        {
          title: "justification. needs 30 → too wide",
          body:
            "`letters = 13`, `len(justification.) = 14`, 3 minimum spaces: `13 + 14 = 27`, then `27 + 3 = 30`.\n\n30 > 16, so flush line 2 as well.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "compare" },
              pointers: [
                { name: "begin", index: 3 },
                { name: "i", index: 6, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", left: "13", op: "+", right: "14", result: "27" },
            {
              kind: "calc",
              left: "27",
              op: "+",
              right: "3",
              result: "30",
              verdict: "too-big",
              verdictText: "30 > maxWidth 16",
            },
          ],
        },
        {
          title: "3 spaces over 2 gaps → [2, 1]",
          body:
            "`16 - 13 = 3` spaces for 2 gaps. Round-robin: k = 0 → gap 0, k = 1 → gap 1, k = 2 → gap 0.\n\nThe final split is `[2, 1]` - the left gap keeps the extra space.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "spaces", left: "16", op: "−", right: "13", result: "3" },
            {
              kind: "array",
              label: "gaps",
              values: [2, 1],
              indexLabels: ["gap 0", "gap 1"],
              states: { 0: "found", 1: "active" },
              caption: "spaces per gap after 3 turns",
            },
          ],
        },
        {
          title: "Last line: left-justified",
          body:
            "After the loop only `justification.` remains. The last line is special: one space between words and the rest of the padding on the right.\n\nIt already has 14 characters, so `14 + 2 = 16` - append two spaces.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "padding", left: "14", op: "+", right: "2", result: "16" },
            {
              kind: "array",
              label: "res[2]",
              chars: true,
              values: [
                "j", "u", "s", "t", "i", "f", "i", "c",
                "a", "t", "i", "o", "n", ".", " ", " ",
              ],
              states: { 14: "muted", 15: "muted" },
              caption: "16 characters - trailing spaces on purpose",
            },
          ],
        },
        {
          title: "Return the three lines",
          body:
            "Every line is exactly 16 characters. Greedy packing is the right call here: adding one more word would always overflow, and the evenness rule fixes exactly where each space goes.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["This    is    an", "example  of text", "justification.  "]',
              sub: "3 lines · each exactly 16 characters",
            },
          ],
        },
      ],
    },
    {
      id: "greedy-divmod",
      name: "Greedy pack + divmod",
      tagline: "Same greedy packing, but each line's spaces come from one divmod instead of a loop.",
      time: "O(n)",
      space: "O(maxWidth)",
      pseudocode: [
        "def build(line, letters):",
        "    gaps = len(line) - 1",
        "    spaces = maxWidth - letters",
        "    base, extra = divmod(spaces, gaps)",
        "    gap i gets base, +1 while i < extra",
        "    return line joined with those gaps",
        "res, line, letters = [], [], 0",
        "for w in words:",
        "    if letters + len(w) + len(line) > maxWidth:",
        "        res.append(build(line, letters))",
        "        line, letters = [], 0",
        "    line.append(w)",
        "    letters += len(w)",
        "res.append(' '.join(line).ljust(maxWidth))",
        "return res",
      ],
      code: `def build(line, letters, maxWidth):
    if len(line) == 1:
        return line[0].ljust(maxWidth)
    gaps = len(line) - 1
    spaces = maxWidth - letters
    base, extra = divmod(spaces, gaps)
    out = []
    for i in range(gaps):
        share = base + (1 if i < extra else 0)
        out.append(line[i] + " " * share)
    out.append(line[-1])
    return "".join(out)

def full_justify(words, maxWidth):
    res, line, letters = [], [], 0
    for w in words:
        if letters + len(w) + len(line) > maxWidth:
            res.append(build(line, letters, maxWidth))
            line, letters = [], 0
        line.append(w)
        letters += len(w)
    res.append(" ".join(line).ljust(maxWidth))
    return res`,
      steps: [
        {
          title: "Pack greedily, split with divmod",
          body:
            "The packing loop is unchanged. The new idea is inside `build`: with `spaces` spaces and `g = len(line) - 1` gaps, `divmod(spaces, g)` gives `(base, extra)`.\n\nEvery gap gets `base`, and the first `extra` gaps get one more - the leftmost gaps - in O(1) instead of a round-robin loop.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "maxWidth", value: "16" },
                { name: "line", value: "[]" },
                { name: "letters", value: "0" },
              ],
            },
          ],
        },
        {
          title: "This, is, an → 8 letters",
          body:
            "Three words fit, so `letters = 4 + 2 + 2 = 8` and there are 2 gaps between them.\n\nNothing is rendered yet - the line keeps collecting words until the next one would overflow.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "begin", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "letters", left: "4 + 2", op: "+", right: "2", result: "8" },
          ],
        },
        {
          title: "example needs 18 → flush",
          body:
            "`8 + 7 = 15` for the letters, `15 + 3 = 18` including the 3 spaces. 18 beats the width of 16, so the current line is rendered first.\n\n`example` will start the next line.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "begin", index: 0 },
                { name: "i", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "8", op: "+", right: "7", result: "15" },
            {
              kind: "calc",
              left: "15",
              op: "+",
              right: "3",
              result: "18",
              verdict: "too-big",
              verdictText: "18 > maxWidth 16",
            },
          ],
        },
        {
          title: "Justify: divmod(8, 2) = (4, 0)",
          body:
            "Inside `build`: `spaces = 16 - 8 = 8` and `gaps = 2`, so `divmod(8, 2) = (4, 0)`.\n\nEach gap gets 4 spaces and no gap gets an extra. The words are joined: `This    is    an`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "spaces", left: "16", op: "−", right: "8", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "gaps", value: "2" },
                { name: "base", value: "4", state: "active" },
                { name: "extra", value: "0" },
              ],
            },
            {
              kind: "array",
              label: "res[0]",
              chars: true,
              values: ["T", "h", "i", "s", " ", " ", " ", " ", "i", "s", " ", " ", " ", " ", "a", "n"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 8: "active", 9: "active", 14: "active", 15: "active" },
              caption: "16 characters",
            },
          ],
        },
        {
          title: "Pack line 2 → 13 letters",
          body:
            "Reset and pack `example`, `of`, `text`: `7 + 2 + 4 = 13` letters, 2 gaps.\n\n`text` fit because 13 + 2 = 15 ≤ 16 - one more character and it would not have.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "visited", 5: "active" },
              pointers: [
                { name: "begin", index: 3 },
                { name: "i", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", label: "letters", left: "7 + 2", op: "+", right: "4", result: "13" },
          ],
        },
        {
          title: "justification. needs 30 → flush",
          body:
            "`13 + 14 = 27`, and with the 3 spaces `27 + 3 = 30 > 16`.\n\nLine 2 is complete: 3 words, 13 letters.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["This", "is", "an", "example", "of", "text", "justification."],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "compare" },
              pointers: [
                { name: "begin", index: 3 },
                { name: "i", index: 6, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", left: "13", op: "+", right: "14", result: "27" },
            {
              kind: "calc",
              left: "27",
              op: "+",
              right: "3",
              result: "30",
              verdict: "too-big",
              verdictText: "30 > maxWidth 16",
            },
          ],
        },
        {
          title: "Justify: divmod(3, 2) = (1, 1)",
          body:
            "`spaces = 16 - 13 = 3`, `gaps = 2`, so `divmod(3, 2) = (1, 1)`.\n\nEach gap gets 1, and the first (leftmost) gap gets the extra: `[2, 1]`. Joined: `example  of text`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "spaces", left: "16", op: "−", right: "13", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "gaps", value: "2" },
                { name: "base", value: "1" },
                { name: "extra", value: "1", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "gaps",
              values: [2, 1],
              indexLabels: ["gap 0", "gap 1"],
              states: { 0: "found", 1: "active" },
              caption: "base + 1 for the first extra gaps",
            },
            {
              kind: "array",
              label: "res[1]",
              chars: true,
              values: ["e", "x", "a", "m", "p", "l", "e", " ", " ", "o", "f", " ", "t", "e", "x", "t"],
              caption: "16 characters",
            },
          ],
        },
        {
          title: "Last line: ljust(16)",
          body:
            "`justification.` is the only word left, so the final line is left-justified: join with single spaces, then pad the rest.\n\n`14 + 2 = 16`.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "padding", left: "14", op: "+", right: "2", result: "16" },
            {
              kind: "array",
              label: "res[2]",
              chars: true,
              values: ["j", "u", "s", "t", "i", "f", "i", "c", "a", "t", "i", "o", "n", ".", " ", " "],
              states: { 14: "muted", 15: "muted" },
              caption: "trailing spaces, not justified",
            },
          ],
        },
        {
          title: "Return all lines",
          body:
            "Packing is one pass over the words and each line's spacing is one `divmod` - O(n) overall, with O(maxWidth) temporary space per line.",
          pseudoLine: 15,
          codeLine: 23,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["This    is    an", "example  of text", "justification.  "]',
              sub: "O(n) time · O(maxWidth) space",
            },
          ],
        },
      ],
    },
  ],
};
