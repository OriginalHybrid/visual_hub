import type { Lesson } from "../../lib/types";

export const smallestStringWithAGivenNumericValue: Lesson = {
  question: 1663,
  statement:
    "The numeric value of a lowercase letter is its position in the alphabet (`a` = 1, ..., `z` = 26), and the value of a string is the sum of its letters. Given `n` and `k`, return the lexicographically smallest string of length `n` whose value is exactly `k`.",
  example: {
    input: "n = 3, k = 27",
    output: '"aay"',
    explanation: 'a = 1, a = 1, y = 25 → 1 + 1 + 25 = 27, and "aay" is the smallest 3-letter string with that value.',
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "greedy-from-the-left",
      name: "Greedy from the left",
      tagline: "At each position take the smallest letter that still leaves the rest of the string reachable.",
      time: "O(26n) → O(n)",
      space: "O(n) for the result",
      pseudocode: [
        "result = []",
        "for i in range(n):",
        "    rest = n - i - 1",
        "    c = 1",
        "    while not (rest <= k - c <= 26 * rest):",
        "        c += 1",
        "    result.append(chr(ord('a') + c - 1))",
        "    k -= c",
        'return "".join(result)',
      ],
      code: `def get_smallest_string(n, k):
    result = []
    for i in range(n):
        rest = n - i - 1
        c = 1
        while not (rest <= k - c <= 26 * rest):
            c += 1
        result.append(chr(ord('a') + c - 1))
        k -= c
    return "".join(result)`,
      steps: [
        {
          title: "Three letters must sum to 27",
          body:
            "We fill the answer left to right, always choosing the **smallest** letter that keeps the rest of the string solvable.\n\n`n = 3` positions, `k = 27` total value. `result` starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "27" },
                { name: "result", value: '""' },
              ],
            },
          ],
        },
        {
          title: "i = 0: two positions remain after it",
          body:
            "`rest = n - i - 1 = 2`. Whatever letter we place here, the two remaining letters must cover the leftover value: at least 2×1 = 2, at most 2×26 = 52.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "rest", value: "2" },
                { name: "min remaining", value: "2" },
                { name: "max remaining", value: "52" },
              ],
            },
          ],
        },
        {
          title: "Smallest candidate c = 1: 27 − 1 = 26",
          body:
            "Try `'a'` (c = 1) first. If we use it, the two remaining letters must make `k - c = 26`.\n\nIs 26 between 2 and 52? Yes - so `'a'` is safe and the while loop never runs.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "if c = 1",
              left: "27",
              op: "−",
              right: "1",
              result: "26",
              verdict: "match",
              verdictText: "2 ≤ 26 ≤ 52 → feasible",
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "letter", value: "a", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Place a, then k = 26",
          body:
            "Append `'a'` to the result and subtract its value: `k = 27 - 1 = 26`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "k", value: "26", state: "new" }],
            },
          ],
        },
        {
          title: "i = 1: one position remains",
          body:
            "`rest = 1` now. Try c = 1 again: `k - c = 25`, and 1 ≤ 25 ≤ 26 - feasible, so `'a'` is chosen again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "if c = 1",
              left: "26",
              op: "−",
              right: "1",
              result: "25",
              verdict: "match",
              verdictText: "1 ≤ 25 ≤ 26 → feasible",
            },
            {
              kind: "vars",
              items: [
                { name: "rest", value: "1" },
                { name: "c", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Place a again, k = 25",
          body:
            "`result` becomes `\"aa\"` and `k = 26 - 1 = 25`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "k", value: "25", state: "new" }],
            },
          ],
        },
        {
          title: "i = 2: no positions left → c = 1 is too small",
          body:
            "`rest = 0`, so the remaining letters must make exactly 0: min = max = 0. With c = 1 we would need `24` more - impossible.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "if c = 1",
              left: "25",
              op: "−",
              right: "1",
              result: "24",
              verdict: "too-big",
              verdictText: "24 > 0 slots left",
            },
            {
              kind: "vars",
              items: [
                { name: "rest", value: "0" },
                { name: "allowed", value: "exactly 0" },
              ],
            },
          ],
        },
        {
          title: "Climb c until it fits: c = 25",
          body:
            "The while loop increments c: 1, 2, ... until `k - c` lands in the allowed range. At c = 25: `25 - 25 = 0`, and 0 ≤ 0 ≤ 0 is true.\n\nc = 25 is the 25th letter, `'y'`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "if c = 25",
              left: "25",
              op: "−",
              right: "25",
              result: "0",
              verdict: "match",
              verdictText: "0 ≤ 0 ≤ 0 → feasible",
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "25", state: "found" },
                { name: "letter", value: "y", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Place y, k = 0",
          body:
            "`result` becomes `\"aay\"` and `k = 25 - 25 = 0`. Every position is filled.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "y"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "k", value: "0", state: "found" }],
            },
          ],
        },
        {
          title: "Return aay",
          body:
            "The loop is done. `1 + 1 + 25 = 27` and every choice was the smallest feasible letter, so `\"aay\"` is the lexicographically smallest answer.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"aay"',
              sub: "greedy choice at every position",
            },
          ],
        },
      ],
    },
    {
      id: "fill-a-spend-from-right",
      name: "Fill with a's, spend from the right",
      tagline: "Start from the smallest string and push the missing value into the last positions first.",
      time: "O(n)",
      space: "O(n) for the result",
      pseudocode: [
        "result = ['a'] * n",
        "k -= n",
        "i = n - 1",
        "while k > 0:",
        "    add = min(k, 25)",
        "    result[i] = chr(ord('a') + add)",
        "    k -= add",
        "    i -= 1",
        'return "".join(result)',
      ],
      code: `def get_smallest_string(n, k):
    result = ['a'] * n
    k -= n
    i = n - 1
    while k > 0:
        add = min(k, 25)
        result[i] = chr(ord('a') + add)
        k -= add
        i -= 1
    return "".join(result)`,
      steps: [
        {
          title: "Start with n a's",
          body:
            "The smallest possible string of length n is all `'a'`s: `\"aaa\"`, worth 1 + 1 + 1 = 3. Any valid answer is this string with some letters upgraded.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "base value", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Surplus to spend: 27 − 3 = 24",
          body:
            "`k -= n` measures what is still missing: 27 - 3 = 24 extra points to distribute.\n\nEach position can take at most 25 extra (`a` → `z`).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "27",
              op: "−",
              right: "3",
              result: "24",
              verdictText: "extra value above all-a's",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "24", state: "new" },
                { name: "max per position", value: "25" },
              ],
            },
          ],
        },
        {
          title: "Start at the last position: i = 2",
          body:
            "Upgrades go to the right first: keeping earlier letters small makes the string lexicographically smaller. `i = n - 1 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "k = 24 > 0: how much fits at index 2?",
          body:
            "`add = min(k, 25) = min(24, 25) = 24` - this position can absorb the whole surplus.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "24" },
                { name: "cap", value: "25" },
                { name: "add = min(k, cap)", value: "24", state: "found" },
              ],
            },
          ],
        },
        {
          title: "result[2] = 'a' + 24 = 'y'",
          body:
            "Upgrade the last letter by 24: `'a'` is worth 1, so `1 + 24 = 25` - the 25th letter, `'y'`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "y"],
              states: { 0: "muted", 1: "muted", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "24",
              result: "25",
              verdictText: "25th letter = y",
            },
          ],
        },
        {
          title: "k = 0, i = 1",
          body:
            "Subtract what we spent: `24 - 24 = 0`, then move one position left: `i = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "24", op: "−", right: "24", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0", state: "found" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "k = 0 → stop",
          body:
            "The while condition `k > 0` is false, so nothing is left to spend and positions 0 and 1 stay `'a'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "y"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "k > 0", value: "False", state: "muted" }],
            },
          ],
        },
        {
          title: "Return aay",
          body:
            "`1 + 1 + 25 = 27`. Every surplus point went as far right as possible, which is exactly what keeps the string smallest.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"aay"',
              sub: "one pass from right to left",
            },
          ],
        },
      ],
    },
    {
      id: "quotient-remainder",
      name: "Quotient and remainder",
      tagline: "Each z-upgrade costs exactly 25, so divmod tells you how many z's and what is left over.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "k -= n",
        "q, r = divmod(k, 25)",
        "result = ['a'] * n",
        "for i in range(n - q, n):",
        "    result[i] = 'z'",
        "if r > 0:",
        "    result[n - q - 1] = chr(ord('a') + r)",
        'return "".join(result)',
      ],
      code: `def get_smallest_string(n, k):
    k -= n
    q, r = divmod(k, 25)
    result = ['a'] * n
    for i in range(n - q, n):
        result[i] = 'z'
    if r > 0:
        result[n - q - 1] = chr(ord('a') + r)
    return "".join(result)`,
      steps: [
        {
          title: "Remove the base: k = 24",
          body:
            "As before, start from all `'a'`s and keep only the surplus: `27 - 3 = 24`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "27", op: "−", right: "3", result: "24" },
            { kind: "vars", items: [{ name: "k", value: "24", state: "new" }] },
          ],
        },
        {
          title: "divmod(24, 25) = (0, 24)",
          body:
            "Going from `'a'` to `'z'` costs exactly 25, so 24 holds **zero** full z-upgrades, with 24 left over: `q = 0`, `r = 24`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q (full z's)", value: "0" },
                { name: "r (leftover)", value: "24", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All a's again",
          body: "`result = ['a'] * n` gives the same starting point.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Place q z's at the end - none here",
          body:
            "`range(n - q, n) = range(3, 3)` is empty, so no `'z'` is written. With a bigger surplus this loop would paint the last q positions.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n - q", value: "3" },
                { name: "n", value: "3" },
                { name: "z's written", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Leftover 24 goes to index n − q − 1 = 2",
          body:
            "`r = 24 > 0`, so the position just before the z-block gets the leftover: `'a' + 24 = 'y'`.\n\nIf r were 0 this line would be skipped - there would be nothing to round up.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "y"],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "24", result: "25", verdictText: "25th letter = y" },
          ],
        },
        {
          title: "Return aay",
          body:
            "Positions: `q = 0` z's at the end, one rounded-up letter at index 2, and `'a'`s before it. `1 + 1 + 25 = 27`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"aay"',
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
