import type { Lesson } from "../../lib/types";

export const smallestIntegerDivisibleByK: Lesson = {
  question: 1015,
  statement:
    "Given a positive integer `k`, find the length of the smallest positive integer `n` such that `n` is divisible by `k` and every digit of `n` is `1` (a repunit). Return that length, or `-1` if no such `n` exists. `n` can be astronomically large, so track its remainder instead of the number itself.",
  example: {
    input: "k = 7",
    output: "6",
    explanation: "111111 = 7 × 15873, and no shorter repunit is divisible by 7. (k = 1 → 1, k = 3 → 3, k = 2 → -1.)",
  },
  tags: ["Math", "Hash Table", "Pigeonhole Principle"],
  approaches: [
    {
      id: "big-integer",
      name: "Build the big integer",
      tagline: "Grow the repunit as a real number and test divisibility at every length.",
      time: "O(k²)",
      space: "O(k)",
      pseudocode: [
        "n = 0",
        "for length in 1..k:",
        "    n = n * 10 + 1",
        "    if n % k == 0:",
        "        return length",
        "return -1",
      ],
      code: `def smallest_repunit_div_by_k(k):
    n = 0
    for length in range(1, k + 1):
        n = n * 10 + 1
        if n % k == 0:
            return length
    return -1`,
      steps: [
        {
          title: "length = 1: n = 1",
          body:
            "Start with `n = 0` and append a 1: `n = 0·10 + 1 = 1`. Then test it: `1 mod 7 = 1`.\n\nThe remainder is not 0, so keep building.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of n", values: [1], states: { 0: "active" }, caption: "n = 1" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1" },
                { name: "n", value: "1" },
              ],
            },
            { kind: "calc", label: "n mod 7", left: "1", op: "%", right: "7", result: "1" },
          ],
        },
        {
          title: "length = 2: n = 11",
          body:
            "Append another 1: `1·10 + 1 = 11`. Now `11 mod 7 = 4`.\n\nStill not divisible - the 2-digit repunit is not the answer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of n", values: [1, 1], states: { 0: "visited", 1: "active" }, caption: "n = 11" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "2" },
                { name: "n", value: "11" },
              ],
            },
            { kind: "calc", label: "n mod 7", left: "11", op: "%", right: "7", result: "4" },
          ],
        },
        {
          title: "length = 3: n = 111",
          body:
            "`11·10 + 1 = 111`, and `111 mod 7 = 6` (7 × 15 = 105, remainder 6).\n\nKeep going.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of n", values: [1, 1, 1], states: { 0: "visited", 1: "visited", 2: "active" }, caption: "n = 111" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "3" },
                { name: "n", value: "111" },
              ],
            },
            { kind: "calc", label: "n mod 7", left: "111", op: "%", right: "7", result: "6" },
          ],
        },
        {
          title: "length = 4: n = 1111",
          body:
            "`111·10 + 1 = 1111`, and `1111 mod 7 = 5` (7 × 158 = 1106, remainder 5).\n\nNot 0 yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [1, 1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              caption: "n = 1111",
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "4" },
                { name: "n", value: "1111" },
              ],
            },
            { kind: "calc", label: "n mod 7", left: "1111", op: "%", right: "7", result: "5" },
          ],
        },
        {
          title: "length = 5: n = 11111",
          body:
            "`1111·10 + 1 = 11111`, and `11111 mod 7 = 2` (7 × 1587 = 11109, remainder 2).\n\nOne more digit to go.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [1, 1, 1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              caption: "n = 11111",
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "5" },
                { name: "n", value: "11111" },
              ],
            },
            { kind: "calc", label: "n mod 7", left: "11111", op: "%", right: "7", result: "2" },
          ],
        },
        {
          title: "length = 6: 111111 is divisible",
          body:
            "`11111·10 + 1 = 111111`, and this time `111111 mod 7 = 0` - 111111 = 7 × 15873.\n\nDivisible, so return the length: 6.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The numbers explode",
            text: "For k = 99991 the repunit has about 100k digits. Python handles it, but every multiply and modulo is linear in the digit count - hence O(k²) work.",
          },
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [1, 1, 1, 1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
              caption: "n = 111111",
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "6", state: "found" },
                { name: "n", value: "111111" },
              ],
            },
            { kind: "calc", label: "n mod 7", left: "111111", op: "%", right: "7", result: "0", verdict: "match", verdictText: "divisible → return length" },
          ],
        },
        {
          title: "Answer is 6",
          body:
            "The smallest repunit divisible by 7 has six digits.\n\nNotice how much of the number we never needed - only its remainder mattered. The next approach throws the digits away.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "111111 = 7 × 15873" }],
        },
      ],
    },
    {
      id: "remainder-set",
      name: "Remainder + seen set",
      tagline: "Only the remainder matters: stop as soon as one repeats.",
      time: "O(k)",
      space: "O(k)",
      pseudocode: [
        "r = 0",
        "seen = set()",
        "length = 0",
        "while r not in seen:",
        "    seen.add(r)",
        "    r = (r * 10 + 1) % k",
        "    length += 1",
        "    if r == 0:",
        "        return length",
        "return -1",
      ],
      code: `def smallest_repunit_div_by_k(k):
    r = 0
    seen = set()
    length = 0
    while r not in seen:
        seen.add(r)
        r = (r * 10 + 1) % k
        length += 1
        if r == 0:
            return length
    return -1`,
      steps: [
        {
          title: "Track the remainder, not the number",
          body:
            "The full repunit is never needed - only its remainder modulo `k`. Appending a 1 transforms `r` into `(r * 10 + 1) % k`, and that stays small forever.\n\nStart with `r = 0`, `length = 0`, and nothing seen. The loop runs while the remainder is new.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing seen yet" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "length", value: "0" },
              ],
            },
          ],
        },
        {
          title: "r = 0 is new: 0·10 + 1",
          body:
            "`0` is not in `seen`, so record it, then compute the next remainder: `(0 × 10 + 1) mod 7 = 1`. `length` becomes 1.\n\nThe result is not 0, so continue.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓", state: "new" }] },
            { kind: "calc", label: "r = (0 × 10 + 1) mod 7", left: "1", op: "%", right: "7", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "length", value: "1" },
              ],
            },
          ],
        },
        {
          title: "r = 1 is new: 11 mod 7",
          body:
            "`1` is new, so add it and compute `(1 × 10 + 1) mod 7 = 11 mod 7 = 4`.\n\n`length = 2`; still no 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", label: "r = (1 × 10 + 1) mod 7", left: "11", op: "%", right: "7", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "4" },
                { name: "length", value: "2" },
              ],
            },
          ],
        },
        {
          title: "r = 4 is new: 41 mod 7",
          body:
            "Add 4, then `41 mod 7 = 6` (7 × 5 = 35, remainder 6).\n\n`length = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "4", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", label: "r = (4 × 10 + 1) mod 7", left: "41", op: "%", right: "7", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "6" },
                { name: "length", value: "3" },
              ],
            },
          ],
        },
        {
          title: "r = 6 is new: 61 mod 7",
          body:
            "Add 6, then `61 mod 7 = 5` (7 × 8 = 56, remainder 5).\n\n`length = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "4", value: "✓" },
                { key: "6", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", label: "r = (6 × 10 + 1) mod 7", left: "61", op: "%", right: "7", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "5" },
                { name: "length", value: "4" },
              ],
            },
          ],
        },
        {
          title: "r = 5 is new: 51 mod 7",
          body:
            "Add 5, then `51 mod 7 = 2` (7 × 7 = 49, remainder 2).\n\n`length = 5` - five distinct remainders remembered.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "4", value: "✓" },
                { key: "6", value: "✓" },
                { key: "5", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", label: "r = (5 × 10 + 1) mod 7", left: "51", op: "%", right: "7", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "r", value: "2" },
                { name: "length", value: "5" },
              ],
            },
          ],
        },
        {
          title: "r = 2 is new: 21 mod 7 = 0",
          body:
            "Add 2, then `21 mod 7 = 0`. The `if` fires before the loop condition can notice that 0 is already in `seen`: return `length = 6`.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why a repeat means -1",
            text: "The sequence is deterministic: if a remainder appears twice, everything after it repeats forever and 0 can never appear. Example k = 2: remainder 1, then 1 again → -1.",
          },
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "4", value: "✓" },
                { key: "6", value: "✓" },
                { key: "5", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", label: "r = (2 × 10 + 1) mod 7", left: "21", op: "%", right: "7", result: "0", verdict: "match", verdictText: "remainder 0 → divisible" },
            { kind: "answer", label: "return", value: "6", sub: "O(k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "pigeonhole",
      name: "Pigeonhole (remainder only)",
      tagline: "At most k remainders exist, so k tries are enough - no set needed.",
      time: "O(k)",
      space: "O(1)",
      pseudocode: [
        "if k % 2 == 0 or k % 5 == 0:",
        "    return -1",
        "r = 0",
        "for length in 1..k:",
        "    r = (r * 10 + 1) % k",
        "    if r == 0:",
        "        return length",
        "return -1",
      ],
      code: `def smallest_repunit_div_by_k(k):
    if k % 2 == 0 or k % 5 == 0:
        return -1
    r = 0
    for length in range(1, k + 1):
        r = (r * 10 + 1) % k
        if r == 0:
            return length
    return -1`,
      steps: [
        {
          title: "Two impossible cases",
          body:
            "Every repunit is odd and ends in 1, so it can never be divisible by 2 or by 5. If `k` is, the answer is immediately -1.\n\nFor `k = 7`: `7 mod 2 = 1` and `7 mod 5 = 2`, so a repunit might exist.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "k mod 2", left: "7", op: "%", right: "2", result: "1" },
            { kind: "calc", label: "k mod 5", left: "7", op: "%", right: "5", result: "2" },
            { kind: "vars", items: [{ name: "k", value: "7" }] },
          ],
        },
        {
          title: "Pigeonhole: k tries are enough",
          body:
            "There are only `k` possible remainders (0 to k−1). Suppose none of the first `k` steps hits 0: then two remainders must be equal. If steps x > y share one, `k` divides `(repunit of length x−y) · 10^y`. A repunit is coprime to 10, so any prime factor of `k` missing from that shorter repunit would have to be 2 or 5 - but `k` has neither. Hence `k` divides the shorter repunit, contradicting that none hit 0.\n\nSo 0 must appear within `k` steps. No `seen` set is needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "remainders mod 7",
              rows: [[0, 1, 2, 3, 4, 5, 6]],
              caption: "7 slots - only 0 ends the search",
            },
            { kind: "vars", items: [{ name: "steps allowed", value: "7" }] },
          ],
        },
        {
          title: "length = 1: 1 mod 7 = 1",
          body:
            "`(0 × 10 + 1) mod 7 = 1`. Slot 1 is now used.\n\nNot 0, continue.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "r = (0 × 10 + 1) mod 7", left: "1", op: "%", right: "7", result: "1" },
            { kind: "matrix", label: "remainders mod 7", rows: [[0, 1, 2, 3, 4, 5, 6]], states: { "0,1": "visited" }, caption: "slot 1 taken" },
            { kind: "vars", items: [{ name: "length", value: "1" }, { name: "r", value: "1" }] },
          ],
        },
        {
          title: "length = 2: 11 mod 7 = 4",
          body:
            "`(1 × 10 + 1) mod 7 = 11 mod 7 = 4`. Slot 4 is used.\n\nNot 0, continue.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "r = (1 × 10 + 1) mod 7", left: "11", op: "%", right: "7", result: "4" },
            { kind: "matrix", label: "remainders mod 7", rows: [[0, 1, 2, 3, 4, 5, 6]], states: { "0,1": "visited", "0,4": "visited" }, caption: "slots 1 and 4 taken" },
            { kind: "vars", items: [{ name: "length", value: "2" }, { name: "r", value: "4" }] },
          ],
        },
        {
          title: "length = 3: 41 mod 7 = 6",
          body:
            "`(4 × 10 + 1) mod 7 = 41 mod 7 = 6`. Slot 6 is used.\n\nNot 0, continue.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "r = (4 × 10 + 1) mod 7", left: "41", op: "%", right: "7", result: "6" },
            {
              kind: "matrix",
              label: "remainders mod 7",
              rows: [[0, 1, 2, 3, 4, 5, 6]],
              states: { "0,1": "visited", "0,4": "visited", "0,6": "visited" },
              caption: "slots 1, 4 and 6 taken",
            },
            { kind: "vars", items: [{ name: "length", value: "3" }, { name: "r", value: "6" }] },
          ],
        },
        {
          title: "length = 4: 61 mod 7 = 5",
          body:
            "`(6 × 10 + 1) mod 7 = 61 mod 7 = 5`. Slot 5 is used.\n\nNot 0, continue.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "r = (6 × 10 + 1) mod 7", left: "61", op: "%", right: "7", result: "5" },
            {
              kind: "matrix",
              label: "remainders mod 7",
              rows: [[0, 1, 2, 3, 4, 5, 6]],
              states: { "0,1": "visited", "0,4": "visited", "0,6": "visited", "0,5": "visited" },
              caption: "four non-zero slots taken",
            },
            { kind: "vars", items: [{ name: "length", value: "4" }, { name: "r", value: "5" }] },
          ],
        },
        {
          title: "length = 5: 51 mod 7 = 2",
          body:
            "`(5 × 10 + 1) mod 7 = 51 mod 7 = 2`. Slot 2 is used - five of the six non-zero slots are gone.\n\nOne remainder left before a repeat would be forced.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "r = (5 × 10 + 1) mod 7", left: "51", op: "%", right: "7", result: "2" },
            {
              kind: "matrix",
              label: "remainders mod 7",
              rows: [[0, 1, 2, 3, 4, 5, 6]],
              states: { "0,1": "visited", "0,2": "visited", "0,4": "visited", "0,5": "visited", "0,6": "visited" },
              caption: "only slot 3 is still free",
            },
            { kind: "vars", items: [{ name: "length", value: "5" }, { name: "r", value: "2" }] },
          ],
        },
        {
          title: "length = 6: 21 mod 7 = 0",
          body:
            "`(2 × 10 + 1) mod 7 = 21 mod 7 = 0` - the winning slot. Return `length = 6`.\n\nOne remainder variable, no set: O(k) time and O(1) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "r = (2 × 10 + 1) mod 7", left: "21", op: "%", right: "7", result: "0", verdict: "match", verdictText: "hit 0 → return length" },
            {
              kind: "matrix",
              label: "remainders mod 7",
              rows: [[0, 1, 2, 3, 4, 5, 6]],
              states: { "0,0": "found", "0,1": "visited", "0,2": "visited", "0,4": "visited", "0,5": "visited", "0,6": "visited" },
              caption: "0 reached at length 6",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(k) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
