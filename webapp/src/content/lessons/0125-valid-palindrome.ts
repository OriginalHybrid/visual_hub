import type { Lesson } from "../../lib/types";

export const validPalindrome: Lesson = {
  question: 125,
  statement:
    "A phrase is a palindrome if, after converting all uppercase letters to lowercase and removing all non-alphanumeric characters, it reads the same forward and backward. Given a string `s`, return `true` if it is a palindrome, and `false` otherwise.",
  example: {
    input: 's = "A man, a plan, a canal: Panama"',
    output: "true",
    explanation: 'After cleaning: "amanaplanacanalpanama", which reads the same in both directions.',
  },
  tags: ["Two Pointers", "String"],
  approaches: [
    {
      id: "clean-and-reverse",
      name: "Clean, then reverse",
      tagline: "Build a lowercase alphanumeric copy and compare it with its own reversal.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "cleaned = \"\"",
        "for ch in s:",
        "    if ch.isalnum():",
        "        cleaned += ch.lower()",
        "return cleaned == cleaned[::-1]",
      ],
      code: `def is_palindrome(s):
    cleaned = ""
    for ch in s:
        if ch.isalnum():
            cleaned += ch.lower()
    return cleaned == cleaned[::-1]`,
      steps: [
        {
          title: "i = 0: is 'A' alphanumeric?",
          body:
            "The easiest version builds a **new** string with only letters and digits, lowercased.\n\n`ch = 'A'`: `'A'.isalnum()` is True - it is a letter, so it will be kept.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'A'" },
                { name: "isalnum()", value: "True", state: "found" },
                { name: "cleaned", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Keep it lowercased: 'a'",
          body:
            "Append `'A'.lower() = 'a'`: `cleaned` becomes `\"a\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "lower()", value: "'a'", state: "found" },
                { name: "cleaned", value: '"a"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: space → skip",
          body:
            "`' '.isalnum()` is False, so nothing is appended. Spaces and punctuation are simply dropped.\n\n`cleaned` is still `\"a\"`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "' '" },
                { name: "isalnum()", value: "False", state: "muted" },
                { name: "cleaned", value: '"a"' },
              ],
            },
          ],
        },
        {
          title: "i = 5: comma → skip too",
          body:
            "Same rule for punctuation: `','.isalnum()` is False.\n\nOnly letters and digits ever enter `cleaned`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 0: "visited", 1: "out", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "','" },
                { name: "isalnum()", value: "False", state: "muted" },
                { name: "cleaned", value: '"a"' },
              ],
            },
          ],
        },
        {
          title: "i = 24: 'P' → lowercase 'p'",
          body:
            "Uppercase matters: `'P'.isalnum()` is True and `.lower()` turns it into `'p'`.\n\nUp to here `cleaned` holds 16 characters: `\"amanaplanacanalp\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 0: "visited", 24: "active" },
              pointers: [{ name: "i", index: 24 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'P'" },
                { name: "lower()", value: "'p'", state: "found" },
                { name: "cleaned", value: '"amanaplanacanalp"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Done: cleaned has 21 characters",
          body:
            "The loop finishes after the last `'a'`: `cleaned = \"amanaplanacanalpanama\"` - 21 lowercase letters.\n\nThis already costs O(n) extra memory: we copied the string.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cleaned",
              chars: true,
              values: ["a", "m", "a", "n", "a", "p", "l", "a", "n", "a", "c", "a", "n", "a", "l", "p", "a", "n", "a", "m", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found", 15: "found", 16: "found", 17: "found", 18: "found", 19: "found", 20: "found" },
            },
            { kind: "vars", items: [{ name: "len(cleaned)", value: "21" }] },
          ],
        },
        {
          title: "Compare the ends: 'a' vs 'a'",
          body:
            "`cleaned[::-1]` builds the reversed string; `==` compares them position by position. The first pair is `cleaned[0] = 'a'` with `cleaned[-1] = 'a'` - equal.\n\nConceptually every mirrored pair must match.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cleaned (compared with its reverse)",
              chars: true,
              values: ["a", "m", "a", "n", "a", "p", "l", "a", "n", "a", "c", "a", "n", "a", "l", "p", "a", "n", "a", "m", "a"],
              states: { 0: "compare", 20: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 20, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 20, label: "a = a", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "cleaned[0]", value: "'a'" },
                { name: "cleaned[-1]", value: "'a'" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All pairs match → True",
          body:
            "The center `'c'` pairs with itself, and every other pair matched, so `cleaned == cleaned[::-1]` is True.\n\nCorrect - but we allocated two extra strings of length n.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "cleaned",
              op: "==",
              right: "cleaned[::-1]",
              result: "True",
              verdict: "match",
              verdictText: "reads the same both ways",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "clean-then-pointers",
      name: "Clean, then two pointers",
      tagline: "Filter the string once, then compare mirrored pairs from the outside in and stop at the first mismatch.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "cleaned = [ch.lower() for ch in s if ch.isalnum()]",
        "left, right = 0, len(cleaned) - 1",
        "while left < right:",
        "    if cleaned[left] != cleaned[right]:",
        "        return False",
        "    left += 1",
        "    right -= 1",
        "return True",
      ],
      code: `def is_palindrome(s):
    cleaned = [ch.lower() for ch in s if ch.isalnum()]
    left, right = 0, len(cleaned) - 1
    while left < right:
        if cleaned[left] != cleaned[right]:
            return False
        left += 1
        right -= 1
    return True`,
      steps: [
        {
          title: "Clean once into a list",
          body:
            "The list comprehension keeps only alphanumeric characters, lowercased: 21 characters out of a 30-character input.\n\nNow the comparison can work on indexes of this clean list instead of juggling punctuation.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "cleaned",
              chars: true,
              values: ["a", "m", "a", "n", "a", "p", "l", "a", "n", "a", "c", "a", "n", "a", "l", "p", "a", "n", "a", "m", "a"],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 20, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "len", value: "21" }] },
          ],
        },
        {
          title: "Pair (0, 20): 'a' vs 'a'",
          body:
            "Compare the outermost pair first: `cleaned[0] != cleaned[20]` is `'a' != 'a'` - False, so they match and both pointers move inward.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cleaned",
              chars: true,
              values: ["a", "m", "a", "n", "a", "p", "l", "a", "n", "a", "c", "a", "n", "a", "l", "p", "a", "n", "a", "m", "a"],
              states: { 0: "compare", 20: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 20, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 20, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "move both pointers" },
          ],
        },
        {
          title: "Pair (1, 19): 'm' vs 'm'",
          body:
            "One level in: `'m' != 'm'` is False, so the pointers keep converging.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cleaned",
              chars: true,
              values: ["a", "m", "a", "n", "a", "p", "l", "a", "n", "a", "c", "a", "n", "a", "l", "p", "a", "n", "a", "m", "a"],
              states: { 0: "out", 20: "out", 1: "compare", 19: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 19, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 19, label: "m = m", tone: "mint" }],
            },
            { kind: "calc", left: "'m'", op: "==", right: "'m'", result: "True", verdict: "match", verdictText: "move both pointers" },
          ],
        },
        {
          title: "Pair (9, 11): 'a' vs 'a'",
          body:
            "Many pairs later - all matched - the pointers sit at 9 and 11: `'a' != 'a'` is False, so move once more.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cleaned",
              chars: true,
              values: ["a", "m", "a", "n", "a", "p", "l", "a", "n", "a", "c", "a", "n", "a", "l", "p", "a", "n", "a", "m", "a"],
              states: { 9: "compare", 11: "compare", 10: "muted" },
              pointers: [
                { name: "left", index: 9 },
                { name: "right", index: 11, tone: "mint" },
              ],
              connectors: [{ from: 9, to: 11, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "move both pointers" },
          ],
        },
        {
          title: "left = 10, right = 10 → stop",
          body:
            "After the move both pointers meet on the center `'c'`. The loop condition is now False: `10 < 10` is False.\n\nNothing is left to compare, so the string is a palindrome.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cleaned",
              chars: true,
              values: ["a", "m", "a", "n", "a", "p", "l", "a", "n", "a", "c", "a", "n", "a", "l", "p", "a", "n", "a", "m", "a"],
              states: { 10: "found" },
              pointers: [
                { name: "left", index: 10 },
                { name: "right", index: 10, tone: "mint" },
              ],
            },
            { kind: "calc", left: "10", op: "<", right: "10", result: "False" },
          ],
        },
        {
          title: "Return True",
          body:
            "Every mirrored pair matched, so return True.\n\nHad one pair differed, the function would return False immediately - that early exit is why this beats comparing against a full reversal. (Try `\"race a car\"`: cleaned is `\"raceacar\"` and pair (2, 5) is `'c'` vs `'a'`.)",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "amanaplanacanalpanama" },
          ],
        },
      ],
    },
    {
      id: "in-place-two-pointers",
      name: "In-place two pointers",
      tagline: "Skip punctuation on the fly with two indexes - no cleaned copy at all.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i, j = 0, len(s) - 1",
        "while i < j:",
        "    while i < j and not s[i].isalnum():",
        "        i += 1",
        "    while i < j and not s[j].isalnum():",
        "        j -= 1",
        "    if s[i].lower() != s[j].lower():",
        "        return False",
        "    i, j = i + 1, j - 1",
        "return True",
      ],
      code: `def is_palindrome(s):
    i, j = 0, len(s) - 1
    while i < j:
        while i < j and not s[i].isalnum():
            i += 1
        while i < j and not s[j].isalnum():
            j -= 1
        if s[i].lower() != s[j].lower():
            return False
        i, j = i + 1, j - 1
    return True`,
      steps: [
        {
          title: "Pointers at both ends",
          body:
            "The optimal version never copies the string. `i` starts at 0 and `j` at the last index, and both walk inward.\n\nBefore each comparison, each side first skips characters that are not letters or digits.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 0: "active", 29: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 29, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "29" },
              ],
            },
          ],
        },
        {
          title: "Compare 'A' vs 'a' → equal",
          body:
            "Both ends are alphanumeric, so nothing is skipped. Lowercase first: `'A'.lower() = 'a'` and `'a'.lower() = 'a'`.\n\n`'a' != 'a'` is False, so both pointers move inward.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 0: "compare", 29: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 29, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 29, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "move i and j inward" },
          ],
        },
        {
          title: "i = 1: space is not alphanumeric",
          body:
            "`s[1] = ' '`: `' '.isalnum()` is False, so the inner while loop increments `i` to 2 without any comparison.\n\nIt keeps going until `s[i]` is a letter or digit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 28, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "' '" },
                { name: "isalnum()", value: "False", state: "muted" },
                { name: "i", value: "1 → 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Compare 'm' vs 'm' → equal",
          body:
            "Now `s[2] = 'm'` and `s[28] = 'm'` - the right side needs no skip. Lowercased they are identical, so `i, j = 3, 27`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 0: "out", 1: "out", 2: "compare", 28: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 28, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 28, label: "m = m", tone: "mint" }],
            },
            { kind: "calc", left: "'m'", op: "==", right: "'m'", result: "True", verdict: "match", verdictText: "move i and j inward" },
          ],
        },
        {
          title: "j = 23: skip space and ':'",
          body:
            "Later, the right side lands on `' '` then `':'` - both fail `isalnum()`, so `j` drops from 23 to 21. Meanwhile `i` waits at 10 on `'l'`.\n\nNo comparison happens until both sides point at real characters.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 10: "active", 21: "active", 22: "out", 23: "out" },
              pointers: [
                { name: "i", index: 10 },
                { name: "j", index: 21, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[j]", value: "' ' → ':'" },
                { name: "isalnum()", value: "False", state: "muted" },
                { name: "j", value: "23 → 21", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Compare 'l' vs 'l' → equal",
          body:
            "`s[10].lower() = 'l'` and `s[21].lower() = 'l'` → equal, so move to 11 and 20.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 10: "compare", 21: "compare", 22: "out", 23: "out" },
              pointers: [
                { name: "i", index: 10 },
                { name: "j", index: 21, tone: "mint" },
              ],
              connectors: [{ from: 10, to: 21, label: "l = l", tone: "mint" }],
            },
            { kind: "calc", left: "'l'", op: "==", right: "'l'", result: "True", verdict: "match", verdictText: "move i and j inward" },
          ],
        },
        {
          title: "Near the middle: 'a' vs 'a'",
          body:
            "After more matching pairs, `i` skips `','` and `' '` to reach 15, while `j` sits at 18: `'a'` vs `'a'` → equal.\n\nPointers move to 16 and 17.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 15: "compare", 18: "compare", 13: "out", 14: "out" },
              pointers: [
                { name: "i", index: 15 },
                { name: "j", index: 18, tone: "mint" },
              ],
              connectors: [{ from: 15, to: 18, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "move i and j inward" },
          ],
        },
        {
          title: "Center 'c' pairs with itself",
          body:
            "`i = 16` is a space, skipped to 17. Then `s[17] = 'c'` and `s[17] = 'c'` - the same character. After the match, `i` becomes 18 and `j` becomes 16.\n\n`i < j` is now False: the scan is done.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", " ", "m", "a", "n", ",", " ", "a", " ", "p", "l", "a", "n", ",", " ", "a", " ", "c", "a", "n", "a", "l", ":", " ", "P", "a", "n", "a", "m", "a"],
              states: { 16: "out", 17: "found" },
              pointers: [
                { name: "i", index: 17 },
                { name: "j", index: 17, tone: "mint" },
              ],
            },
            { kind: "calc", left: "18", op: "<", right: "16", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "i, j", value: "i + 1, j - 1", state: "active" },
                { name: "loop", value: "stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every mirrored pair matched, so return True - using O(1) extra memory, since only two indexes were stored.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
