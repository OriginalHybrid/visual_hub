import type { Lesson } from "../../lib/types";

export const decryptStringFromAlphabet: Lesson = {
  question: 1309,
  statement:
    "You are given a string `s` made of digits and '#' characters. Decode it with the mapping '1'..'9' → 'a'..'i' and '10#'..'26#' → 'j'..'z' - a '#' means the two digits before it form one number. Return the decoded string.",
  example: {
    input: "s = \"10#11#12\"",
    output: "\"jkab\"",
    explanation: "'10#' → j, '11#' → k, '1' → a, '2' → b. (Also canonical: '1326#' → 'acz'.)",
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "forward-scan",
      name: "Forward scan",
      tagline: "Walk left to right; look two characters ahead to decide between one digit and two.",
      time: "O(n)",
      space: "O(n) for the result",
      pseudocode: [
        "def alpha(num): return chr(ord('a') + int(num) - 1)",
        "result = []; i = 0",
        "while i < len(s):",
        "    if i + 2 < len(s) and s[i + 2] == '#':",
        "        result.append(alpha(s[i:i + 2]))",
        "        i += 3",
        "    else:",
        "        result.append(alpha(s[i]))",
        "        i += 1",
        "return ''.join(result)",
      ],
      code: `def freq_alphabets(s):
    def alpha(num):
        return chr(ord('a') + int(num) - 1)

    result = []
    i = 0
    while i < len(s):
        if i + 2 < len(s) and s[i + 2] == '#':
            result.append(alpha(s[i:i + 2]))
            i += 3
        else:
            result.append(alpha(s[i]))
            i += 1
    return ''.join(result)`,
      steps: [
        {
          title: "Digits that hide letters",
          body:
            "A single digit '1'..'9' is one letter 'a'..'i'. A two-digit number followed by '#' is a letter 'j'..'z' - '10#' is j, '26#' is z.\n\nScanning left to right, the only question at position `i` is: are the next two characters a number plus '#'? If yes consume 3 characters, otherwise consume 1.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              caption: "index under each tile · len(s) = 8",
            },
            { kind: "vars", items: [{ name: "mapping", value: "'1'..'9' → a..i · '10#'..'26#' → j..z" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "i = 0: look two ahead",
          body:
            "Check the two conditions: `i + 2 < len(s)` is `0 + 2 = 2 < 8` ✓, and `s[2]` is '#'. So a two-digit token starts here.\n\nThis check is the whole decision - compute it before touching the string.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 2, label: "#", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2", verdictText: "s[2] = '#' → take two digits" },
          ],
        },
        {
          title: "Take '10' → j, jump to 3",
          body:
            "Slice `s[0:2] = '10'`. The 10th letter is j (`'a'` + 10 - 1), so append j and move `i` by 3 - the two digits and the '#' are consumed.\n\nThe next unconsumed tile is index 3.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "found", 1: "found", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3, tone: "mint" }],
              window: { from: 0, to: 2 },
              caption: "consumed '10#' · i: 0 → 3",
            },
            { kind: "hash", label: "decoded", entries: [{ key: "10", value: "j", state: "new" }] },
            { kind: "vars", items: [{ name: "result", value: "['j']" }] },
          ],
        },
        {
          title: "i = 3: another '#' at 5",
          body:
            "At `i = 3`: `3 + 2 = 5 < 8` ✓ and `s[5] = '#'` ✓. Same shape as before - two digits plus the marker.\n\nSo the next token is `s[3:5]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "active" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 3, to: 5, label: "#", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5", verdictText: "s[5] = '#' → take two digits" },
          ],
        },
        {
          title: "Take '11' → k, jump to 6",
          body:
            "`s[3:5] = '11'` is the 11th letter: k. Append it and set `i = 3 + 3 = 6`.\n\nThe decoded prefix is now 'jk'.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6, tone: "mint" }],
              window: { from: 3, to: 5 },
              caption: "consumed '11#' · i: 3 → 6",
            },
            {
              kind: "hash",
              label: "decoded",
              entries: [
                { key: "10", value: "j" },
                { key: "11", value: "k", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['j', 'k']" }] },
          ],
        },
        {
          title: "i = 6: no '#' ahead",
          body:
            "`i + 2 = 8`, but `len(s) = 8`, so `i + 2 < len(s)` is false - there is no room for a two-digit token. The '#' check is skipped and we fall into the else branch.\n\nShort-circuit evaluation: the second condition is never even evaluated.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "active", 7: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "6", op: "+", right: "2", result: "8", verdict: "too-big", verdictText: "8 is not < len(s) = 8 → one digit" },
          ],
        },
        {
          title: "Take '1' → a, then '2' → b",
          body:
            "At `i = 6`: single digit '1' is a, `i` becomes 7. At `i = 7`: `7 + 2 = 9` is still past the end, so '2' is b and `i` becomes 8.\n\n`i < len(s)` is now false - the loop ends.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "found", 7: "found" },
              pointers: [{ name: "i", index: 7, tone: "mint" }],
              caption: "i reaches 8 = len(s)",
            },
            {
              kind: "hash",
              label: "decoded",
              entries: [
                { key: "10", value: "j" },
                { key: "11", value: "k" },
                { key: "1", value: "a", state: "new" },
                { key: "2", value: "b", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['j', 'k', 'a', 'b']" }] },
          ],
        },
        {
          title: "Return 'jkab'",
          body:
            "Join the pieces: j + k + a + b = 'jkab'. Every character was visited once, so the scan is O(n).\n\nThe next approaches reach the same string with fewer moving parts.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "found", 1: "found", 2: "visited", 3: "found", 4: "found", 5: "visited", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "'jkab'", sub: "O(n) time" },
          ],
        },
      ],
    },
    {
      id: "regex-tokenizer",
      name: "Regex tokenizer",
      tagline: "Let the pattern engine split the string: two digits plus '#' if possible, otherwise one digit.",
      time: "O(n)",
      space: "O(n) for the tokens",
      pseudocode: [
        "import re",
        "# token = two digits + '#' if possible, else one digit",
        "tokens = re.findall(r'\\d\\d#|\\d', s)",
        "letters = []",
        "for t in tokens:",
        "    num = t[:2]          # '10#' -> '10'; '7' -> '7'",
        "    letters.append(alpha(num))",
        "return ''.join(letters)",
      ],
      code: `import re

def freq_alphabets(s):
    def alpha(num):
        return chr(ord('a') + int(num) - 1)

    tokens = re.findall(r'\\d\\d#|\\d', s)
    return ''.join(alpha(t[:2]) for t in tokens)`,
      steps: [
        {
          title: "One pattern describes the tokens",
          body:
            "`re.findall` scans left to right and returns every non-overlapping match. The pattern `\\d\\d#|\\d` is an alternation: at each position try **two digits plus '#'** first, and only if that fails take **one digit**.\n\nOrder inside the alternation matters - reversed, '10#' would be split into '1' and '0' and the '#' would be dropped.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              caption: "which tokens does the pattern see?",
            },
            { kind: "vars", items: [{ name: "pattern", value: "\\d\\d#|\\d" }, { name: "tokens", value: "[]" }] },
          ],
        },
        {
          title: "At 0: '10#' matches",
          body:
            "The engine tries `\\d\\d#` at index 0: '1', '0', '#' - all three match. The first alternative wins and the match is consumed whole.\n\nScanning resumes after it, at index 3.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "tokens", value: "['10#']" }] },
          ],
        },
        {
          title: "At 3: '11#' matches",
          body:
            "Same story: '1', '1', '#' satisfy the first alternative, so the token is '11#'.\n\nTwo tokens down, two characters to go.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "found" },
              window: { from: 3, to: 5 },
            },
            { kind: "vars", items: [{ name: "tokens", value: "['10#', '11#']" }] },
          ],
        },
        {
          title: "At 6: fall back to one digit",
          body:
            "`\\d\\d#` would need a '#' at index 8 - past the end - so it fails. The engine backtracks to the second alternative `\\d`: '1' matches. Then at 7 the same fallback takes '2'.\n\nThe alternation order is what makes the greedy two-digit case safe.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "active" },
              pointers: [{ name: "scan", index: 6 }],
            },
            { kind: "calc", left: "6", op: "+", right: "2", result: "8", verdict: "too-big", verdictText: "index 8 is past the end → \\d matches '1'" },
            { kind: "vars", items: [{ name: "tokens", value: "['10#', '11#', '1', '2']" }] },
          ],
        },
        {
          title: "Map each token to a letter",
          body:
            "`t[:2]` keeps at most two characters, so '10#' becomes '10' and '7' stays '7'. Then `alpha` shifts: 'a' + num - 1.\n\nOne example: for '10', `chr(97 + 10 - 1) = chr(106)` = j. The other tokens give k, a, b.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "decoded",
              entries: [
                { key: "10#", value: "j", state: "found" },
                { key: "11#", value: "k", state: "found" },
                { key: "1", value: "a", state: "found" },
                { key: "2", value: "b", state: "found" },
              ],
            },
            { kind: "calc", label: "alpha('10')", left: "97", op: "+", right: "10 - 1", result: "106", verdictText: "chr(106) = 'j'" },
          ],
        },
        {
          title: "Return 'jkab'",
          body:
            "Join the mapped letters: 'jkab'. The regex engine does the tokenizing in one pass, so the work is still O(n).",
          pseudoLine: 8,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "'jkab'", sub: "regex tokenizer · O(n) time" }],
        },
      ],
    },
    {
      id: "right-to-left",
      name: "Right-to-left scan",
      tagline: "Start at the end: a '#' always points at the two digits on its left, so no lookahead is needed.",
      time: "O(n)",
      space: "O(n) for the result",
      pseudocode: [
        "result = []; i = len(s) - 1",
        "while i >= 0:",
        "    if s[i] == '#':",
        "        result.append(alpha(s[i - 2:i]))",
        "        i -= 3",
        "    else:",
        "        result.append(alpha(s[i]))",
        "        i -= 1",
        "return ''.join(reversed(result))",
      ],
      code: `def freq_alphabets(s):
    def alpha(num):
        return chr(ord('a') + int(num) - 1)

    result = []
    i = len(s) - 1
    while i >= 0:
        if s[i] == '#':
            result.append(alpha(s[i - 2:i]))
            i -= 3
        else:
            result.append(alpha(s[i]))
            i -= 1
    return ''.join(reversed(result))`,
      steps: [
        {
          title: "Read from the right",
          body:
            "Scanning backwards turns the lookahead problem around: when we land on a '#', the two digits it applies to are simply the two characters to its left - already behind us. No peeking forward is needed.\n\n`i` starts at the last index, 7.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
              caption: "scan direction ←",
            },
            { kind: "vars", items: [{ name: "i", value: "7" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "i = 7: '2' → b",
          body:
            "`s[7] = '2'` is not '#', so it is a single-digit letter: b. Append it and step left, `i = 6`.\n\nThe result list is being built **backwards** - remember that for the end.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 7: "found", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "hash", label: "decoded", entries: [{ key: "2", value: "b", state: "new" }] },
            { kind: "vars", items: [{ name: "result", value: "['b']" }] },
          ],
        },
        {
          title: "i = 6: '1' → a",
          body:
            "Again a plain digit: `s[6] = '1'` is a. Append it and move to `i = 5`.\n\nNow the next tile is '#', which will change the rule.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 7: "found", 6: "found", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "hash",
              label: "decoded",
              entries: [
                { key: "2", value: "b" },
                { key: "1", value: "a", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['b', 'a']" }] },
          ],
        },
        {
          title: "i = 5: '#' → take '11' → k",
          body:
            "The '#' says: the two characters before me are one number. Take `s[3:5] = '11'`, the 11th letter k, and skip all three tiles: `i = 5 - 3 = 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 7: "muted", 6: "muted", 5: "active", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", left: "5", op: "−", right: "3", result: "2", verdictText: "i jumps to 2" },
            {
              kind: "hash",
              label: "decoded",
              entries: [
                { key: "2", value: "b" },
                { key: "1", value: "a" },
                { key: "11", value: "k", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: '#' → take '10' → j",
          body:
            "Same move: `s[0:2] = '10'` is j, and `i = 2 - 3 = -1` - the scan is finished.\n\nThe collected list is `['b', 'a', 'k', 'j']`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "#", "1", "1", "#", "1", "2"],
              states: { 0: "found", 1: "found", 2: "active", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "2", op: "−", right: "3", result: "−1", verdictText: "i < 0 → stop" },
            { kind: "vars", items: [{ name: "result", value: "['b', 'a', 'k', 'j']" }] },
          ],
        },
        {
          title: "Reverse to get 'jkab'",
          body:
            "Because we walked right to left, the letters were appended in reverse order. `reversed(result)` flips them back: 'jkab'.\n\nThe same rule handles the other canonical input, `1326#`: from the right, '#' takes 26 → z, then 3 → c and 1 → a; reversing gives 'acz'.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "decoded",
              entries: [
                { key: "26#", value: "z" },
                { key: "3", value: "c" },
                { key: "1", value: "a" },
              ],
            },
            { kind: "vars", items: [{ name: "reversed", value: "['j', 'k', 'a', 'b'] → 'jkab'" }] },
            { kind: "answer", label: "return", value: "'jkab'", sub: "right-to-left scan · O(n) time" },
          ],
        },
      ],
    },
  ],
};
