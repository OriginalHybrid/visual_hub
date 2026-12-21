import type { Lesson } from "../../lib/types";

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

const expected = [
  "1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz",
];

export const fizzBuzz: Lesson = {
  question: 412,
  statement:
    "Given an integer `n`, return a list of strings from 1 to `n` where multiples of 3 become `\"Fizz\"`, multiples of 5 become `\"Buzz\"`, multiples of both become `\"FizzBuzz\"`, and everything else is the number as a string.",
  example: {
    input: "n = 15",
    output:
      '["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"]',
    explanation: "15 is divisible by both 3 and 5, so the last entry is \"FizzBuzz\".",
  },
  tags: ["Math", "String", "Simulation"],
  approaches: [
    {
      id: "modulo-ladder",
      name: "Modulo ladder",
      tagline: "The literal solution: check divisibility by 15, then 5, then 3, and fall back to the number.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i in 1 .. n:",
        "    if i % 15 == 0: append 'FizzBuzz'",
        "    elif i % 5 == 0: append 'Buzz'",
        "    elif i % 3 == 0: append 'Fizz'",
        "    else: append str(i)",
        "return result",
      ],
      code: `def fizz_buzz(n):
    result = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            result.append("FizzBuzz")
        elif i % 5 == 0:
            result.append("Buzz")
        elif i % 3 == 0:
            result.append("Fizz")
        else:
            result.append(str(i))
    return result`,
      steps: [
        {
          title: "Walk i from 1 to n",
          body:
            "For each `i` the ladder asks up to three questions: divisible by 15? by 5? by 3?\n\nEach question is a **remainder** `i % k`. The decision is made only after the remainder is known - 0 means divisible.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "15" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "i = 1: compute the mods",
          body:
            "`1 % 15 = 1`, `1 % 5 = 1`, `1 % 3 = 1`.\n\nEvery remainder is non-zero, so none of the branches matches - only the `else` is left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "remainders",
              items: [
                { name: "1 % 15", value: "1" },
                { name: "1 % 5", value: "1" },
                { name: "1 % 3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "All missed → append '1'",
          body:
            "The `else` branch runs `result.append(str(1))`, so `result` becomes `[\"1\"]`.\n\nNothing is special-cased: the string of the number is the default outcome.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 0: "visited" },
            },
            { kind: "array", label: "result", values: ["1"], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 3: 3 % 3 = 0",
          body:
            "Compute the remainders in ladder order: `3 % 15 = 3`, `3 % 5 = 3`, `3 % 3 = 0`.\n\nThe first two are non-zero, but the last one is 0 - the `Fizz` branch is the one that runs.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", label: "remainders", items: [{ name: "3 % 15", value: "3" }, { name: "3 % 5", value: "3" }] },
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdict: "match", verdictText: "0 → divisible by 3" },
          ],
        },
        {
          title: "→ append 'Fizz'",
          body:
            "`i % 3 == 0`, so `result.append(\"Fizz\")`. (i = 2 quietly appended `\"2\"` through the `else` branch in between.)",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "array", label: "result", values: ["1", "2", "Fizz"], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 5: 5 % 5 = 0",
          body:
            "`5 % 15 = 5` → skipped. `5 % 5 = 0` → the `Buzz` branch runs.\n\nBecause this is an `elif` ladder, `5 % 3` is never even computed - the first match wins.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", label: "remainders", items: [{ name: "5 % 15", value: "5" }, { name: "5 % 3", value: "not checked" }] },
            { kind: "calc", left: "5", op: "%", right: "5", result: "0", verdict: "match", verdictText: "0 → divisible by 5" },
          ],
        },
        {
          title: "→ append 'Buzz'",
          body: "`result.append(\"Buzz\")` - the list now holds `[\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "result",
              values: ["1", "2", "Fizz", "4", "Buzz"],
              states: { 4: "found" },
            },
          ],
        },
        {
          title: "i = 15: 15 % 15 = 0",
          body:
            "The rarest case: `15 % 15 = 0`.\n\nIt is checked **first**, so `FizzBuzz` wins before the 5 and 3 checks are ever considered.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited", 13: "visited", 14: "active" },
              pointers: [{ name: "i", index: 14 }],
            },
            { kind: "calc", left: "15", op: "%", right: "15", result: "0", verdict: "match", verdictText: "0 → divisible by 15" },
          ],
        },
        {
          title: "→ append 'FizzBuzz'",
          body: "`result.append(\"FizzBuzz\")` fills the last slot.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "result", values: expected, states: { 14: "found" } },
          ],
        },
        {
          title: "Return 15 strings",
          body:
            "Every `i` from 1 to 15 appended exactly one string, so the answer has 15 entries.\n\nEach `i` costs O(1) work, giving O(n) time.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "result", values: expected },
            { kind: "answer", label: "return", value: "15 strings", sub: 'last = "FizzBuzz"' },
          ],
        },
      ],
    },
    {
      id: "build-word",
      name: "Build the word",
      tagline: "Test 3 and 5 independently, glue the pieces, and fall back to the number when the word is empty.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i in 1 .. n:",
        "    word = ''",
        "    if i % 3 == 0: word += 'Fizz'",
        "    if i % 5 == 0: word += 'Buzz'",
        "    result.append(word or str(i))",
        "return result",
      ],
      code: `def fizz_buzz(n):
    result = []
    for i in range(1, n + 1):
        word = ""
        if i % 3 == 0:
            word += "Fizz"
        if i % 5 == 0:
            word += "Buzz"
        result.append(word or str(i))
    return result`,
      steps: [
        {
          title: "Two independent checks",
          body:
            "No magic 15: test divisibility by 3 and by 5 separately, building a `word` piece by piece.\n\nEach `i` starts empty. If nothing is appended, `word or str(i)` falls back to the number itself.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "word", value: "''" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "i = 3: 3 % 3 = 0 → 'Fizz'",
          body:
            "First check: `3 % 3 = 0`, so `word += \"Fizz\"`.\n\nSecond check: `3 % 5 = 3` is non-zero, so nothing more is added. Both `if`s always run - there is no `elif`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdict: "match", verdictText: "0 → add 'Fizz'" },
            { kind: "vars", items: [{ name: "3 % 5", value: "3" }, { name: "word", value: "'Fizz'", state: "found" }] },
          ],
        },
        {
          title: "i = 5: 5 % 5 = 0 → 'Buzz'",
          body:
            "`5 % 3 = 2` → no Fizz. Then `5 % 5 = 0` → `word += \"Buzz\"`.\n\nThe word is `\"Buzz\"`, exactly as in the ladder - just reached without checking 15.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "5", op: "%", right: "5", result: "0", verdict: "match", verdictText: "0 → add 'Buzz'" },
            { kind: "vars", items: [{ name: "5 % 3", value: "2" }, { name: "word", value: "'Buzz'", state: "found" }] },
          ],
        },
        {
          title: "i = 15: first 15 % 3 = 0",
          body:
            "Both checks will hit, in order. First `15 % 3 = 0` → `word` becomes `\"Fizz\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 14: "active" },
              pointers: [{ name: "i", index: 14 }],
            },
            { kind: "calc", left: "15", op: "%", right: "3", result: "0", verdict: "match", verdictText: "0 → add 'Fizz'" },
            { kind: "vars", items: [{ name: "word", value: "'Fizz'", state: "active" }] },
          ],
        },
        {
          title: "then 15 % 5 = 0 → 'FizzBuzz'",
          body:
            "`15 % 5 = 0` → `word += \"Buzz\"`, giving `\"FizzBuzz\"`.\n\nNo special case for 15 was ever needed - the pieces simply stack.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "15", op: "%", right: "5", result: "0", verdict: "match", verdictText: "0 → add 'Buzz'" },
            {
              kind: "vars",
              items: [
                { name: "word before", value: "'Fizz'" },
                { name: "word after", value: "'FizzBuzz'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 7: empty word → '7'",
          body:
            "`7 % 3 = 1` and `7 % 5 = 2`, so `word` stays empty.\n\n`word or str(7)`: `''` is falsy, so the number wins. One expression covers both the word and the fallback.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "i values",
              values: numbers,
              states: { 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "7 % 3", value: "1" },
                { name: "7 % 5", value: "2" },
                { name: "word", value: "''", state: "muted" },
                { name: "fallback", value: "'7'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 15 strings",
          body: "Same output as the ladder, but each rule is independent - adding a 7-rule would be one more `if`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "result", values: expected },
            { kind: "answer", label: "return", value: "15 strings", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "stride-fill",
      name: "Stride fill",
      tagline: "Write the numbers once, then overwrite only the multiples of 3 and 5 - no per-number branching.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = [str(i) for i in 0 .. n]",
        "for i in 0, 3, 6, ...:",
        "    result[i] = 'Fizz'",
        "for i in 0, 5, 10, ...:",
        "    if result[i] == 'Fizz': result[i] += 'Buzz'",
        "    else: result[i] = 'Buzz'",
        "return result[1:]",
      ],
      code: `def fizz_buzz(n):
    result = [str(i) for i in range(n + 1)]
    for i in range(0, n + 1, 3):
        result[i] = "Fizz"
    for i in range(0, n + 1, 5):
        if result[i] == "Fizz":
            result[i] += "Buzz"
        else:
            result[i] = "Buzz"
    return result[1:]`,
      steps: [
        {
          title: "Start from the numbers",
          body:
            "Fill the list with the numbers first: `result[i] = str(i)` for i = 0..15.\n\nIndex 0 is included so the strides line up, and it is dropped by `result[1:]` at the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"],
              caption: "index i holds str(i)",
            },
          ],
        },
        {
          title: "Every third slot → 'Fizz'",
          body:
            "`range(0, 16, 3)` visits 0, 3, 6, 9, 12, 15 - six slots, each overwritten with `\"Fizz\"`.\n\nThat is 6 writes instead of 15 modulo checks.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result after the 3-loop",
              values: ["Fizz", "1", "2", "Fizz", "4", "Fizz", "Fizz", "7", "8", "Fizz", "Fizz", "11", "Fizz", "13", "14", "Fizz"],
              states: { 0: "found", 3: "found", 6: "found", 9: "found", 12: "found", 15: "found" },
            },
            { kind: "vars", items: [{ name: "writes", value: "6" }, { name: "checks in the ladder", value: "15" }] },
          ],
        },
        {
          title: "i = 0: 'Fizz' == 'Fizz' → append",
          body:
            "Now the multiples of 5: 0, 5, 10, 15. At each one the code **first compares** `result[i] == \"Fizz\"`.\n\nAt i = 0: `\"Fizz\" == \"Fizz\"` is True, so `result[0] += \"Buzz\"` → `\"FizzBuzz\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["FizzBuzz", "1", "2", "Fizz", "4", "Fizz", "Fizz", "7", "8", "Fizz", "Fizz", "11", "Fizz", "13", "14", "Fizz"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "comparison at i = 0",
              items: [
                { name: "result[0]", value: "'Fizz'" },
                { name: "== 'Fizz'", value: "True", state: "found" },
                { name: "action", value: "append 'Buzz'" },
              ],
            },
          ],
        },
        {
          title: "i = 5: '5' != 'Fizz' → replace",
          body:
            "`result[5]` is still `\"5\"` - 5 is not a multiple of 3.\n\nThe comparison is False, so the `else` branch replaces it: `result[5] = \"Buzz\"`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["FizzBuzz", "1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Fizz", "11", "Fizz", "13", "14", "Fizz"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              label: "comparison at i = 5",
              items: [
                { name: "result[5]", value: "'5'" },
                { name: "== 'Fizz'", value: "False", state: "muted" },
                { name: "action", value: "replace with 'Buzz'" },
              ],
            },
          ],
        },
        {
          title: "i = 15: both again → 'FizzBuzz'",
          body:
            "15 is in both strides: `result[15]` is `\"Fizz\"`, so the comparison is True and `\"Buzz\"` is appended → `\"FizzBuzz\"`.\n\nThe same slot was written twice, once by each loop.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["FizzBuzz", "1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"],
              states: { 15: "active" },
              pointers: [{ name: "i", index: 15 }],
            },
            { kind: "vars", items: [{ name: "result[15] before", value: "'Fizz'" }, { name: "after", value: "'FizzBuzz'", state: "found" }] },
          ],
        },
        {
          title: "Drop index 0 → 15 strings",
          body:
            "`result[1:]` removes the placeholder at index 0. What remains is exactly the expected list - built with writes only, no per-number branching.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "result[1:]", values: expected },
            { kind: "answer", label: "return", value: "15 strings", sub: "O(n/3 + n/5) writes" },
          ],
        },
      ],
    },
  ],
};
