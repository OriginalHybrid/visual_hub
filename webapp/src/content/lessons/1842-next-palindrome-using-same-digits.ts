import type { Lesson } from "../../lib/types";

export const nextPalindromeUsingSameDigits: Lesson = {
  question: 1842,
  statement:
    "A palindrome reads the same forwards and backwards. Given a palindrome `num` as a string of digits, return the smallest palindrome strictly greater than `num` that uses exactly the same digits, or `\"\"` if none exists.",
  example: {
    input: 'num = "1221"',
    output: '"2112"',
    explanation: "The palindromes made from 1, 2, 2, 1 are 1221 and 2112 - the next one after 1221 is 2112.",
  },
  tags: ["String", "Two Pointers", "Math"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations",
      tagline: "Try every arrangement of the digits, keep the palindromes, and pick the smallest one bigger than num.",
      time: "O(n! · n)",
      space: "O(n! · n)",
      pseudocode: [
        "best = None",
        "for perm in set(permutations(num)):",
        "    candidate = ''.join(perm)",
        "    if candidate == reverse(candidate) and candidate > num:",
        "        if best is None or candidate < best:",
        "            best = candidate",
        "return best or ''",
      ],
      code: `from itertools import permutations

def next_palindrome(num):
    best = None
    for perm in set(permutations(num)):
        candidate = "".join(perm)
        if candidate == candidate[::-1] and candidate > num:
            if best is None or candidate < best:
                best = candidate
    return best or ""`,
      steps: [
        {
          title: "Every arrangement is a candidate",
          body:
            "A palindrome is completely determined by its digits, so start with the most literal idea: enumerate every ordering of `num`'s digits. `set(...)` drops duplicates, so each arrangement is tried once.\n\nFor `1221` there are 4! = 24 raw orderings, but only 6 distinct ones - the two 1s and the two 2s are interchangeable.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "distinct permutations",
              rows: [
                ["1", "1", "2", "2"],
                ["1", "2", "1", "2"],
                ["1", "2", "2", "1"],
                ["2", "1", "1", "2"],
                ["2", "1", "2", "1"],
                ["2", "2", "1", "1"],
              ],
              caption: "each row is one candidate string",
            },
            {
              kind: "vars",
              items: [
                { name: "digits", value: "1221" },
                { name: "distinct", value: "6" },
              ],
            },
          ],
        },
        {
          title: "A palindrome: 1221",
          body:
            "Rows `1122` and `1212` are not palindromes; row 2, `1221`, is. A string is a palindrome exactly when it equals its reverse.\n\nCompute the reverse first, then test equality - never the other way around.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "distinct permutations",
              rows: [
                ["1", "1", "2", "2"],
                ["1", "2", "1", "2"],
                ["1", "2", "2", "1"],
                ["2", "1", "1", "2"],
                ["2", "1", "2", "1"],
                ["2", "2", "1", "1"],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "1,3": "muted",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
              },
              caption: "rows 0-1 fail the palindrome test",
            },
            {
              kind: "calc",
              label: "candidate == reverse(candidate)",
              left: "1221",
              op: "==",
              right: "1221",
              result: "True",
            },
          ],
        },
        {
          title: "1221 is not greater than num",
          body:
            "Passing the palindrome test is only half of the condition: the candidate must also be **strictly greater** than `num`. Here it is equal, so the `and` fails and this candidate is discarded.\n\n`best` stays `None`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "candidate > num",
              left: "1221",
              op: ">",
              right: "1221",
              result: "False",
              verdict: "too-small",
              verdictText: "equal is not greater → skip",
            },
            { kind: "vars", items: [{ name: "best", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "Next palindrome: 2112",
          body:
            "The remaining rows behave the same way: `2121` and `2211` are not palindromes, and the only other palindrome is `2112` (row 3). It equals its reverse, so the first half of the condition holds again.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "distinct permutations",
              rows: [
                ["1", "1", "2", "2"],
                ["1", "2", "1", "2"],
                ["1", "2", "2", "1"],
                ["2", "1", "1", "2"],
                ["2", "1", "2", "1"],
                ["2", "2", "1", "1"],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "1,3": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "active",
                "3,1": "active",
                "3,2": "active",
                "3,3": "active",
              },
              caption: "the only other palindrome",
            },
            {
              kind: "calc",
              label: "candidate == reverse(candidate)",
              left: "2112",
              op: "==",
              right: "2112",
              result: "True",
            },
          ],
        },
        {
          title: "2112 > 1221 → new best",
          body:
            "Now the comparison is true: `2112` is strictly greater than `1221`. `best` is still `None`, so `best is None or candidate < best` holds and `best` becomes `2112`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "candidate > num",
              left: "2112",
              op: ">",
              right: "1221",
              result: "True",
              verdict: "match",
              verdictText: "greater → keep as best",
            },
            { kind: "vars", items: [{ name: "best", value: "2112", state: "found" }] },
          ],
        },
        {
          title: "Return the best: 2112",
          body:
            "The scan is over - every other row is either not a palindrome or not greater - so `best or \"\"` returns `2112`.\n\nCorrect, but it generates every ordering of all n digits: hopeless long before n = 20.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "distinct permutations",
              rows: [
                ["1", "1", "2", "2"],
                ["1", "2", "1", "2"],
                ["1", "2", "2", "1"],
                ["2", "1", "1", "2"],
                ["2", "1", "2", "1"],
                ["2", "2", "1", "1"],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "1,3": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
                "3,3": "found",
                "4,0": "muted",
                "4,1": "muted",
                "4,2": "muted",
                "4,3": "muted",
                "5,0": "muted",
                "5,1": "muted",
                "5,2": "muted",
                "5,3": "muted",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: '"2112"',
              sub: "smallest palindrome greater than 1221",
            },
          ],
        },
      ],
    },
    {
      id: "half-permutations",
      name: "Permute only the half",
      tagline: "A palindrome is its first half mirrored - so permute the half and rebuild the rest.",
      time: "O((n/2)! · n)",
      space: "O((n/2)! · n)",
      pseudocode: [
        "n = len(num)",
        "half, mid = num[:n//2], num[n//2] if n % 2 else ''",
        "for perm in set(permutations(half)):",
        "    h = ''.join(perm)",
        "    candidate = h + mid + reverse(h)",
        "    if candidate > num and (best is None or candidate < best):",
        "        best = candidate",
        "return best or ''",
      ],
      code: `from itertools import permutations

def next_palindrome(num):
    n = len(num)
    half = num[:n // 2]
    mid = num[n // 2] if n % 2 else ""
    best = None
    for perm in set(permutations(half)):
        h = "".join(perm)
        candidate = h + mid + h[::-1]
        if candidate > num and (best is None or candidate < best):
            best = candidate
    return best or ""`,
      steps: [
        {
          title: "Only the half can change",
          body:
            "In a palindrome the right half is the mirror of the left, so changing the left half changes the right one for free. Even better: the middle digit is forced - it must be the digit with an odd count, because every other digit appears in pairs.\n\nFor `1221`: `n = 4`, `half = 12`, no middle. We only need to rearrange `12`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["1", "2", "2", "1"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
              window: { from: 0, to: 1 },
              caption: "only the highlighted half is rearranged",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "half", value: "12" },
                { name: "mid", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Half permutations: 12 and 21",
          body:
            "Enumerate the distinct orderings of the half. With two different digits there are exactly 2! = 2: `12` and `21` - half as many digits, so dramatically fewer candidates than before.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "half permutations",
              rows: [
                ["1", "2"],
                ["2", "1"],
              ],
              caption: "2! = 2 orderings of the half",
            },
            { kind: "vars", items: [{ name: "mid", value: '""' }] },
          ],
        },
        {
          title: "Mirror 12 → 1221",
          body:
            "Take the ordering `h = 12` and rebuild a full palindrome: `h + mid + reverse(h)` = `12` + `21` = `1221`.\n\nThe cells on the right are the mirror copies of the cells on the left.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: ["1", "2", "2", "1"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 3, label: "mirror", tone: "muted" },
                { from: 1, to: 2, label: "mirror", tone: "muted" },
              ],
            },
            { kind: "calc", label: "h + reverse(h)", left: "12", op: "+", right: "21", result: "1221" },
          ],
        },
        {
          title: "1221 > 1221? No → reject",
          body:
            "Compare the rebuilt candidate with `num`: they are equal, and equal is not greater. Reject it - `best` stays `None`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "candidate > num",
              left: "1221",
              op: ">",
              right: "1221",
              result: "False",
              verdict: "too-small",
              verdictText: "not strictly greater → skip",
            },
            { kind: "vars", items: [{ name: "best", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "Mirror 21 → 2112",
          body:
            "Another ordering is `h = 21`, so `candidate = 21 + 12 = 2112`. Same construction, new digits.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: ["2", "1", "1", "2"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 3, label: "mirror", tone: "muted" },
                { from: 1, to: 2, label: "mirror", tone: "muted" },
              ],
            },
            { kind: "calc", label: "h + reverse(h)", left: "21", op: "+", right: "12", result: "2112" },
          ],
        },
        {
          title: "2112 > 1221 → best = 2112",
          body:
            "This time the candidate is strictly greater, and it is the only one, so `best = 2112`. The whole scan touched 2 candidates instead of 6.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "candidate > num",
              left: "2112",
              op: ">",
              right: "1221",
              result: "True",
              verdict: "match",
              verdictText: "greater → keep as best",
            },
            { kind: "vars", items: [{ name: "best", value: "2112", state: "found" }] },
          ],
        },
        {
          title: "Return 2112",
          body:
            "Return `best or \"\"` → `2112`.\n\nWe halved the exponent, but `(n/2)!` is still factorial - the next approach finds the same answer with a linear scan.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "half permutations",
              rows: [
                ["1", "2"],
                ["2", "1"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: '"2112"', sub: "the half 21 mirrored" },
          ],
        },
      ],
    },
    {
      id: "next-half-permutation",
      name: "Next permutation of the half",
      tagline: "The next palindrome is the next permutation of the half, mirrored - find it in one pass.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nums = list(num); half = len(nums) // 2",
        "k = half - 2",
        "while k >= 0 and nums[k] >= nums[k+1]: k -= 1",
        "if k < 0: return ''    # the half is non-increasing: no next",
        "j = half - 1",
        "while nums[j] <= nums[k]: j -= 1",
        "swap nums[k], nums[j]",
        "reverse nums[k+1:half]",
        "mirror the half onto the right side",
        "return ''.join(nums)",
      ],
      code: `def next_palindrome(num):
    nums = list(num)
    half = len(nums) // 2
    k = half - 2
    while k >= 0 and nums[k] >= nums[k + 1]:
        k -= 1
    if k < 0:
        return ""
    j = half - 1
    while nums[j] <= nums[k]:
        j -= 1
    nums[k], nums[j] = nums[j], nums[k]
    nums[k + 1:half] = reversed(nums[k + 1:half])
    for i in range(half):
        nums[-1 - i] = nums[i]
    return "".join(nums)`,
      steps: [
        {
          title: "Split: half = 12, mirror = 21",
          body:
            "Work on the digits as a list. Only indexes `0` to `half - 1 = 1` may change; the right half is rewritten at the end.\n\n`1221` → `nums = [1, 2, 2, 1]`, `half = 4 // 2 = 2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["1", "2", "2", "1"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
              window: { from: 0, to: 1 },
              caption: "left half = editable · right half = mirror",
            },
            { kind: "vars", items: [{ name: "half", value: "2" }] },
          ],
        },
        {
          title: "Compare the last pair: 1 >= 2?",
          body:
            "This is the familiar next-permutation hunt, restricted to the half. Start `k = half - 2 = 0` and compare `nums[k]` with its right neighbour.\n\n`1 >= 2` is false, so the while loop stops immediately.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "half",
              values: ["1", "2"],
              chars: true,
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "nums[k] >= nums[k+1]", left: "1", op: ">=", right: "2", result: "False" },
          ],
        },
        {
          title: "k = 0 is the pivot",
          body:
            "Because `k` never went below 0, there **is** a next permutation of the half. Index 0 is the rightmost place where the half still increases - the pivot.\n\nIf `k` had ended at -1 (e.g. half `32` in `32123`), the half is already descending and we would return `\"\"`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "half",
              values: ["1", "2"],
              chars: true,
              states: { 0: "active", 1: "muted" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "vars", items: [{ name: "k", value: "0" }, { name: "k < 0", value: "False" }] },
          ],
        },
        {
          title: "Successor: 2 <= 1? No → j = 1",
          body:
            "Find the smallest value in the half that is greater than the pivot. The suffix is descending, so scanning from the right stops at the first hit: `j = 1`.\n\nCompute the comparison first: `2 <= 1` is false, so `j` stays at 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "half",
              values: ["1", "2"],
              chars: true,
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "k", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "nums[j] <= nums[k]", left: "2", op: "<=", right: "1", result: "False" },
          ],
        },
        {
          title: "Swap → half 21",
          body:
            "Exchange the pivot and the successor: `[1, 2]` becomes `[2, 1]`. The prefix is now the smallest one that is greater than before.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["2", "1", "2", "1"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              caption: "swap nums[0] and nums[1]",
            },
          ],
        },
        {
          title: "Reverse the suffix after k",
          body:
            "After the swap the suffix `nums[k+1:half]` is still descending, so reversing it gives the smallest arrangement. Here the suffix is just `[1]` - a reverse of one element changes nothing.\n\nFor a longer half this is where the remaining order gets fixed.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "half",
              values: ["2", "1"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "suffix", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "suffix", value: "[1] → [1]" },
                { name: "half", value: "21" },
              ],
            },
          ],
        },
        {
          title: "Mirror the half → 2112",
          body:
            "Finally copy the half onto the right side: `nums[3] = nums[0] = 2` and `nums[2] = nums[1] = 1`.\n\nThe result is the next palindrome: `2112`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["2", "1", "1", "2"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 3, label: "copy", tone: "mint" },
                { from: 1, to: 2, label: "copy", tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Return 2112",
          body:
            "Join the digits: `2112`. Every digit is touched a constant number of times, so this is O(n) - optimal.\n\nAnd when the half has no next permutation, e.g. `32123` → half `32` → `k = -1`, the function returns `\"\"`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: '"2112"', sub: "O(n) time · O(n) space · 32123 → \"\"" },
          ],
        },
      ],
    },
  ],
};
