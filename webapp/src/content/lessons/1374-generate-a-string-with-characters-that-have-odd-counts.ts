import type { Lesson } from "../../lib/types";

export const generateAStringWithCharactersThatHaveOddCounts: Lesson = {
  question: 1374,
  statement:
    "Given an integer `n`, return a string of `n` lowercase English letters where every character appears an **odd** number of times. Any valid string is accepted.",
  example: {
    input: "n = 4",
    output: '"pppz"',
    explanation:
      "'p' appears 3 times and 'z' once - both odd. Our code returns 'aaab' (3 + 1), which is equally valid.",
  },
  tags: ["String", "Constructive"],
  approaches: [
    {
      id: "parity-fix",
      name: "All a's, fix parity",
      tagline: "Start with n copies of one letter, then repair the count if it is even.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = ['a'] * n",
        "if n is even:",
        "    result[-1] = 'b'    # one a becomes b",
        "return ''.join(result)",
      ],
      code: `def generate_the_string(n):
    result = ['a'] * n
    if n % 2 == 0:
        result[-1] = 'b'
    return "".join(result)`,
      steps: [
        {
          title: "Start with four a's",
          body:
            "The most literal attempt: repeat `'a'` exactly `n` times. With `n = 4` that is `['a', 'a', 'a', 'a']`.\n\nThe only rule is that every letter's count must be odd - so first we check the count we just produced.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a", "a"],
              caption: "4 a's - the count is even",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "a count", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Check parity: 4 is even",
          body:
            "Compute `4 % 2 = 0` - even. An even number of a's breaks the rule, so the `if` body will run.\n\nIf `n` had been odd (say 7), all a's would already be a valid answer and nothing would change.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "n % 2", left: "4", op: "mod", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "parity", value: "even" },
                { name: "needs fix", value: "yes", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Swap one a for b",
          body:
            "Change the last character to `'b'`: `['a', 'a', 'a', 'b']`.\n\nRecount: a appears **3** times and b appears **1** time - both odd, and the length is still 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a", "b"],
              states: { 3: "active" },
              caption: "only the last cell changed",
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Odd n: nothing to fix",
          body:
            "For `n = 7` the computation gives `7 % 2 = 1` - odd - so the `if` is skipped and the string stays seven a's.\n\nOne letter with an odd count is all the problem asks for.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "n % 2", left: "7", op: "mod", right: "2", result: "1" },
            {
              kind: "array",
              label: "result for n = 7",
              chars: true,
              values: ["a", "a", "a", "a", "a", "a", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              caption: "7 a's - odd",
            },
          ],
        },
        {
          title: "Join and return aaab",
          body:
            "`''.join(result)` turns the list back into a string: **aaab** for `n = 4`.\n\nLeetCode accepts any valid string, so the canonical example's `pppz` is just one of many - ours has counts 3 and 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "aaab", sub: "a×3 + b×1 - all counts odd" },
          ],
        },
      ],
    },
    {
      id: "odd-runs",
      name: "Odd runs (n−1 + tail)",
      tagline: "Fill n−1 slots with a's, then append the single letter that fixes parity.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = ['a'] * (n - 1)",
        "if n is odd:",
        "    result.append('a')      # n a's total",
        "else:",
        "    result.append('b')      # (n-1) + 1",
        "return ''.join(result)",
      ],
      code: `def generate_the_string(n):
    result = ['a'] * (n - 1)
    result.append('a' if n % 2 else 'b')
    return "".join(result)`,
      steps: [
        {
          title: "Reserve one slot",
          body:
            "Build the string from parity instead of repairing it: start with `n - 1` copies of a.\n\nWhen `n` is even, `n - 1` is odd - already a valid run. For `n = 4`: `['a', 'a', 'a']`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a"],
              caption: "n − 1 = 3 a's",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "slots filled", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Which tail? 4 is even",
          body:
            "The last slot only has to fix the parity. Compute `4 % 2 = 0` - even - so appending one `'b'` leaves a×3 and b×1, both odd.\n\nHad `n` been odd, `n - 1` would be even and we would append `'a'` instead, making n a's.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "n % 2", left: "4", op: "mod", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "tail", value: "b", state: "active" }] },
          ],
        },
        {
          title: "Append b → aaab",
          body:
            "`n % 2` is 0, so the ternary picks `'b'`: `result` becomes `['a', 'a', 'a', 'b']`.\n\nEvery letter now has an odd count and the length is exactly 4.",
          pseudoLine: 5,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a", "b"],
              states: { 3: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Odd n: append a",
          body:
            "For `n = 7`: `7 % 2 = 1` → the ternary picks `'a'`, giving 6 + 1 = 7 a's.\n\nThat is the whole reference trick: `n - 1` a's plus one parity tail.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "n % 2", left: "7", op: "mod", right: "2", result: "1" },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return aaab",
          body:
            "Join the list and return: **aaab** for `n = 4`.\n\nEither way the cost is one character per slot - linear in `n`, the best possible since the output itself has n characters.",
          pseudoLine: 6,
          codeLine: 4,
          visual: [
            { kind: "answer", label: "return", value: "aaab", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
