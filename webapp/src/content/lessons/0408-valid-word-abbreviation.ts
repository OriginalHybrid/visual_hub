import type { Lesson } from "../../lib/types";

const wordChars = ["i", "n", "t", "e", "r", "n", "a", "t", "i", "o", "n", "a", "l", "i", "z", "a", "t", "i", "o", "n"];
const abbrChars = ["i", "1", "2", "i", "z", "4", "n"];

export const validWordAbbreviation: Lesson = {
  question: 408,
  statement:
    "A word can be abbreviated by replacing any number of non-adjacent, non-empty substrings with their lengths. Given a string `word` and an abbreviation `abbr`, return `true` if `abbr` is a valid abbreviation of `word`. Numbers in the abbreviation may not have leading zeros.",
  example: {
    input: 'word = "internationalization", abbr = "i12iz4n"',
    output: "true",
    explanation: "i + 12 skipped letters + iz + 4 skipped letters + n rebuilds all 20 letters.",
  },
  tags: ["Two Pointers", "String"],
  approaches: [
    {
      id: "expand-compare",
      name: "Expand then compare",
      tagline: "Rebuild the abbreviation into a full string of letters and wildcards, then line it up with the word.",
      time: "O(L)",
      space: "O(L)",
      pseudocode: [
        "expanded = []; num = 0",
        "for ch in abbr:",
        "    if ch is a digit:",
        "        if num == 0 and ch == '0': return False",
        "        num = num * 10 + int(ch)",
        "    else:",
        "        expanded += num wildcards",
        "        num = 0",
        "        expanded += ch",
        "expanded += num wildcards",
        "if len(expanded) != len(word): return False",
        "return all(chars match, wildcard matches anything)",
      ],
      code: `def valid_word_abbreviation(word, abbr):
    expanded, num = [], 0
    for ch in abbr:
        if ch.isdigit():
            if num == 0 and ch == "0":
                return False
            num = num * 10 + int(ch)
        else:
            expanded.extend("?" * num)
            num = 0
            expanded.append(ch)
    expanded.extend("?" * num)
    if len(expanded) != len(word):
        return False
    return all(e == "?" or e == w for w, e in zip(word, expanded))`,
      steps: [
        {
          title: "Read the abbreviation left to right",
          body:
            "An abbreviation is a recipe: letters must be copied, and a number means *skip that many letters*. Rebuild the whole string in `expanded`, starting empty with `num = 0`.\n\nThe word has 20 characters - the rebuilt string must end up exactly that long.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "word", chars: true, values: wordChars },
            { kind: "array", label: "abbr", chars: true, values: abbrChars },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0" },
                { name: "len(expanded)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Copy the letter i",
          body:
            "`abbr[0] = 'i'` is not a digit, so it goes into `expanded` literally. Nothing is skipped yet: `expanded` is just `i`, length 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 0: "active" } },
            { kind: "array", label: "expanded", chars: true, values: ["i"] },
          ],
        },
        {
          title: "Digit 1 → num = 1",
          body:
            "`abbr[1] = '1'` is a digit, so nothing is appended - instead a number starts accumulating: `num = 0 * 10 + 1 = 1`.\n\nThe skip itself happens later, when a letter (or the end of the abbreviation) arrives.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 0: "visited", 1: "active" } },
            { kind: "calc", label: "num", left: "0 × 10", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Digit 2 → num = 12",
          body:
            "The next character is also a digit, so the number grows: `num = 1 * 10 + 2 = 12`.\n\nRead as a number, the pair \"12\" means *skip twelve letters* - but no wildcard has been appended yet.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 1: "visited", 2: "active" } },
            { kind: "calc", label: "num", left: "1 × 10", op: "+", right: "2", result: "12" },
          ],
        },
        {
          title: "Flush 12 wildcards",
          body:
            "`abbr[3] = 'i'` is a letter, so first the pending number is paid out: 12 wildcards are appended (one per skipped letter), `expanded` grows from 1 to 13 characters, and `num` resets to 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "expanded",
              chars: true,
              values: ["i", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?"],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "active", 8: "active", 9: "active", 10: "active", 11: "active", 12: "active" },
              caption: "12 wildcards stand for the 12 skipped letters",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0" },
                { name: "len(expanded)", value: "13", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Copy the letter i",
          body:
            "Now the letter itself is appended: `expanded` is 14 characters long, and index 13 holds `i`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expanded",
              chars: true,
              values: ["i", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "i"],
              states: { 0: "found", 13: "active" },
            },
          ],
        },
        {
          title: "Copy the letter z",
          body: "`abbr[4] = 'z'` is a letter too: append it. `expanded` is now 15 characters.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expanded",
              chars: true,
              values: ["i", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "i", "z"],
              states: { 0: "found", 13: "found", 14: "active" },
            },
          ],
        },
        {
          title: "Digit 4 → num = 4",
          body: "`abbr[5] = '4'` starts a new number: `num = 0 * 10 + 4 = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 5: "active" } },
            { kind: "calc", label: "num", left: "0 × 10", op: "+", right: "4", result: "4" },
          ],
        },
        {
          title: "Flush 4 wildcards",
          body:
            "The last character `n` is a letter, so 4 wildcards are appended first: `expanded` goes from 15 to 19 characters, and `num` resets to 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "before", value: "15" },
                { name: "wildcards", value: "4" },
                { name: "after", value: "19", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Copy n → 20 characters",
          body:
            "Append the final letter: `expanded` reaches 20 characters. The loop is over and `num` is 0, so the last flush adds nothing.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "expanded",
              chars: true,
              values: ["i", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "?", "i", "z", "?", "?", "?", "?", "n"],
              states: { 0: "found", 13: "found", 14: "found", 19: "active" },
            },
            { kind: "calc", label: "length", left: "19", op: "+", right: "1", result: "20" },
          ],
        },
        {
          title: "Lengths agree: 20 = 20",
          body:
            "The rebuilt string has exactly as many characters as the word, so the length check passes and we can compare characters.\n\nIf a number were too large, this check alone would reject the abbreviation - for `apple` and `a2e` the rebuilt string is only 4 characters.",
          pseudoLine: 11,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Expansion can blow up",
            text: "abbr = \"a1000000\" is 8 characters but expands to a million wildcards. That is why the two-pointer approach at the end is better.",
          },
          visual: [
            { kind: "calc", left: "20", op: "=", right: "20", result: "match", verdict: "match", verdictText: "same length" },
            { kind: "vars", items: [{ name: "next", value: "compare position by position" }] },
          ],
        },
        {
          title: "Every character matches → True",
          body:
            "Position by position: every `?` matches anything, and the letters `i`, `z`, `n` equal the word's characters exactly. The `all(...)` expression is true, so return `True`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "i12iz4n rebuilds internationalization" },
          ],
        },
      ],
    },
    {
      id: "regex",
      name: "Rewrite as a regex",
      tagline: "A number k means “any k characters”, which is exactly the regex .{k}. Then just match.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if abbr has a 0 that starts a number: return False",
        "pattern = abbr with every number k replaced by '.{k}'",
        "return fullmatch(pattern, word) is not None",
      ],
      code: `import re

def valid_word_abbreviation(word, abbr):
    if re.search(r"(?<!\\d)0", abbr):
        return False
    pattern = re.sub(r"\\d+", lambda m: ".{%s}" % m.group(), abbr)
    return re.fullmatch(pattern, word) is not None`,
      steps: [
        {
          title: "First, hunt for leading zeros",
          body:
            "A number may not start with 0: `10` is fine, but `0` or `01` is not. The regex `(?<!\\d)0` matches a 0 that is **not** preceded by a digit - exactly a number-starting zero.\n\nScanning `i12iz4n`: 1 follows i, 2 follows 1, 4 follows z. No match → the check passes.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 1: "active", 2: "active", 5: "active" } },
            { kind: "vars", items: [{ name: "leading zero?", value: "no match", state: "found" }] },
          ],
        },
        {
          title: "Rewrite 12 as .{12}",
          body:
            "In a regex, `.` matches any single character, so *skip 12* becomes `.{12}`. Letters are kept as they are. After the first number the pattern is `i.{12}`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 0: "visited", 1: "found", 2: "found", 3: "active" } },
            { kind: "vars", items: [{ name: "pattern", value: "i.{12}" }] },
          ],
        },
        {
          title: "Rewrite 4 as .{4}",
          body:
            "Same rewrite for the last number: the complete pattern is `i.{12}iz.{4}n`.\n\nA 7-character abbreviation became one compact pattern.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 4: "found", 5: "found", 6: "active" } },
            { kind: "vars", items: [{ name: "pattern", value: "i.{12}iz.{4}n", state: "new" }] },
          ],
        },
        {
          title: "The letters must line up",
          body:
            "`re.fullmatch` walks the pattern left to right. Letters are literal, so they act as anchors: i must equal word[0], later i must equal word[13], z word[14], and n word[19].\n\nAt every anchor the characters agree.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: wordChars,
              states: { 0: "found", 13: "found", 14: "found", 19: "found" },
              caption: "the four literal anchors of i.{12}iz.{4}n",
            },
          ],
        },
        {
          title: "The skips cover the gaps",
          body:
            "Between the anchors, `.{k}` matches any k characters: `.{12}` swallows indices 1-12 and `.{4}` swallows 15-18.\n\nThe spans are 12 and 4 characters long - exactly the numbers we rewrote.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: wordChars,
              states: {
                0: "found",
                1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited",
                7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited",
                13: "found",
                14: "found",
                15: "visited", 16: "visited", 17: "visited", 18: "visited",
                19: "found",
              },
              caption: "green = literal letters · dashed = swallowed by .{k}",
            },
          ],
        },
        {
          title: "Everything is consumed → True",
          body:
            "1 + 12 + 2 + 4 + 1 = 20, the whole word, so the full match succeeds and we return True.\n\nWith `a2e` on `apple` the pattern `a.{2}e` covers only 4 characters - no full match → False.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "letters", value: "i, i, z, n" },
                { name: "skipped", value: "12 + 4" },
                { name: "matched", value: "20 = len(word)", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "pattern i.{12}iz.{4}n matched fully" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "One cursor on the word, one on the abbreviation: copy letters, and consume numbers as skips.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i, j = 0, 0",
        "while j < len(abbr):",
        "    if abbr[j] is a digit:",
        "        num = 0",
        "        while j < len(abbr) and abbr[j] is a digit:",
        "            if num == 0 and abbr[j] == '0': return False",
        "            num = num * 10 + int(abbr[j])",
        "            j += 1",
        "        i += num",
        "    else:",
        "        if i >= len(word) or word[i] != abbr[j]: return False",
        "        i += 1",
        "        j += 1",
        "return i == len(word)",
      ],
      code: `def valid_word_abbreviation(word, abbr):
    i = j = 0
    while j < len(abbr):
        if abbr[j].isdigit():
            num = 0
            while j < len(abbr) and abbr[j].isdigit():
                if num == 0 and abbr[j] == "0":
                    return False
                num = num * 10 + int(abbr[j])
                j += 1
            i += num
        else:
            if i >= len(word) or word[i] != abbr[j]:
                return False
            i += 1
            j += 1
    return i == len(word)`,
      steps: [
        {
          title: "Two cursors: i on word, j on abbr",
          body:
            "Instead of rebuilding anything, walk both strings at once: `i` indexes `word`, `j` indexes `abbr`.\n\nStart both at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "word", chars: true, values: wordChars, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "abbr", chars: true, values: abbrChars, pointers: [{ name: "j", index: 0, tone: "mint" }] },
          ],
        },
        {
          title: "abbr[0] = i matches word[0]",
          body:
            "`abbr[0]` is a letter, so compare it with `word[i]`: i == i. Match → advance both cursors to `i = 1, j = 1`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "word", chars: true, values: wordChars, states: { 0: "found" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 0: "found" }, pointers: [{ name: "j", index: 1, tone: "mint" }] },
            {
              kind: "vars",
              items: [
                { name: "word[0]", value: "i" },
                { name: "abbr[0]", value: "i", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Digit 1 → num = 1",
          body:
            "`abbr[1] = '1'` is a digit, so start reading a number: `num = 0 * 10 + 1 = 1`, and `j` moves to 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 1: "active" }, pointers: [{ name: "j", index: 1, tone: "mint" }] },
            { kind: "calc", label: "num", left: "0 × 10", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Digit 2 → num = 12",
          body:
            "Another digit: `num = 1 * 10 + 2 = 12`, and `j = 3`.\n\nOnly now is the number complete - the inner loop stops because `abbr[3] = 'i'` is a letter.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 1: "visited", 2: "active" }, pointers: [{ name: "j", index: 2, tone: "mint" }] },
            { kind: "calc", label: "num", left: "1 × 10", op: "+", right: "2", result: "12" },
          ],
        },
        {
          title: "Skip 12 letters: i = 1 + 12 = 13",
          body:
            "The parsed number is added to `i` in one move: `i = 1 + 12 = 13`. Those 12 letters are skipped without even looking at them - that is the whole point of an abbreviation.",
          pseudoLine: 9,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why blind skipping is safe",
            text: "The abbreviation only claims those positions exist. Any letters are acceptable there, so there is nothing to check.",
          },
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: wordChars,
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited", 13: "active" },
              window: { from: 1, to: 12 },
              pointers: [{ name: "i", index: 13 }],
            },
            { kind: "calc", left: "1", op: "+", right: "12", result: "13" },
          ],
        },
        {
          title: "abbr[3] = i matches word[13]",
          body: "Back to letters: `word[13] = 'i'` equals `abbr[3] = 'i'`. Match → `i = 14, j = 4`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "word", chars: true, values: wordChars, states: { 13: "found" }, pointers: [{ name: "i", index: 14 }] },
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 3: "found" }, pointers: [{ name: "j", index: 4, tone: "mint" }] },
          ],
        },
        {
          title: "abbr[4] = z matches word[14]",
          body: "Same check: `word[14] = 'z'` equals `abbr[4] = 'z'`. Match → `i = 15, j = 5`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "word", chars: true, values: wordChars, states: { 14: "found" }, pointers: [{ name: "i", index: 15 }] },
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 4: "found" }, pointers: [{ name: "j", index: 5, tone: "mint" }] },
          ],
        },
        {
          title: "Digit 4 → num = 4",
          body: "`abbr[5] = '4'`: `num = 0 * 10 + 4 = 4`, and `j` moves to 6.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 5: "active" }, pointers: [{ name: "j", index: 5, tone: "mint" }] },
            { kind: "calc", label: "num", left: "0 × 10", op: "+", right: "4", result: "4" },
          ],
        },
        {
          title: "Skip 4: i = 15 + 4 = 19",
          body: "`i = 15 + 4 = 19`, pointing at the last letter of the word.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: wordChars,
              states: { 15: "visited", 16: "visited", 17: "visited", 18: "visited", 19: "active" },
              window: { from: 15, to: 18 },
              pointers: [{ name: "i", index: 19 }],
            },
            { kind: "calc", left: "15", op: "+", right: "4", result: "19" },
          ],
        },
        {
          title: "abbr[6] = n matches word[19]",
          body:
            "`word[19] = 'n'` equals `abbr[6] = 'n'` → `i = 20, j = 7`. `j` has left the abbreviation, so the loop ends.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "word", chars: true, values: wordChars, states: { 19: "found" } },
            { kind: "array", label: "abbr", chars: true, values: abbrChars, states: { 6: "found" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "20 (end of word)", state: "muted" },
                { name: "j", value: "7 (end of abbr)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "20 = 20 → return True",
          body:
            "The final check makes sure the abbreviation used up the whole word - a number could have been too small and left letters over. Here `i = 20` equals the length, so return `True`.\n\nFor `apple` with `a2e`: after a, `i` jumps to 3, and `word[3] = 'l'` != e → False.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "20", op: "=", right: "20", result: "True", verdict: "match", verdictText: "i reached the end of the word" },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
