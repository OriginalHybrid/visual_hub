import type { Lesson } from "../../lib/types";

export const integerToEnglishWords: Lesson = {
  question: 273,
  statement:
    "Convert a non-negative integer `num` to its English words representation. Numbers are grouped in threes (hundreds, thousands, millions, billions) and each group is read as “hundreds + tens + ones”.",
  example: {
    input: "num = 123",
    output: '"One Hundred Twenty Three"',
    explanation: "123 = 1 hundred + 23 → “One Hundred” + “Twenty Three”.",
  },
  tags: ["Math", "String", "Recursion"],
  approaches: [
    {
      id: "chunk-loop",
      name: "Chunks from the right",
      tagline: "Peel off three digits at a time, convert each chunk, and prepend it with its scale name.",
      time: "O(1) - at most 4 chunks",
      space: "O(1)",
      pseudocode: [
        "if num == 0: return 'Zero'",
        "small, tens, units = word tables",
        "three_digits(n) → hundreds + tens/teens + ones",
        "parts, i = [], 0",
        "while num > 0:",
        "    chunk = num % 1000",
        "    if chunk: parts.append(three_digits(chunk) + units[i])",
        "    num //= 1000; i += 1",
        "return ' '.join(reversed(parts))",
      ],
      code: `def number_to_words(num):
    if num == 0:
        return "Zero"
    small = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"]
    tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]
    units = ["", "Thousand", "Million", "Billion"]
    def three_digits(n):
        if n < 20:
            return small[n]
        if n < 100:
            return tens[n // 10] + (" " + small[n % 10] if n % 10 else "")
        return small[n // 100] + " Hundred" + (" " + three_digits(n % 100) if n % 100 else "")
    parts, i = [], 0
    while num:
        chunk = num % 1000
        if chunk:
            word = three_digits(chunk) + (" " + units[i] if units[i] else "")
            parts.append(word)
        num //= 1000
        i += 1
    return " ".join(reversed(parts))`,
      steps: [
        {
          title: "Start: num = 123",
          body:
            "Everything is built from one small helper that reads a number **below 1000**. The outer loop then applies it to each group of three digits.\n\nFirst the zero check: `123 == 0` is `False`, so the early return is skipped.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "123" },
                { name: "num == 0", value: "False", state: "muted" },
                { name: "parts", value: "[]" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "chunk = 123 % 1000 = 123",
          body:
            "The last three digits are isolated with `num % 1000`. For 123 the whole number is the chunk.\n\nThe index `i = 0` says this is the **ones** group, whose scale name is the empty string.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "chunk", left: "123", op: "%", right: "1000", result: "123" },
            {
              kind: "vars",
              items: [
                { name: "chunk", value: "123", state: "found" },
                { name: "units[0]", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Hundreds: 123 // 100 = 1",
          body:
            "Inside `three_digits`, the first branch handles hundreds. `123 // 100 = 1` → append “One Hundred”, then keep the remainder `123 % 100 = 23`.\n\nOnly the remainder still needs words.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "123", op: "//", right: "100", result: "1", verdictText: "1 → “One Hundred”" },
            { kind: "calc", label: "remainder", left: "123", op: "%", right: "100", result: "23" },
            {
              kind: "vars",
              items: [{ name: "words", value: '["One Hundred"]', state: "found" }],
            },
          ],
        },
        {
          title: "Tens: 23 // 10 = 2",
          body:
            "23 is between 20 and 99, so `tens[23 // 10] = tens[2] = “Twenty”`.\n\nThe remainder `23 % 10 = 3` will be the ones digit.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "23", op: "//", right: "10", result: "2", verdictText: "tens[2] = “Twenty”" },
            { kind: "calc", label: "remainder", left: "23", op: "%", right: "10", result: "3" },
            {
              kind: "vars",
              items: [{ name: "words", value: '["One Hundred", "Twenty"]' }],
            },
          ],
        },
        {
          title: "Ones: 3 → “Three”",
          body:
            "The last digit is non-zero, so `small[3] = “Three”` is appended.\n\nFull chunk: **“One Hundred Twenty Three”**.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "words", value: '["One Hundred", "Twenty", "Three"]', state: "found" },
                { name: "joined", value: "One Hundred Twenty Three", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append the chunk word",
          body:
            "`units[0]` is empty, so no scale name is added. The finished chunk goes into `parts`.\n\nOn a later iteration this is where “Thousand” or “Million” would be glued on.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["One Hundred Twenty Three"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Shift: 123 // 1000 = 0",
          body:
            "Drop the three digits just processed: `123 // 1000 = 0`, and `i` becomes 1.\n\nThe `while num` condition now sees 0 and the loop ends.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "123", op: "//", right: "1000", result: "0", verdictText: "loop ends" },
            { kind: "vars", items: [{ name: "num", value: "0" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "Join the reversed parts",
          body:
            "Chunks were collected from smallest to largest, so reversing puts them in reading order. With a single chunk nothing changes: **“One Hundred Twenty Three”**.\n\nFor `12345` the same loop runs twice: parts `[\"Three Hundred Forty Five\", \"Twelve Thousand\"]` → **“Twelve Thousand Three Hundred Forty Five”**.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: '"One Hundred Twenty Three"', sub: "123 in words" },
          ],
        },
      ],
    },
    {
      id: "recursive-chunks",
      name: "Recursive chunks",
      tagline: "Saying the bigger part first and appending on the way back builds the words in order - no reversal.",
      time: "O(1) - at most 4 chunks",
      space: "O(1) - recursion depth ≤ 4",
      pseudocode: [
        "say(n, i):",
        "    if n == 0: return []",
        "    words = say(n // 1000, i + 1)   # bigger chunks first",
        "    chunk = n % 1000",
        "    if chunk:",
        "        words.append(three_digits(chunk))",
        "        if units[i]: words.append(units[i])",
        "    return words",
        "return ' '.join(say(num, 0))",
      ],
      code: `def number_to_words(num):
    if num == 0:
        return "Zero"
    small = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"]
    tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]
    units = ["", "Thousand", "Million", "Billion"]
    def three_digits(n):
        if n < 20:
            return small[n]
        if n < 100:
            return tens[n // 10] + (" " + small[n % 10] if n % 10 else "")
        return small[n // 100] + " Hundred" + (" " + three_digits(n % 100) if n % 100 else "")
    def say(n, i):
        if n == 0:
            return []
        words = say(n // 1000, i + 1)
        if n % 1000:
            words.append(three_digits(n % 1000))
            if units[i]:
                words.append(units[i])
        return words
    return " ".join(say(num, 0))`,
      steps: [
        {
          title: "Recursion peels from the right",
          body:
            "Same grouping, expressed recursively: `say(n, i)` is responsible for the chunk at position `i`, but it first asks the **smaller** number `n // 1000` to describe itself.\n\nThe result comes back already ordered, so the current chunk can simply be appended. Trace `num = 12345`.",
          pseudoLine: 1,
          codeLine: 13,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "say", args: "n=12345, i=0", state: "active" }] },
            { kind: "vars", items: [{ name: "num", value: "12345" }] },
          ],
        },
        {
          title: "Deeper: 12345 // 1000 = 12",
          body:
            "Before naming anything, `say` computes the next level: `12345 // 1000 = 12`. A new frame for `(12, 1)` is pushed while the first one waits.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "12345", op: "//", right: "1000", result: "12" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "say", args: "n=12, i=1", state: "active" },
                { name: "say", args: "n=12345, i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "12 // 1000 = 0 → base case",
          body:
            "One level deeper: `12 // 1000 = 0`. `say(0, 2)` hits the base case and returns an empty list immediately.\n\nThat empty list is the seed everything else will be appended to.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "12", op: "//", right: "1000", result: "0", verdictText: "n == 0 → return []" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "say", args: "n=0, i=2", state: "returning" },
                { name: "say", args: "n=12, i=1", state: "waiting" },
                { name: "say", args: "n=12345, i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in say(12, 1): chunk = 12 % 1000 = 12",
          body:
            "The recursion returns `[]`, so now frame `(12, 1)` handles its own chunk: `12 % 1000 = 12`.\n\nA non-zero chunk means it will contribute words.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "chunk", left: "12", op: "%", right: "1000", result: "12" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "say", args: "n=12, i=1", state: "active" },
                { name: "say", args: "n=12345, i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "12 is below 20 → “Twelve”",
          body:
            "`three_digits(12)` checks the size first: 12 < 20, so the small table answers directly - `small[12] = “Twelve”`.\n\nNo tens handling is needed.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "12" }, { name: "n < 20", value: "True", state: "found" }, { name: "words", value: '["Twelve"]' }] },
          ],
        },
        {
          title: "units[1] = “Thousand” → append",
          body:
            "The chunk sat at index `i = 1`, and `units[1] = “Thousand”`. Append it after the chunk words: `[\"Twelve\", \"Thousand\"]`.\n\nThis list is returned to the outer frame.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            { kind: "vars", items: [{ name: "units[1]", value: "Thousand", state: "found" }, { name: "words", value: '["Twelve", "Thousand"]', state: "found" }] },
          ],
        },
        {
          title: "Back in say(12345, 0): chunk = 345",
          body:
            "The outer frame receives `[\"Twelve\", \"Thousand\"]` and processes the last three digits: `12345 % 1000 = 345`.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "chunk", left: "12345", op: "%", right: "1000", result: "345" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "say", args: "n=12345, i=0", state: "active" }],
            },
          ],
        },
        {
          title: "345: 345 // 100 = 3 → “Three Hundred”",
          body:
            "345 ≥ 100, so the hundreds branch runs: `345 // 100 = 3` → “Three Hundred”, and the remainder is `345 % 100 = 45`.\n\n45 still needs tens and ones.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "345", op: "//", right: "100", result: "3", verdictText: "3 → “Three Hundred”" },
            { kind: "calc", label: "remainder", left: "345", op: "%", right: "100", result: "45" },
          ],
        },
        {
          title: "45 → “Forty Five”",
          body:
            "45 ≥ 20: `tens[45 // 10] = tens[4] = “Forty”`, and `45 % 10 = 5` → “Five”.\n\nThe full chunk is **“Three Hundred Forty Five”**.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "45", op: "//", right: "10", result: "4", verdictText: "tens[4] = “Forty”" },
            { kind: "calc", label: "ones", left: "45", op: "%", right: "10", result: "5", verdictText: "small[5] = “Five”" },
          ],
        },
        {
          title: "units[0] = “” → no suffix; join",
          body:
            "The ones group has no scale name, so only the chunk is appended. The list is complete:\n\n`[\"Twelve\", \"Thousand\", \"Three Hundred Forty Five\"]` → **“Twelve Thousand Three Hundred Forty Five”**.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            { kind: "answer", label: "return", value: '"Twelve Thousand Three Hundred Forty Five"', sub: "12345 in words" },
          ],
        },
      ],
    },
    {
      id: "scale-first",
      name: "Scale first (left to right)",
      tagline: "Read the number like a human: find the largest scale that fits, say it, then recurse on the rest.",
      time: "O(1) - at most 4 scales",
      space: "O(1)",
      pseudocode: [
        "scales = [(10^9, 'Billion'), (10^6, 'Million'), (1000, 'Thousand'), (1, '')]",
        "say(n):",
        "    if n == 0: return []",
        "    for value, name in scales: if n >= value:",
        "        words = [three_digits(n // value)]",
        "        if name: words.append(name)",
        "        return words + say(n % value)",
        "return ' '.join(say(num))",
      ],
      code: `def number_to_words(num):
    if num == 0:
        return "Zero"
    small = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"]
    tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]
    scales = [(10 ** 9, "Billion"), (10 ** 6, "Million"), (1000, "Thousand"), (1, "")]
    def three_digits(n):
        if n < 20:
            return small[n]
        if n < 100:
            return tens[n // 10] + (" " + small[n % 10] if n % 10 else "")
        return small[n // 100] + " Hundred" + (" " + three_digits(n % 100) if n % 100 else "")
    def say(n):
        if n == 0:
            return []
        for value, name in scales:
            if n >= value:
                words = [three_digits(n // value)]
                if name:
                    words.append(name)
                return words + say(n % value)
    return " ".join(say(num))`,
      steps: [
        {
          title: "Scales, largest first",
          body:
            "English names each group of three digits with a scale, and the scales are checked from the biggest down. A scale table makes that order explicit.\n\nTrace `num = 12345`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "scales",
              entries: [
                { key: "10^9", value: "Billion" },
                { key: "10^6", value: "Million" },
                { key: "1000", value: "Thousand" },
                { key: "1", value: "(no name)" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "12345" }] },
          ],
        },
        {
          title: "Find the largest scale that fits",
          body:
            "For each scale compute `n // value`: a non-zero quotient means the scale fits.\n\n`12345 // 10^9 = 0`, `12345 // 10^6 = 0`, `12345 // 1000 = 12` → stop at **Thousand**.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              label: "n // scale",
              items: [
                { name: "12345 // 10^9", value: "0", state: "muted" },
                { name: "12345 // 10^6", value: "0", state: "muted" },
                { name: "12345 // 1000", value: "12", state: "found" },
              ],
            },
            { kind: "calc", left: "12345", op: "//", right: "1000", result: "12", verdict: "match", verdictText: "first non-zero → Thousand" },
          ],
        },
        {
          title: "Convert the leading group: 12",
          body:
            "The quotient `12` is what gets spoken before the scale name. `three_digits(12)`: 12 < 20 → `small[12] = “Twelve”`.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "12345", op: "//", right: "1000", result: "12" },
            { kind: "vars", items: [{ name: "12 < 20", value: "True" }, { name: "three_digits(12)", value: "Twelve", state: "found" }] },
          ],
        },
        {
          title: "Append the scale name: “Thousand”",
          body:
            "The scale was Thousand, so the name follows the group: `[\"Twelve\", \"Thousand\"]`.\n\nThis is exactly how the number is read aloud: “twelve thousand …”.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            { kind: "vars", items: [{ name: "name", value: "Thousand" }, { name: "words", value: '["Twelve", "Thousand"]', state: "found" }] },
          ],
        },
        {
          title: "Remainder: 12345 % 1000 = 345",
          body:
            "Everything below the scale is left over: `12345 % 1000 = 345`. Recurse on it and concatenate the answers - the same function handles the rest.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "remainder", left: "12345", op: "%", right: "1000", result: "345" },
            { kind: "frames", label: "call stack", frames: [{ name: "say", args: "n=345", state: "active" }, { name: "say", args: "n=12345", state: "waiting" }] },
          ],
        },
        {
          title: "345 is below 1000 → scale 1",
          body:
            "For 345: `345 // 1000 = 0`, so Thousand is skipped; the loop reaches 1 and `345 // 1 = 345` fits.\n\nThe quotient is the whole number, with no scale name attached.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              label: "n // scale",
              items: [
                { name: "345 // 1000", value: "0", state: "muted" },
                { name: "345 // 1", value: "345", state: "found" },
              ],
            },
          ],
        },
        {
          title: "345: 345 // 100 = 3 → “Three Hundred”",
          body:
            "`three_digits(345)` starts with hundreds: `345 // 100 = 3` → “Three Hundred”, remainder `45`.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "345", op: "//", right: "100", result: "3", verdictText: "3 → “Three Hundred”" },
            { kind: "calc", label: "remainder", left: "345", op: "%", right: "100", result: "45" },
          ],
        },
        {
          title: "45 → “Forty Five”",
          body:
            "`45 // 10 = 4` → “Forty”, `45 % 10 = 5` → “Five”. The group reads **“Three Hundred Forty Five”**.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "45", op: "//", right: "10", result: "4", verdictText: "tens[4] = “Forty”" },
            { kind: "calc", left: "45", op: "%", right: "10", result: "5", verdictText: "small[5] = “Five”" },
          ],
        },
        {
          title: "say(0) → [] and join",
          body:
            "The remainder after 345 is `345 % 1 = 0`, so the final call returns `[]` and the recursion unwinds:\n\n`[\"Twelve\", \"Thousand\"] + [\"Three Hundred Forty Five\"]` → **“Twelve Thousand Three Hundred Forty Five”**.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            { kind: "answer", label: "return", value: '"Twelve Thousand Three Hundred Forty Five"', sub: "12345 in words" },
          ],
        },
      ],
    },
  ],
};
