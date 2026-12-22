import type { Lesson } from "../../lib/types";

export const nonNegativeIntegersWithoutConsecutiveOnes: Lesson = {
  question: 600,
  statement:
    "Given a positive integer `n`, count the integers `x` with `0 <= x <= n` whose binary representation contains no two consecutive `1`s.",
  example: {
    input: "n = 5",
    output: "5",
    explanation: "0, 1, 2, 4 and 5 (binary 0, 1, 10, 100, 101) are valid; 3 is 11 - rejected.",
  },
  tags: ["Dynamic Programming", "Bit Manipulation"],
  approaches: [
    {
      id: "check-every-number",
      name: "Check every number",
      tagline: "Enumerate x from 0 to n and test x & (x >> 1) - zero means no adjacent 1 bits.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for x in range(n + 1):",
        "    if x & (x >> 1) == 0:     # no two adjacent 1 bits",
        "        count += 1",
        "return count",
      ],
      code: `def find_integers(n):
    count = 0
    for x in range(n + 1):
        if x & (x >> 1) == 0:
            count += 1
    return count`,
      steps: [
        {
          title: "Every x from 0 to 5",
          body:
            "The most literal solution: try every integer and test its bits. `x >> 1` shifts each bit one place right, so bit k of `x >> 1` equals bit k+1 of `x`. ANDing the two keeps a 1 exactly where two neighbours are both 1.\n\nSo `x & (x >> 1) == 0` means no `11` anywhere. Start with `count = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "binary forms",
              values: ["0", "1", "10", "11", "100", "101"],
              states: { 0: "active" },
              caption: "cell x holds x written in binary",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "x = 0: 0 & 0 = 0 → valid",
          body:
            "For 0 the shifted value is 0 too: `0 & 0 = 0`. There is not even a pair of bits to complain about.\n\nZero means valid, so `count` becomes 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "binary forms",
              values: ["0", "1", "10", "11", "100", "101"],
              states: { 0: "compare" },
            },
            { kind: "calc", left: "0", op: "&", right: "0", result: "0", verdictText: "0 → no adjacent 1s" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "x = 1: 1 & 0 = 0 → valid",
          body:
            "1 is a single `1` bit; shifted it becomes `0`: `1 & 0 = 0`.\n\nValid again - `count` becomes 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "binary forms",
              values: ["0", "1", "10", "11", "100", "101"],
              states: { 0: "found", 1: "compare" },
            },
            { kind: "calc", left: "1", op: "&", right: "0", result: "0", verdictText: "0 → no adjacent 1s" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }] },
          ],
        },
        {
          title: "x = 2: 2 & 1 = 0 → valid",
          body:
            "2 is `10`; shifting gives `01` = 1: `2 & 1 = 0`. The two bits are 1 and 0 - never both 1.\n\n`count` becomes 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "binary forms",
              values: ["0", "1", "10", "11", "100", "101"],
              states: { 0: "found", 1: "found", 2: "compare" },
            },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0", verdictText: "0 → no adjacent 1s" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "active" }] },
          ],
        },
        {
          title: "x = 3: 3 & 1 = 1 → reject",
          body:
            "3 is `11` - the first real problem. Shift: `3 >> 1 = 1`, and `3 & 1 = 1`.\n\nA nonzero result means some adjacent pair is `11`, so 3 is rejected and `count` stays 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "binary forms",
              values: ["0", "1", "10", "11", "100", "101"],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
            },
            { kind: "calc", left: "3", op: "&", right: "1", result: "1", verdictText: "1 → adjacent 1s, reject" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "muted" }] },
          ],
        },
        {
          title: "x = 4: 4 & 2 = 0 → valid",
          body:
            "4 is `100`; `4 >> 1 = 2` (`010`): `4 & 2 = 0`. The only 1 is isolated.\n\n`count` becomes 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "binary forms",
              values: ["0", "1", "10", "11", "100", "101"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "compare" },
            },
            { kind: "calc", left: "4", op: "&", right: "2", result: "0", verdictText: "0 → no adjacent 1s" },
            { kind: "vars", items: [{ name: "count", value: "4", state: "active" }] },
          ],
        },
        {
          title: "x = 5: 5 & 2 = 0 → valid",
          body:
            "5 is `101`; `5 >> 1 = 2` (`010`): `5 & 2 = 0`. The ones at positions 2 and 0 never touch.\n\n`count` becomes 5 - the last number.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "binary forms",
              values: ["0", "1", "10", "11", "100", "101"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "found", 5: "compare" },
            },
            { kind: "calc", left: "5", op: "&", right: "2", result: "0", verdictText: "0 → no adjacent 1s" },
            { kind: "vars", items: [{ name: "count", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Return count = 5",
          body:
            "All six numbers were tested and only 3 was rejected: `count = 5`.\n\nCorrect, but it touches every number up to n - for n near 10⁹ that is a billion tests for an answer that fits in 30 bits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "binary forms",
              values: ["0", "1", "10", "11", "100", "101"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "valid: 0, 1, 2, 4, 5" },
          ],
        },
      ],
    },
    {
      id: "digit-dp",
      name: "Digit DP (memoized)",
      tagline: "Walk the bits of n from the top, count valid completions of each prefix once, and cache them.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "bits = binary digits of n",
        "memo = {}",
        "count(i, prev, tight):",
        "    if i == len(bits): return 1",
        "    if (i, prev, tight) in memo: return memo[...]",
        "    limit = bits[i] if tight else 1",
        "    total = 0",
        "    for b in 0..limit:",
        "        if b == 1 and prev == 1: skip",
        "        total += count(i+1, b, tight and b == limit)",
        "    memo[(i, prev, tight)] = total",
        "    return total",
        "return count(0, 0, True)",
      ],
      code: `def find_integers(n):
    bits = bin(n)[2:]
    memo = {}
    def count(i, prev, tight):
        if i == len(bits):
            return 1
        key = (i, prev, tight)
        if key in memo:
            return memo[key]
        limit = int(bits[i]) if tight else 1
        total = 0
        for b in range(limit + 1):
            if b == 1 and prev == 1:
                continue
            total += count(i + 1, b, tight and b == limit)
        memo[key] = total
        return total
    return count(0, 0, True)`,
      steps: [
        {
          title: "Bits of 5: 101",
          body:
            "Build numbers ≤ n bit by bit from the most significant side. `tight` means the prefix so far equals n's prefix - while tight we may not pick a bit larger than n's; once we pick a smaller one, the rest is free.\n\n`prev` remembers the bit just chosen so `11` can be forbidden. Start: `count(0, 0, True)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "active" },
              caption: "bit position under each cell",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count", args: "i=0 prev=0 tight=True", state: "active" }],
            },
          ],
        },
        {
          title: "i = 0: take b = 0",
          body:
            "At `i = 0` the tight limit is `bits[0] = 1`, so b may be 0 or 1. Try `b = 0` first: since 0 < 1, the child is no longer tight.\n\nRecurse: `count(1, 0, False)`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "prev", value: "0" },
                { name: "limit", value: "1" },
                { name: "b", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "i=1 prev=0 tight=False", state: "active" },
                { name: "count", args: "i=0 prev=0 tight=True", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 1: free → limit = 1",
          body:
            "`tight` is False now, so `limit = 1` even though n's bit is 0 - any suffix stays below n. Again `b = 0` first.\n\nRecurse: `count(2, 0, False)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "limit", value: "1" },
                { name: "b", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "i=2 prev=0 tight=False", state: "active" },
                { name: "count", args: "i=1 prev=0 tight=False", state: "waiting" },
                { name: "count", args: "i=0 prev=0 tight=True", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: i = 3 → return 1",
          body:
            "At `i = 2` (the last bit) `prev` is 0, so `b = 0` and `b = 1` are both allowed. Each leads to `i = 3 = len(bits)` - every bit chosen - and the base case returns 1: one complete number per path.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "i=3 → base case, return 1", state: "returning" },
                { name: "count", args: "i=2 prev=0 tight=False", state: "waiting" },
                { name: "count", args: "i=1 prev=0 tight=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(2, 0, False) = 1 + 1 = 2",
          body:
            "The two base cases return 1 each, so this frame sums `1 + 1 = 2`: the numbers 100 and 101.\n\nStore `memo[(2, 0, False)] = 2` and return.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "i=2 → return 2", state: "returning" },
                { name: "count", args: "i=1 prev=0 tight=False", state: "waiting" },
                { name: "count", args: "i=0 prev=0 tight=True", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "(2, 0, False)", value: "2", state: "new" }] },
          ],
        },
        {
          title: "prev = 1 blocks b = 1",
          body:
            "Back at `i = 1`, the second choice is `b = 1` → `count(2, 1, False)`. There `limit = 1`, but `b = 1` is skipped: `b == 1 and prev == 1` is True because the previous bit was already 1.\n\nOnly `b = 0` runs and hits the base case, so `count(2, 1, False) = 1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 1: "visited", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1" },
                { name: "b", value: "1" },
                { name: "b == 1 and prev == 1", value: "True → skip", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "i=2 prev=1 → return 1", state: "returning" },
                { name: "count", args: "i=1 prev=0 tight=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(1, 0, False) = 2 + 1 = 3",
          body:
            "The two branches from i=1 returned 2 (b=0) and 1 (b=1). Add them: `2 + 1 = 3`, then store `memo[(1, 0, False)] = 3`.\n\nWithout memoization this whole subtree would be rebuilt every time it is reached.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "i=1 → return 3", state: "returning" },
                { name: "count", args: "i=0 prev=0 tight=True", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0, False)", value: "2" },
                { key: "(2, 1, False)", value: "1" },
                { key: "(1, 0, False)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root's second branch: cached 2",
          body:
            "Back at the root, `b = 1` calls `count(1, 1, False)`. Its first choice is `b = 0` → `count(2, 0, False)`, which is already in `memo` → return 2 immediately.\n\n`b = 1` is skipped (prev = 1), so this frame is worth 2 without recomputing anything.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 0, False)", value: "2", state: "found" },
                { key: "(2, 1, False)", value: "1" },
                { key: "(1, 0, False)", value: "3" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "i=1 prev=1 tight=False", state: "active" },
                { name: "count", args: "i=0 prev=0 tight=True", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 3 + 2 = 5",
          body:
            "The root's two branches returned 3 and 2: `3 + 2 = 5`.\n\nEach `(i, prev, tight)` state is computed once, so the work is proportional to the number of states - about 4·log n, far below n.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "final count",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(log n) states, each once" },
          ],
        },
      ],
    },
    {
      id: "fibonacci-bit-walk",
      name: "Fibonacci bit walk",
      tagline: "Precompute how many valid numbers fit in i bits, then add one whole block for every set bit of n.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "dp = [1, 2]                  # dp[i] = i-bit strings without 11",
        "for i in 2..31:",
        "    dp.append(dp[i-1] + dp[i-2])",
        "count, prev = 0, 0",
        "for i from 31 down to 0:",
        "    if n has bit i set:",
        "        count += dp[i]      # every number with this bit 0",
        "        if prev == 1:",
        "            return count    # n itself has 11",
        "        prev = 1",
        "    else:",
        "        prev = 0",
        "return count + 1            # include n itself",
      ],
      code: `def find_integers(n):
    dp = [1, 2]
    for i in range(2, 32):
        dp.append(dp[i - 1] + dp[i - 2])
    count, prev = 0, 0
    for i in range(31, -1, -1):
        if n & (1 << i):
            count += dp[i]
            if prev == 1:
                return count
            prev = 1
        else:
            prev = 0
    return count + 1`,
      steps: [
        {
          title: "dp[i] = valid i-bit strings",
          body:
            "`dp[i]` counts binary strings of length i with no `11` - exactly how many valid numbers fit in i bits. `dp[0] = 1` (the empty string) and `dp[1] = 2` (`0` and `1`).\n\nThese counts are what let us skip whole blocks of numbers later.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["1", "2", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found" },
              caption: "dp[i] = count of i-bit strings without 11",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "dp[i] = dp[i-1] + dp[i-2]",
          body:
            "Look at the first bit: if it is 0, any valid (i-1)-bit string may follow; if it is 1, the next bit must be 0 and then any valid (i-2)-bit string may follow. Hence `dp[i] = dp[i-1] + dp[i-2]` - the Fibonacci recurrence.\n\n`dp[2] = 2 + 1 = 3`, then `dp[3] = 3 + 2 = 5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["1", "2", "3", "5", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "Scan 5 = 101 from the top",
          body:
            "Walk the bits of n from the highest set bit down. `count` collects all valid numbers below n in blocks; `prev` tracks the previous bit. The zero bits above bit 2 add nothing and keep `prev = 0`.\n\nStart at `i = 2` with `count = 0, prev = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits of n",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "bit position under each cell",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "count", value: "0" },
                { name: "prev", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: bit 1 → add dp[2]",
          body:
            "n has bit 2 set. Every valid number with bit 2 = 0 and the same (empty) prefix is smaller than n - and there are exactly `dp[2] = 3` of them: 000, 001, 010.\n\n`count = 0 + 3 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits of n",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "2", "3", "5", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "prev was 0 → no early return",
          body:
            "Check `prev == 1`: `0 == 1` is False, so n does not have `11` here. Set `prev = 1` and move on.\n\nHad it been True, the loop would return right now - n itself would be invalid and never counted.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "bits of n",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "prev", op: "==", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "prev", value: "1", state: "active" }, { name: "count", value: "3" }] },
          ],
        },
        {
          title: "i = 1: bit 0 → prev = 0",
          body:
            "Bit 1 of 5 is 0, so there is no block to add - this branch only resets `prev` to 0.\n\n`count` stays 3.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "bits of n",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "prev", value: "0", state: "active" }, { name: "count", value: "3" }] },
          ],
        },
        {
          title: "i = 0: bit 1 → add dp[0]",
          body:
            "The last bit is 1 again. With prefix `10` fixed, the numbers that have bit 0 = 0 are just 100 - one number, `dp[0] = 1`.\n\n`count = 3 + 1 = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits of n",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "2", "3", "5", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Return 4 + 1 = 5",
          body:
            "At i = 0, `prev == 1` is False again, so no early return happened - n itself (101) is valid and is counted by the final `+1`: `4 + 1 = 5`.\n\nOnly O(log n) bit steps and an O(log n) table - no enumeration of n numbers.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "bits of n",
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "count + n itself",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(log n) time · O(log n) table" },
          ],
        },
      ],
    },
  ],
};
