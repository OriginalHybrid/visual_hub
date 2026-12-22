import type { Lesson } from "../../lib/types";

export const countNicePairsInAnArray: Lesson = {
  question: 1814,
  statement:
    "You are given an array `nums` of non-negative integers. A pair of indices `(i, j)` with `i < j` is nice when `nums[i] + rev(nums[j]) == nums[j] + rev(nums[i])`, where `rev(x)` reads the decimal digits of `x` backwards (leading zeros are dropped). Return the number of nice pairs modulo `10^9 + 7`.",
  example: {
    input: "nums = [42, 11, 1, 97]",
    output: "2",
    explanation:
      "The nice pairs are (0, 3): 42 + rev(97) = 42 + 79 = 121 = 97 + rev(42), and (1, 2): 11 + rev(1) = 12 = 1 + rev(11).",
  },
  tags: ["Array", "Hash Table", "Math", "Counting"],
  approaches: [
    {
      id: "brute-pairs",
      name: "Brute force pairs",
      tagline: "Check every pair with the literal condition - reversing digits over and over.",
      time: "O(n² log m)",
      space: "O(1)",
      pseudocode: [
        "rev(x): read the digits of x backwards",
        "for each pair i < j:",
        "    if nums[i] + rev(nums[j]) == nums[j] + rev(nums[i]):",
        "        count += 1",
        "return count % (10^9 + 7)",
      ],
      code: `def countNicePairs(nums):
    def rev(x):
        r = 0
        while x:
            x, d = divmod(x, 10)
            r = r * 10 + d
        return r

    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + rev(nums[j]) == nums[j] + rev(nums[i]):
                count += 1
    return count % (10**9 + 7)`,
      steps: [
        {
          title: "Reverse every number first",
          body:
            "A pair is nice when `nums[i] + rev(nums[j])` equals `nums[j] + rev(nums[i])`. Both sides need digit reversals, so compute `rev` for every element once and keep it in a second row.\n\nHere `rev(42) = 24`, `rev(11) = 11`, `rev(1) = 1`, `rev(97) = 79`. Leading zeros disappear: `rev(970) = 79`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [42, 11, 1, 97] },
            { kind: "array", label: "rev(nums)", values: [24, 11, 1, 79] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "pairs to check", value: "4·3/2 = 6" },
              ],
            },
          ],
        },
        {
          title: "Pair (0, 1): compare 53 and 35",
          body:
            "For `i = 0, j = 1` the condition reads `nums[0] + rev(nums[1])` against `nums[1] + rev(nums[0])` - the four highlighted cells.\n\n`42 + rev(11) = 42 + 11 = 53` on one side, `11 + rev(42) = 11 + 24 = 35` on the other. Not equal, so this pair is not nice.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "pair (0, 1)", tone: "amber" }],
            },
            {
              kind: "array",
              label: "rev(nums)",
              values: [24, 11, 1, 79],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", label: "nums[i] + rev(nums[j])", left: "42", op: "+", right: "11", result: "53" },
            { kind: "calc", label: "nums[j] + rev(nums[i])", left: "11", op: "+", right: "24", result: "35" },
            { kind: "vars", items: [{ name: "equal?", value: "53 ≠ 35 → no" }] },
          ],
        },
        {
          title: "Pair (0, 2): compare 43 and 25",
          body:
            "`j` moves right to index 2: `42 + rev(1) = 42 + 1 = 43` against `1 + rev(42) = 1 + 24 = 25`.\n\nStill not equal - the pair is rejected and `j` advances again.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "pair (0, 2)", tone: "amber" }],
            },
            {
              kind: "array",
              label: "rev(nums)",
              values: [24, 11, 1, 79],
              states: { 0: "compare", 2: "active" },
            },
            { kind: "calc", label: "nums[i] + rev(nums[j])", left: "42", op: "+", right: "1", result: "43" },
            { kind: "calc", label: "nums[j] + rev(nums[i])", left: "1", op: "+", right: "24", result: "25" },
            { kind: "vars", items: [{ name: "equal?", value: "43 ≠ 25 → no" }] },
          ],
        },
        {
          title: "Pair (0, 3): 121 = 121 → nice!",
          body:
            "Now `j = 3`: `42 + rev(97) = 42 + 79 = 121` and `97 + rev(42) = 97 + 24 = 121`.\n\nBoth sides agree, so `count` becomes 1. This is the first nice pair.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 0: "found", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "pair (0, 3)", tone: "mint" }],
            },
            {
              kind: "array",
              label: "rev(nums)",
              values: [24, 11, 1, 79],
              states: { 0: "found", 3: "found" },
            },
            { kind: "calc", label: "nums[i] + rev(nums[j])", left: "42", op: "+", right: "79", result: "121" },
            {
              kind: "calc",
              label: "nums[j] + rev(nums[i])",
              left: "97",
              op: "+",
              right: "24",
              result: "121",
              verdict: "match",
              verdictText: "121 = 121 → nice pair",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Pair (1, 2): 12 = 12 → nice!",
          body:
            "`i` advances to 1 and `j` restarts at 2: `11 + rev(1) = 11 + 1 = 12` and `1 + rev(11) = 1 + 11 = 12`.\n\nEqual again - `count` becomes 2. Notice how reversing 11 changes nothing.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "pair (1, 2)", tone: "mint" }],
            },
            {
              kind: "array",
              label: "rev(nums)",
              values: [24, 11, 1, 79],
              states: { 1: "found", 2: "found" },
            },
            { kind: "calc", label: "nums[i] + rev(nums[j])", left: "11", op: "+", right: "1", result: "12" },
            {
              kind: "calc",
              label: "nums[j] + rev(nums[i])",
              left: "1",
              op: "+",
              right: "11",
              result: "12",
              verdict: "match",
              verdictText: "12 = 12 → nice pair",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Pair (1, 3): compare 90 and 108",
          body:
            "`11 + rev(97) = 11 + 79 = 90` against `97 + rev(11) = 97 + 11 = 108`.\n\nDifferent - no pair here.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "pair (1, 3)", tone: "amber" }],
            },
            {
              kind: "array",
              label: "rev(nums)",
              values: [24, 11, 1, 79],
              states: { 1: "compare", 3: "active" },
            },
            { kind: "calc", label: "nums[i] + rev(nums[j])", left: "11", op: "+", right: "79", result: "90" },
            { kind: "calc", label: "nums[j] + rev(nums[i])", left: "97", op: "+", right: "11", result: "108" },
            { kind: "vars", items: [{ name: "equal?", value: "90 ≠ 108 → no" }] },
          ],
        },
        {
          title: "Pair (2, 3): compare 80 and 98",
          body:
            "The last pair: `1 + rev(97) = 1 + 79 = 80` against `97 + rev(1) = 97 + 1 = 98`.\n\nNo match - all six pairs have now been checked.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "pair (2, 3)", tone: "amber" }],
            },
            {
              kind: "array",
              label: "rev(nums)",
              values: [24, 11, 1, 79],
              states: { 2: "compare", 3: "active" },
            },
            { kind: "calc", label: "nums[i] + rev(nums[j])", left: "1", op: "+", right: "79", result: "80" },
            { kind: "calc", label: "nums[j] + rev(nums[i])", left: "97", op: "+", right: "1", result: "98" },
            { kind: "vars", items: [{ name: "equal?", value: "80 ≠ 98 → no" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Two pairs were nice, so the answer is `2 % (10^9 + 7) = 2`.\n\nThis works for every input, but each pair re-reverses digits from scratch - the number of pairs grows with n².",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 3, label: "121 = 121", tone: "mint" },
                { from: 1, to: 2, label: "12 = 12", tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "two nice pairs" },
          ],
        },
      ],
    },
    {
      id: "sort-keys",
      name: "Sort keys",
      tagline: "Rewrite the condition as key(i) = key(j), then count equal keys in sorted order.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "keys = sorted(num - rev(num) for num in nums)",
        "pairs, i = 0, 0",
        "while i < len(keys):",
        "    j = i",
        "    while j < len(keys) and keys[j] == keys[i]: j += 1",
        "    c = j - i",
        "    pairs += c * (c - 1) // 2",
        "    i = j",
        "return pairs % (10^9 + 7)",
      ],
      code: `def countNicePairs(nums):
    def rev(x):
        r = 0
        while x:
            x, d = divmod(x, 10)
            r = r * 10 + d
        return r

    keys = sorted(num - rev(num) for num in nums)
    pairs, i = 0, 0
    while i < len(keys):
        j = i
        while j < len(keys) and keys[j] == keys[i]:
            j += 1
        c = j - i
        pairs += c * (c - 1) // 2
        i = j
    return pairs % (10**9 + 7)`,
      steps: [
        {
          title: "Move everything to one side",
          body:
            "Start from `nums[i] + rev(nums[j]) == nums[j] + rev(nums[i])` and subtract `rev(nums[i]) + rev(nums[j])` from both sides. What is left is `nums[i] - rev(nums[i]) == nums[j] - rev(nums[j])`.\n\nDefine `key(x) = x - rev(x)`: a pair is nice exactly when the two keys are equal. `42` and `97` already share the key 18.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [42, 11, 1, 97] },
            { kind: "array", label: "rev(nums)", values: [24, 11, 1, 79] },
            { kind: "calc", label: "key(42)", left: "42", op: "−", right: "24", result: "18" },
            {
              kind: "calc",
              label: "key(97)",
              left: "97",
              op: "−",
              right: "79",
              result: "18",
              verdict: "match",
              verdictText: "same key → nice pair",
            },
          ],
        },
        {
          title: "Compute all four keys",
          body:
            "`42 - 24 = 18`, `11 - 11 = 0`, `1 - 1 = 0`, `97 - 79 = 18` - the key row is `[18, 0, 0, 18]`.\n\nTwo values appear twice, so two nice pairs should exist. The problem is now: count equal pairs in this row.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "keys",
              values: [18, 0, 0, 18],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "active" },
              caption: "key(x) = x - rev(x)",
            },
          ],
        },
        {
          title: "Sort → equal keys touch",
          body:
            "Sorting groups identical keys together: `[0, 0, 18, 18]`. A run of `c` equal keys hides `c·(c-1)/2` nice pairs, and now every run is a contiguous block.\n\nBoth runs have c = 2, which should give 1 + 1 = 2.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "keys (sorted)",
              values: [0, 0, 18, 18],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 1, label: "0 = 0", tone: "mint" },
                { from: 2, to: 3, label: "18 = 18", tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "First run: c = 2 → +1",
          body:
            "`i = 0`, and `j` walks right while the key stays 0, stopping at index 2. So `c = 2 - 0 = 2` and the run contributes `2·1/2 = 1` nice pair.\n\n`pairs` goes from 0 to 1, and `i` jumps to `j = 2`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "keys (sorted)",
              values: [0, 0, 18, 18],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              window: { from: 0, to: 1 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "c·(c-1)/2", left: "2·1", op: "÷", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "pairs", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Second run: c = 2 → +1 more",
          body:
            "`i = 2` starts the run of 18s; `j` runs to 4, so `c = 2` again and `pairs` becomes `1 + 1 = 2`.\n\nEvery nice pair has now been counted exactly once.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "keys (sorted)",
              values: [0, 0, 18, 18],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
              pointers: [
                { name: "i", index: 2 },
              ],
              caption: "j = 4 - the run scan reached the end",
            },
            { kind: "calc", label: "c·(c-1)/2", left: "2·1", op: "÷", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "pairs", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "`i = 4` reaches the end, the loop stops, and `pairs % (10^9 + 7) = 2`.\n\nSorting once is much cheaper than checking every pair, but a hash map can skip the sort entirely.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "hash-count",
      name: "Hash map counting",
      tagline: "One pass: each key adds one pair for every equal key seen before it.",
      time: "O(n log m)",
      space: "O(n)",
      pseudocode: [
        "seen = defaultdict(int)",
        "pairs = 0",
        "for num in nums:",
        "    key = num - rev(num)",
        "    pairs = (pairs + seen[key]) % (10^9 + 7)",
        "    seen[key] += 1",
        "return pairs",
      ],
      code: `from collections import defaultdict

def rev(x):
    r = 0
    while x:
        x, d = divmod(x, 10)
        r = r * 10 + d
    return r

def countNicePairs(nums):
    MOD = 10**9 + 7
    seen = defaultdict(int)
    pairs = 0
    for num in nums:
        key = num - rev(num)
        pairs = (pairs + seen[key]) % MOD
        seen[key] += 1
    return pairs`,
      steps: [
        {
          title: "num = 42 → key 18, lookup miss",
          body:
            "Keep a map from key to how many times it was seen. For the first number compute `key = 42 - rev(42) = 42 - 24 = 18`, then probe `seen[18]`.\n\nThe map is empty, so the probe returns 0 - no pair yet.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nums", values: [42, 11, 1, 97], states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" } },
            { kind: "hash", label: "seen", entries: [], emptyHint: "18 not found" },
            { kind: "calc", label: "key", left: "42", op: "−", right: "24", result: "18" },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "Store seen[18] = 1",
          body:
            "After the probe, record the key: `seen[18] += 1`. The map now holds one 18 with count 1.\n\nFuture numbers with key 18 will form a nice pair with this one.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "18", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "num = 11 → key 0, lookup miss",
          body:
            "`key = 11 - rev(11) = 11 - 11 = 0`, and `seen[0]` is not in the map yet.\n\nSo `pairs` stays 0 and we store a new entry.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nums", values: [42, 11, 1, 97], states: { 0: "visited", 1: "active", 2: "muted", 3: "muted" } },
            { kind: "hash", label: "seen", entries: [{ key: "18", value: "1" }] },
            { kind: "calc", label: "key", left: "11", op: "−", right: "11", result: "0" },
            { kind: "vars", items: [{ name: "seen[0]", value: "missing", state: "muted" }] },
          ],
        },
        {
          title: "Store seen[0] = 1",
          body: "`seen[0] += 1`, so the map is `{18: 1, 0: 1}`. Two distinct keys have been seen once each.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "muted" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "18", value: "1" },
                { key: "0", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "num = 1 → key 0, lookup HIT",
          body:
            "`key = 1 - rev(1) = 0`, and this time `seen[0] = 1`: the 11 from before has the same key. That is exactly one nice pair.\n\n`pairs = (0 + 1) % MOD = 1`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nums", values: [42, 11, 1, 97], states: { 0: "visited", 1: "found", 2: "active", 3: "muted" } },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "18", value: "1" },
                { key: "0", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "key", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "pairs + seen[0]", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "1 nice pair" },
          ],
        },
        {
          title: "Store seen[0] = 2",
          body: "The count of key 0 becomes 2 - both the 11 and the 1 are now remembered.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "muted" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "18", value: "1" },
                { key: "0", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "1" }] },
          ],
        },
        {
          title: "num = 97 → key 18, HIT → pairs = 2",
          body:
            "`key = 97 - 79 = 18`, and `seen[18] = 1` - the 42 matches. Add it: `pairs = (1 + 1) % MOD = 2`.\n\nAfter storing, the 18 count becomes 2 and the loop ends.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nums", values: [42, 11, 1, 97], states: { 0: "found", 1: "visited", 2: "visited", 3: "active" } },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "18", value: "1", state: "found" },
                { key: "0", value: "2" },
              ],
            },
            { kind: "calc", label: "key", left: "97", op: "−", right: "79", result: "18" },
            { kind: "calc", label: "pairs + seen[18]", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 nice pairs" },
          ],
        },
        {
          title: "Return 2",
          body:
            "One pass over four numbers, one dictionary probe and one insert each: O(n log m) time (the log m is the digit reversal) and O(n) space.\n\nThe map replaced the entire pair loop.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [42, 11, 1, 97],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 3, label: "key 18", tone: "mint" },
                { from: 1, to: 2, label: "key 0", tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "18", value: "2" },
                { key: "0", value: "2" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log m) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
