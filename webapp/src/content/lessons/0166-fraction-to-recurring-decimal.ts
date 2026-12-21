import type { Lesson } from "../../lib/types";

export const fractionToRecurringDecimal: Lesson = {
  question: 166,
  statement:
    "Given two integers `numerator` and `denominator`, return the fraction as a decimal string. If the fractional part repeats forever, put the repeating block in parentheses - and a negative result gets a leading `-`.",
  example: {
    input: "numerator = 1, denominator = 3",
    output: '"0.(3)"',
    explanation: "1 / 3 = 0.333… - the 3 repeats forever, so it is wrapped as (3).",
  },
  tags: ["Math", "Hash Table", "String"],
  approaches: [
    {
      id: "remainder-list",
      name: "Remainder list scan",
      tagline: "Do long division and keep every remainder in a list - scan it to spot the cycle.",
      time: "O(k²)",
      space: "O(k)",
      pseudocode: [
        'sign = "-" if numerator * denominator < 0 else ""',
        "n, d = abs(numerator), abs(denominator)",
        "result = sign + str(n // d)",
        "rem = n % d",
        'if rem: result += "."',
        "seen = []",
        "while rem and rem not in seen:",
        "    seen.append(rem)",
        "    rem *= 10",
        "    result += str(rem // d)",
        "    rem %= d",
        "if rem in seen:",
        "    pos = len(result) - len(seen) + seen.index(rem)",
        '    result = result[:pos] + "(" + result[pos:] + ")"',
        "return result",
      ],
      code: `def fraction_to_decimal(numerator, denominator):
    sign = "-" if numerator * denominator < 0 else ""
    n, d = abs(numerator), abs(denominator)
    result = sign + str(n // d)
    rem = n % d
    if rem:
        result += "."
    seen = []
    while rem and rem not in seen:
        seen.append(rem)
        rem *= 10
        result += str(rem // d)
        rem %= d
    if rem in seen:
        pos = len(result) - len(seen) + seen.index(rem)
        result = result[:pos] + "(" + result[pos:] + ")"
    return result`,
      steps: [
        {
          title: "Sign and magnitudes",
          body:
            "First the sign: `1 × 3 = 3` is positive, so `sign` stays empty. Then strip the signs and work with `n = 1`, `d = 3`.\n\nAll the long division below runs on these positive values - a minus would simply be glued to the front at the end.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "sign",
              left: "1",
              op: "×",
              right: "3",
              result: "3",
              verdictText: "3 > 0 → no minus",
            },
            {
              kind: "vars",
              items: [
                { name: "sign", value: '""', state: "muted" },
                { name: "n", value: "1" },
                { name: "d", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Whole part: 1 // 3",
          body:
            "Integer division gives the digits before the dot: `1 // 3 = 0` - three does not fit into one. The result starts as `\"0\"`.\n\nThe leftover is the remainder, and it is what the fractional part will chew on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "result", value: '"0"' }] },
          ],
        },
        {
          title: "Remainder: 1 % 3 = 1",
          body:
            "Compute the remainder explicitly: `1 % 3 = 1` - zero whole threes fit, so all of 1 is left over.\n\nFrom here every digit comes from the same loop: multiply the remainder by 10, divide, keep the new remainder.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "rem", value: "1", state: "active" }] },
          ],
        },
        {
          title: "rem ≠ 0 → append the dot",
          body:
            "The remainder is not zero, so the decimal does not terminate - append `\".\"` and keep going. `result` is now `\"0.\"`.\n\nIf `rem` had been 0 (like 2/1), the function would already be done with `\"2\"`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "rem", value: "1" },
                { name: "result", value: '"0."', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Scan seen for 1 → miss",
          body:
            "`seen` is still empty, and the scan checks every entry: `1` appears nowhere. The remainder is new, so no cycle can have started yet.\n\nThis linear scan is the cost of the list version - it repeats on every digit.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "membership", left: "1", op: "in", right: "[]", result: "False" },
            { kind: "vars", items: [{ name: "seen", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "Remember 1 at position 0",
          body:
            "Append the remainder: `seen = [1]`. Its list position, 0, is exactly where the repeating block would begin if 1 ever comes back.\n\nNo digit has been emitted yet, so list position 0 lines up with the first fractional digit.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "seen (remainders)",
              values: [1],
              indexLabels: [0],
              caption: "list position 0 → first fractional digit",
            },
            { kind: "vars", items: [{ name: "rem", value: "1" }] },
          ],
        },
        {
          title: "Multiply: 1 × 10 = 10",
          body:
            "Long division pulls down a zero: the next digit is computed from `rem × 10 = 10`.\n\nThat 10 is the numerator of the next mini-division - `10 // 3` is the digit, `10 % 3` the remainder after it.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "calc", left: "1", op: "×", right: "10", result: "10" }],
        },
        {
          title: "Digit: 10 // 3 = 3",
          body:
            "`10 // 3 = 3`, so append the digit: `result = \"0.3\"`.\n\nThis is the first 3 of 0.333… - and because the remainder did not vanish, more digits will follow.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "10", op: "//", right: "3", result: "3" },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["0", ".", "3"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "New remainder: 10 % 3 = 1",
          body:
            "`10 % 3 = 1` - after writing one more 3, exactly 1 is left over. The remainder is 1 again, the same value that started this pass.\n\nA repeated remainder forces every following digit to repeat too.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "10", op: "%", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "rem", value: "1", state: "active" }] },
          ],
        },
        {
          title: "1 is already in seen → stop",
          body:
            "The loop condition is `rem and rem not in seen`. The scan finds `1` at list position 0, so `rem not in seen` is False and the loop exits.\n\nEverything produced after that position repeats forever.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seen",
              values: [1],
              states: { 0: "found" },
              indexLabels: [0],
            },
            {
              kind: "calc",
              label: "membership",
              left: "1",
              op: "in",
              right: "[1]",
              result: "True",
              verdict: "match",
              verdictText: "found at position 0",
            },
          ],
        },
        {
          title: "Wrap the repeating block",
          body:
            "The cycle starts at list position 0, and the generated digits start at string index `len(result) − len(seen) = 3 − 1 = 2`. So `pos = 2 + 0 = 2`.\n\nCut there and wrap the tail: `\"0.\" + \"(\" + \"3\" + \")\"`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "len(result) − len(seen)", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "+ list index", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["0", ".", "3"],
              pointers: [{ name: "pos", index: 2 }],
            },
          ],
        },
        {
          title: "Return 0.(3)",
          body:
            "`result` is now `\"0.(3)\"`. Every new remainder is scanned against the whole list, so with k fractional digits the work is O(k²).\n\nThe next approach replaces that scan with a constant-time lookup.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["0", ".", "(", "3", ")"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: '"0.(3)"', sub: "1/3 = 0.333…" },
          ],
        },
      ],
    },
    {
      id: "remainder-map",
      name: "Remainder hash map",
      tagline: "Remember where each remainder first appeared, so a repeat is one dictionary lookup away.",
      time: "O(k)",
      space: "O(k)",
      pseudocode: [
        'sign = "-" if numerator * denominator < 0 else ""',
        "n, d = abs(numerator), abs(denominator)",
        "result = sign + str(n // d)",
        "rem = n % d",
        'if rem: result += "."',
        "seen = {}                # remainder -> index in result",
        "while rem and rem not in seen:",
        "    seen[rem] = len(result)",
        "    rem *= 10",
        "    result += str(rem // d)",
        "    rem %= d",
        "if rem in seen:",
        "    pos = seen[rem]",
        '    result = result[:pos] + "(" + result[pos:] + ")"',
        "return result",
      ],
      code: `def fraction_to_decimal(numerator, denominator):
    sign = "-" if numerator * denominator < 0 else ""
    n, d = abs(numerator), abs(denominator)
    result = sign + str(n // d)
    rem = n % d
    if rem:
        result += "."
    seen = {}
    while rem and rem not in seen:
        seen[rem] = len(result)
        rem *= 10
        result += str(rem // d)
        rem %= d
    if rem in seen:
        pos = seen[rem]
        result = result[:pos] + "(" + result[pos:] + ")"
    return result`,
      steps: [
        {
          title: "Start the long division",
          body:
            "Both inputs are positive, so no minus. `1 // 3 = 0` gives the whole part and `1 % 3 = 1` is the remainder, so the result starts as `\"0.\"`.\n\nThe new idea is `seen`: instead of a list of remainders, it maps each remainder to the exact string index where its digits begin.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "3", result: "0" },
            { kind: "calc", left: "1", op: "%", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "result", value: '"0."' },
                { name: "rem", value: "1" },
              ],
            },
          ],
        },
        {
          title: "seen = {} - empty map",
          body:
            "The map is empty: no remainder has produced digits yet.\n\nEach key will be a remainder, each value the index in `result` where that remainder's digit sequence starts.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen (remainder → index)",
              entries: [],
              emptyHint: "no entries yet",
            },
          ],
        },
        {
          title: "Loop check: 1 is new",
          body:
            "Before dividing again, test the loop guard: `rem = 1` is truthy and `1` is not a key of `seen`, so we enter the body.\n\nA remainder of 0 would mean the decimal ended - here it does not.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "in", right: "{}", result: "False" },
            { kind: "vars", items: [{ name: "rem", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Record seen[1] = 2",
          body:
            "Store the remainder with the current length of the output: `len(\"0.\") = 2`, so `seen[1] = 2`.\n\nIf 1 shows up again, the repeating block must start at index 2 - we will not have to search for it.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "1", value: "2", state: "new" }],
            },
            { kind: "vars", items: [{ name: "len(result)", value: "2" }] },
          ],
        },
        {
          title: "Multiply: 1 × 10 = 10",
          body: "Pull down the next zero: `rem × 10 = 10`.\n\nThis is the number being divided by 3 in this pass.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "calc", left: "1", op: "×", right: "10", result: "10" }],
        },
        {
          title: "Digit: 10 // 3 = 3",
          body:
            "`10 // 3 = 3` → append it: `result = \"0.3\"`.\n\nThe index 2 stored a moment ago is exactly where this digit sits.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "10", op: "//", right: "3", result: "3" },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["0", ".", "3"],
              states: { 2: "active" },
              pointers: [{ name: "seen[1]", index: 2, tone: "muted" }],
            },
          ],
        },
        {
          title: "New remainder: 10 % 3 = 1",
          body:
            "`10 % 3 = 1` - the remainder returns to 1, the very value stored in the map.\n\nOne more iteration would produce the same digit again, forever.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "10", op: "%", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "rem", value: "1", state: "active" }] },
          ],
        },
        {
          title: "1 is in seen → loop ends",
          body:
            "The guard now evaluates `1 not in seen` → False, so the division stops.\n\nThe stored index tells us precisely where the repeating part begins - no list scan needed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "1", value: "2", state: "found" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "in",
              right: "{1: 2}",
              result: "True",
              verdict: "match",
              verdictText: "index 2",
            },
          ],
        },
        {
          title: "pos = seen[1] = 2",
          body:
            "A single dictionary lookup retrieves the wrap position: `pos = 2`.\n\nThe list version had to scan for this same number.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "1", value: "2", state: "found" }],
            },
            { kind: "vars", items: [{ name: "pos", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Wrap → 0.(3)",
          body:
            "`result[:2] + \"(\" + result[2:] + \")\"` = `\"0.\" + \"(3)\"`.\n\nThe prefix up to the first repeated remainder stays outside the parentheses; everything after it is the cycle.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["0", ".", "3"],
              pointers: [{ name: "pos", index: 2 }],
            },
            { kind: "vars", items: [{ name: "result", value: '"0.(3)"', state: "found" }] },
          ],
        },
        {
          title: "Return 0.(3)",
          body:
            "Each remainder is inserted once and looked up once - O(k) time and O(k) space for k fractional digits.\n\nThis is the standard interview solution.",
          pseudoLine: 15,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Longer cycle: 4/333",
            text: "Remainders 4 → 40 → 67 → 4 give seen = {4: 2, 40: 3, 67: 4}. The digits become 0, 1, 2 and wrap from index 2: 0.(012).",
          },
          visual: [
            { kind: "answer", label: "return", value: '"0.(3)"', sub: "O(k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
