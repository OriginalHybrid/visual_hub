import type { Lesson } from "../../lib/types";

export const largestOddNumberInString: Lesson = {
  question: 1903,
  statement:
    "Given a string `num` representing a large integer, return the largest-valued odd integer (as a string) that is a non-empty substring of `num`. If no odd integer exists, return `\"\"`.",
  example: {
    input: 'num = "52"',
    output: '"5"',
    explanation: 'The substrings are "5", "2" and "52" - only "5" is odd, so it is the answer.',
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force: every substring",
      tagline: "Cut out every slice and keep the biggest one whose last digit is odd.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        'best = ""',
        "for i from 0 to n-1:",
        "    for j from i+1 to n:",
        "        sub = num[i:j]",
        "        if sub is odd and sub > best:",
        "            best = sub",
        "return best",
      ],
      code: `def largest_odd(num):
    best = ""
    for i in range(len(num)):
        for j in range(i + 1, len(num) + 1):
            sub = num[i:j]
            if int(sub) % 2 == 1 and (best == "" or int(sub) > int(best)):
                best = sub
    return best`,
      steps: [
        {
          title: "Every substring is a candidate",
          body:
            "A substring is any contiguous slice `num[i:j]` with `i < j`. For `num = \"52\"` that gives exactly three slices: `5`, `2` and `52`.\n\n`best` remembers the largest odd slice found so far - it starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              caption: "3 slices to check",
            },
            { kind: "vars", items: [{ name: "best", value: '""', state: "muted" }] },
          ],
        },
        {
          title: "i = 0, j = 1 → slice 5",
          body:
            "The outer loop fixes the start `i = 0`; the inner loop tries every end `j > i`. The first end is `j = 1`, so `num[0:1]` is the single character `5`.\n\nNothing is tested yet - we only cut the slice.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1" },
                { name: "sub", value: '"5"' },
              ],
            },
          ],
        },
        {
          title: "5 % 2 = 1 → odd",
          body:
            "A number is odd exactly when its last digit is odd, so check `int(sub) % 2`.\n\n`5 % 2 = 1`: 5 is odd, so this slice is a candidate.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              window: { from: 0, to: 0 },
              states: { 0: "active" },
            },
            { kind: "calc", label: "parity of sub", left: "5", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "odd?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "best = 5",
          body:
            "`best` is still empty, so `sub > best` is trivially true and `best` becomes `5`.\n\nIf a later odd slice were larger, it would replace this one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: '"5"', state: "new" }] },
          ],
        },
        {
          title: "i = 0, j = 2 → slice 52",
          body:
            "Widen the same start: `j = 2` cuts `num[0:2]`, both digits.\n\nNow the slice is 52.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2" },
                { name: "sub", value: '"52"' },
              ],
            },
          ],
        },
        {
          title: "52 % 2 = 0 → even",
          body:
            "`52 % 2 = 0` because the last digit, 2, is even.\n\nEven numbers can never be the answer, so `best` stays untouched.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              window: { from: 0, to: 1 },
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", label: "parity of sub", left: "52", op: "%", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "odd?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 1, j = 2 → slice 2",
          body:
            "The outer loop moves on: `i = 1`, and the only valid end is `j = 2`.\n\n`num[1:2]` is the last digit, `2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              window: { from: 1, to: 1 },
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2" },
                { name: "sub", value: '"2"' },
              ],
            },
          ],
        },
        {
          title: "2 % 2 = 0 → even",
          body:
            "`2 % 2 = 0` - even again. All three slices have now been examined.\n\nNo slice beat `5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              window: { from: 1, to: 1 },
              states: { 0: "found", 1: "compare" },
            },
            { kind: "calc", label: "parity of sub", left: "2", op: "%", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "odd?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "Both loops are finished, so return `best`: `5`.\n\nHad every slice been even, `best` would still be `\"\"` and we would return the empty string.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 0: "found", 1: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: '"5"',
              sub: "the only odd substring",
            },
          ],
        },
      ],
    },
    {
      id: "last-odd-index",
      name: "Remember the last odd index",
      tagline: "The answer is the longest prefix ending on an odd digit - so track the rightmost odd digit in one pass.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "last_odd = -1",
        "for i, ch in enumerate(num):",
        "    if int(ch) is odd:",
        "        last_odd = i",
        "return num[:last_odd + 1]",
      ],
      code: `def largest_odd(num):
    last_odd = -1
    for i, ch in enumerate(num):
        if int(ch) % 2 == 1:
            last_odd = i
    return num[:last_odd + 1]`,
      steps: [
        {
          title: "Only the last odd digit matters",
          body:
            "Any prefix that ends in an odd digit is an odd number. For a fixed odd ending, the longest such substring is the whole prefix - and a longer number (with no leading zeros) is always larger.\n\nSo the answer is the prefix ending at the **rightmost** odd digit. `last_odd` tracks its index, starting at -1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
            },
            { kind: "vars", items: [{ name: "last_odd", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "i = 0 · parity of 5",
          body:
            "Walk left to right. At `i = 0`, `ch = 5`: compute `5 % 2 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "parity of ch", left: "5", op: "%", right: "2", result: "1" },
          ],
        },
        {
          title: "Odd → last_odd = 0",
          body:
            "The remainder is 1, so the `if` succeeds and `last_odd` becomes `0`.\n\nIndex 0 is now the rightmost odd digit seen.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "last_odd", value: "0", state: "new" }] },
          ],
        },
        {
          title: "i = 1 · parity of 2",
          body:
            "Next character `ch = 2`: compute `2 % 2 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "parity of ch", left: "2", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "Even → keep last_odd",
          body:
            "Remainder 0 means even, so the `if` body is skipped and `last_odd` stays `0`.\n\nThe scan ends here.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 0: "found", 1: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "last_odd", value: "0" }] },
          ],
        },
        {
          title: "Slice num[:0 + 1]",
          body:
            "`last_odd + 1 = 1`, so the slice is `num[:1]`: everything before index 1.\n\nThat keeps `5` and drops the even tail `2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              window: { from: 0, to: 0 },
              states: { 0: "found", 1: "out" },
            },
            { kind: "vars", items: [{ name: "num[:1]", value: '"5"', state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "The result is `5`. One pass, one stored index - O(n) time and O(1) space.\n\nIf no odd digit existed, `last_odd` would remain -1 and `num[:0]` would correctly be `\"\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"5"',
              sub: "prefix ending at the last odd digit",
            },
          ],
        },
      ],
    },
    {
      id: "rightmost-odd-digit",
      name: "Rightmost odd digit",
      tagline: "Walk from the right and return the first odd digit's prefix - no state to remember.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i from n-1 down to 0:",
        "    if int(num[i]) is odd:",
        "        return num[:i + 1]",
        'return ""',
      ],
      code: `def largest_odd(num):
    for i in range(len(num) - 1, -1, -1):
        if int(num[i]) % 2 == 1:
            return num[:i + 1]
    return ""`,
      steps: [
        {
          title: "Scan from the right",
          body:
            "The answer ends at the rightmost odd digit, so start at the end: `i = 1`, `num[1] = 2`.\n\nThe first odd digit we meet walking left is the one we want.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "2 % 2 = 0 → even",
          body:
            "Check the current digit: `2 % 2 = 0`.\n\nEven, so it cannot be the last digit of an odd number - keep walking.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "parity of num[i]", left: "2", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "Step left to i = 0",
          body:
            "The `if` failed, so the loop decrements `i`. Now `num[0] = 5`.\n\nIndex 1 is already ruled out.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "5 % 2 = 1 → odd",
          body:
            "`5 % 2 = 1`: odd! This is the rightmost odd digit in `\"52\"`.\n\nNo need to look further.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "parity of num[i]", left: "5", op: "%", right: "2", result: "1" },
          ],
        },
        {
          title: "Return the prefix num[:1]",
          body:
            "Return `num[:i + 1] = num[:1]` = `5`.\n\nWhy the whole prefix? Any substring ending at index `i` is no longer than `num[:i+1]`, and a longer number (with no leading zeros) is always larger - so the prefix is the best odd number ending there.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "2"],
              chars: true,
              window: { from: 0, to: 0 },
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "num[:1]", value: '"5"', state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "The first odd digit from the right decides the answer, so the scan can stop early.\n\nWorst case (no odd digit) it visits every character once: O(n) time, O(1) space.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"5"',
              sub: "rightmost odd digit 5 at index 0",
            },
          ],
        },
      ],
    },
  ],
};
