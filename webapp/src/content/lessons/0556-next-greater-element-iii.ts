import type { Lesson } from "../../lib/types";

export const nextGreaterElementIII: Lesson = {
  question: 556,
  statement:
    "Given a positive integer `n`, return the smallest integer greater than `n` that uses exactly the same digits - or `-1` if no such integer exists, including when the answer would not fit in a 32-bit signed integer.",
  example: {
    input: "n = 12",
    output: "21",
    explanation:
      "The digits of 12 are 1 and 2, with arrangements 12 and 21 - the smallest one greater than 12 is 21. For n = 21 every arrangement is ≤ 21, so the answer is -1.",
  },
  tags: ["Math", "String", "Two Pointers"],
  approaches: [
    {
      id: "increment-search",
      name: "Increment and compare digits",
      tagline: "Count up from n + 1 and return the first number whose sorted digits equal n's.",
      time: "O(k · d log d)",
      space: "O(d)",
      pseudocode: [
        "target = sorted(str(n))",
        "limit = 10 ** len(str(n))",
        "for candidate in range(n + 1, limit):",
        "    if sorted(str(candidate)) == target:",
        "        return candidate if candidate <= 2**31 - 1 else -1",
        "return -1",
      ],
      code: `def next_greater_element(n):
    target = sorted(str(n))
    limit = 10 ** len(str(n))
    for candidate in range(n + 1, limit):
        if sorted(str(candidate)) == target:
            return candidate if candidate <= 2**31 - 1 else -1
    return -1`,
      steps: [
        {
          title: "Same digits, smallest bigger number",
          body:
            "The most literal plan: try every number above `n` and return the first one that is a rearrangement of its digits.\n\nFor `n = 12` the sorted target digits are `['1', '2']` - that list is the fingerprint every candidate must match.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "n = 12", values: [1, 2] },
            {
              kind: "vars",
              items: [{ name: "target", value: "['1', '2']" }],
            },
          ],
        },
        {
          title: "Candidates run from 13 to 99",
          body:
            "The loop starts at `n + 1 = 13` and stops before `limit = 10 ** 2 = 100`. A rearrangement always has the same number of digits, so nothing outside this range could possibly match.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "13" },
                { name: "stop", value: "100" },
                { name: "candidates", value: "87" },
              ],
            },
          ],
        },
        {
          title: "Candidate 13: digits 1 and 3",
          body:
            "Sort the digits of `13` and compare with the target: `['1', '3']` versus `['1', '2']`. The second entries differ, so 13 is not a rearrangement of 12.\n\nThis sort-and-compare is the entire cost of one candidate.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "sorted(13)", values: [1, 3], states: { 1: "compare" } },
            { kind: "array", label: "target", values: [1, 2], states: { 1: "compare" } },
            { kind: "vars", items: [{ name: "match", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Keep counting: 14 … 20",
          body:
            "Every next number repeats the same check and fails: `14 → ['1','4']`, `15 → ['1','5']`, … `19 → ['1','9']`, `20 → ['0','2']`.\n\nSeven more candidates, seven more sorts - all rejected.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "tried - all rejected",
              entries: [
                { key: "14", value: "['1','4']", state: "muted" },
                { key: "15", value: "['1','5']", state: "muted" },
                { key: "16", value: "['1','6']", state: "muted" },
                { key: "17", value: "['1','7']", state: "muted" },
                { key: "18", value: "['1','8']", state: "muted" },
                { key: "19", value: "['1','9']", state: "muted" },
                { key: "20", value: "['0','2']", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Candidate 21: digits 1 and 2",
          body:
            "Counting on reaches `21`. Its sorted digits are `['1', '2']` - equal to the target cell for cell.\n\nBecause we counted upward, 21 is automatically the *smallest* rearrangement greater than 12.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "sorted(21)", values: [1, 2], states: { 0: "found", 1: "found" } },
            { kind: "array", label: "target", values: [1, 2], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "match", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Match → return 21",
          body:
            "The lists are equal, so `return candidate` hands back `21`. The 32-bit guard passes too: 21 is far below `2**31 - 1 = 2147483647`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "21", values: [2, 1], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "21", sub: "the next number with the same digits" },
          ],
        },
        {
          title: "n = 21: nothing bigger → -1",
          body:
            "The digits of 21 are already descending, so every arrangement is smaller. The loop runs from 22 to 99 without a hit and falls through to `return -1`.\n\nA single digit behaves the same way: `range(10, 10)` is empty. Cost is the weakness here - up to `10^d` candidates, each sorted.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "21", values: [2, 1], states: { 0: "muted", 1: "muted" } },
            { kind: "answer", label: "return", value: "-1", sub: "no larger arrangement of 2 and 1" },
          ],
        },
      ],
    },
    {
      id: "all-permutations",
      name: "All permutations, keep the best",
      tagline: "Generate every ordering of the digits and keep the smallest one that beats n.",
      time: "O(d! · d)",
      space: "O(d)",
      pseudocode: [
        "best = None",
        "for perm in permutations(str(n)):",
        "    value = int(\"\".join(perm))",
        "    if value > n and (best is None or value < best):",
        "        best = value",
        "return best if best fits in 32 bits else -1",
      ],
      code: `from itertools import permutations

def next_greater_element(n):
    best = None
    for perm in permutations(str(n)):
        value = int("".join(perm))
        if value > n and (best is None or value < best):
            best = value
    return best if best is not None and best <= 2**31 - 1 else -1`,
      steps: [
        {
          title: "Every ordering of 1 and 2",
          body:
            "Instead of counting numbers, rearrange the digits directly. `permutations(\"12\")` yields `(\"1\",\"2\")` and `(\"2\",\"1\")` - just `d! = 2` orderings for two digits.\n\nEach ordering is guaranteed to use the same digits, so the only job left is to keep the smallest one that beats `n`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: 'permutations("12")',
              rows: [
                [1, 2],
                [2, 1],
              ],
              caption: "row 0 is tried first",
            },
            { kind: "vars", items: [{ name: "best", value: "None" }] },
          ],
        },
        {
          title: "First ordering → 12",
          body:
            "Join the tuple back into a string and convert: `int(\"12\") = 12`.\n\nNow `value` holds a real number that can be compared with `n`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "orderings",
              rows: [
                [1, 2],
                [2, 1],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "vars", items: [{ name: "value", value: "12" }] },
          ],
        },
        {
          title: "12 > 12? No → skip",
          body:
            "The guard asks for a strictly greater number. Compute `12 > 12`: false - this ordering equals `n`, so it is thrown away.\n\n`best` stays `None`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "orderings",
              rows: [
                [1, 2],
                [2, 1],
              ],
              states: { "0,0": "muted", "0,1": "muted" },
            },
            { kind: "calc", left: "12", op: ">", right: "12", result: "False", verdict: "too-small", verdictText: "not greater than n" },
            { kind: "vars", items: [{ name: "best", value: "None" }] },
          ],
        },
        {
          title: "Second ordering → 21",
          body: "The next tuple is `(\"2\",\"1\")`, which reads `int(\"21\") = 21`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "orderings",
              rows: [
                [1, 2],
                [2, 1],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "value", value: "21" }] },
          ],
        },
        {
          title: "21 > 12 → True",
          body:
            "Compute `21 > 12`: true. And `best is None` is also true, so the `or` makes the whole condition true - this ordering is accepted.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "21", op: ">", right: "12", result: "True", verdict: "match", verdictText: "greater than n" },
            { kind: "vars", items: [{ name: "best", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "best = 21",
          body:
            "Store it: `best = 21`. A later ordering would only replace it if it were smaller - that is the `value < best` part of the guard.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "orderings",
              rows: [
                [1, 2],
                [2, 1],
              ],
              states: { "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "21", state: "found" }] },
          ],
        },
        {
          title: "Return best = 21",
          body:
            "All orderings are exhausted. `best` is not `None` and `21 <= 2**31 - 1`, so the final line returns `21`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "21", sub: "O(d! · d) time · O(d) space" }],
        },
        {
          title: "n = 21: no ordering wins → -1",
          body:
            "For `n = 21` the orderings are 12 and 21: one is smaller, one is equal. `best` stays `None`, and the final line returns `-1` because of the `best is not None` check.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "orderings",
              rows: [
                [1, 2],
                [2, 1],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "answer", label: "return", value: "-1", sub: "no arrangement is greater than 21" },
          ],
        },
      ],
    },
    {
      id: "next-permutation",
      name: "Next permutation on the digits",
      tagline: "Find the rightmost ascent, swap in the next larger digit, reverse the tail - no counting, no permutations.",
      time: "O(d)",
      space: "O(d)",
      pseudocode: [
        "i = len(digits) - 2",
        "while i >= 0 and digits[i] >= digits[i+1]:  i -= 1",
        "if i < 0: return -1        # no ascent: already the largest arrangement",
        "j = len(digits) - 1",
        "while digits[j] <= digits[i]:  j -= 1",
        "swap digits[i], digits[j]",
        "reverse digits[i+1:]      # suffix was descending, so this makes it smallest",
        "value = int(digits joined)",
        "return value if it fits in 32 bits else -1",
      ],
      code: `def next_greater_element(n):
    digits = [int(d) for d in str(n)]
    i = len(digits) - 2
    while i >= 0 and digits[i] >= digits[i + 1]:
        i -= 1
    if i < 0:
        return -1
    j = len(digits) - 1
    while digits[j] <= digits[i]:
        j -= 1
    digits[i], digits[j] = digits[j], digits[i]
    digits[i + 1:] = reversed(digits[i + 1:])
    result = int("".join(map(str, digits)))
    return result if result <= 2**31 - 1 else -1`,
      steps: [
        {
          title: "Scan from the right",
          body:
            "This is the *next permutation* idea from problem 31, applied to digits. A bigger number must differ from `n` first at some position `i` where a larger digit can be moved - so look for the rightmost ascent.\n\n`digits = [1, 2]` and `i = len(digits) - 2 = 0`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "digits", values: [1, 2], pointers: [{ name: "i", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "12" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare the neighbours: 1 >= 2?",
          body:
            "The while loop keeps moving `i` left while the pair is non-increasing. Compute `digits[0] >= digits[1]`: `1 >= 2` is false.\n\nSo the loop does not move `i` - there is an ascent `1 < 2` right here.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "digits", values: [1, 2], states: { 0: "active", 1: "compare" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "1", op: ">=", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 0 is the pivot",
          body:
            "Check `i < 0`: 0 is not negative, so the digits are not fully descending and a greater number exists.\n\nThe pivot is the last position where a bigger digit could still be placed.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits", values: [1, 2], states: { 0: "active" }, pointers: [{ name: "pivot", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "i < 0", value: "False" },
                { name: "pivot", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j starts at the last digit",
          body:
            "To get the *smallest* bigger number, swap the pivot with the smallest digit on its right that is still larger. The suffix is descending, so scanning from the right finds it first.\n\n`j = len(digits) - 1 = 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "j", value: "1" }] },
          ],
        },
        {
          title: "Compare: digits[j] <= digits[i]?",
          body:
            "Compute `2 <= 1` - false. So `digits[1] = 2` is a valid successor and `j` stays at 1.\n\nIf it had been true, `j` would have moved left.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "digits", values: [1, 2], states: { 0: "active", 1: "compare" }, pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }] },
            { kind: "calc", left: "2", op: "<=", right: "1", result: "False" },
          ],
        },
        {
          title: "Swap 1 and 2 → [2, 1]",
          body:
            "Exchange pivot and successor: `digits = [2, 1]`.\n\nThis is the smallest change that makes the number bigger - the first digit now beats what it was.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "digits", values: [2, 1], states: { 0: "found", 1: "found" }, caption: "1 ↔ 2" },
            { kind: "vars", items: [{ name: "swapped", value: "1 ↔ 2" }] },
          ],
        },
        {
          title: "Reverse the tail [1] → [1]",
          body:
            "The digits after the pivot are still descending, so reversing them gives the smallest tail. Here the tail is a single digit, so nothing changes: `reversed([1]) = [1]`.\n\n`digits` stays `[2, 1]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "digits", values: [2, 1], pointers: [{ name: "tail", index: 1, tone: "mint" }] },
            { kind: "vars", items: [{ name: "tail", value: "[1] → [1]" }] },
          ],
        },
        {
          title: "Join → 21",
          body:
            "`\"\".join(map(str, digits))` builds the string `\"21\"`, and `int` turns it into `21`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "digits", chars: true, values: ["2", "1"] },
            { kind: "vars", items: [{ name: "result", value: "21", state: "new" }] },
          ],
        },
        {
          title: "21 ≤ 2^31 − 1 → return 21",
          body:
            "The final guard checks the 32-bit range: `2**31 - 1 = 2147483647`, and 21 is far below it - return `21`.",
          pseudoLine: 9,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Why the 32-bit guard matters",
            text: "For n = 2147483486 the next permutation is 2147483864, which is larger than 2147483647 - the guard turns it into -1.",
          },
          visual: [
            { kind: "calc", left: "21", op: "<=", right: "2147483647", result: "True", verdict: "match", verdictText: "fits in 32 bits" },
            { kind: "answer", label: "return", value: "21", sub: "O(d) time · O(d) space" },
          ],
        },
        {
          title: "n = 21: compare 2 >= 1",
          body:
            "Now `digits = [2, 1]`. The pair is `2` and `1`, and `2 >= 1` is true - so this time the while loop would move `i` to -1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "digits", values: [2, 1], states: { 0: "compare", 1: "compare" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "2", op: ">=", right: "1", result: "True" },
          ],
        },
        {
          title: "No pivot → return -1",
          body:
            "`i = -1` means every digit is non-increasing - the number is already the largest arrangement of its digits. `if i < 0: return -1`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "array", label: "digits", values: [2, 1], states: { 0: "muted", 1: "muted" } },
            { kind: "answer", label: "return", value: "-1", sub: "21 is already the biggest arrangement" },
          ],
        },
      ],
    },
  ],
};
