import type { Lesson } from "../../lib/types";

export const twoKeysKeyboard: Lesson = {
  question: 650,
  statement:
    "There is only one character `'A'` on the screen of a notepad. You can perform two operations any number of times: **Copy All** copies everything on the screen, and **Paste** appends the last copied text. Return the minimum number of operations to get exactly `n` `'A'`s on the screen.",
  example: {
    input: "n = 3",
    output: "3",
    explanation: "Copy All, Paste, Paste: 'A' → 'AA' → 'AAA'.",
  },
  tags: ["Math", "Dynamic Programming"],
  approaches: [
    {
      id: "bfs",
      name: "BFS over states",
      tagline: "Try every copy/paste sequence level by level - the first time n A's appear is the minimum.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "queue = [(1 A, clip 0, ops 0)]",
        "seen = {(1, 0)}",
        "while queue is not empty:",
        "    count, clip, ops = pop front",
        "    if count == n: return ops",
        "    Copy All → (count, count)",
        "    Paste → (count + clip, clip)",
        "    keep a move if count <= n and unseen",
        "    push kept moves with ops + 1",
      ],
      code: `from collections import deque
def min_steps(n):
    queue = deque([(1, 0, 0)])   # (count, clipboard, ops)
    seen = {(1, 0)}
    while queue:
        count, clip, ops = queue.popleft()
        if count == n:
            return ops
        for new_count, new_clip in ((count, count), (count + clip, clip)):
            if new_count <= n and (new_count, new_clip) not in seen:
                seen.add((new_count, new_clip))
                queue.append((new_count, new_clip, ops + 1))`,
      steps: [
        {
          title: "Start: one A, empty clipboard",
          body:
            "A state is `(A count, clipboard)`. BFS explores states in order of operations used, so the first time we reach `n` A's the count must be minimal.\n\nLevel 0 has a single state: `(1, 0)` - one A on screen, nothing copied yet.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "count", value: "1" },
                { name: "clip", value: "0" },
                { name: "ops", value: "0" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["(1A, clip 0)"],
              indexLabels: ["L0"],
              caption: "front → back · the small label is the BFS level",
            },
            { kind: "hash", label: "seen", entries: [{ key: "(1, 0)", value: "level 0" }] },
          ],
        },
        {
          title: "Pop (1, 0) - not 3 yet",
          body:
            "Take the front state: 1 A after 0 operations. The check is `count == n` → `1 == 3` is False, so we expand it instead of returning.\n\nExpanding means trying both moves: Copy All and Paste.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["(1A, clip 0)"],
              indexLabels: ["L0"],
              states: { 0: "out" },
              caption: "popped from the front",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Copy All → (1, 1)",
          body:
            "Copy All replaces the clipboard with the screen: `clip = count = 1`, while the A count stays 1.\n\nThe pair `(1, 1)` is new and `1 ≤ 3`, so it is pushed with `ops + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "Copy All", value: "(1A, clip 1)" },
                { name: "next ops", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 0)", value: "level 0" },
                { key: "(1, 1)", value: "level 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Paste: 1 + 0 = 1",
          body:
            "The other move from `(1, 0)` is Paste: the screen grows by the clipboard, `1 + 0 = 1`.\n\nThat is the state `(1, 0)` again - already in `seen` - so it is discarded. Only the copy survives.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdictText: "no new A's → (1, 0) already seen",
            },
            {
              kind: "vars",
              items: [
                { name: "Paste", value: "(1A, clip 0)" },
                { name: "seen?", value: "yes", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop (1, 1) from level 1",
          body:
            "Next in line is `(1, 1)`. Copying again would give `(1, 1)` - seen - so only Paste can make progress.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["(1A, clip 1)"],
              indexLabels: ["L1"],
              states: { 0: "active" },
              caption: "popped from the front",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "clip", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Paste: 1 + 1 = 2",
          body:
            "Compute the paste: `1 + 1 = 2` A's. The state `(2, 1)` is new and `2 ≤ 3`, so it is pushed at level 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "new state → push at level 2" },
            {
              kind: "array",
              label: "queue",
              values: ["(2A, clip 1)"],
              indexLabels: ["L2"],
            },
          ],
        },
        {
          title: "Pop (2, 1) from level 2",
          body:
            "Two A's after two operations. Again not the target, so try both moves: Copy All gives `(2, 2)`, Paste gives `(2 + 1, 1)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["(2A, clip 1)"],
              indexLabels: ["L2"],
              states: { 0: "active" },
              caption: "popped from the front",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "clip", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Paste: 2 + 1 = 3 → target",
          body:
            "`2 + 1 = 3` A's. Both moves are new, so both are pushed at level 3: `(2, 2)` from Copy All and `(3, 1)` from Paste.\n\n`(3, 1)` has exactly `n` A's - but BFS only returns when it pops it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "target reached → enqueue at level 3",
            },
            {
              kind: "array",
              label: "queue",
              values: ["(2A, clip 2)", "(3A, clip 1)"],
              indexLabels: ["L3", "L3"],
              states: { 1: "active" },
              caption: "Copy All pushed (2, 2) first",
            },
          ],
        },
        {
          title: "Pop (2, 2): 2 + 2 = 4 is too big",
          body:
            "Expanding `(2, 2)`: copy gives `(2, 2)` again (seen), and paste gives `2 + 2 = 4` A's.\n\nThe check `new_count <= n` is `4 <= 3` → False, so this move is pruned. The queue is now just `(3, 1)`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > n = 3 → discard",
            },
            {
              kind: "array",
              label: "queue",
              values: ["(2A, clip 2)", "(3A, clip 1)"],
              indexLabels: ["L3", "L3"],
              states: { 0: "out" },
              caption: "popped (2, 2) · (3, 1) still waiting",
            },
          ],
        },
        {
          title: "Pop (3, 1) → return 3",
          body:
            "The front state has exactly 3 A's. `count == n` is True, so `return ops = 3`.\n\nBecause BFS visits states in increasing operation count, no shorter sequence can exist.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "count", value: "3" },
                { name: "ops", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "minimum operations for n = 3" },
          ],
        },
      ],
    },
    {
      id: "divisor-dp",
      name: "DP over divisors",
      tagline: "To reach i A's, the last Copy All happened at a divisor j of i - try them all.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (n + 1)",
        "for i in 2..n:",
        "    dp[i] = i                  # copy 1, paste i-1 times",
        "    for j in 2..i-1:",
        "        if i % j == 0:         # j is a factor of i",
        "            dp[i] = min(dp[i], dp[j] + i // j)",
        "return dp[n]",
      ],
      code: `def min_steps(n):
    dp = [0] * (n + 1)
    for i in range(2, n + 1):
        dp[i] = i
        for j in range(2, i):
            if i % j == 0:
                dp[i] = min(dp[i], dp[j] + i // j)
    return dp[n]`,
      steps: [
        {
          title: "dp[1] = 0 - one A is free",
          body:
            "`dp[i]` will hold the minimum operations to reach exactly `i` A's. We already have one A at the start, so `dp[1] = 0`.\n\nEvery other entry gets filled from left to right. This approach traces `n = 6` - the example `n = 3` is too small to show a divisor actually helping.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "?", "?", "?", "?", "?"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              states: { 0: "found" },
              caption: "dp[i] = min operations for i A's",
            },
          ],
        },
        {
          title: "i = 2: the baseline dp[2] = 2",
          body:
            "From 1 A the lazy plan always works: copy once, then paste `i - 1` times - `i` operations in total. For `i = 2` that is copy + paste.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "?", "?", "?", "?"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              pointers: [{ name: "i", index: 1 }],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "dp[2]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 3: baseline dp[3] = 3",
          body:
            "Same starting value: `dp[3] = 3` (copy, paste, paste). The inner loop now asks whether a smaller `j` divides 3 and gives something cheaper.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "?", "?", "?"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              pointers: [{ name: "i", index: 2 }],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "i = 3, j = 2: 3 % 2 = 1 → skip",
          body:
            "A divisor `j` means: build `j` A's, copy all, then paste `i / j - 1` times. First check whether 2 divides 3.\n\nThe remainder is 1, so there is nothing to try - `dp[3]` stays 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "?", "?", "?"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 1, tone: "mint" },
              ],
              states: { 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1", verdictText: "remainder 1 → 2 is not a factor" },
          ],
        },
        {
          title: "i = 4: baseline dp[4] = 4",
          body: "Press A from the best 3-key answer: `dp[4] = dp[3] + 1 = 4`. Now check the divisors of 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "4", "?", "?"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              pointers: [{ name: "i", index: 3 }],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "i = 4, j = 2: 4 % 2 = 0 → factor",
          body:
            "`4 % 2 = 0`, so 2 divides 4. That opens a candidate: build 2 A's (`dp[2] = 2`), copy, then paste `4 // 2 - 1 = 1` time.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "4", "?", "?"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 1, tone: "mint" },
              ],
              states: { 1: "compare", 3: "active" },
            },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → j = 2 is a factor" },
          ],
        },
        {
          title: "Candidate: 2 + 2 = 4 - no change",
          body:
            "The candidate is `dp[2] + 4 // 2 = 2 + 2 = 4`.\n\n`min(4, 4) = 4`, so the table keeps 4: for 4 A's, pasting is no better than just pressing A.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "4", "?", "?"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              states: { 3: "active" },
            },
            { kind: "calc", left: "dp[2]", op: "+", right: "4 // 2", result: "4" },
            { kind: "vars", items: [{ name: "dp[4]", value: "4" }] },
          ],
        },
        {
          title: "i = 6: baseline dp[6] = 6",
          body:
            "`i = 5` is prime - no `j` divides it - so `dp[5] = 5`. For `i = 6` the baseline is `dp[5] + 1 = 6`, and now the divisors 2 and 3 are both in play.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "4", "5", "6"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              pointers: [{ name: "i", index: 5 }],
              states: { 5: "active" },
            },
          ],
        },
        {
          title: "i = 6, j = 2: 6 % 2 = 0 → factor",
          body: "`6 % 2 = 0`. The candidate is `dp[2] + 6 // 2 = 2 + 3` - compute it in the next step.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "4", "5", "6"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 1, tone: "mint" },
              ],
              states: { 1: "compare", 5: "active" },
            },
            { kind: "calc", left: "6", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → j = 2 is a factor" },
          ],
        },
        {
          title: "Candidate: 2 + 3 = 5 → dp[6] = 5",
          body:
            "`2 + 3 = 5 < 6`, so the table updates: `dp[6] = 5`.\n\nThat matches a real plan: 2 A's in 2 operations, copy, paste, paste → 6 A's in 5 operations.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "4", "5", "5"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              states: { 5: "found" },
            },
            { kind: "calc", left: "dp[2]", op: "+", right: "6 // 2", result: "5" },
          ],
        },
        {
          title: "j = 3: 3 + 2 = 5 - a tie",
          body:
            "`6 % 3 = 0` too, so try `dp[3] + 6 // 3 = 3 + 2 = 5`. The minimum stays 5 - two different plans reach 6 A's in 5 operations.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "4", "5", "5"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 2, tone: "mint" },
              ],
              states: { 2: "compare", 5: "found" },
            },
            { kind: "calc", left: "dp[3]", op: "+", right: "6 // 3", result: "5" },
          ],
        },
        {
          title: "Return dp[6] = 5",
          body:
            "Every entry was computed once from smaller ones. For the lesson's example `n = 3` the table stops earlier and returns 3.\n\nThe same loop handles any n in O(n²) time.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "2", "3", "4", "5", "5"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "dp[6] · for n = 3 the answer is 3" },
          ],
        },
      ],
    },
    {
      id: "prime-factors",
      name: "Prime factors",
      tagline: "Every factor p you extract costs p operations, so the answer is the sum of the prime factors.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "result, p = 0, 2",
        "while p * p <= n:",
        "    while n % p == 0:",
        "        result += p",
        "        n //= p",
        "    p += 1",
        "if n > 1: result += n      # leftover prime",
        "return result",
      ],
      code: `def min_steps(n):
    result, p = 0, 2
    while p * p <= n:
        while n % p == 0:
            result += p
            n //= p
        p += 1
    if n > 1:
        result += n
    return result`,
      steps: [
        {
          title: "Start: result = 0, p = 2",
          body:
            "The key fact: if `n = a × b`, reaching n costs `cost(a) + b` - build `a` A's, Copy All (1 operation), then paste `b - 1` times. Applied repeatedly, every prime factor `p` adds exactly `p` operations.\n\nSplitting a composite factor never hurts because `c + d ≤ c × d` for `c, d ≥ 2`. So the cheapest plan splits n into primes, and the answer is the sum of the prime factors.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "p", value: "2" },
                { name: "n", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Is p² = 4 ≤ 6? Yes",
          body:
            "Only primes up to `√n` need testing: once `p² > n`, the rest of n is already prime.\n\nCompute `2 × 2 = 4` and compare with 6 - 4 is still small enough, so p = 2 may divide n.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-small",
              verdictText: "4 ≤ 6 → keep testing p = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "n", value: "6" },
              ],
            },
          ],
        },
        {
          title: "6 % 2 = 0 → 2 divides 6",
          body:
            "Check the remainder: `6 % 2 = 0`.\n\nZero means 2 is a factor, so we enter the inner loop and take it out.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → take out a 2",
            },
          ],
        },
        {
          title: "result = 0 + 2 = 2",
          body: "Add the factor to the cost: `result += p` → `0 + 2 = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2", state: "new" }] },
          ],
        },
        {
          title: "n = 6 // 2 = 3",
          body:
            "Divide it out: `n = 6 // 2 = 3`. The remaining work is to build 3 A's, and the loop tries 2 again on the smaller number.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "6", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "n", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 % 2 = 1 → stop dividing",
          body: "Back to the inner condition with `n = 3`: `3 % 2 = 1`. No more 2s - exit the inner loop.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "remainder 1 → no more 2s",
            },
            { kind: "hash", label: "factors taken", entries: [{ key: "2", value: "+2" }] },
          ],
        },
        {
          title: "p = 2 + 1 = 3",
          body: "Move to the next candidate prime: `p += 1` → 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "p", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3² = 9 > 3 → exit the loop",
          body:
            "Check the outer condition again: `3 × 3 = 9`, and `9 ≤ 3` is False.\n\nThat means the leftover 3 is prime - no smaller factor can divide it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "too-big",
              verdictText: "9 > 3 → stop searching",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "result", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Leftover: result = 2 + 3 = 5",
          body:
            "`n = 3 > 1`, so the remaining number is itself a prime factor: `result += 3` → `2 + 3 = 5`.\n\nMeaning check: `6 = 2 × 3`, so build 2 A's (2 operations), copy, paste twice (3 operations) → 6 A's in 5 operations.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "6 = 2 × 3 → cost 2 + 3",
            },
            {
              kind: "hash",
              label: "factors taken",
              entries: [
                { key: "2", value: "+2" },
                { key: "3", value: "+3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "For the example `n = 3` the loop body never runs and the leftover 3 is added: answer 3.\n\nEach factor is removed once and p never exceeds √n - O(√n) time, O(1) space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "n = 6 · for n = 3 the answer is 3" },
          ],
        },
      ],
    },
  ],
};
