import type { Lesson } from "../../lib/types";

export const printVertically: Lesson = {
  question: 1324,
  statement:
    "Given a string `s` of words separated by single spaces, return the words printed vertically: line `k` holds the `k`-th character of every word. Words too short for a line contribute a space, and trailing spaces are removed from every line.",
  example: {
    input: 's = "HOW ARE YOU"',
    output: '["HAY","ORO","WEU"]',
    explanation: "The first letters are H, A, Y; the second O, R, O; the third W, E, U.",
  },
  tags: ["String", "Simulation"],
  approaches: [
    {
      id: "column-scan",
      name: "Column scan",
      tagline: "The most literal reading: for every column index, walk all the words and glue their characters together.",
      time: "O(w · L)",
      space: "O(w · L)",
      pseudocode: [
        "words = s.split()",
        "max_len = max(len(w) for w in words)",
        "lines = []",
        "for col in range(max_len):",
        '    line = ""',
        "    for word in words:",
        '        line += word[col] if col < len(word) else " "',
        "    lines.append(line.rstrip())",
        "return lines",
      ],
      code: `def print_vertically(s):
    words = s.split()
    max_len = max(len(w) for w in words)
    lines = []
    for col in range(max_len):
        line = ""
        for word in words:
            if col < len(word):
                line += word[col]
            else:
                line += " "
        lines.append(line.rstrip())
    return lines`,
      steps: [
        {
          title: "Split into words",
          body:
            '`s.split()` cuts at the spaces: `words = ["HOW", "ARE", "YOU"]`. The answer is built column by column - the k-th output line is the k-th letter of every word.\n\nEvery word here has 3 letters, so expect 3 lines.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["HOW", "ARE", "YOU"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "Tallest word sets the height",
          body:
            "`max_len = 3`, so `for col in range(max_len)` visits columns 0, 1 and 2 - one per output line.\n\nA word that does not reach a column contributes a space there instead of a letter.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["HOW", "ARE", "YOU"],
              indexLabels: [3, 3, 3],
              caption: "letters in each word",
            },
            { kind: "vars", items: [{ name: "max_len", value: "3" }] },
          ],
        },
        {
          title: "Column 0: H, A, Y",
          body:
            '`col = 0`. The inner loop visits each word and appends `word[0]`: `H`, then `A`, then `Y`.\n\n`line` becomes `"HAY"` - the first output line, before any trimming.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "lines being built",
              rows: [["H", "A", "Y"]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row = output line · column = word",
            },
            {
              kind: "vars",
              items: [
                { name: "col", value: "0" },
                { name: "line", value: "HAY" },
              ],
            },
          ],
        },
        {
          title: "rstrip → store HAY",
          body:
            '`line.rstrip()` strips trailing spaces - there are none, because all three words have a letter in column 0 - and the result is appended to `lines`.\n\n`lines = ["HAY"]`.',
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "lines being built",
              rows: [["H", "A", "Y"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "array", label: "lines", values: ["HAY"], states: { 0: "active" } },
          ],
        },
        {
          title: "Column 1: O, R, O",
          body:
            '`col = 1`: the second letters. `O` from HOW, `R` from ARE, `O` from YOU → `line = "ORO"`.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "lines being built",
              rows: [
                ["H", "A", "Y"],
                ["O", "R", "O"],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "col", value: "1" },
                { name: "line", value: "ORO" },
              ],
            },
          ],
        },
        {
          title: "Store ORO",
          body:
            'Trim and append: `lines = ["HAY", "ORO"]`.\n\nTwo lines done, one to go.',
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "lines being built",
              rows: [
                ["H", "A", "Y"],
                ["O", "R", "O"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            {
              kind: "array",
              label: "lines",
              values: ["HAY", "ORO"],
              states: { 0: "found", 1: "active" },
            },
          ],
        },
        {
          title: "Column 2: W, E, U",
          body:
            '`col = 2`: `W`, `E`, `U` → `line = "WEU"`. This is the last column, so the outer loop ends after storing it.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "lines being built",
              rows: [
                ["H", "A", "Y"],
                ["O", "R", "O"],
                ["W", "E", "U"],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "col", value: "2" },
                { name: "line", value: "WEU" },
              ],
            },
          ],
        },
        {
          title: "Store WEU",
          body:
            '`lines = ["HAY", "ORO", "WEU"]` - every column has been read and trimmed.',
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "lines being built",
              rows: [
                ["H", "A", "Y"],
                ["O", "R", "O"],
                ["W", "E", "U"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            {
              kind: "array",
              label: "lines",
              values: ["HAY", "ORO", "WEU"],
              states: { 0: "found", 1: "found", 2: "active" },
            },
          ],
        },
        {
          title: "Return all lines",
          body:
            '`return lines` hands back `["HAY","ORO","WEU"]`.\n\nThe nested loops read every word once per column: `max_len × len(words)` character checks. The next approach does the same transpose with one built-in call.',
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["HAY","ORO","WEU"]',
              sub: "O(w·L) time · O(w·L) space",
            },
          ],
        },
      ],
    },
    {
      id: "zip-longest",
      name: "zip_longest + rstrip",
      tagline: "Transpose the words with zip_longest: one tuple per output line, padded with spaces, then trimmed.",
      time: "O(w · L)",
      space: "O(w · L)",
      pseudocode: [
        "words = s.split()",
        "lines = []",
        'for column in zip_longest(*words, fillvalue=" "):',
        '    lines.append("".join(column).rstrip())',
        "return lines",
      ],
      code: `from itertools import zip_longest
def print_vertically(s):
    words = s.split()
    lines = []
    for column in zip_longest(*words, fillvalue=" "):
        lines.append("".join(column).rstrip())
    return lines`,
      steps: [
        {
          title: "Split, as before",
          body:
            '`words = ["HOW", "ARE", "YOU"]`. Now the transpose itself is handed to `zip_longest`.',
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["HOW", "ARE", "YOU"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "zip_longest transposes the words",
          body:
            '`zip_longest(*words)` yields one tuple per column: `(H, A, Y)`, then `(O, R, O)`, then `(W, E, U)` - the words are read in parallel, turning rows into columns.\n\nUnlike plain `zip`, it does not stop at the shortest word: `fillvalue=" "` pads missing characters with a space.',
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "words as rows",
              rows: [
                ["H", "O", "W"],
                ["A", "R", "E"],
                ["Y", "O", "U"],
              ],
              caption: "each column is one tuple",
            },
            { kind: "vars", items: [{ name: "fillvalue", value: '" "' }] },
          ],
        },
        {
          title: "Column 0 → HAY",
          body:
            'First tuple `(H, A, Y)`: `"".join(column)` glues it into `"HAY"` and `rstrip()` removes trailing spaces.\n\nThe result is appended: `lines = ["HAY"]`.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "words as rows",
              rows: [
                ["H", "O", "W"],
                ["A", "R", "E"],
                ["Y", "O", "U"],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
            },
            { kind: "array", label: "lines", values: ["HAY"] },
          ],
        },
        {
          title: "Column 1 → ORO",
          body:
            'Second tuple `(O, R, O)` → `"ORO"` → appended: `lines = ["HAY", "ORO"]`.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "words as rows",
              rows: [
                ["H", "O", "W"],
                ["A", "R", "E"],
                ["Y", "O", "U"],
              ],
              states: {
                "0,0": "found",
                "1,0": "found",
                "2,0": "found",
                "0,1": "active",
                "1,1": "active",
                "2,1": "active",
              },
            },
            {
              kind: "array",
              label: "lines",
              values: ["HAY", "ORO"],
              states: { 0: "found", 1: "active" },
            },
          ],
        },
        {
          title: "Column 2 → WEU",
          body:
            'Third tuple `(W, E, U)` → `"WEU"` → `lines = ["HAY", "ORO", "WEU"]`. The iterator is exhausted.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "words as rows",
              rows: [
                ["H", "O", "W"],
                ["A", "R", "E"],
                ["Y", "O", "U"],
              ],
              states: {
                "0,1": "found",
                "1,1": "found",
                "2,1": "found",
                "0,2": "active",
                "1,2": "active",
                "2,2": "active",
              },
            },
            {
              kind: "array",
              label: "lines",
              values: ["HAY", "ORO", "WEU"],
              states: { 0: "found", 1: "found", 2: "active" },
            },
          ],
        },
        {
          title: "fillvalue in action",
          body:
            'Take `s = "TO BE OR NOT TO BE"`. The third tuple is `(␣, ␣, ␣, T, ␣, ␣)` - five words are too short, so `fillvalue` supplies spaces.\n\n`"".join` gives `"␣␣␣T␣␣"`; `rstrip()` cuts the trailing two but keeps the leading three: `"␣␣␣T"`. That is exactly LeetCode\'s third line `"   T"`.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "words as rows (padded)",
              rows: [
                ["T", "O", "␣"],
                ["B", "E", "␣"],
                ["O", "R", "␣"],
                ["N", "O", "T"],
                ["T", "O", "␣"],
                ["B", "E", "␣"],
              ],
              states: {
                "0,2": "muted",
                "1,2": "muted",
                "2,2": "muted",
                "3,2": "active",
                "4,2": "muted",
                "5,2": "muted",
              },
              caption: "␣ = a padding space",
            },
            {
              kind: "vars",
              items: [
                { name: "join", value: "␣␣␣T␣␣" },
                { name: "rstrip", value: "␣␣␣T", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the lines",
          body:
            '`return lines` → `["HAY","ORO","WEU"]`.\n\nElegant, but `zip_longest` still reads every word up to the longest length - the same O(w·L) as the nested loops.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["HAY","ORO","WEU"]',
              sub: "O(w·L) time · O(w·L) space",
            },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass, growing lines",
      tagline: "Place each character directly into its line, padding only as much as alignment needs.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "lines = []",
        "for i, word in enumerate(s.split()):",
        "    for j, ch in enumerate(word):",
        '        if j == len(lines): lines.append("")',
        '        lines[j] += " " * (i - len(lines[j])) + ch',
        "return [line.rstrip() for line in lines]",
      ],
      code: `def print_vertically(s):
    lines = []
    for i, word in enumerate(s.split()):
        for j, ch in enumerate(word):
            if j == len(lines):
                lines.append("")
            lines[j] += " " * (i - len(lines[j])) + ch
    return [line.rstrip() for line in lines]`,
      steps: [
        {
          title: "i = 0 · word TO",
          body:
            'Instead of scanning columns, place each character straight into its final line. The outer loop gives each word its index `i` - the column it belongs to.\n\nStarting with `TO`: every character `ch` at position `j` belongs to line `j`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["TO", "BE", "OR", "NOT", "TO", "BE"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "lines", entries: [], emptyHint: "no lines yet" },
          ],
        },
        {
          title: "T and O open two rows",
          body:
            'For `j = 0`: there is no line 0 yet (`j == len(lines)`), so an empty line is appended, then `T` lands in it → `"T"`.\n\nSame for `j = 1`: create line 1, put `O` there. Now `lines = ["T", "O"]`.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "lines",
              rows: [["T"], ["O"]],
              states: { "0,0": "active", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0..1" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · BE appends",
          body:
            '`B` goes to line 0, `E` to line 1. Each line already has 1 character and `i = 1`, so the padding `" " * (i - len(line))` is empty.\n\n`lines = ["TB", "OE"]`.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "lines",
              rows: [
                ["T", "B"],
                ["O", "E"],
              ],
              states: { "0,1": "active", "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "i = 2 · OR",
          body:
            'Same alignment: `len(line) == i == 2` for both rows, so no pad is needed. `lines = ["TBO", "OER"]`.\n\nPadding only kicks in when an earlier word was shorter than the current index.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "lines",
              rows: [
                ["T", "B", "O"],
                ["O", "E", "R"],
              ],
              states: { "0,2": "active", "1,2": "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "2" }] },
          ],
        },
        {
          title: "i = 3 · NOT needs a pad",
          body:
            '`N` → line 0, `O` → line 1 as usual. Then `j = 2`: line 2 does not exist yet, so it is created empty; before `T` is added we pad to column 3 with `" " * (3 - 0)` = three spaces.\n\n`lines = ["TBON", "OERO", "␣␣␣T"]`.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "lines",
              rows: [
                ["T", "B", "O", "N"],
                ["O", "E", "R", "O"],
                ["␣", "␣", "␣", "T"],
              ],
              states: { "2,0": "muted", "2,1": "muted", "2,2": "muted", "2,3": "active" },
              caption: "␣ = padding space",
            },
            { kind: "calc", label: "padding = i − len(line)", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "i = 4 · TO",
          body:
            'Both rows already hold 4 characters, so `T` and `O` append with no padding: `lines = ["TBONT", "OEROO"]`.\n\nLine 2 is untouched - the word TO has no third letter.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "lines",
              rows: [
                ["T", "B", "O", "N", "T"],
                ["O", "E", "R", "O", "O"],
                ["␣", "␣", "␣", "T"],
              ],
              states: { "0,4": "active", "1,4": "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "4" }] },
          ],
        },
        {
          title: "i = 5 · BE",
          body:
            'Last word: `lines = ["TBONTB", "OEROOE", "␣␣␣T"]`. The outer loop has no words left.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "lines",
              rows: [
                ["T", "B", "O", "N", "T", "B"],
                ["O", "E", "R", "O", "O", "E"],
                ["␣", "␣", "␣", "T"],
              ],
              states: { "0,5": "active", "1,5": "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "5" }] },
          ],
        },
        {
          title: "rstrip every line",
          body:
            'The list comprehension trims trailing spaces from each line. `"␣␣␣T"` keeps its leading spaces - they are real content, only the end is trimmed.\n\nResult: `["TBONTB", "OEROOE", "   T"]`. Every character was placed exactly once, so this is O(n) in the input length.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "lines",
              rows: [
                ["T", "B", "O", "N", "T", "B"],
                ["O", "E", "R", "O", "O", "E"],
                ["␣", "␣", "␣", "T"],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found", "2,3": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["TBONTB","OEROOE","   T"]',
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
