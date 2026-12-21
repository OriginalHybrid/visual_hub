import type { Lesson } from "../../lib/types";

export const optimalAccountBalancing: Lesson = {
  question: 465,
  statement:
    "You are given `transactions`, where `transactions[i] = [from, to, amount]` means person `from` paid person `to` that amount. Return the minimum number of transfers needed to settle every debt so that all net balances become zero.",
  example: {
    input: "transactions = [[0,1,10],[2,0,5]]",
    output: "2",
    explanation:
      "Net balances: 0 → −5, 1 → +10, 2 → −5. Persons 0 and 2 each pay 5 to person 1 - two transfers settle everyone.",
  },
  tags: ["Array", "Backtracking", "Bit Manipulation", "Dynamic Programming", "Bitmask"],
  approaches: [
    {
      id: "every-transfer",
      name: "Try every transfer",
      tagline:
        "From the net balances, move each balance into every other account and recurse until all are zero.",
      time: "O(n! · (n−1)!)",
      space: "O(n)",
      pseudocode: [
        "balance = {}",
        "for src, dst, amount in transactions:",
        "    balance[src] -= amount",
        "    balance[dst] += amount",
        "debts = list of all balances",
        "settle(debts):",
        "    if every debt is 0: return 0",
        "    best = infinity",
        "    for i in accounts with debts[i] != 0:",
        "        for j in accounts, j != i and debts[j] != 0:",
        "            nxt = copy of debts",
        "            nxt[j] += nxt[i]        # i pays its whole balance to j",
        "            nxt[i] = 0",
        "            best = min(best, 1 + settle(nxt))",
        "    return best",
        "return settle(debts)",
      ],
      code: `def min_transfers(transactions):
    balance = {}
    for src, dst, amount in transactions:
        balance[src] = balance.get(src, 0) - amount
        balance[dst] = balance.get(dst, 0) + amount
    debts = list(balance.values())
    def settle(debts):
        if all(d == 0 for d in debts):
            return 0
        best = float("inf")
        for i in range(len(debts)):
            for j in range(len(debts)):
                if i == j or debts[i] == 0 or debts[j] == 0:
                    continue
                nxt = debts[:]
                nxt[j] += nxt[i]
                nxt[i] = 0
                best = min(best, 1 + settle(nxt))
        return best
    return settle(debts)`,
      steps: [
        {
          title: "Each payment moves balance",
          body:
            "A transaction `[src, dst, amount]` means `src` pays `dst`. So `src` loses `amount` and `dst` gains it - after all transactions the balances sum to zero.\n\nThe brute force settles exactly these balances, trying every possible transfer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "transactions",
              rows: [
                ["from", "to", "amount"],
                ["0", "1", "10"],
                ["2", "0", "5"],
              ],
              caption: "0 pays 1 ten, then 2 pays 0 five",
            },
            { kind: "hash", label: "balance", entries: [], emptyHint: "nothing recorded yet" },
          ],
        },
        {
          title: "Apply [0, 1, 10]",
          body:
            "Person 0 pays 10, so their balance drops: `0 − 10 = −10`. Person 1 receives it: `0 + 10 = +10`.\n\nNegative means “must pay”, positive means “must receive”.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "0", op: "−", right: "10", result: "−10", label: "balance[0]" },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10", label: "balance[1]" },
            {
              kind: "hash",
              label: "balance",
              entries: [
                { key: "0", value: "−10", state: "new" },
                { key: "1", value: "+10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Apply [2, 0, 5]",
          body:
            "Person 2 pays 5: `0 − 5 = −5`. Person 0 receives it: `−10 + 5 = −5`.\n\nFinal balances `[−5, +10, −5]` add up to 0 - the debt list is ready.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "−", right: "5", result: "−5", label: "balance[2]" },
            { kind: "calc", left: "−10", op: "+", right: "5", result: "−5", label: "balance[0]" },
            {
              kind: "hash",
              label: "balance",
              entries: [
                { key: "0", value: "−5", state: "found" },
                { key: "1", value: "+10" },
                { key: "2", value: "−5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Try i = 0 paying j = 1",
          body:
            "`settle` picks the first nonzero account and tries every other nonzero account as its partner. First candidate: account 0 merges its `−5` into account 1.\n\nCompute the merge first: `−5 + 10 = 5`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "settle", args: "[−5, 10, −5]", state: "active" }],
            },
            { kind: "calc", left: "−5", op: "+", right: "10", result: "5" },
          ],
        },
        {
          title: "Apply: [0, 5, −5] · 1 transfer",
          body:
            "Account 0 is paid off, so it becomes 0, while account 1 now holds 5. One transfer used.\n\nRecurse on the new list - the parent frame waits for the child result.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [0, 5, -5],
              states: { 0: "out", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "settle", args: "[0, 5, −5]", state: "active" },
                { name: "settle", args: "[−5, 10, −5]", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "transfers", value: "1" }] },
          ],
        },
        {
          title: "Next merge: 5 + (−5)",
          body:
            "Only 5 and −5 are nonzero now. Compute `5 + (−5) = 0` - the two accounts cancel exactly.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [0, 5, -5],
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: "+", right: "−5", result: "0" },
          ],
        },
        {
          title: "All zero → path costs 2",
          body:
            "After that transfer every debt is 0. The leaf returns 0 and each of the two calls adds 1: `2` transfers for this path.\n\nRecord `best = 2`, then backtrack to look for something better.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "debts", values: [0, 0, 0] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "settle", args: "[0, 0, 0]", state: "returning" }],
            },
            {
              kind: "vars",
              items: [
                { name: "path transfers", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Backtrack, try 0 paying 2",
          body:
            "Undo the first transfer and take the other partner. Compute `−5 + (−5) = −10`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "−5", op: "+", right: "−5", result: "−10" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Apply: [0, 10, −10]",
          body:
            "Account 0 is settled again, and account 2 now holds −10. Recurse - the remaining pair is 10 and −10.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "array", label: "debts", values: [0, 10, -10], states: { 0: "out", 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "settle", args: "[0, 10, −10]", state: "active" },
                { name: "settle", args: "[−5, 10, −5]", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "transfers", value: "1" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "10 + (−10) = 0 → also 2",
          body:
            "The child merges 10 into −10 and reaches all zeros after one more transfer. This branch costs `1 + 1 = 2` as well.\n\nIt ties `best`, so nothing improves - the search has proved 2 is the minimum.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [0, 10, -10],
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "10", op: "+", right: "−10", result: "0" },
            { kind: "vars", items: [{ name: "branch transfers", value: "2" }, { name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every possible sequence of transfers was tried and none beats 2. Return 2.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "minimum transfers to settle all accounts",
            },
          ],
        },
      ],
    },
    {
      id: "debt-dfs",
      name: "Debt list + DFS settle",
      tagline:
        "Filter to nonzero debts, then settle the first open account into one later account and recurse - pruning by sign.",
      time: "O(n!) worst case, much faster in practice",
      space: "O(n)",
      pseudocode: [
        "balance = {}",
        "for src, dst, amount in transactions:",
        "    balance[src] -= amount",
        "    balance[dst] += amount",
        "debts = [v for v in balance.values() if v != 0]",
        "settle(start):",
        "    while start < len(debts) and debts[start] == 0: start += 1",
        "    if start == len(debts): return 0",
        "    best = infinity",
        "    for j in range(start + 1, len(debts)):",
        "        if debts[j] * debts[start] < 0:",
        "            debts[j] += debts[start]",
        "            best = min(best, 1 + settle(start + 1))",
        "            debts[j] -= debts[start]",
        "    return best",
        "return settle(0)",
      ],
      code: `def min_transfers(transactions):
    balance = {}
    for src, dst, amount in transactions:
        balance[src] = balance.get(src, 0) - amount
        balance[dst] = balance.get(dst, 0) + amount
    debts = [v for v in balance.values() if v != 0]
    def settle(start):
        while start < len(debts) and debts[start] == 0:
            start += 1
        if start == len(debts):
            return 0
        best = float("inf")
        for j in range(start + 1, len(debts)):
            if debts[j] * debts[start] < 0:
                debts[j] += debts[start]
                best = min(best, 1 + settle(start + 1))
                debts[j] -= debts[start]
        return best
    return settle(0)`,
      steps: [
        {
          title: "Drop settled accounts",
          body:
            "Zero balances never need a transfer, so filter them out once instead of carrying them through the whole search.\n\nThe example leaves `[−5, 10, −5]` - three accounts that must cancel each other.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "balance",
              entries: [
                { key: "0", value: "−5" },
                { key: "1", value: "+10" },
                { key: "2", value: "−5" },
              ],
            },
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              caption: "zeros removed, order kept",
            },
          ],
        },
        {
          title: "settle(0): sign check for j = 1",
          body:
            "The first open account is `debts[0] = −5`. Before merging it into `debts[1] = 10`, check the signs: only opposite signs can cancel.\n\nCompute `−5 × 10 = −50` - negative, so the signs differ and this pair is worth trying.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "settle", args: "start = 0", state: "active" }],
            },
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "start", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "sign check",
              left: "−5",
              op: "×",
              right: "10",
              result: "−50",
              verdictText: "negative → opposite signs, worth settling",
            },
          ],
        },
        {
          title: "Merge: −5 + 10 = 5",
          body:
            "Now compute the merge itself: `debts[j] += debts[start]` is `−5 + 10 = 5`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "start", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "−5", op: "+", right: "10", result: "5" },
          ],
        },
        {
          title: "Apply → [−5, 5, −5], recurse",
          body:
            "Index 1 now holds 5 and one transfer is used. Index 0 still shows −5, but the recursive call starts at `start + 1 = 1`, so it is out of play.\n\nRecurse - the parent frame waits.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 5, -5],
              states: { 0: "muted", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "settle", args: "start = 1", state: "active" },
                { name: "settle", args: "start = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "transfers", value: "1" }] },
          ],
        },
        {
          title: "Merge 5 + (−5)",
          body:
            "The call starts at index 1, so index 0 is already behind us. The next partner is `debts[2] = −5`.\n\nCompute `5 + (−5) = 0`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 5, -5],
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [
                { name: "start", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: "+", right: "−5", result: "0" },
          ],
        },
        {
          title: "Leaf → best = 2",
          body:
            "After the merge `debts[2] = 0`, so the next call skips it and hits the base case `start = 3 = len(debts)`, returning 0. Both waiting calls add 1: `2` transfers.\n\nRecord `best = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "debts", values: [-5, 5, 0], states: { 0: "muted", 1: "muted", 2: "muted" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "settle", args: "start = 3 = len(debts)", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "path transfers", value: "2" }, { name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Unwind both merges",
          body:
            "Returning from the recursion undoes each merge in reverse order: the inner one gives `0 − 5 = −5`, then the outer one gives `5 − (−5) = 10`. The list is `[−5, 10, −5]` again.\n\n`best` keeps the 2 found on the completed path.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "calc", label: "undo the outer merge", left: "5", op: "−", right: "−5", result: "10" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Try j = 2: sign check fails",
          body:
            "The next partner is `debts[2] = −5`, but it has the same sign as `debts[0]`. Compute `−5 × −5 = 25` - positive, so merging them would only make the debt bigger.\n\nThe branch is skipped entirely. Only opposing debts are ever tried, which is exactly why this DFS is fast in practice.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              states: { 0: "active", 2: "muted" },
              pointers: [
                { name: "start", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "sign check",
              left: "−5",
              op: "×",
              right: "−5",
              result: "25",
              verdict: "too-big",
              verdictText: "positive → same sign, skip this j",
            },
          ],
        },
        {
          title: "Every branch explored → 2",
          body:
            "The only useful pairing was the first one, and it cost 2 transfers. With `best = 2` and no partner left, `settle(0)` returns 2.\n\nPruning by sign is what keeps this fast in practice: only opposing debts are ever tried.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O(n!) worst case, pruned by sign checks",
            },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP over zero-sum groups",
      tagline:
        "A zero-sum group of k accounts settles in k−1 transfers. Maximize the number of zero-sum groups g, answer is n − g.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "debts = nonzero balances; n = len(debts)",
        "sums = [0] * 2^n",
        "dp = [0] * 2^n            # max zero-sum groups inside a mask",
        "for mask in 0..2^n-1:",
        "    for j in 0..n-1:",
        "        if bit j is not in mask:",
        "            nxt = mask | (1 << j)",
        "            sums[nxt] = sums[mask] + debts[j]",
        "            if sums[nxt] == 0:",
        "                dp[nxt] = max(dp[nxt], dp[mask] + 1)",
        "            else:",
        "                dp[nxt] = max(dp[nxt], dp[mask])",
        "return n - dp[2^n - 1]",
      ],
      code: `def min_transfers(transactions):
    balance = {}
    for src, dst, amount in transactions:
        balance[src] = balance.get(src, 0) - amount
        balance[dst] = balance.get(dst, 0) + amount
    debts = [v for v in balance.values() if v != 0]
    n = len(debts)
    sums = [0] * (1 << n)
    dp = [0] * (1 << n)
    for mask in range(1 << n):
        for j in range(n):
            bit = 1 << j
            if mask & bit == 0:
                nxt = mask | bit
                sums[nxt] = sums[mask] + debts[j]
                if sums[nxt] == 0:
                    dp[nxt] = max(dp[nxt], dp[mask] + 1)
                else:
                    dp[nxt] = max(dp[nxt], dp[mask])
    return n - dp[(1 << n) - 1]`,
      steps: [
        {
          title: "Zero-sum groups settle for free",
          body:
            "If k accounts sum to exactly 0, they can be settled among themselves with `k − 1` transfers - no outsider needed.\n\nSo split the debts into as many zero-sum groups as possible. If the best split has `g` groups, the answer is `n − g`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "array", label: "debts", values: [-5, 10, -5] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "goal", value: "maximize g" },
                { name: "answer", value: "n − g" },
              ],
            },
          ],
        },
        {
          title: "Enumerate all 2ⁿ masks",
          body:
            "Each mask is a subset of accounts. `sums[mask]` is the total debt inside it and `dp[mask]` the best number of zero-sum groups found there.\n\nStart with mask `000`: sum 0, dp 0.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sums (by mask)",
              values: ["0", "·", "·", "·", "·", "·", "·", "·"],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
            },
            {
              kind: "array",
              label: "dp (by mask)",
              values: ["0", "0", "0", "0", "0", "0", "0", "0"],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
            },
          ],
        },
        {
          title: "mask 000 + account 0",
          body:
            "Take mask `000` and add account 0 (debt −5): compute `0 + (−5) = −5` for `sums[001]`.\n\nNothing is decided yet - first the sum.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "sums[001] = sums[000] + debts[0]",
              left: "0",
              op: "+",
              right: "−5",
              result: "−5",
            },
          ],
        },
        {
          title: "Not zero → dp stays 0",
          body:
            "`−5 ≠ 0`, so mask `001` closes no group: `dp[001] = dp[000] = 0`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "sums (by mask)",
              values: ["0", "−5", "·", "·", "·", "·", "·", "·"],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "dp (by mask)",
              values: ["0", "0", "0", "0", "0", "0", "0", "0"],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
            },
          ],
        },
        {
          title: "mask 001 + account 1",
          body:
            "Now extend mask `001` (sum −5) with account 1 (debt 10): `−5 + 10 = 5`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "calc",
              label: "sums[011] = sums[001] + debts[1]",
              left: "−5",
              op: "+",
              right: "10",
              result: "5",
            },
          ],
        },
        {
          title: "Not zero → dp[011] = 0",
          body:
            "`5 ≠ 0`, so mask `011` also closes no group and copies `dp[001] = 0`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "sums (by mask)",
              values: ["0", "−5", "10", "5", "·", "·", "·", "·"],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 3: "active" },
            },
            {
              kind: "array",
              label: "dp (by mask)",
              values: ["0", "0", "0", "0", "0", "0", "0", "0"],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
            },
          ],
        },
        {
          title: "mask 011 + account 2",
          body:
            "Extend mask `011` (accounts 0 and 1, sum 5) with account 2 (debt −5): compute `5 + (−5) = 0`.\n\nThis mask now sums to zero - the first complete group.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "debts",
              values: [-5, 10, -5],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "calc",
              label: "sums[111] = sums[011] + debts[2]",
              left: "5",
              op: "+",
              right: "−5",
              result: "0",
            },
          ],
        },
        {
          title: "Zero → dp[111] = dp[011] + 1 = 1",
          body:
            "Because `sums[111] == 0`, this mask earns one group: `dp[111] = max(0, 0 + 1) = 1`.\n\nNo other split of three accounts can produce more than one zero-sum group.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "sums (by mask)",
              values: ["0", "−5", "10", "5", "−5", "−10", "5", "0"],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 7: "found" },
            },
            {
              kind: "array",
              label: "dp (by mask)",
              values: ["0", "0", "0", "0", "0", "0", "0", "1"],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 7: "found" },
            },
            { kind: "vars", items: [{ name: "groups g", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Other paths confirm g = 1",
          body:
            "Mask `101` (accounts 0 and 2) sums to `−10`; adding account 1 gives `−10 + 10 = 0`, so that path also fills a group and also yields `dp[111] = 1`.\n\nThe maximum stays 1.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "another path into 111",
              left: "−10",
              op: "+",
              right: "10",
              result: "0",
              verdict: "match",
              verdictText: "zero → dp[111] stays max(1, 1) = 1",
            },
            { kind: "vars", items: [{ name: "groups g", value: "1" }] },
          ],
        },
        {
          title: "Answer: n − g = 3 − 1 = 2",
          body:
            "Three accounts, one zero-sum group: `3 − 1 = 2` transfers. The DP proves no better split exists.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "O(n · 2ⁿ) time · O(2ⁿ) space" },
          ],
        },
      ],
    },
  ],
};
