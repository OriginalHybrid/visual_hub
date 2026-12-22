import type { Lesson } from "../../lib/types";

export const gcdOfStrings: Lesson = {
  question: 1071,
  statement:
    "For two strings `str1` and `str2`, return the largest string `x` such that `x` divides both of them. `x` divides `s` when `s` is `x` repeated one or more times: `s = x + x + ... + x`.",
  example: {
    input: 'str1 = "ABCABC", str2 = "ABC"',
    output: '"ABC"',
    explanation:
      '"ABC" repeats twice to build "ABCABC" and once to build "ABC" - and no longer string divides both.',
  },
  tags: ["String", "Math", "Euclidean Algorithm"],
  approaches: [
    {
      id: "try-every-prefix",
      name: "Try every prefix length",
      tagline: "From the longest possible prefix down to 1, rebuild both strings and keep the first that fits.",
      time: "O(min(m, n) · (m + n))",
      space: "O(m + n)",
      pseudocode: [
        "m, n = len(str1), len(str2)",
        "for length from min(m, n) down to 1:",
        "    x = str1[:length]",
        "    if str1 == x * (m // length) and str2 == x * (n // length):",
        "        return x",
        'return ""',
      ],
      code: `def gcd_of_strings(str1, str2):
    m, n = len(str1), len(str2)
    for length in range(min(m, n), 0, -1):
        x = str1[:length]
        if str1 == x * (m // length) and str2 == x * (n // length):
            return x
    return ""`,
      steps: [
        {
          title: "Longest candidate first",
          body:
            "Any common divisor is a prefix of both strings, so it is also a prefix of the shorter one. The longest candidate therefore has length `min(m, n) = min(6, 3) = 3`.\n\nTake `x = str1[:3] = \"ABC\"` and test candidates from longest to shortest - the first one that divides both strings wins.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
              caption: "candidate x = str1[:3]",
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "6" },
                { name: "n", value: "3" },
                { name: "length", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Copies of ABC that fit in str1",
          body:
            "`x` can only rebuild str1 when its length divides `m`. Compute the quotient: `6 // 3 = 2`.\n\nThe rebuild check below uses exactly 2 copies.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "copies of x in str1", left: "6", op: "//", right: "3", result: "2" },
          ],
        },
        {
          title: "Rebuild str1: ABC × 2",
          body:
            "`\"ABC\" * 2 = \"ABCABC\"`, which matches str1 character for character.\n\nThe first half of the condition is true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "x * 2", value: "ABCABC" },
                { name: "str1", value: "ABCABC" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Copies of ABC that fit in str2",
          body:
            "Same computation for str2: `3 // 3 = 1`.\n\nOne copy of `x` must rebuild the shorter string.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "copies of x in str2", left: "3", op: "//", right: "3", result: "1" },
          ],
        },
        {
          title: "Rebuild str2: ABC × 1",
          body:
            "`\"ABC\" * 1 = \"ABC\"` = str2. Both halves of the condition hold, so the candidate is accepted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "x * 1", value: "ABC" },
                { name: "str2", value: "ABC" },
                { name: "equal", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Both divide → return ABC",
          body:
            "Length 3 divides both strings, and it was the longest candidate, so `\"ABC\"` is the greatest common divisor.\n\nHad it failed, the loop would try length 2 (`\"AB\"`), then 1 (`\"A\"`), and finally return `\"\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "ABC", sub: "the longest prefix that divides both" },
          ],
        },
      ],
    },
    {
      id: "euclid-subtraction",
      name: "Euclid by cutting",
      tagline: "Repeatedly cut the shorter string off the longer one - the string version of subtractive gcd.",
      time: "O((m + n)²) worst case",
      space: "O(m + n)",
      pseudocode: [
        "while str1 and str2:",
        "    if len(str1) < len(str2): swap str1, str2",
        '    if not str1.startswith(str2): return ""',
        "    str1 = str1[len(str2):]",
        "return str2",
      ],
      code: `def gcd_of_strings(str1, str2):
    while str1 and str2:
        if len(str1) < len(str2):
            str1, str2 = str2, str1
        if not str1.startswith(str2):
            return ""
        str1 = str1[len(str2):]
    return str2`,
      steps: [
        {
          title: "Two lengths: 6 and 3",
          body:
            "This is the Euclidean algorithm played on strings: repeatedly subtract the shorter from the longer, just like `gcd(a, b) = gcd(b, a - b)` by hand.\n\nStart with `str1 = \"ABCABC\"` (6 chars) and `str2 = \"ABC\"` (3 chars).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
            },
            {
              kind: "vars",
              items: [
                { name: "len(str1)", value: "6" },
                { name: "len(str2)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "6 > 3 → no swap",
          body:
            "The loop always works on the longer string first. `6 < 3` is false, so str1 already is the longer one and stays where it is.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
              pointers: [{ name: "longer", index: 5, tone: "mint" }],
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
            },
            { kind: "calc", label: "swap needed?", left: "6", op: "<", right: "3", result: "False" },
          ],
        },
        {
          title: "Does ABCABC start with ABC?",
          body:
            "Before cutting, the longer string must begin with the shorter one - otherwise no string can divide both. Compare position by position: A = A, B = B, C = C.\n\nAll three match, so the prefix check passes.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "prefix check",
              entries: [
                { key: "0", value: "A = A", state: "found" },
                { key: "1", value: "B = B", state: "found" },
                { key: "2", value: "C = C", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cut the prefix off str1",
          body:
            "`str1 = str1[3:]` removes the matched prefix. Six characters minus three leaves `\"ABC\"`.\n\nstr2 is untouched.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "active", 5: "active" },
              window: { from: 3, to: 5 },
              caption: 'remaining str1 = "ABC"',
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
            },
            { kind: "vars", items: [{ name: "str1", value: "ABC", state: "active" }] },
          ],
        },
        {
          title: "Round 2: lengths 3 and 3",
          body:
            "Now both are three characters. `3 < 3` is false - no swap - and the prefix check runs again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C"],
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
            },
            { kind: "calc", label: "swap needed?", left: "3", op: "<", right: "3", result: "False" },
          ],
        },
        {
          title: "ABC starts with ABC → yes",
          body: "Every character matches again, so the next cut is allowed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "prefix check",
              entries: [
                { key: "0", value: "A = A", state: "found" },
                { key: "1", value: "B = B", state: "found" },
                { key: "2", value: "C = C", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cut → str1 is empty",
          body:
            "`str1 = \"ABC\"[3:] = \"\"`. The while condition `str1 and str2` is now false, so the loop stops. str2 was never cut - it is the remainder.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "str1", value: '""', state: "muted" },
                { name: "str2", value: "ABC", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "str2",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Return str2 = ABC",
          body:
            "When one string runs out, the other one is the gcd: `\"ABC\"`. Every cut shrinks the total length, so the loop always terminates.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "ABC", sub: "the remainder after all cuts" }],
        },
      ],
    },
    {
      id: "concat-and-gcd",
      name: "Concat check + gcd of lengths",
      tagline: "If both concatenations agree, the answer is simply the first gcd(m, n) characters.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "if str1 + str2 != str2 + str1:",
        '    return ""',
        "a, b = len(str1), len(str2)",
        "while b:",
        "    a, b = b, a % b",
        "return str1[:a]",
      ],
      code: `def gcd_of_strings(str1, str2):
    if str1 + str2 != str2 + str1:
        return ""
    a, b = len(str1), len(str2)
    while b:
        a, b = b, a % b
    return str1[:a]`,
      steps: [
        {
          title: "Build both concatenations",
          body:
            "One comparison decides whether any common divisor exists at all. Build `str1 + str2` and `str2 + str1` first.\n\nBoth are 9 characters long.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "str1 + str2",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C", "A", "B", "C"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "visited", 7: "visited", 8: "visited" },
              caption: "six characters from str1, then three from str2",
            },
            {
              kind: "array",
              label: "str2 + str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C", "A", "B", "C"],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
              caption: "three characters from str2, then six from str1",
            },
            {
              kind: "vars",
              items: [
                { name: "len(str1 + str2)", value: "9" },
                { name: "len(str2 + str1)", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Equal → a common divisor may exist",
          body:
            "Compare cell by cell: both concatenations are exactly `\"ABCABCABC\"`, so the `if` is false and we do NOT return `\"\"`.\n\nIf they differed there would be no common divisor: `\"ABC\" + \"AB\" = \"ABCAB\"` but `\"AB\" + \"ABC\" = \"ABABC\"`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "str1 + str2",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C", "A", "B", "C"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            {
              kind: "array",
              label: "str2 + str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C", "A", "B", "C"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "concatenations equal", value: "yes", state: "found" }],
            },
          ],
        },
        {
          title: "Euclid on the lengths: a = 6, b = 3",
          body:
            "The answer is now just `str1[:gcd(m, n)]`. Start the Euclidean loop with `a = 6`, `b = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "we will keep a prefix of str1",
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "6" },
                { name: "b", value: "3" },
              ],
            },
          ],
        },
        {
          title: "6 mod 3 = 0",
          body: "One round of Euclid: `6 % 3 = 0`, so the next pair is `(3, 0)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "next b", left: "6", op: "%", right: "3", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "6" },
                { name: "b", value: "3" },
              ],
            },
          ],
        },
        {
          title: "b = 0 → gcd is 3",
          body:
            "The loop exits when `b` becomes 0, and `a = 3` is the gcd of 6 and 3.\n\nThis is the same Euclidean reduction the previous approach did by cutting strings - here it runs on the lengths only.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "3", state: "found" },
                { name: "b", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return str1[:3] = ABC",
          body:
            "Take the first 3 characters of str1: `\"ABC\"`. One concatenation comparison plus O(log) gcd steps - the whole thing is linear in the input size.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "str1",
              chars: true,
              values: ["A", "B", "C", "A", "B", "C"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out" },
              window: { from: 0, to: 2 },
              caption: "str1[:3]",
            },
            { kind: "answer", label: "return", value: "ABC", sub: "O(m + n) time" },
          ],
        },
      ],
    },
  ],
};
