import type { Lesson } from "../../lib/types";

export const determineIfStringHalvesAreAlike: Lesson = {
  question: 1704,
  statement:
    "You are given a string `s` of even length. Split it into two halves and return `true` if the halves contain the same number of vowels (`a`, `e`, `i`, `o`, `u`, in either case), otherwise return `false`.",
  example: {
    input: 's = "book"',
    output: "true",
    explanation: 'The halves are "bo" and "ok" - each has exactly one vowel ("o").',
  },
  tags: ["String", "Counting"],
  approaches: [
    {
      id: "split-and-count",
      name: "Split + count each half",
      tagline: "Cut the string in half, then count vowels in each piece with its own loop.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'vowels = set("aeiouAEIOU")',
        "half = len(s) // 2",
        "a, b = s[:half], s[half:]",
        "count_a = count_b = 0",
        "for ch in a:",
        "    if ch in vowels:",
        "        count_a += 1",
        "for ch in b:",
        "    if ch in vowels:",
        "        count_b += 1",
        "return count_a == count_b",
      ],
      code: `def halves_are_alike(s):
    vowels = set("aeiouAEIOU")
    half = len(s) // 2
    a, b = s[:half], s[half:]
    count_a = count_b = 0
    for ch in a:
        if ch in vowels:
            count_a += 1
    for ch in b:
        if ch in vowels:
            count_b += 1
    return count_a == count_b`,
      steps: [
        {
          title: "Cut the string in half",
          body:
            "`s` has length 4, so `half = 4 // 2 = 2`. Indexes 0-1 are the first half, indexes 2-3 the second.\n\nBoth counters start at 0 - nothing has been counted yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              caption: "the string is cut after index 1",
            },
            { kind: "calc", label: "half", left: "4", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "half", value: "2", state: "new" }] },
          ],
        },
        {
          title: "a = 'bo', b = 'ok'",
          body:
            "`s[:2]` is `\"bo\"` and `s[2:]` is `\"ok\"`. From here the two halves are scanned independently.\n\nThe counters `count_a` and `count_b` are both 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "a = s[:2]",
              values: ["b", "o"],
              chars: true,
              indexLabels: [0, 1],
            },
            {
              kind: "array",
              label: "b = s[2:]",
              values: ["o", "k"],
              chars: true,
              indexLabels: [2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "0" },
                { name: "count_b", value: "0" },
              ],
            },
          ],
        },
        {
          title: "a[0] = 'b' is not a vowel",
          body:
            "Check the first character of `a` against the vowel set. `b` is a consonant, so the `if` is skipped and `count_a` stays 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a = s[:2]",
              values: ["b", "o"],
              chars: true,
              indexLabels: [0, 1],
              states: { 0: "compare" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "0" },
                { name: "count_b", value: "0" },
              ],
            },
          ],
        },
        {
          title: "a[1] = 'o' is a vowel",
          body:
            "`o` is in `vowels`, so `count_a += 1` makes it 1.\n\nThe loop over `a` is done: the first half has exactly one vowel.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "a = s[:2]",
              values: ["b", "o"],
              chars: true,
              indexLabels: [0, 1],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "ch", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "1", state: "new" },
                { name: "count_b", value: "0" },
              ],
            },
          ],
        },
        {
          title: "b[0] = 'o' is a vowel",
          body:
            "The second loop starts at `b[0] = o` - another vowel, so `count_b` becomes 1.\n\nOne vowel in each half so far.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "b = s[2:]",
              values: ["o", "k"],
              chars: true,
              indexLabels: [2, 3],
              states: { 0: "found" },
              pointers: [{ name: "ch", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "1" },
                { name: "count_b", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "b[1] = 'k' is not a vowel",
          body:
            "`k` is a consonant, so `count_b` stays 1. Every character has now been examined.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "b = s[2:]",
              values: ["o", "k"],
              chars: true,
              indexLabels: [2, 3],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "1" },
                { name: "count_b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 == 1 → true",
          body:
            "`count_a == count_b` is `1 == 1`, so return `true`.\n\nFor `s = \"textbook\"` the halves are `\"text\"` (1 vowel) and `\"book\"` (2 vowels) - that case returns `false`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "same number of vowels",
            },
            { kind: "answer", label: "return", value: "true", sub: "one vowel in each half" },
          ],
        },
      ],
    },
    {
      id: "one-pass-indexes",
      name: "Count vowels per half in one pass",
      tagline: "Walk the first half by index and compare with the mirror index of the second half.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'vowels = set("aeiouAEIOU")',
        "half = len(s) // 2",
        "count_a = count_b = 0",
        "for i in range(half):",
        "    if s[i] in vowels:",
        "        count_a += 1",
        "    if s[i + half] in vowels:",
        "        count_b += 1",
        "return count_a == count_b",
      ],
      code: `def halves_are_alike(s):
    vowels = set("aeiouAEIOU")
    half = len(s) // 2
    count_a = count_b = 0
    for i in range(half):
        if s[i] in vowels:
            count_a += 1
        if s[i + half] in vowels:
            count_b += 1
    return count_a == count_b`,
      steps: [
        {
          title: "Pair indexes: i and i + half",
          body:
            "`half = 2`, so `i` takes 0 and 1. Each pass looks at `s[i]` from the first half and `s[i + half]` from the second: 0↔2 and 1↔3.\n\nTwo counters are updated in the same loop - no slicing needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              pointers: [
                { name: "i", index: 0 },
                { name: "i + half", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "2" },
                { name: "count_a", value: "0" },
                { name: "count_b", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · s[0] = 'b'",
          body: "`b` is not a vowel, so the left counter does not change: `count_a` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i + half", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "0" },
                { name: "count_b", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · s[2] = 'o'",
          body:
            "The matching character in the second half is `o` - a vowel - so `count_b += 1` makes it 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 0: "visited", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i + half", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "0" },
                { name: "count_b", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · s[1] = 'o'",
          body: "Next index: `s[1] = o` is a vowel, so `count_a` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 0: "visited", 2: "visited", 1: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "i + half", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "1", state: "new" },
                { name: "count_b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · s[3] = 'k'",
          body: "`k` is a consonant, so `count_b` stays 1. Both halves are fully counted.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 1: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "i + half", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "1" },
                { name: "count_b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 == 1 → true",
          body:
            "Both counters equal 1 → return `true`.\n\nThis version still touches every character once, but keeps only two counters instead of building new strings.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "same number of vowels",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers from both ends",
      tagline: "One pointer per half: add a boolean for each character as the pointers walk inward.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'vowels = set("aeiouAEIOU")',
        "cnt1 = cnt2 = 0",
        "left, right = 0, len(s) - 1",
        "while left < right:",
        "    cnt1 += s[left] in vowels",
        "    cnt2 += s[right] in vowels",
        "    left, right = left + 1, right - 1",
        "return cnt1 == cnt2",
      ],
      code: `def halves_are_alike(s):
    vowels = set("aeiouAEIOU")
    cnt1 = cnt2 = 0
    left, right = 0, len(s) - 1
    while left < right:
        cnt1 += s[left] in vowels
        cnt2 += s[right] in vowels
        left, right = left + 1, right - 1
    return cnt1 == cnt2`,
      steps: [
        {
          title: "Start at both ends",
          body:
            "`left` starts at index 0 and `right` at index 3 - one pointer per half. The loop runs while `left < right`, so the two halves are consumed from the outside in.\n\nBoth counters start at 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cnt1", value: "0" },
                { name: "cnt2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "left: 'b' → not a vowel",
          body:
            "Compute `s[left] in vowels` for `b`: it is `False`. In Python `False` counts as 0, so `cnt1 += 0` leaves it at 0.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Booleans are numbers",
            text: "`True == 1` and `False == 0` in Python, so `cnt += condition` is a compact way to count matches.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[left]", value: "b" },
                { name: "in vowels", value: "False", state: "muted" },
                { name: "cnt1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right: 'k' → not a vowel",
          body: "Same for the other end: `k` is not a vowel, so `cnt2 += 0` and `cnt2` stays 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 0: "visited", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[right]", value: "k" },
                { name: "in vowels", value: "False", state: "muted" },
                { name: "cnt2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Shrink: left = 1, right = 2",
          body:
            "Move both pointers one step inward. The pair `(b, k)` is done; the next pair is `(o, o)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "new" },
                { name: "right", value: "2", state: "new" },
                { name: "cnt1", value: "0" },
                { name: "cnt2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "left: 'o' → vowel",
          body: "`o` is in `vowels`, so the boolean is `True` (1) and `cnt1` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 1: "found", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[left]", value: "o" },
                { name: "in vowels", value: "True", state: "found" },
                { name: "cnt1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right: 'o' → vowel",
          body: "The mirror character is also `o`, so `cnt2` becomes 1 as well.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 1: "found", 2: "found", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[right]", value: "o" },
                { name: "in vowels", value: "True", state: "found" },
                { name: "cnt2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pointers cross → stop",
          body:
            "Move again: `left = 2`, `right = 1`. Now `left < right` is false, so the loop ends - every character was visited exactly once.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "o", "o", "k"],
              chars: true,
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "out" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "left < right", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "1 == 1 → true",
          body:
            "`cnt1 == cnt2` is `1 == 1` → return `true`.\n\nEach pointer only walked its own half, and no extra string was ever created.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "same number of vowels",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
