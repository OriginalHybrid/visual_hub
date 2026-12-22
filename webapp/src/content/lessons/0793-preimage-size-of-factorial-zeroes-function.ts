import type { Lesson } from "../../lib/types";

export const preimageSizeOfFactorialZeroes: Lesson = {
  question: 793,
  statement:
    "Let `f(x)` be the number of trailing zeroes in `x!` (the factorial of x). Given an integer `k`, return how many non-negative integers `x` satisfy `f(x) = k`.",
  example: {
    input: "k = 5",
    output: "0",
    explanation:
      "24! ends in 4 zeroes and 25! ends in 6 - no factorial ends in exactly 5. (For k = 0 the answer is 5: 0! through 4! all have zero zeroes.)",
  },
  tags: ["Math", "Binary Search"],
  approaches: [
    {
      id: "brute-scan",
      name: "Brute force scan",
      tagline: "Walk x upward, count the zeroes of x!, and tally every exact hit.",
      time: "O(k log k)",
      space: "O(1)",
      pseudocode: [
        "zeros(n) = n//5 + n//25 + n//125 + ...",
        "x, count = 0, 0",
        "while zeros(x) <= k:",
        "    if zeros(x) == k:",
        "        count += 1",
        "    x += 1",
        "return count",
      ],
      code: `def zeros(n):
    total = 0
    while n > 0:
        n //= 5
        total += n
    return total

def preimage_size_fzf(k):
    x, count = 0, 0
    while zeros(x) <= k:
        if zeros(x) == k:
            count += 1
        x += 1
    return count`,
      steps: [
        {
          title: "Start the scan at x = 0",
          body:
            "The literal idea: walk `x = 0, 1, 2, ...` and tally every `x` whose factorial ends in exactly `k` zeroes. The zero count never decreases, so we can stop as soon as it passes `k`.\n\nAt `x = 0` the helper loop does not run, so `zeros(0) = 0`. With `k = 5`: `0 <= 5` keeps the loop alive, and `0 != 5` leaves `count` at 0.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "zeros(x) = trailing zeroes of x!",
              values: [0, 0, 0, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "active" },
              caption: "the first six values",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0", state: "active" },
                { name: "count", value: "0" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "x = 5: first rung",
          body:
            "For `x = 0..4` no multiple of 5 appears, so all five have 0 zeroes and none matches `k = 5`. At `x = 5` the ladder starts: `5 // 5 = 1`, then `1 // 5 = 0`, so `zeros(5) = 1`.\n\n`1 <= 5` - keep going. `1 != 5` - count stays 0.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "zeros(x)",
              values: [0, 0, 0, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "active" },
            },
            { kind: "calc", left: "5", op: "//", right: "5", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5", state: "active" },
                { name: "zeros(x)", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 20: 20 // 5 = 4",
          body:
            "Jump ahead to where the count is close. `20 // 5 = 4` and `4 // 5 = 0`, so `zeros(20) = 4` - and 20 through 24 all share it.\n\n`4 <= 5` - keep going. `4 != 5` - count stays 0.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "zeros(x)",
              values: [4, 4, 4, 4, 4, 6],
              indexLabels: [20, 21, 22, 23, 24, 25],
              states: { 0: "active" },
            },
            { kind: "calc", left: "20", op: "//", right: "5", result: "4" },
            { kind: "calc", left: "4", op: "//", right: "5", result: "0" },
          ],
        },
        {
          title: "x = 24: still 4",
          body:
            "`24 // 5 = 4`, then `4 // 5 = 0` - the same count. The next `x` is 25, the first multiple of 25.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "zeros(x)",
              values: [4, 4, 4, 4, 4, 6],
              indexLabels: [20, 21, 22, 23, 24, 25],
              states: { 4: "active" },
            },
            { kind: "calc", left: "24", op: "//", right: "5", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "24", state: "active" },
                { name: "zeros(x)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "x = 25: 5 + 1 = 6",
          body:
            "Now the ladder has two rungs: `25 // 5 = 5`, then `5 // 5 = 1`, and `5 + 1 = 6`.\n\nOnly now check the loop condition: `6 <= 5` is false, so the loop exits. The count jumped 4 to 6 and skipped 5 entirely.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "zeros(x)",
              values: [4, 4, 4, 4, 4, 6],
              indexLabels: [20, 21, 22, 23, 24, 25],
              states: { 5: "compare" },
            },
            { kind: "calc", left: "25", op: "//", right: "5", result: "5" },
            { kind: "calc", left: "5", op: "//", right: "5", result: "1" },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > k = 5, so the loop stops",
            },
          ],
        },
        {
          title: "Return count = 0",
          body:
            "Every `x` with exactly five trailing zeroes was tallied - there were none. About `5k` values were visited, each costing a short division ladder: `O(k log k)`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "count", value: "0", state: "found" }] },
            { kind: "answer", label: "return", value: "0", sub: "no x! ends in exactly five zeroes" },
          ],
        },
      ],
    },
    {
      id: "block-scan",
      name: "Scan blocks of five",
      tagline: "All five x in [5m, 5m+4] share one count, m + zeros(m), so walk blocks instead.",
      time: "O(k log k)",
      space: "O(1)",
      pseudocode: [
        "zeros(n) = n//5 + n//25 + n//125 + ...",
        "m = 0",
        "while m + zeros(m) < k:",
        "    m += 1",
        "return 5 if m + zeros(m) == k else 0",
      ],
      code: `def zeros(n):
    total = 0
    while n > 0:
        n //= 5
        total += n
    return total

def preimage_size_fzf(k):
    m = 0
    while m + zeros(m) < k:
        m += 1
    return 5 if m + zeros(m) == k else 0`,
      steps: [
        {
          title: "Blocks of five share one value",
          body:
            "Write `x = 5m + r` with `r < 5`. Then `x // 5 = m` and the higher terms only depend on `m`, so `zeros(x) = m + zeros(m)` for all five `x` in `[5m, 5m+4]`.\n\nSo instead of `5k` candidates we only walk blocks `m = 0, 1, 2, ...` and compare the block value with `k`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "block value m + zeros(m)",
              values: [0, 1, 2, 3, 4, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "block m covers x = 5m ... 5m+4 - notice 5 is missing",
            },
            { kind: "vars", items: [{ name: "k", value: "5" }] },
          ],
        },
        {
          title: "m = 0: 0 + 0 = 0",
          body:
            "`zeros(0) = 0`, so block 0 covers `x = 0..4` with value 0.\n\n`0 < 5` - advance to the next block.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "block value",
              values: [0, 1, 2, 3, 4, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < 5, so m += 1",
            },
          ],
        },
        {
          title: "m = 4: 4 + 0 = 4",
          body:
            "Blocks 1 through 4 add one each: values 1, 2, 3, 4. At `m = 4`, `4 + zeros(4) = 4 + 0 = 4`.\n\nStill `4 < 5`, so advance once more.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "block value",
              values: [0, 1, 2, 3, 4, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
            },
            { kind: "calc", left: "4", op: "+", right: "0", result: "4", verdict: "too-small", verdictText: "4 < 5, so m += 1" },
          ],
        },
        {
          title: "m = 5: 5 + 1 = 6",
          body:
            "`zeros(5) = 1`, so the block value is `5 + 1 = 6`.\n\nNow `6 < 5` is false - the loop stops. The values jumped from 4 to 6, skipping `k = 5`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "block value",
              values: [0, 1, 2, 3, 4, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 4: "out", 5: "compare" },
            },
            { kind: "calc", left: "5", op: "//", right: "5", result: "1" },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6", verdict: "too-big", verdictText: "6 >= 5, so stop" },
            { kind: "vars", items: [{ name: "m", value: "5", state: "active" }] },
          ],
        },
        {
          title: "6 == 5? No, return 0",
          body:
            "The loop stops at the first block with value at least `k`. If that value equals `k`, the five `x` in the block are exactly the preimages and the answer is 5. Here `6 != 5`, so return 0.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "m", value: "5" },
                { name: "m + zeros(m)", value: "6", state: "active" },
                { name: "k", value: "5" },
              ],
            },
            { kind: "answer", label: "return", value: "0", sub: "no block produces exactly 5" },
          ],
        },
        {
          title: "k = 0: the first block matches",
          body:
            "The same code handles `k = 0`: at `m = 0` the condition `0 < 0` is false, the loop never runs, and `0 == 0` returns 5. Indeed `0!` through `4!` all end in zero zeroes - the block `[0..4]` is the whole preimage.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "block value",
              values: [0, 1, 2, 3, 4, 6],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "found" },
            },
            { kind: "answer", label: "k = 0 → return", value: "5", sub: "x = 0, 1, 2, 3, 4" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "The x with zeros(x) >= k form a suffix - binary search its first element.",
      time: "O(log k · log k)",
      space: "O(1)",
      pseudocode: [
        "zeros(n) = n//5 + n//25 + n//125 + ...",
        "left, right = 0, 5*k",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if zeros(mid) >= k: right = mid - 1",
        "    else: left = mid + 1",
        "return 5 if zeros(left) == k else 0",
      ],
      code: `def preimage_size_fzf(k):
    def zeros(n):
        count = 0
        while n > 0:
            count += n // 5
            n //= 5
        return count

    left, right = 0, 5 * k
    while left <= right:
        mid = (left + right) // 2
        if zeros(mid) >= k:
            right = mid - 1
        else:
            left = mid + 1
    return 5 if zeros(left) == k else 0`,
      steps: [
        {
          title: "Search [0, 5k]",
          body:
            "`zeros(x)` never decreases, so the `x` with `zeros(x) >= k` form a suffix. Find its first element `left`: if `zeros(left) == k`, the whole block of five at `left` is a preimage; otherwise `k` was jumped over.\n\nWhy `5k`? `zeros(5k) = k + zeros(k) >= k`, so the boundary is never beyond `5k`. For `k = 5` the range is `[0, 25]`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "25" },
                { name: "k", value: "5" },
              ],
            },
            { kind: "calc", left: "5", op: "×", right: "5", result: "25", verdictText: "right = 5k" },
          ],
        },
        {
          title: "mid = 12: zeros = 2, go right",
          body:
            "`mid = (0 + 25) // 2 = 12`. Then the ladder: `12 // 5 = 2`, `2 // 5 = 0`, so `zeros(12) = 2`.\n\nOnly after computing it: `2 >= 5` is false - everything up to 12 is too small. `left = 12 + 1 = 13`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "13", state: "active" },
                { name: "right", value: "25" },
                { name: "mid", value: "12" },
                { name: "zeros(mid)", value: "2" },
              ],
            },
            { kind: "calc", left: "(0 + 25)", op: "//", right: "2", result: "12" },
            { kind: "calc", left: "12", op: "//", right: "5", result: "2", verdict: "too-small", verdictText: "2 < 5, so left = mid + 1" },
            { kind: "calc", left: "2", op: "//", right: "5", result: "0" },
          ],
        },
        {
          title: "mid = 19: zeros = 3, go right",
          body:
            "`mid = (13 + 25) // 2 = 19`, and `19 // 5 = 3` (then `3 // 5 = 0`).\n\n`3 >= 5` is false again, so `left = 20`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "20", state: "active" },
                { name: "right", value: "25" },
                { name: "mid", value: "19" },
                { name: "zeros(mid)", value: "3" },
              ],
            },
            { kind: "calc", left: "(13 + 25)", op: "//", right: "2", result: "19" },
            { kind: "calc", left: "19", op: "//", right: "5", result: "3", verdict: "too-small", verdictText: "3 < 5, so left = mid + 1" },
          ],
        },
        {
          title: "mid = 22: zeros = 4, go right",
          body:
            "`mid = (20 + 25) // 2 = 22`, and `22 // 5 = 4`.\n\n`4 >= 5` is false, so `left = 23`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "23", state: "active" },
                { name: "right", value: "25" },
                { name: "mid", value: "22" },
                { name: "zeros(mid)", value: "4" },
              ],
            },
            { kind: "calc", left: "(20 + 25)", op: "//", right: "2", result: "22" },
            { kind: "calc", left: "22", op: "//", right: "5", result: "4", verdict: "too-small", verdictText: "4 < 5, so left = mid + 1" },
          ],
        },
        {
          title: "mid = 24: zeros = 4, go right",
          body:
            "`mid = (23 + 25) // 2 = 24`, and `24 // 5 = 4`.\n\nOne more time: `4 >= 5` is false, `left = 25`. Now `left == right`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "25", state: "active" },
                { name: "right", value: "25" },
                { name: "mid", value: "24" },
                { name: "zeros(mid)", value: "4" },
              ],
            },
            { kind: "calc", left: "(23 + 25)", op: "//", right: "2", result: "24" },
            { kind: "calc", left: "24", op: "//", right: "5", result: "4", verdict: "too-small", verdictText: "4 < 5, so left = mid + 1" },
          ],
        },
        {
          title: "mid = 25: zeros = 6, go left",
          body:
            "`mid = (25 + 25) // 2 = 25`. This time the ladder has two rungs: `25 // 5 = 5` and `5 // 5 = 1`, so `zeros(25) = 6`.\n\n`6 >= 5` is true, so `right = 24`. Now `left = 25 > right = 24` - the loop ends.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "25" },
                { name: "right", value: "24", state: "active" },
                { name: "mid", value: "25" },
                { name: "zeros(mid)", value: "6" },
              ],
            },
            { kind: "calc", left: "(25 + 25)", op: "//", right: "2", result: "25" },
            { kind: "calc", left: "25", op: "//", right: "5", result: "5" },
            { kind: "calc", left: "5", op: "//", right: "5", result: "1" },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6", verdict: "too-big", verdictText: "6 >= 5, so right = mid - 1" },
          ],
        },
        {
          title: "Return 0",
          body:
            "The loop ends with `left = 25`, the first `x` whose count is at least 5. Its count is 6, not 5 - so no x! ends in exactly five zeroes.\n\nOnly `O(log k)` probes, each costing `O(log k)` divisions: `O(log k · log k)` overall.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "25", state: "active" },
                { name: "zeros(left)", value: "6" },
                { name: "k", value: "5" },
              ],
            },
            { kind: "calc", left: "6", op: "!=", right: "5", result: "True", verdict: "too-big", verdictText: "the skipped value 5 has no preimage" },
            { kind: "answer", label: "return", value: "0", sub: "O(log k · log k) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
