import type { Lesson } from "../../lib/types";

export const removeComments: Lesson = {
  question: 722,
  statement:
    "Given `source`, a list of code lines, remove the comments. `//` starts a line comment that runs to the end of its line; `/*` and `*/` delimit a block comment, which can span several lines. Return the remaining code as a list of lines, dropping lines that become empty.",
  example: {
    input: 'source = ["a/*comment", "line", "more_comment*/b"]',
    output: '["ab"]',
    explanation:
      "The block opens inside line 0 and closes in line 2, so the surviving characters `a` and `b` are glued into one line.",
  },
  tags: ["Array", "String", "Simulation"],
  approaches: [
    {
      id: "line-scanner",
      name: "Line scanner with in_block",
      tagline: "Walk each line character by character, copying code and remembering whether a block comment is still open.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "result, buffer = [], []; in_block = False",
        "for line in source:",
        "    i = 0",
        "    while i < len(line):",
        "        if not in_block and line[i:i+2] == \"/*\":",
        "            in_block = True; i += 1        # skip the '*'",
        "        elif in_block and line[i:i+2] == \"*/\":",
        "            in_block = False; i += 1       # skip the '/'",
        "        elif not in_block and line[i:i+2] == \"//\":",
        "            break",
        "        elif not in_block:",
        "            buffer.append(line[i])",
        "        i += 1",
        "    if buffer and not in_block:",
        "        result.append(\"\".join(buffer)); buffer = []",
        "return result",
      ],
      code: `def remove_comments(source):
    result, buffer = [], []
    in_block = False
    for line in source:
        i = 0
        while i < len(line):
            if not in_block and line[i:i+2] == "/*":
                in_block = True
                i += 1
            elif in_block and line[i:i+2] == "*/":
                in_block = False
                i += 1
            elif not in_block and line[i:i+2] == "//":
                break
            elif not in_block:
                buffer.append(line[i])
            i += 1
        if buffer and not in_block:
            result.append("".join(buffer))
            buffer = []
    return result`,
      steps: [
        {
          title: "Setup: not inside a block",
          body:
            "The scanner walks the source line by line, copying ordinary characters into `buffer`. `in_block` remembers whether a `/* ... */` comment is still open from an earlier line.\n\nThe example has 3 lines; we start on line 0 with an empty buffer.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "source",
              values: ["a/*comment", "line", "more_comment*/b"],
              pointers: [{ name: "line", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "in_block", value: "False" },
                { name: "buffer", value: '""' },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'a' is ordinary code",
          body:
            "Check the pair `line[0:2] = \"a/\"`: it is not `/*`, not `*/` (we are not in a block anyway) and not `//`. So the last branch runs and `a` is appended: `buffer = \"a\"`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: 'line = "a/*comment"',
              chars: true,
              values: ["a", "/", "*", "c", "o", "m", "m", "e", "n", "t"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "line[0:2]", value: '"a/"' },
                { name: "buffer", value: '"a"' },
              ],
            },
          ],
        },
        {
          title: "i = 1: line[1:3] = '/*' → open a block",
          body:
            "`in_block` is still False, and this pair is exactly `/*`. Flip `in_block = True` and advance one extra position so the `*` is not scanned again: `i` jumps to 3.\n\nThe pair check happens before the flag changes - that ordering is the whole state machine.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'line = "a/*comment"',
              chars: true,
              values: ["a", "/", "*", "c", "o", "m", "m", "e", "n", "t"],
              states: { 0: "visited", 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "line[1:3]", value: '"/*"' },
                { name: "in_block", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Skip the rest of line 0 inside the block",
          body:
            "Now `in_block = True`, so ordinary characters are ignored: for i = 3 … 9 no branch appends anything, `i` just advances to the end of the line.\n\n`buffer` is still \"a\".",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: 'line = "a/*comment"',
              chars: true,
              values: ["a", "/", "*", "c", "o", "m", "m", "e", "n", "t"],
              states: {
                0: "visited",
                1: "out",
                2: "out",
                3: "muted",
                4: "muted",
                5: "muted",
                6: "muted",
                7: "muted",
                8: "muted",
                9: "muted",
              },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "vars",
              items: [
                { name: "in_block", value: "True" },
                { name: "buffer", value: '"a"' },
              ],
            },
          ],
        },
        {
          title: "End of line 0: do not flush",
          body:
            "The flush condition is `buffer and not in_block`: the buffer is non-empty, but `in_block` is True, so the whole condition is False. The buffered `a` is carried to the next line.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "buffer", value: '"a"' },
                { name: "in_block", value: "True" },
                { name: "flush?", value: "False", state: "muted" },
              ],
            },
            { kind: "hash", label: "result", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "Line 1 'line' is swallowed too",
          body:
            "Every character of line 1 sits inside the block - no `*/` appears - so nothing is appended and nothing is flushed. The buffer stays \"a\".",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'line = "line"',
              chars: true,
              values: ["l", "i", "n", "e"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "in_block", value: "True" },
                { name: "buffer", value: '"a"' },
              ],
            },
          ],
        },
        {
          title: "Line 2: scan for the closing '*/'",
          body:
            "Still in the block, the scanner tests each pair against `*/`. At i = 12 the pair `line[12:14]` is exactly `*/` - the two marker characters of `more_comment*/b`.\n\nUntil then every character is skipped.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'line = "more_comment*/b"',
              chars: true,
              values: ["m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b"],
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "muted",
                4: "muted",
                5: "muted",
                6: "muted",
                7: "muted",
                8: "muted",
                9: "muted",
                10: "muted",
                11: "muted",
                12: "compare",
                13: "compare",
              },
              pointers: [{ name: "i", index: 12 }],
            },
            {
              kind: "vars",
              items: [
                { name: "in_block", value: "True" },
                { name: "line[12:14]", value: '"*/"' },
              ],
            },
          ],
        },
        {
          title: "i = 12: '*/' closes the block",
          body:
            "Set `in_block = False` and skip both marker characters: `i` becomes 14, pointing at `b`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: 'line = "more_comment*/b"',
              chars: true,
              values: ["m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b"],
              states: { 12: "out", 13: "out", 14: "active" },
              pointers: [{ name: "i", index: 14 }],
            },
            { kind: "vars", items: [{ name: "in_block", value: "False", state: "found" }] },
          ],
        },
        {
          title: "i = 14: 'b' is ordinary → buffer 'ab'",
          body:
            "Out of the block now, `b` is appended to the buffer that still holds `a`: `buffer = \"ab\"`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: 'line = "more_comment*/b"',
              chars: true,
              values: ["m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b"],
              states: { 12: "out", 13: "out", 14: "active" },
              pointers: [{ name: "i", index: 14 }],
            },
            { kind: "vars", items: [{ name: "buffer", value: '"ab"', state: "found" }] },
          ],
        },
        {
          title: "End of line: flush 'ab'",
          body:
            "`buffer` is non-empty and `in_block` is False - the condition holds. `\"ab\"` is appended to `result` and the buffer is reset.\n\nNo more lines, so the scan returns `[\"ab\"]`.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "buffer", value: '""' },
                { name: "result", value: '["ab"]', state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '["ab"]',
              sub: "the two pieces joined across the block comment",
            },
          ],
        },
      ],
    },
    {
      id: "flatten-state-machine",
      name: "Flatten + state machine",
      tagline: "Join all lines into one text, scan it once with an in_block flag, then split the output again.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "text = \"\\n\".join(source)",
        "out, in_block, i = [], False, 0",
        "while i < len(text):",
        "    if in_block:",
        "        if text[i:i+2] == \"*/\": in_block, i = False, i + 2",
        "        else: i += 1",
        "    elif text[i:i+2] == \"/*\": in_block, i = True, i + 2",
        "    elif text[i:i+2] == \"//\":",
        "        i = index of the next \"\\n\" (or the end)",
        "    else:",
        "        out.append(text[i]); i += 1",
        "return [line for line in \"\".join(out).split(\"\\n\") if line]",
      ],
      code: `def remove_comments(source):
    text = "\\n".join(source)
    out, in_block, i = [], False, 0
    while i < len(text):
        if in_block:
            if text[i:i+2] == "*/":
                in_block, i = False, i + 2
            else:
                i += 1
        elif text[i:i+2] == "/*":
            in_block, i = True, i + 2
        elif text[i:i+2] == "//":
            nl = text.find("\\n", i)
            i = len(text) if nl == -1 else nl
        else:
            out.append(text[i])
            i += 1
    return [line for line in "".join(out).split("\\n") if line]`,
      steps: [
        {
          title: "Join the lines into one text",
          body:
            "Instead of tracking lines, glue the source together with newline characters and scan it as one stream. Newlines kept in the output become line breaks again at the end; newlines swallowed inside a block comment disappear - which is exactly how `a` and `b` end up on the same line.\n\nThe strip below is the whole text; `⏎` marks a newline.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: [
                "a", "/", "*", "c", "o", "m", "m", "e", "n", "t", "⏎",
                "l", "i", "n", "e", "⏎",
                "m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b",
              ],
              pointers: [{ name: "i", index: 0 }],
              caption: "⏎ = the newline between two source lines",
            },
            {
              kind: "vars",
              items: [
                { name: "in_block", value: "False" },
                { name: "out", value: '""' },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'a' is code → copy it",
          body:
            "`text[0:2] = \"a/\"` is not a marker and we are not in a block, so the character is copied: `out = \"a\"`, `i = 1`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: [
                "a", "/", "*", "c", "o", "m", "m", "e", "n", "t", "⏎",
                "l", "i", "n", "e", "⏎",
                "m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b",
              ],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "out", value: '"a"' }] },
          ],
        },
        {
          title: "i = 1: text[1:3] = '/*' → block opens",
          body:
            "The pair at i = 1 is exactly `/*`. `in_block` was False (shown), so it flips to True and `i` advances by 2 to 3 - both comment characters are consumed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: [
                "a", "/", "*", "c", "o", "m", "m", "e", "n", "t", "⏎",
                "l", "i", "n", "e", "⏎",
                "m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b",
              ],
              states: { 0: "visited", 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "text[1:3]", value: '"/*"' },
                { name: "in_block", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Inside the block: skip, even the newline",
          body:
            "With `in_block = True`, every character is checked against `*/` and otherwise skipped: i = 3 … 10. Index 10 is the newline after `comment` - it is skipped too, so no line break is recorded between `a` and `b`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: [
                "a", "/", "*", "c", "o", "m", "m", "e", "n", "t", "⏎",
                "l", "i", "n", "e", "⏎",
                "m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b",
              ],
              states: {
                1: "out", 2: "out",
                3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted",
              },
              pointers: [{ name: "i", index: 10 }],
            },
            { kind: "vars", items: [{ name: "in_block", value: "True" }] },
          ],
        },
        {
          title: "The whole next line is skipped",
          body:
            "`line` (11-14), its newline (15) and `more_comment` (16-27) all sit inside the block: none of them is `*/`, so all are dropped. `i` reaches 28.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: [
                "a", "/", "*", "c", "o", "m", "m", "e", "n", "t", "⏎",
                "l", "i", "n", "e", "⏎",
                "m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b",
              ],
              states: {
                11: "muted", 12: "muted", 13: "muted", 14: "muted", 15: "muted", 16: "muted",
                17: "muted", 18: "muted", 19: "muted", 20: "muted", 21: "muted", 22: "muted",
                23: "muted", 24: "muted", 25: "muted", 26: "muted", 27: "muted",
              },
              pointers: [{ name: "i", index: 27 }],
            },
            { kind: "vars", items: [{ name: "in_block", value: "True" }] },
          ],
        },
        {
          title: "i = 28: text[28:30] = '*/' → close",
          body:
            "The pair is `*/`, so `in_block` becomes False and `i` jumps to 30 - both marker characters are consumed, and `b` is next.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: [
                "a", "/", "*", "c", "o", "m", "m", "e", "n", "t", "⏎",
                "l", "i", "n", "e", "⏎",
                "m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b",
              ],
              states: { 28: "out", 29: "out", 30: "active" },
              pointers: [{ name: "i", index: 28 }],
            },
            {
              kind: "vars",
              items: [
                { name: "text[28:30]", value: '"*/"' },
                { name: "in_block", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 30: 'b' is code → out = 'ab'",
          body:
            "`b` is copied: `out = \"ab\"`, `i = 31`. The loop ends because the text is exhausted.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: [
                "a", "/", "*", "c", "o", "m", "m", "e", "n", "t", "⏎",
                "l", "i", "n", "e", "⏎",
                "m", "o", "r", "e", "_", "c", "o", "m", "m", "e", "n", "t", "*", "/", "b",
              ],
              states: { 0: "found", 30: "visited" },
              pointers: [{ name: "i", index: 30 }],
            },
            { kind: "vars", items: [{ name: "out", value: '"ab"', state: "found" }] },
          ],
        },
        {
          title: "Split the output back into lines",
          body:
            "`\"ab\".split(\"\\n\")` is `[\"ab\"]` - one non-empty line. On the long official example the same split drops the lines that only held comments and keeps `\"  \"` (two spaces), because it is not empty.\n\nReturn the lines.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "out", value: '"ab"' },
                { name: "non-empty lines", value: "1" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '["ab"]',
              sub: "O(n) time · O(n) output space",
            },
          ],
        },
      ],
    },
  ],
};
