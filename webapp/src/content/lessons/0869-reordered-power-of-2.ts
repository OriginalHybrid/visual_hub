import type { Lesson } from "../../lib/types";

export const reorderedPowerOf2: Lesson = {
  question: 869,
  statement:
    "You are given an integer `n`. Reorder its digits in any order (including the original order) - but leading zeros are not allowed - and check whether some ordering is a power of two. Return `true` if that is possible and `false` otherwise. Note that `n = 1` is true (`1 = 2^0`) while `n = 10` is false.",
  example: {
    input: "n = 10",
    output: "false",
    explanation:
      "The digits 1 and 0 form 10 or 01. 10 is not a power of two, and 01 is forbidden because of the leading zero. (n = 1 is the easy true case.)",
  },
  tags: ["Math", "Counting", "Enumeration"],
  approaches: [
    {
      id: "permutations",
      name: "Try every permutation",
      tagline: "Reorder the digits in all possible ways and test each number.",
      time: "O(d! · d)",
      space: "O(d)",
      pseudocode: [
        "for perm in permutations(str(n)):",
        "    if perm starts with '0': skip",
        "    x = int(''.join(perm))",
        "    if x is a power of two: return True",
        "return False",
      ],
      code: `from itertools import permutations

def is_power_of_two(x):
    return x > 0 and x & (x - 1) == 0

def reordered_power_of2(n):
    for perm in permutations(str(n)):
        if perm[0] == '0':
            continue
        if is_power_of_two(int(''.join(perm))):
            return True
    return False`,
      steps: [
        {
          title: "Digits of 10: 1 and 0",
          body:
            "Every reordering is a permutation of the same characters. `permutations('10')` yields `('1','0')` and `('0','1')` - two candidates to test.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "0"],
              caption: "same two characters, different orders",
            },
            { kind: "vars", items: [{ name: "n", value: "10" }, { name: "candidates", value: "2" }] },
          ],
        },
        {
          title: "Candidate 1: '10'",
          body:
            "The first permutation is `'10'`. Its first character is `'1'`, so the leading-zero rule passes, and the join + int conversion gives `x = 10`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "perm",
              chars: true,
              values: ["1", "0"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "x", value: "10" }] },
          ],
        },
        {
          title: "Is 10 a power of two?",
          body:
            "A power of two has exactly one 1 bit, so `x & (x - 1)` must be 0. Compute it first: `10 & 9 = 8`, that is `1010₂ & 1001₂ = 1000₂`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "x = 10",
              chars: true,
              values: ["1", "0", "1", "0"],
              indexLabels: [3, 2, 1, 0],
            },
            { kind: "calc", left: "10", op: "&", right: "9", result: "8" },
          ],
        },
        {
          title: "8 != 0: not a power",
          body:
            "The result is non-zero, so 10 has two 1 bits and is not a power of two. The loop moves on to the next permutation.\n\nFor contrast, `n = 1` would stop at the first try: `1 & 0 = 0`, so it returns true.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "x", value: "10" },
                { name: "x & (x-1)", value: "8" },
                { name: "power of two?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Candidate 2: '01'",
          body:
            "The second permutation starts with `'0'`. The leading-zero check happens before any conversion - no number is built at all.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              chars: true,
              values: ["0", "1"],
              states: { 0: "compare", 1: "active" },
            },
          ],
        },
        {
          title: "Leading zero: skip",
          body:
            "`01` is just 1 dressed up with a zero, and the rules forbid it. `continue` jumps to the next candidate - but there is none left.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "perm",
              chars: true,
              values: ["0", "1"],
              states: { 0: "out", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "01" },
                { name: "action", value: "continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return False",
          body:
            "No permutation was a power of two, so the answer is false. The search is factorial: a 10-digit n has up to 10! ≈ 3.6 million orderings.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "false", sub: "n = 10 · no valid ordering" }],
        },
      ],
    },
    {
      id: "sorted-digits",
      name: "Sorted digits vs powers of two",
      tagline: "Reordering cannot change the digit multiset - sort it once and compare with the sorted digits of every power of two.",
      time: "O(31 · d log d) = O(1)",
      space: "O(d)",
      pseudocode: [
        "target = sorted digits of n",
        "for i in 0..30:",
        "    p = 1 << i            # 2^i",
        "    if sorted digits of p == target:",
        "        return True",
        "return False",
      ],
      code: `def reordered_power_of2(n):
    target = ''.join(sorted(str(n)))
    for i in range(31):
        p = 1 << i
        if ''.join(sorted(str(p))) == target:
            return True
    return False`,
      steps: [
        {
          title: "Sort the digits of 10",
          body:
            "Reordering changes order but not the multiset of digits - so the sorted digits are a perfect fingerprint. `sorted('10')` is `['0','1']`, joined as `'01'`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "n = 10", chars: true, values: ["1", "0"] },
            { kind: "array", label: "target (sorted)", chars: true, values: ["0", "1"] },
            { kind: "vars", items: [{ name: "target", value: "01" }] },
          ],
        },
        {
          title: "i = 0: 2^0 = 1",
          body: "Enumerate the powers of two from `2^0` upward. Compute the power first: `1 << 0 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "<<", right: "0", result: "1" },
            {
              kind: "hash",
              label: "signatures",
              entries: [
                { key: "target (10)", value: "01", state: "active" },
                { key: "2^0 = 1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "'1' vs '01': no match",
          body:
            "The sorted signature of 1 is `'1'` - one character, while `target` has two. Different lengths can never be equal, so move on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "compare",
              entries: [
                { key: "target", value: "01", state: "active" },
                { key: "2^0", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "match", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 4: 2^4 = 16",
          body:
            "The powers 2, 4 and 8 are single digits like 1, so none of them can match a two-character target. At `i = 4`: `1 << 4 = 16`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "<<", right: "4", result: "16" },
            {
              kind: "hash",
              label: "signatures",
              entries: [
                { key: "target (10)", value: "01", state: "active" },
                { key: "2^4 = 16", value: "16", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort 16: '16' vs '01'",
          body:
            "`sorted('16')` is `['1','6']` → `'16'`. Compare with `'01'`: the very first character differs (`'1'` vs `'0'`), so this is not a match either.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "sorted(16)", chars: true, values: ["1", "6"] },
            {
              kind: "hash",
              label: "compare",
              entries: [
                { key: "target", value: "01", state: "active" },
                { key: "2^4 = 16", value: "16", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 30: the last power",
          body:
            "The constraint `n <= 10^9` allows at most 10 digits, and `2^30 = 1073741824` is the last power the loop visits. Its sorted signature is `'0112344778'` - ten characters against our two.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "<<", right: "30", result: "1073741824" },
            {
              kind: "hash",
              label: "signatures",
              entries: [
                { key: "target (10)", value: "01", state: "active" },
                { key: "2^30", value: "0112344778", state: "new" },
              ],
            },
          ],
        },
        {
          title: "No power matched",
          body:
            "All 31 signatures differed from `'01'`. For `n = 1`, `target` would be `'1'` and match `2^0` immediately - that is the true case.\n\nCost: 31 sorts of at most 10 digits - effectively constant work.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: "n = 10 · no power of two has digits {0, 1}",
            },
          ],
        },
      ],
    },
    {
      id: "digit-counter",
      name: "Digit-count signature",
      tagline: "Replace the sort with a Counter: two numbers share digits exactly when their digit counts are equal.",
      time: "O(31 · d) = O(1)",
      space: "O(d)",
      pseudocode: [
        "count = digit counts of n",
        "for i in 0..30:",
        "    if count == digit counts of 2^i:",
        "        return True",
        "return False",
      ],
      code: `from collections import Counter

def reordered_power_of2(n):
    count = Counter(str(n))
    for i in range(31):
        if count == Counter(str(1 << i)):
            return True
    return False`,
      steps: [
        {
          title: "Count the digits of 10",
          body:
            "Instead of sorting, count how often each digit appears: `Counter('10')` is `{'1': 1, '0': 1}`. Two multisets are equal exactly when their counts are equal - a hash lookup instead of a sort.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "n = 10", chars: true, values: ["1", "0"] },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1", state: "new" },
                { key: "1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: count the digits of 1",
          body:
            "`2^0 = 1`, so the power's signature is `Counter('1')` = `{'1': 1}`. Compute the signature before comparing.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "<<", right: "0", result: "1" },
            { kind: "hash", label: "2^0", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "{'1':1} vs {'1':1,'0':1}",
          body:
            "Compare key by key: the power has no `'0'` key at all, while `count` needs one with value 1. The counters differ - next power.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1", state: "active" },
                { key: "1", value: "1", state: "active" },
              ],
            },
            { kind: "hash", label: "2^0", entries: [{ key: "1", value: "1", state: "muted" }] },
            { kind: "vars", items: [{ name: "match", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 4: 16 -> {'1':1,'6':1}",
          body:
            "The powers 2, 4 and 8 each have a single key, just like 1. At `16` the counter finally has two keys: `{'1': 1, '6': 1}`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "<<", right: "4", result: "16" },
            {
              kind: "hash",
              label: "2^4",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "6", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare: '0' vs '6'",
          body:
            "Both counters have two keys with count 1, but the keys differ: `count` contains `'0'`, the power contains `'6'`. Equality requires every key and every count to match.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1", state: "found" },
                { key: "1", value: "1", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "2^4",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "6", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "match", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 30: seven keys",
          body:
            "At the top end, `1073741824` has counts `{'1': 2, '0': 1, '7': 2, '3': 1, '4': 2, '8': 1, '2': 1}` - seven keys. `count` has two, so they cannot be equal.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "2^30",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "2" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "2" },
                { key: "7", value: "2" },
                { key: "8", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return False",
          body:
            "No power of two from `2^0` to `2^30` shares 10's digit counts - the only two-digit powers are 16, 32 and 64, none made of a 1 and a 0.\n\nSanity check: for `n = 1`, `count = {'1': 1}` equals `Counter('1')` at `i = 0`, so that case returns true.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "false", sub: "n = 10 · try n = 1 -> true" },
          ],
        },
      ],
    },
  ],
};
