import type { Lesson } from "../../lib/types";

export const splitTwoStringsToMakePalindrome: Lesson = {
  question: 1616,
  statement:
    "You are given two strings `a` and `b` of the same length. Choose an index `i` and split both strings there: `a = a_prefix + a_suffix` and `b = b_prefix + b_suffix` (either part may be empty). Return `true` if `a_prefix + b_suffix` or `b_prefix + a_suffix` is a palindrome, and `false` otherwise.",
  example: {
    input: 'a = "ulacfd", b = "jizalu"',
    output: "true",
    explanation: 'Split at i = 3: a_prefix + b_suffix = "ula" + "alu" = "ulaalu", which is a palindrome.',
  },
  tags: ["Two Pointers", "String"],
  approaches: [
    {
      id: "every-split",
      name: "Try every split",
      tagline: "Build both candidates for each split point and test them with a plain palindrome check.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(a)",
        "for i in range(n + 1):",
        "    if a[:i] + b[i:] is a palindrome:",
        "        return True",
        "    if b[:i] + a[i:] is a palindrome:",
        "        return True",
        "return False",
      ],
      code: `def is_palindrome(s):
    return s == s[::-1]

def check_palindrome_formation(a, b):
    n = len(a)
    for i in range(n + 1):
        if is_palindrome(a[:i] + b[i:]):
            return True
        if is_palindrome(b[:i] + a[i:]):
            return True
    return False`,
      steps: [
        {
          title: "i = 0: first candidate",
          body:
            "With `i = 0`, `a_prefix` is empty, so `a[:0] + b[0:]` is just `b = \"jizalu\"`.\n\nA palindrome needs matching ends: `'j'` vs `'u'` already fails, so this candidate is rejected.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["u", "l", "a", "c", "f", "d"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["j", "i", "z", "a", "l", "u"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "a[:0] + b[0:]",
              chars: true,
              values: ["j", "i", "z", "a", "l", "u"],
              states: { 0: "compare", 5: "compare" },
              caption: "'j' ≠ 'u' → not a palindrome",
            },
          ],
        },
        {
          title: "i = 0: other order",
          body:
            "The second candidate swaps the roles: `b[:0] + a[0:] = \"ulacfd\"`.\n\nAgain the ends decide: `'u'` vs `'d'` - not a palindrome.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["u", "l", "a", "c", "f", "d"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["j", "i", "z", "a", "l", "u"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b[:0] + a[0:]",
              chars: true,
              values: ["u", "l", "a", "c", "f", "d"],
              states: { 0: "compare", 5: "compare" },
              caption: "'u' ≠ 'd' → not a palindrome",
            },
          ],
        },
        {
          title: "i = 1: 'u' + 'izalu'",
          body:
            "Move the split one character right: `a[:1] + b[1:] = \"u\" + \"izalu\" = \"uizalu\"`.\n\nThe ends match (`'u' = 'u'`), but the next pair `'i'` vs `'l'` does not - still rejected.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["u", "l", "a", "c", "f", "d"],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["j", "i", "z", "a", "l", "u"],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "a[:1] + b[1:]",
              chars: true,
              values: ["u", "i", "z", "a", "l", "u"],
              states: { 0: "found", 5: "found", 1: "compare", 4: "compare" },
              caption: "'u' = 'u' but 'i' ≠ 'l'",
            },
          ],
        },
        {
          title: "i = 1: 'j' + 'lacfd'",
          body:
            "The other order gives `b[:1] + a[1:] = \"j\" + \"lacfd\" = \"jlacfd\"`.\n\nFirst pair `'j'` vs `'d'` fails, so nothing more needs checking.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "b[:1] + a[1:]",
              chars: true,
              values: ["j", "l", "a", "c", "f", "d"],
              states: { 0: "compare", 5: "compare" },
              caption: "'j' ≠ 'd' → not a palindrome",
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "i = 2: 'ul' + 'zalu'",
          body:
            "`a[:2] + b[2:] = \"ul\" + \"zalu\" = \"ulzalu\"`. Two outer pairs match, then `'z'` vs `'a'` breaks it.\n\nThe second candidate at this split, `\"ji\" + \"acfd\" = \"jiacfd\"`, fails immediately on `'j'` vs `'d'`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a[:2] + b[2:]",
              chars: true,
              values: ["u", "l", "z", "a", "l", "u"],
              states: { 0: "found", 1: "found", 4: "found", 5: "found", 2: "compare", 3: "compare" },
              caption: "'u','l' match · 'z' ≠ 'a'",
            },
            {
              kind: "array",
              label: "b[:2] + a[2:]",
              chars: true,
              values: ["j", "i", "a", "c", "f", "d"],
              states: { 0: "compare", 5: "compare" },
              caption: "'j' ≠ 'd'",
            },
          ],
        },
        {
          title: "i = 3: 'ula' + 'alu'",
          body:
            "`a[:3] + b[3:] = \"ula\" + \"alu\" = \"ulaalu\"`.\n\nCheck the pairs: `'u' = 'u'`, `'l' = 'l'`, `'a' = 'a'` - every mirrored pair matches, so this is a palindrome.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a[:3] + b[3:]",
              chars: true,
              values: ["u", "l", "a", "a", "l", "u"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 0, to: 5, label: "u = u", tone: "mint" },
                { from: 1, to: 4, label: "l = l", tone: "mint" },
                { from: 2, to: 3, label: "a = a", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "candidate", value: '"ulaalu"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True at i = 3",
          body:
            "The palindrome was found, so return `True` immediately.\n\nThe other candidate at this split, `b[:3] + a[3:] = \"jiz\" + \"cfd\" = \"jizcfd\"`, is never built - the early return skips it.",
          pseudoLine: 4,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Why this is slow",
            text: "Every split builds two strings of length n and checks them in O(n): O(n²) work, and O(n) memory for the slices.",
          },
          visual: [
            {
              kind: "array",
              label: "a[:3] + b[3:]",
              chars: true,
              values: ["u", "l", "a", "a", "l", "u"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "split at i = 3" },
          ],
        },
      ],
    },
    {
      id: "two-directions",
      name: "Two directions, two pointers",
      tagline: "Walk the two strings inward at once; at the first mismatch the middle must be a palindrome of a or b.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i, j = 0, len(b) - 1        # check(a, b)",
        "while i < j:",
        "    if a[i] != b[j]:",
        "        return is_palindrome(a, i, j) or is_palindrome(b, i, j)",
        "    i, j = i + 1, j - 1",
        "return True",
        "return check(a, b) or check(b, a)",
      ],
      code: `def is_palindrome(s, i, j):
    while i < j:
        if s[i] != s[j]:
            return False
        i, j = i + 1, j - 1
    return True

def check(a, b):
    i, j = 0, len(b) - 1
    while i < j:
        if a[i] != b[j]:
            return is_palindrome(a, i, j) or is_palindrome(b, i, j)
        i, j = i + 1, j - 1
    return True

def check_palindrome_formation(a, b):
    return check(a, b) or check(b, a)`,
      steps: [
        {
          title: "One direction: prefix from a",
          body:
            "`check(a, b)` builds `a_prefix + b_suffix`: `i` reads `a` from the left while `j` reads `b` from the right.\n\nStart at the outside: `i = 0`, `j = 5`.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["u", "l", "a", "c", "f", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["j", "i", "z", "a", "l", "u"],
              states: { 5: "active" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Compare 'u' vs 'u'",
          body:
            "`a[0] = 'u'` and `b[5] = 'u'` - equal, so the outer pair matches and both pointers move inward to 1 and 4.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["u", "l", "a", "c", "f", "d"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["j", "i", "z", "a", "l", "u"],
              states: { 5: "compare" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'u'",
              op: "==",
              right: "'u'",
              result: "True",
              verdict: "match",
              verdictText: "move both pointers inward",
            },
          ],
        },
        {
          title: "Compare 'l' vs 'l'",
          body: "One level in: `a[1] = 'l'` and `b[4] = 'l'` match, so move to 2 and 3.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["u", "l", "a", "c", "f", "d"],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["j", "i", "z", "a", "l", "u"],
              states: { 5: "out", 4: "compare" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'l'",
              op: "==",
              right: "'l'",
              result: "True",
              verdict: "match",
              verdictText: "move both pointers inward",
            },
          ],
        },
        {
          title: "Compare 'a' vs 'a'",
          body:
            "`a[2] = 'a'` and `b[3] = 'a'` match too. The pointers become `i = 3` and `j = 2` - they have crossed.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["u", "l", "a", "c", "f", "d"],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["j", "i", "z", "a", "l", "u"],
              states: { 5: "out", 4: "out", 3: "compare" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "i = 3, j = 2 - crossed",
            },
          ],
        },
        {
          title: "i = 3 > j = 2 → stop",
          body:
            "The while condition `i < j` is now False, so the loop exits. Every pair matched without a single mismatch - this direction is a palindrome.\n\nIn the code that is `return True` at the end of `check`.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "2",
              result: "False",
              verdictText: "loop ends",
            },
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["u", "l", "a", "c", "f", "d"],
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["j", "i", "z", "a", "l", "u"],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Aside: what a mismatch means",
          body:
            "Take a pair where the ends differ: `a = \"xbdef\"`, `b = \"xecab\"`. At `i = 0`, `j = 4` we compare `a[0] = 'x'` with `b[4] = 'b'` - not equal.\n\nThe matching stops, and this forces the split: it cannot lie inside `[i, j]`, so the remaining middle must come entirely from `a` or entirely from `b`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["x", "b", "d", "e", "f"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["x", "e", "c", "a", "b"],
              states: { 4: "compare" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'x'",
              op: "==",
              right: "'b'",
              result: "False",
              verdictText: "mismatch at i = 0, j = 4",
            },
          ],
        },
        {
          title: "Check both middles",
          body:
            "The code tries `is_palindrome(a, i, j)` first: `\"xbdef\"` compares `'x'` with `'f'` - False.\n\nThen `is_palindrome(b, i, j)`: `\"xecab\"` compares `'x'` with `'b'` - also False. Neither middle is a palindrome, so this direction fails.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "a[0:5]",
              chars: true,
              values: ["x", "b", "d", "e", "f"],
              window: { from: 0, to: 4 },
              states: { 0: "compare", 4: "compare" },
              caption: "'x' ≠ 'f'",
            },
            {
              kind: "array",
              label: "b[0:5]",
              chars: true,
              values: ["x", "e", "c", "a", "b"],
              window: { from: 0, to: 4 },
              states: { 0: "compare", 4: "compare" },
              caption: "'x' ≠ 'b'",
            },
            {
              kind: "vars",
              items: [
                { name: "is_palindrome(a)", value: "False", state: "muted" },
                { name: "is_palindrome(b)", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Try the other direction",
          body:
            "`check(b, a)` swaps the strings: now `i` reads `b` and `j` reads `a`. At `i = 0`, `j = 4`: `b[0] = 'x'` vs `a[4] = 'f'` - a mismatch again.\n\nMiddles: `\"xecab\"` gives `'x'` vs `'b'`, `\"xbdef\"` gives `'x'` vs `'f'` - both False. For these strings the final answer is False.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["x", "e", "c", "a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["x", "b", "d", "e", "f"],
              states: { 4: "compare" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'x'",
              op: "==",
              right: "'f'",
              result: "False",
              verdictText: "both directions failed",
            },
          ],
        },
        {
          title: "Our example returns true",
          body:
            "Back to `a = \"ulacfd\"`, `b = \"jizalu\"`: `check(a, b)` matched every pair, so it returned True - and `or` short-circuits, so `check(b, a)` is never called.\n\nEach character is compared at most once: O(n) time and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
