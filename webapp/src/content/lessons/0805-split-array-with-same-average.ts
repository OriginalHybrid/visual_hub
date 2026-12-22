import type { Lesson } from "../../lib/types";

export const splitArrayWithSameAverage: Lesson = {
  question: 805,
  statement:
    "Given an integer array `nums`, return `true` if it can be split into two non-empty subsets `A` and `B` such that `average(A) == average(B)`, and `false` otherwise. Every element must land in exactly one side, but a subset does not need to be contiguous.",
  example: {
    input: "nums = [1,2,3,4,5,6,7,8]",
    output: "true",
    explanation: "[4,5] averages 4.5, and the remaining [1,2,3,6,7,8] averages 27/6 = 4.5 too.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Bitmask"],
  approaches: [
    {
      id: "all-subsets",
      name: "Try every subset",
      tagline: "Enumerate all 2ⁿ splits and compare their averages directly.",
      time: "O(2ⁿ · n)",
      space: "O(1)",
      pseudocode: [
        "n, total = len(nums), sum(nums)",
        "for mask in 1 .. 2^n - 2:            # skip empty and full subset",
        "    part_sum, k = sum and count of the elements picked by mask",
        "    if part_sum * n == total * k:    # averages equal, cross-multiplied",
        "        return True",
        "return False",
      ],
      code: `def split_array_same_average(nums):
    n, total = len(nums), sum(nums)
    for mask in range(1, 2**n - 1):
        part_sum = 0
        k = 0
        for i in range(n):
            if mask >> i & 1:
                part_sum += nums[i]
                k += 1
        if part_sum * n == total * k:
            return True
    return False`,
      steps: [
        {
          title: "Enumerate every split by mask",
          body:
            "A split is just a choice of which elements go to side A - side B gets the rest. Every bitmask from `1` to `2^n - 2` covers one non-empty, proper choice, so nothing is missed.\n\nWith `n = 8` that is 2⁸ - 2 = **254 masks**. Comparing averages directly needs fractions, so cross-multiply: `part_sum / k == total / n` exactly when `part_sum * n == total * k`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "total", value: "36" },
                { name: "average", value: "36 / 8 = 4.5" },
              ],
            },
          ],
        },
        {
          title: "mask 1 → subset {1}",
          body:
            "Mask `1` is binary `00000001`, so only `nums[0] = 1` is picked: `part_sum = 1` and `k = 1`.\n\nCross-multiply: `1 × 8 = 8`, while the other side needs `36 × 1 = 36`. The two averages differ, so this split is rejected.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1 = 0b00000001" },
                { name: "part_sum", value: "1" },
                { name: "k", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "8", result: "8", verdict: "too-small", verdictText: "8 ≠ 36 × 1 = 36 → reject" },
          ],
        },
        {
          title: "mask 2 → subset {2}",
          body:
            "Mask `2` is `00000010`: only `nums[1] = 2` is picked. `2 × 8 = 16`, still far from `36`.\n\nOne-element subsets can never work here, because the target sum `36 / 8 = 4.5` is not even an integer.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "2 = 0b00000010" },
                { name: "part_sum", value: "2" },
                { name: "k", value: "1" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "8", result: "16", verdict: "too-small", verdictText: "16 ≠ 36 → reject" },
          ],
        },
        {
          title: "mask 3 → subset {1,2}",
          body:
            "Mask `3` is `00000011`, so two elements are picked: `part_sum = 1 + 2 = 3`, `k = 2`.\n\nThe other side needs `36 × 2 = 72`, but `3 × 8 = 24`. Rejected.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "3 = 0b00000011" },
                { name: "part_sum", value: "3" },
                { name: "k", value: "2" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "8", result: "24", verdict: "too-small", verdictText: "24 ≠ 36 × 2 = 72 → reject" },
          ],
        },
        {
          title: "mask 15 → subset {1,2,3,4}",
          body:
            "Mask `15` is `00001111`: the first four elements, `part_sum = 10`, `k = 4`.\n\n`10 × 8 = 80` versus `36 × 4 = 144` - still no match. Masks 16-23 fail too, so the first match comes at mask 24.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "15 = 0b00001111" },
                { name: "part_sum", value: "10" },
                { name: "k", value: "4" },
              ],
            },
            { kind: "calc", left: "10", op: "×", right: "8", result: "80", verdict: "too-small", verdictText: "80 ≠ 36 × 4 = 144 → reject" },
          ],
        },
        {
          title: "mask 24 → subset {4,5} ✓",
          body:
            "Mask `24` is `00011000`, picking `nums[3] = 4` and `nums[4] = 5`: `part_sum = 9`, `k = 2`.\n\nNow `9 × 8 = 72` and `36 × 2 = 72` - equal! Indeed `9 / 2 = 4.5 = 36 / 8`, and the complement is `[1,2,3,6,7,8]` with sum 27 and average 4.5.",
          pseudoLine: 4,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why cross-multiplication works",
            text: "a/b = c/d exactly when a·d = b·c. It keeps everything in integers, so no floating-point rounding can fool us.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "24 = 0b00011000" },
                { name: "part_sum", value: "9" },
                { name: "k", value: "2" },
              ],
            },
            { kind: "calc", left: "9", op: "×", right: "8", result: "72", verdict: "match", verdictText: "72 = 36 × 2 → same average 4.5" },
          ],
        },
        {
          title: "Return True",
          body:
            "The first matching mask returns `True`.\n\nOn `[3,1]` no mask matches: `{3}` averages 3 and `{1}` averages 1, so the loop falls through to `False`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 3: "found", 4: "found" },
              connectors: [{ from: 3, to: 4, label: "9 / 2 = 4.5", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "A = [4, 5] · B = [1, 2, 3, 6, 7, 8]" },
          ],
        },
      ],
    },
    {
      id: "target-sums-set-dp",
      name: "Target sums + set DP",
      tagline: "Only sizes k with total·k divisible by n can work. Build reachable subset sums and check those targets.",
      time: "O(n² · total)",
      space: "O(n · total)",
      pseudocode: [
        "n, total = len(nums), sum(nums)",
        "sums[k] = set of sums of k-element subsets",
        "sums[0] = {0}",
        "for num in nums:",
        "    for k in n//2 down to 1:",
        "        sums[k] |= {prev + num for prev in sums[k-1]}",
        "for k in 1 .. n//2:",
        "    if total*k % n == 0 and total*k//n in sums[k]: return True",
        "return False",
      ],
      code: `def split_array_same_average(nums):
    n, total = len(nums), sum(nums)
    half = n // 2
    sums = [set() for _ in range(half + 1)]
    sums[0].add(0)
    for num in nums:
        for k in range(half, 0, -1):
            for prev in sums[k - 1]:
                sums[k].add(prev + num)
    for k in range(1, half + 1):
        if total * k % n == 0 and total * k // n in sums[k]:
            return True
    return False`,
      steps: [
        {
          title: "Only specific sizes k can work",
          body:
            "If a `k`-element subset matches the overall average, then `part_sum / k = total / n`, so `part_sum = total × k / n` must be a whole number.\n\nWith `total = 36` and `n = 8`: `k = 1` needs 4.5, `k = 2` needs `72 / 8 = 9`, `k = 3` needs 13.5, `k = 4` needs `144 / 8 = 18`. Only `k = 2` and `k = 4` are viable - and any `k > 4` is just the mirror of a smaller one, so we search `k ≤ half = 4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "total", value: "36" },
                { name: "half", value: "4" },
                { name: "k = 1 → 36/8", value: "4.5 ✗" },
                { name: "k = 2 → 72/8", value: "9 ✓", state: "found" },
                { name: "k = 3 → 108/8", value: "13.5 ✗" },
                { name: "k = 4 → 144/8", value: "18 ✓", state: "found" },
              ],
            },
            { kind: "calc", label: "target for k = 2", left: "36", op: "×", right: "2", result: "72" },
          ],
        },
        {
          title: "sums[0] = {0}, the rest empty",
          body:
            "`sums[k]` will store every sum reachable by picking exactly `k` numbers. Before processing anything, the only reachable sum is 0 - with 0 elements.\n\nEverything else starts empty and grows during the sweep.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "sums[0]", value: "{0}", state: "new" },
                { key: "sums[1]", value: "{}" },
                { key: "sums[2]", value: "{}" },
                { key: "sums[3]", value: "{}" },
                { key: "sums[4]", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "num = 1: sums[1] gets 0 + 1",
          body:
            "For each `k` from 4 down to 1, add `num` to every sum already reachable with `k - 1` elements. Right now only `sums[0] = {0}` exists, so the one new sum is `0 + 1 = 1` in `sums[1]`.\n\nLooping `k` downwards matters: `sums[k-1]` must still be the version from before this number, otherwise 1 could be reused twice.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "sums[0]", value: "{0}" },
                { key: "sums[1]", value: "{1}", state: "new" },
                { key: "sums[2]", value: "{}" },
                { key: "sums[3]", value: "{}" },
                { key: "sums[4]", value: "{}" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "num = 2: pairs start at 1 + 2",
          body:
            "`sums[2]` pulls from the old `sums[1] = {1}`, so the only new pair sum is `1 + 2 = 3`. Then `sums[1]` grows by `0 + 2 = 2`.\n\nAfter this number: `sums[1] = {1, 2}` and `sums[2] = {3}`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "sums[0]", value: "{0}" },
                { key: "sums[1]", value: "{1, 2}", state: "new" },
                { key: "sums[2]", value: "{3}", state: "new" },
                { key: "sums[3]", value: "{}" },
                { key: "sums[4]", value: "{}" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "num = 3: sums[2] becomes {3,4,5}",
          body:
            "Old `sums[2] = {3}` gives `3 + 3 = 6` in `sums[3}`; old `sums[1] = {1, 2}` gives `1 + 3 = 4` and `2 + 3 = 5` in `sums[2]`; and `sums[1]` gains 3.\n\n`sums[2]` is now `{3, 4, 5}` - the target 9 is still missing.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "sums[0]", value: "{0}" },
                { key: "sums[1]", value: "{1, 2, 3}" },
                { key: "sums[2]", value: "{3, 4, 5}", state: "new" },
                { key: "sums[3]", value: "{6}", state: "new" },
                { key: "sums[4]", value: "{}" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "num = 4: sums[2] reaches 7",
          body:
            "Adding 4 to old `sums[1] = {1, 2, 3}` produces 5, 6 and 7, so `sums[2] = {3, 4, 5, 6, 7}`. The first 4-element sum appears as well: `sums[4] = {10}`.\n\nThe remaining numbers 5-8 continue exactly the same sweep.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "sums[0]", value: "{0}" },
                { key: "sums[1]", value: "{1, 2, 3, 4}" },
                { key: "sums[2]", value: "{3, 4, 5, 6, 7}", state: "new" },
                { key: "sums[3]", value: "{6, 7, 8, 9}" },
                { key: "sums[4]", value: "{10}", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
          ],
        },
        {
          title: "After all 8 numbers",
          body:
            "`sums[2]` now holds every sum of two distinct elements: the smallest is `1 + 2 = 3`, the largest `7 + 8 = 15`, and every value in between is reachable.\n\nThe table is complete - now check the candidate targets from step 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "sums (final)",
              entries: [
                { key: "sums[1]", value: "{1, 2, 3, 4, 5, 6, 7, 8}" },
                { key: "sums[2]", value: "{3, 4, …, 15}" },
                { key: "sums[3]", value: "{6, 7, …, 21}" },
                { key: "sums[4]", value: "{10, 11, …, 26}" },
              ],
            },
          ],
        },
        {
          title: "k = 1: 36 % 8 ≠ 0 → skip",
          body:
            "First candidate: `36 × 1 = 36`, and `36 % 8 = 4`. Since the remainder is not 0, `36 / 8 = 4.5` is not an integer - no 1-element subset could ever match.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "sums[1]",
              entries: [{ key: "sums[1]", value: "{1, 2, 3, 4, 5, 6, 7, 8}" }],
            },
            { kind: "calc", left: "36", op: "%", right: "8", result: "4", verdictText: "remainder 4 ≠ 0 → skip" },
            { kind: "vars", items: [{ name: "36 / 8", value: "4.5 ✗", state: "muted" }] },
          ],
        },
        {
          title: "k = 2: target 9 is reachable",
          body:
            "`36 × 2 = 72` and `72 % 8 = 0`, so the target is `72 / 8 = 9`. Is 9 in `sums[2]`? Yes - for example `4 + 5 = 9`, and `9 / 2 = 4.5 = 36 / 8`.\n\nBoth conditions of the check are satisfied.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "sums[2]",
              entries: [{ key: "sums[2]", value: "{3, 4, …, 15}  contains 9", state: "found" }],
            },
            { kind: "calc", left: "36", op: "×", right: "2", result: "72" },
            { kind: "calc", left: "72", op: "÷", right: "8", result: "9", verdict: "match", verdictText: "9 ∈ sums[2] → split exists" },
          ],
        },
        {
          title: "Return True",
          body:
            "The function returns `True`, witnessed by `A = [4, 5]` and `B = [1, 2, 3, 6, 7, 8]` - both average 4.5.\n\nOn `[3, 1]` the same check fails: `sums[1] = {1, 3}`, but the target `4 × 1 / 2 = 2` is not there, so it returns `False`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 3: "found", 4: "found" },
              connectors: [{ from: 3, to: 4, label: "4 + 5 = 9", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "sums[2] contains 9 = 36 × 2 / 8" },
          ],
        },
      ],
    },
    {
      id: "bitset-scaled-sums",
      name: "Bitset subset-sum on scaled sums",
      tagline: "Scale every value by n, then each reachable sum is one bit - shifted and OR-ed in a single machine operation.",
      time: "O(n² · M / w)",
      space: "O(n · M / w)",
      pseudocode: [
        "n, total = len(nums), sum(nums)",
        "bits[k] = bitmask: bit s set iff some k-subset sums to s",
        "bits[0] = 1                          # only sum 0",
        "for x in nums:",
        "    for k in n//2 down to 1:",
        "        bits[k] |= bits[k-1] << (x * n)",
        "for k in 1 .. n//2:",
        "    if bit (total * k) of bits[k] is set: return True",
        "return False",
      ],
      code: `def split_array_same_average(nums):
    n, total = len(nums), sum(nums)
    half = n // 2
    bits = [0] * (half + 1)
    bits[0] = 1                      # bit s set <=> sum s reachable
    for x in nums:
        for k in range(half, 0, -1):
            bits[k] |= bits[k - 1] << (x * n)
    for k in range(1, half + 1):
        if (bits[k] >> (total * k)) & 1:
            return True
    return False`,
      steps: [
        {
          title: "Scale every value by n",
          body:
            "Comparing `part_sum / k` with `total / n` needs fractions. Multiply every element by `n` instead: a `k`-subset now has to reach the integer target `total × k`.\n\nHere each value is multiplied by 8: `1 → 8`, `2 → 16`, …, `8 → 64`. For `k = 2` the target is `36 × 2 = 72`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "scaled nums",
              values: [8, 16, 24, 32, 40, 48, 56, 64],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8],
              caption: "cell = nums[i] × 8, label = original value",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "total", value: "36" },
                { name: "target for k = 2", value: "36 × 2 = 72" },
              ],
            },
          ],
        },
        {
          title: "bits[0] = 1",
          body:
            "`bits[k]` is one big integer used as a bitmask: bit `s` is 1 exactly when some `k`-element subset sums to `s`.\n\nWith 0 elements only sum 0 is possible, so `bits[0] = 1` - just bit 0 is set.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "bits",
              entries: [
                { key: "bits[0]", value: "1 → {0}", state: "new" },
                { key: "bits[1]", value: "0 → {}" },
                { key: "bits[2]", value: "0 → {}" },
                { key: "bits[3]", value: "0 → {}" },
                { key: "bits[4]", value: "0 → {}" },
              ],
            },
          ],
        },
        {
          title: "x = 1: shift by 8",
          body:
            "For each `k` (descending) do `bits[k] |= bits[k-1] << (x * n)`. With `x = 1` the shift is 8, so `bits[1]` gets `0 + 8 = 8`: a one-element subset can sum to 8.\n\nThe shift is the entire subset-sum update - adding a number to every reachable sum at once.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "scaled nums",
              values: [8, 16, 24, 32, 40, 48, 56, 64],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "bits",
              entries: [
                { key: "bits[0]", value: "{0}" },
                { key: "bits[1]", value: "{8}", state: "new" },
                { key: "bits[2]", value: "{}" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "8", result: "8" },
          ],
        },
        {
          title: "x = 2: pairs reach 24",
          body:
            "Shift by `2 × 8 = 16`. `bits[1]` becomes `{8, 16}`, and `bits[2]` gets the old `bits[1]` shifted: `8 + 16 = 24`.\n\nNote the order again: `k = 2` is updated before `k = 1`, so 2 is never added twice.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "scaled nums",
              values: [8, 16, 24, 32, 40, 48, 56, 64],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "bits",
              entries: [
                { key: "bits[0]", value: "{0}" },
                { key: "bits[1]", value: "{8, 16}", state: "new" },
                { key: "bits[2]", value: "{24}", state: "new" },
              ],
            },
            { kind: "calc", left: "8", op: "+", right: "16", result: "24" },
          ],
        },
        {
          title: "x = 3: one shift fills three rows",
          body:
            "Shift by 24: `bits[3] |= bits[2] << 24` adds `24 + 24 = 48`, `bits[2]` gains `8 + 24 = 32` and `16 + 24 = 40`, and `bits[1]` gains 24.\n\nOne integer shift per `k` handles every reachable sum at once.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "scaled nums",
              values: [8, 16, 24, 32, 40, 48, 56, 64],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "bits",
              entries: [
                { key: "bits[1]", value: "{8, 16, 24}" },
                { key: "bits[2]", value: "{24, 32, 40}", state: "new" },
                { key: "bits[3]", value: "{48}", state: "new" },
              ],
            },
            { kind: "calc", left: "16", op: "+", right: "24", result: "40" },
          ],
        },
        {
          title: "After all 8 numbers",
          body:
            "The final bitsets hold exactly the scaled subset sums. `bits[2]` covers `8 × {3, …, 15}` - every possible pair sum multiplied by 8.\n\nThe bit position of interest is `total × k`, so the check is simply a shift and a mask.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "bits (final)",
              entries: [
                { key: "bits[1]", value: "8 × {1, 2, …, 8}" },
                { key: "bits[2]", value: "8 × {3, 4, …, 15}" },
                { key: "bits[3]", value: "8 × {6, 7, …, 21}" },
                { key: "bits[4]", value: "8 × {10, 11, …, 26}" },
              ],
            },
          ],
        },
        {
          title: "k = 1: bit 36 is 0",
          body:
            "Check `(bits[1] >> (36 × 1)) & 1`. Every reachable sum is a multiple of 8, and 36 is not (`36 / 8 = 4.5`), so bit 36 was never set.\n\nThe shift simply extracts the bit: result 0 → no match.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "bits[1]",
              entries: [{ key: "bits[1]", value: "{8, 16, 24, 32, 40, 48, 56, 64}" }],
            },
            { kind: "calc", left: "bits[1] >> 36", op: "&", right: "1", result: "0", verdictText: "36 is not a multiple of 8 → skip" },
          ],
        },
        {
          title: "k = 2: bit 72 is 1 ✓",
          body:
            "Check `(bits[2] >> 72) & 1`. Bit 72 is set because `72 = 8 × 9` and `9 = 4 + 5` is a pair sum.\n\nThe bit is 1, so a valid split exists.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "bits[2]",
              entries: [{ key: "bits[2]", value: "8 × {3, …, 15}  has bit 72 = 8 × 9", state: "found" }],
            },
            { kind: "calc", left: "bits[2] >> 72", op: "&", right: "1", result: "1", verdict: "match", verdictText: "72 = 8 × (4 + 5) → same average" },
          ],
        },
        {
          title: "Return True",
          body:
            "Return `True`. The witness is the pair `[4, 5]` against the rest.\n\nEach `bits[k]` is one integer of about `total × n` bits, so the DP costs far less than the set version - the shifts do whole rows at once.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 3: "found", 4: "found" },
              connectors: [{ from: 3, to: 4, label: "4 + 5 = 9", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "bit 72 of bits[2] is set" },
          ],
        },
      ],
    },
  ],
};
