import type { Lesson } from "../../lib/types";

export const letterCombinations: Lesson = {
  question: 17,
  statement:
    "Given a string `digits` containing digits from `2` to `9`, return all possible letter combinations the number could represent, using the classic phone keypad. Return the answer in any order.",
  example: {
    input: 'digits = "23"',
    output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
    explanation: "2 maps to abc and 3 maps to def, so there are 3 × 3 = 9 combinations.",
  },
  tags: ["Hash Table", "String", "Backtracking"],
  approaches: [
    {
      id: "iterative-expansion",
      name: "Iterative expansion",
      tagline: "Start with one empty prefix and multiply the list by each digit's letters.",
      time: "O(n × 4ⁿ)",
      space: "O(n × 4ⁿ) for the output",
      pseudocode: [
        "if digits is empty: return []",
        "lookup = phone keypad",
        'result = [""]                # one empty prefix',
        "for digit in digits:",
        "    letters = lookup[digit]",
        "    result = [prefix + ch for prefix in result for ch in letters]",
        "return result",
      ],
      code: `def letter_combinations(digits):
    if not digits:
        return []
    lookup = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"]
    result = [""]
    for digit in digits:
        letters = lookup[int(digit)]
        result = [prefix + ch for prefix in result for ch in letters]
    return result`,
      steps: [
        {
          title: "Start from one empty prefix",
          body:
            "Every combination is built one digit at a time: take each prefix already in `result` and append each letter of the next digit.\n\nSeed `result` with the empty prefix, so the first digit simply replaces it. The lookup table is the phone keypad.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["2", "3"],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "2", value: "abc" },
                { key: "3", value: "def" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "['']" }] },
          ],
        },
        {
          title: "Digit '2' → letters 'abc'",
          body:
            "Read the first digit and look it up: `lookup[2] = 'abc'`.\n\nNothing is generated yet - we only fetched the three choices.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["2", "3"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "2", value: "abc", state: "active" },
                { key: "3", value: "def", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "letters", value: "'abc'" }] },
          ],
        },
        {
          title: "Expand: 1 prefix × 3 letters = 3",
          body:
            "Each existing prefix is duplicated once per letter: `'' + a`, `'' + b`, `'' + c`.\n\nThe list grows from 1 to 3 strings.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "prefixes × letters", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "b", "c"],
            },
          ],
        },
        {
          title: "Digit '3' → letters 'def'",
          body:
            "Move to the second digit: `lookup[3] = 'def'`.\n\n`result` still holds the three one-letter prefixes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["2", "3"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "2", value: "abc", state: "muted" },
                { key: "3", value: "def", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "letters", value: "'def'" }] },
          ],
        },
        {
          title: "Expand: 3 prefixes × 3 letters = 9",
          body:
            "Now every one of the 3 prefixes branches into 3: `ad, ae, af, bd, be, bf, cd, ce, cf`.\n\nThe list is complete because there are no more digits.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "prefixes × letters", left: "3", op: "×", right: "3", result: "9" },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"],
            },
          ],
        },
        {
          title: "Return all 9 combinations",
          body:
            "The loop is done, so `result` is returned as-is. The order follows the keypad order - the problem accepts any order.\n\nEach digit multiplies the list by at most 4, which is where O(n × 4ⁿ) comes from.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf']",
              sub: "3 × 3 = 9 combinations",
            },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Grow one path letter by letter, save it at the leaf, then undo the last choice.",
      time: "O(n × 4ⁿ)",
      space: "O(n) for the recursion",
      pseudocode: [
        "if digits is empty: return []",
        "lookup = phone keypad",
        "result = []",
        "def backtrack(index, path):",
        "    if index == len(digits):",
        '        result.append("".join(path))',
        "        return",
        "    for ch in lookup[digits[index]]:",
        "        path.append(ch)",
        "        backtrack(index + 1, path)",
        "        path.pop()",
        "backtrack(0, [])",
        "return result",
      ],
      code: `def letter_combinations(digits):
    if not digits:
        return []
    lookup = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"]
    result = []
    def backtrack(index, path):
        if index == len(digits):
            result.append("".join(path))
            return
        for ch in lookup[int(digits[index])]:
            path.append(ch)
            backtrack(index + 1, path)
            path.pop()
    backtrack(0, [])
    return result`,
      steps: [
        {
          title: "Call backtrack(0, [])",
          body:
            "Backtracking keeps a single growing `path` instead of every partial list: choose a letter, go deeper, and undo the choice when you come back.\n\nStart with an empty path, an empty result, and one call frame.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["2", "3"],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "2", value: "abc" },
                { key: "3", value: "def" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack(0)", args: "path = []", state: "active" }] },
          ],
        },
        {
          title: "index 0 · try 'a'",
          body:
            "`digits[0] = '2'` offers `abc`. Push the first letter onto `path` and recurse with index 1.\n\nThe call stack is now two frames deep.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["2", "3"],
              states: { 0: "active" },
            },
            { kind: "stack", label: "path", items: [{ value: "a" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "path = ['a']", state: "active" },
                { name: "backtrack(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "index 1 · try 'd'",
          body:
            "`digits[1] = '3'` offers `def`. Push `'d'` and recurse to index 2 - one more frame.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["2", "3"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "stack", label: "path", items: [{ value: "a" }, { value: "d", state: "active" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(2)", args: "path = ['a', 'd']", state: "active" },
                { name: "backtrack(1)", args: "path = ['a']", state: "waiting" },
                { name: "backtrack(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "index 2 == len → save 'ad'",
          body:
            "`index` equals the number of digits, so the path is complete: join it into `'ad'` and append it to `result`.\n\nThe frame then returns - and the caller pops `'d'` so the next letter can be tried.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["ad"],
              states: { 0: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(2)", args: "path = ['a', 'd']", state: "returning" },
                { name: "backtrack(1)", args: "path = ['a']", state: "waiting" },
                { name: "backtrack(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "'e' and 'f' finish the 'a' branch",
          body:
            "Back at index 1: pop `'d'`, push `'e'` → the leaf saves `'ae'`; pop it, push `'f'` → `'af'`.\n\nAfter three leaves the prefix `'a'` is exhausted.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["ad", "ae", "af"],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "path = ['a']", state: "active" },
                { name: "backtrack(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Pop 'a', push 'b'",
          body:
            "The undo is the *back* in backtracking: `path.pop()` removes `'a'`, then the loop moves to `'b'`. Descending again produces `bd, be, bf`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["ad", "ae", "af", "bd", "be", "bf"],
            },
            { kind: "stack", label: "path", items: [{ value: "b", state: "active" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "path = ['b']", state: "active" },
                { name: "backtrack(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Push 'c' → cd, ce, cf",
          body:
            "One last prefix: `'c'` combined with `d`, `e`, `f`. `result` now holds all 9 strings.\n\nNotice that `path` never grew longer than 2 - that is the O(n) recursion space.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "path = ['c']", state: "active" },
                { name: "backtrack(0)", args: "path = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return all 9 combinations",
          body:
            "When the outermost frame finishes, `result` holds every combination. Each leaf corresponds to exactly one full path, so the work is proportional to the output.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack(0)", args: "all branches explored", state: "done" }],
            },
            {
              kind: "answer",
              label: "return",
              value: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
              sub: "O(n × 4ⁿ) time · O(n) recursion space",
            },
          ],
        },
      ],
    },
    {
      id: "mixed-radix",
      name: "Mixed-radix counter",
      tagline: "Treat index i as a number in a mixed base and decode its digits into letters - no recursion, no lists.",
      time: "O(n × 4ⁿ)",
      space: "O(1) extra (output excluded)",
      pseudocode: [
        "if digits is empty: return []",
        "lookup = phone keypad",
        "total = product of len(lookup[d]) for d in digits",
        "result = []",
        "for i in 0..total-1:",
        "    base, curr = total, []",
        "    for digit in digits:",
        "        choices = lookup[digit]",
        "        base //= len(choices)",
        "        letter = choices[(i // base) % len(choices)]",
        "        curr.append(letter)",
        '    result.append("".join(curr))',
        "return result",
      ],
      code: `def letter_combinations(digits):
    if not digits:
        return []
    lookup = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"]
    total = 1
    for digit in digits:
        total *= len(lookup[int(digit)])
    result = []
    for i in range(total):
        base, curr = total, []
        for digit in digits:
            choices = lookup[int(digit)]
            base //= len(choices)
            curr.append(choices[(i // base) % len(choices)])
        result.append("".join(curr))
    return result`,
      steps: [
        {
          title: "Count the outputs first: 3 × 3 = 9",
          body:
            "Every digit contributes as many combinations as it has letters. The product is exactly how many outputs exist, so they can be indexed 0..8.\n\nFor `'23'`: `total = 3 × 3 = 9`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "2", value: "abc (3)" },
                { key: "3", value: "def (3)" },
              ],
            },
            { kind: "calc", label: "total", left: "3", op: "×", right: "3", result: "9" },
          ],
        },
        {
          title: "i = 0 → 'ad'",
          body:
            "`base` is the place value. For `'2'`: `base = 9 // 3 = 3`, so each block of 3 outputs shares one letter. The letter index is `(i // base) % 3 = (0 // 3) % 3 = 0` → `'a'`.\n\nFor `'3'`: `base = 3 // 3 = 1` and `(0 // 1) % 3 = 0` → `'d'`. Output `'ad'`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "base for '2'", left: "9", op: "//", right: "3", result: "3" },
            { kind: "calc", label: "index in 'abc'", left: "0 // 3", op: "%", right: "3", result: "0" },
            { kind: "calc", label: "base for '3'", left: "3", op: "//", right: "3", result: "1" },
            { kind: "calc", label: "index in 'def'", left: "0 // 1", op: "%", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "curr", value: "'ad'", state: "new" }] },
          ],
        },
        {
          title: "i = 1 → 'ae'",
          body:
            "The bases are the same (3 and 1) - only `i` changed. `(1 // 3) % 3 = 0` still picks `'a'`, but `(1 // 1) % 3 = 1` picks `'e'`.\n\nThe second digit counts fastest, like the ones column of an odometer.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "index in 'abc'", left: "1 // 3", op: "%", right: "3", result: "0" },
            { kind: "calc", label: "index in 'def'", left: "1 // 1", op: "%", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "curr", value: "'ae'", state: "new" }] },
          ],
        },
        {
          title: "i = 3 → 'bd'",
          body:
            "After three outputs the ones column wrapped around, so the first digit ticks over: `(3 // 3) % 3 = 1` → `'b'`, and `(3 // 1) % 3 = 0` → `'d'`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "index in 'abc'", left: "3 // 3", op: "%", right: "3", result: "1" },
            { kind: "calc", label: "index in 'def'", left: "3 // 1", op: "%", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "curr", value: "'bd'", state: "new" }] },
          ],
        },
        {
          title: "i = 8 → 'cf'",
          body:
            "The last index: `(8 // 3) % 3 = 2` → `'c'` and `(8 // 1) % 3 = 2` → `'f'`.\n\nEvery i from 0 to 8 gives a distinct pair - the counter never repeats and never misses.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "index in 'abc'", left: "8 // 3", op: "%", right: "3", result: "2" },
            { kind: "calc", label: "index in 'def'", left: "8 // 1", op: "%", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "curr", value: "'cf'", state: "new" }] },
          ],
        },
        {
          title: "Return all 9 combinations",
          body:
            "The loop visits each index exactly once, in keypad order. No intermediate lists and no recursion - only the output list is kept.",
          pseudoLine: 13,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Same idea, many bases",
            text: "With digits '23' it is base 3 and base 3; with '79' it would be base 4 then base 4 - each digit's letter count is its own base.",
          },
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"],
            },
            {
              kind: "answer",
              label: "return",
              value: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
              sub: "O(n × 4ⁿ) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
