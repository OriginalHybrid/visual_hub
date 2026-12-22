import type { Lesson } from "../../lib/types";

export const checkIfWordEqualsSummation: Lesson = {
  question: 1880,
  statement:
    "The letter value of a character is its 0-based position in the alphabet: `a = 0`, `b = 1`, ... `j = 9`. The value of a word is the integer formed by concatenating its letters' values as digits - `acb` becomes `021` = 21. Given `firstWord`, `secondWord` and `targetWord`, return `true` if the first two values add up to the target value.",
  example: {
    input: 'firstWord = "acb", secondWord = "cba", targetWord = "cdb"',
    output: "true",
    explanation: "acb = 021 = 21, cba = 210, cdb = 231, and 21 + 210 = 231.",
  },
  tags: ["String", "Math"],
  approaches: [
    {
      id: "digits-then-int",
      name: "Digits then int()",
      tagline: "Glue each word's letter values into a digit string and let int() do the conversion.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def value(word):",
        "    digits = \"\".join(str(ord(ch) - ord('a')) for ch in word)",
        "    return int(digits)",
        "return value(firstWord) + value(secondWord) == value(targetWord)",
      ],
      code: `def is_sum_equal(first_word, second_word, target_word):
    def value(word):
        digits = "".join(str(ord(ch) - ord("a")) for ch in word)
        return int(digits)
    return value(first_word) + value(second_word) == value(target_word)`,
      steps: [
        {
          title: "Letters are digits in disguise",
          body:
            "Each letter stands for one decimal digit: `a → 0`, `b → 1`, ... `j → 9`. So a word is just its letters' digits glued together, and `acb` reads as `0, 2, 1`.\n\nThe helper `value` does exactly that: build the digit string, then convert it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "letter values (a = 0 ... j = 9)",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1" },
                { key: "c", value: "2" },
                { key: "d", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "firstWord",
              chars: true,
              values: ["a", "c", "b"],
              indexLabels: [0, 2, 1],
              caption: "the small label under each letter is its digit",
            },
          ],
        },
        {
          title: "firstWord: 021 → 21",
          body:
            "Concatenating gives the string `021`, and `int(\"021\")` drops the leading zero: 21.\n\nThat is exactly the problem's rule - the concatenated digits are read as one number.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Leading zeros vanish",
            text: "int(\"021\") == 21 and int(\"000\") == 0. Words starting with a or several a's still behave like the number they encode.",
          },
          visual: [
            {
              kind: "array",
              label: "firstWord",
              chars: true,
              values: ["a", "c", "b"],
              indexLabels: [0, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "digits", value: '"021"' },
                { name: "value", value: "21", state: "found" },
              ],
            },
          ],
        },
        {
          title: "secondWord: cba → 210",
          body:
            "`cba` → digits `2, 1, 0` → `\"210\"` → 210. No leading zero here, so nothing is dropped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "secondWord",
              chars: true,
              values: ["c", "b", "a"],
              indexLabels: [2, 1, 0],
            },
            {
              kind: "vars",
              items: [
                { name: "digits", value: '"210"' },
                { name: "value", value: "210", state: "found" },
              ],
            },
          ],
        },
        {
          title: "targetWord: cdb → 231",
          body: "`cdb` → digits `2, 3, 1` → `\"231\"` → 231. Now all three values are known.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "targetWord",
              chars: true,
              values: ["c", "d", "b"],
              indexLabels: [2, 3, 1],
            },
            {
              kind: "vars",
              items: [
                { name: "digits", value: '"231"' },
                { name: "value", value: "231", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Add and compare: 21 + 210",
          body:
            "Add the first two values and check against the target: `21 + 210 = 231`.\n\nThe sum equals the target exactly.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "first + second",
              left: "21",
              op: "+",
              right: "210",
              result: "231",
              verdict: "match",
              verdictText: "equals target 231",
            },
          ],
        },
        {
          title: "Return true",
          body: "The comparison holds, so the function returns `true`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "21 + 210 = 231" }],
        },
      ],
    },
    {
      id: "word-value",
      name: "Word value",
      tagline: "Build the number directly: shift the running value left and add the next digit.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def value(word):",
        "    result = 0",
        "    for ch in word:",
        "        result = result * 10 + (ord(ch) - ord('a'))",
        "    return result",
        "return value(firstWord) + value(secondWord) == value(targetWord)",
      ],
      code: `def is_sum_equal(first_word, second_word, target_word):
    def value(word):
        result = 0
        for ch in word:
            result = result * 10 + (ord(ch) - ord("a"))
        return result
    return value(first_word) + value(second_word) == value(target_word)`,
      steps: [
        {
          title: "Shift left, then add the digit",
          body:
            "No strings needed: multiplying by 10 moves the number one decimal place left, then the new digit is added on the right. `result` starts at 0 and every letter updates it once.\n\nTrace `firstWord = acb`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "firstWord", chars: true, values: ["a", "c", "b"] },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "ch = a (0): 0 × 10 + 0 = 0",
          body: "First letter: `a = 0`. `result = 0 * 10 + 0 = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstWord",
              chars: true,
              values: ["a", "c", "b"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", left: "0 × 10", op: "+", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "ch = c (2): 0 × 10 + 2 = 2",
          body: "`c = 2`: the old value 0 is shifted to 0 and 2 is appended: `0 * 10 + 2 = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstWord",
              chars: true,
              values: ["a", "c", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "calc", left: "0 × 10", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2" }] },
          ],
        },
        {
          title: "ch = b (1): 2 × 10 + 1 = 21",
          body: "`b = 1`: `2 * 10 + 1 = 21`. The word is done and `value(\"acb\")` returns 21 - same as the string approach, without building `\"021\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstWord",
              chars: true,
              values: ["a", "c", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "calc", left: "2 × 10", op: "+", right: "1", result: "21" },
            { kind: "vars", items: [{ name: "result", value: "21", state: "found" }] },
          ],
        },
        {
          title: "secondWord cba → 210",
          body:
            "The same loop on `cba`: `c = 2` → 2, `b = 1` → `2 * 10 + 1 = 21`, `a = 0` → `21 * 10 + 0 = 210`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "secondWord",
              chars: true,
              values: ["c", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "21 × 10", op: "+", right: "0", result: "210" },
            { kind: "vars", items: [{ name: "result", value: "210", state: "found" }] },
          ],
        },
        {
          title: "targetWord cdb → 231",
          body:
            "And on `cdb`: `c = 2` → 2, `d = 3` → 23, `b = 1` → `23 * 10 + 1 = 231`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "targetWord",
              chars: true,
              values: ["c", "d", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "23 × 10", op: "+", right: "1", result: "231" },
            { kind: "vars", items: [{ name: "result", value: "231", state: "found" }] },
          ],
        },
        {
          title: "21 + 210 = 231 → true",
          body:
            "The final comparison: `21 + 210 = 231` equals the target. Only three integers were ever kept in memory - O(1) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "21",
              op: "+",
              right: "210",
              result: "231",
              verdict: "match",
              verdictText: "equals target 231",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
