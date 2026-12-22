import type { Lesson } from "../../lib/types";

export const distributeRepeatingIntegers: Lesson = {
  question: 1655,
  statement:
    "You are given an array of integers `nums` and an array `quantity`, where `quantity[i]` is how many integers customer `i` ordered. Each customer must receive exactly that many integers, all of them equal, and no integer may be shared between customers. Return `true` if every customer can be satisfied.",
  example: {
    input: "nums = [1,1,2,2], quantity = [2,2]",
    output: "true",
    explanation: "Customer 0 receives [1,1] and customer 1 receives [2,2].",
  },
  tags: ["Array", "Hash Table", "Dynamic Programming", "Backtracking", "Bitmask"],
  approaches: [
    {
      id: "backtracking-per-customer",
      name: "Backtracking per customer",
      tagline: "Serve customers one at a time, trying every value that still has enough copies, and undo a choice when it fails.",
      time: "O(d^m)",
      space: "O(m + d)",
      pseudocode: [
        "counts = Counter(nums)",
        "def assign(k):",
        "    if k == len(quantity):",
        "        return True",
        "    for value in counts:",
        "        if counts[value] >= quantity[k]:",
        "            counts[value] -= quantity[k]",
        "            if assign(k + 1):",
        "                return True",
        "            counts[value] += quantity[k]",
        "    return False",
        "return assign(0)",
      ],
      code: `from collections import Counter

def can_distribute(nums, quantity):
    counts = Counter(nums)

    def assign(k):
        if k == len(quantity):
            return True
        for value in counts:
            if counts[value] >= quantity[k]:
                counts[value] -= quantity[k]
                if assign(k + 1):
                    return True
                counts[value] += quantity[k]
        return False

    return assign(0)`,
      steps: [
        {
          title: "Count how many of each value",
          body:
            "Customers only care about **multiplicities**, not which number is which. Compress `nums` into a frequency map: value 1 appears twice, value 2 appears twice.\n\nFrom now on a \"pile\" is just a count - two piles of 2 are interchangeable.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 2, 2], caption: "two 1s and two 2s" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "m", value: "2 customers" }] },
          ],
        },
        {
          title: "Customer 0 needs 2",
          body:
            "`assign(0)` asks whether customer 0 and everyone after can be served. The order size is `quantity[0] = 2`.\n\nThe loop tries the piles in order; the first one is value 1 with 2 copies.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "quantity",
              values: [2, 2],
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2 copies vs 2 needed",
          body:
            "Before taking anything, compute the remainder: `2 - 2 = 0`. It is not negative, so value 1 can serve this customer exactly.\n\nThe decision comes after the arithmetic - only now do we commit.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "0 left → value 1 can serve customer 0",
            },
          ],
        },
        {
          title: "Take the 1s and recurse",
          body:
            "Hand both 1s to customer 0: `counts[1]` drops from 2 to 0, and `assign(1)` starts on the next customer.\n\nThe outer call cannot answer yet - it waits. If `assign(1)` failed, line 14 would put the copies back and the loop would try value 2.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "0", state: "active" },
                { key: "2", value: "2" },
              ],
            },
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "assign(1)", args: "serving customer 1", state: "active" },
                { name: "assign(0)", args: "waiting on assign(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Customer 1: value 1 is empty",
          body:
            "Now `k = 1` and `quantity[1] = 2`, but value 1 has 0 copies left: `0 - 2 = -2`.\n\nThe remainder is negative, so this pile is skipped and the loop moves to value 2. Nothing was taken, so nothing needs undoing.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "2", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "2",
              result: "−2",
              verdict: "too-small",
              verdictText: "negative → value 1 cannot serve customer 1",
            },
            {
              kind: "array",
              label: "quantity",
              values: [2, 2],
              pointers: [{ name: "k", index: 1 }],
            },
          ],
        },
        {
          title: "Value 2: 2 copies is enough",
          body:
            "The next pile has 2 copies: `2 - 2 = 0` again. Take both 2s and recurse with `assign(2)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "2", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "0 left → value 2 can serve customer 1",
            },
          ],
        },
        {
          title: "assign(2) hits the base case",
          body:
            "`k = 2` equals `len(quantity)`: every customer has been served, so the call returns `True`.\n\nThe success unwinds through every waiting frame - no undo happens on the winning path.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "assign(2)", args: "k == 2 → True", state: "returning" },
                { name: "assign(1)", args: "waiting", state: "waiting" },
                { name: "assign(0)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every customer got 2 equal integers, so the answer is `true`.\n\nThe search can revisit the same situation through different orders - and with up to 10 customers and 50 piles, `O(d^m)` is exactly what the next approaches attack.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "customer 0 → [1,1] · customer 1 → [2,2]",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-backtracking",
      name: "Sort + backtrack",
      tagline: "Sort piles and orders descending, skip interchangeable piles, and undo only failed branches.",
      time: "O(d^m) worst case",
      space: "O(m + d)",
      pseudocode: [
        "counts = sorted(Counter(nums).values(), reverse=True)",
        "quantity.sort(reverse=True)",
        "def dfs(k):",
        "    if k == len(quantity):",
        "        return True",
        "    prev = -1",
        "    for idx, c in enumerate(counts):",
        "        if c < quantity[k] or c == prev:",
        "            continue",
        "        prev = c",
        "        counts[idx] -= quantity[k]",
        "        if dfs(k + 1):",
        "            return True",
        "        counts[idx] += quantity[k]",
        "    return False",
        "return dfs(0)",
      ],
      code: `from collections import Counter

def can_distribute(nums, quantity):
    counts = sorted(Counter(nums).values(), reverse=True)
    quantity = sorted(quantity, reverse=True)

    def dfs(k):
        if k == len(quantity):
            return True
        prev = -1
        for idx, c in enumerate(counts):
            if c < quantity[k] or c == prev:
                continue
            prev = c
            counts[idx] -= quantity[k]
            if dfs(k + 1):
                return True
            counts[idx] += quantity[k]
        return False

    return dfs(0)`,
      steps: [
        {
          title: "Piles, biggest first",
          body:
            "Sort the frequency list in descending order. A customer with a large order can only be served by a large pile, so checking big piles first reaches an answer sooner.\n\nEqual piles stay adjacent, which makes duplicates easy to skip later.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "counts (sorted)",
              values: [2, 2],
              pointers: [{ name: "idx", index: 0 }],
            },
          ],
        },
        {
          title: "Orders, biggest first",
          body:
            "Sort `quantity` descending too. The hardest customer is served while the most options are still available - if even the biggest pile cannot satisfy them, nothing can.\n\nHere both orders are 2, so nothing changes.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "quantity (sorted)",
              values: [2, 2],
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "vars", items: [{ name: "prev", value: "−1" }] },
          ],
        },
        {
          title: "k = 0: pile 2 fits order 2",
          body:
            "`dfs(0)` walks the piles with `idx`. Pile 0 has 2 copies and the order needs 2: `2 - 2 = 0` is non-negative, and 2 differs from `prev = -1`, so this pile is worth a try.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [2, 2],
              states: { 0: "active" },
              pointers: [{ name: "idx", index: 0 }],
            },
            {
              kind: "array",
              label: "quantity",
              values: [2, 2],
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "non-negative → try pile 0",
            },
          ],
        },
        {
          title: "Take it and recurse",
          body:
            "Remember this pile size as `prev`, subtract the order, and recurse: `counts = [0, 2]`, `dfs(1)`.\n\nThe stack of calls grows one level deeper.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "array", label: "counts", values: [0, 2], states: { 0: "active", 1: "visited" } },
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "dfs(1)", args: "order 2", state: "active" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "k = 1: pile 0 is too small",
          body:
            "Inside `dfs(1)` the first pile is now 0, and the order is still 2: `0 - 2 = -2`.\n\nSkip it with `continue`.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "continue, not break",
            text: "counts = [0, 2] is no longer sorted - the parent's subtraction broke the order - so a too-small pile at index 0 says nothing about index 1.",
          },
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [0, 2],
              states: { 0: "muted" },
              pointers: [{ name: "idx", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "2",
              result: "−2",
              verdict: "too-small",
              verdictText: "skip pile 0",
            },
          ],
        },
        {
          title: "k = 1: pile 1 works",
          body:
            "Index 1 has 2 copies: `2 - 2 = 0`. Its size differs from `prev` (which is −1 in this call), so we take it and recurse.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [0, 2],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "idx", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "non-negative → try pile 1",
            },
          ],
        },
        {
          title: "k = 2: all orders served",
          body:
            "`dfs(2)` sees `k == len(quantity)` and returns `True` immediately.\n\nOn the way back every frame returns `True` as well - a successful branch is never undone.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "dfs(2)", args: "k == 2 → True", state: "returning" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "array", label: "counts", values: [0, 0] },
          ],
        },
        {
          title: "Return True",
          body:
            "Still exponential in the worst case, but sorting, duplicate skipping and trying big piles first remove almost every branch on real inputs.\n\nThe bitmask DP goes further: it never revisits the same subset of customers twice.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "sorted piles · pruned search" }],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "Track which subsets of customers can be served, pile by pile, and complete them mask by mask.",
      time: "O(n + m·2^m + d·3^m)",
      space: "O(2^m)",
      pseudocode: [
        "counts = list(Counter(nums).values())",
        "m = len(quantity)",
        "full = (1 << m) - 1",
        "need[mask] = sum of quantity[i] for i in mask",
        "reachable = [False] * (full + 1)",
        "reachable[0] = True",
        "for cnt in counts:",
        "    nxt = reachable[:]          # this value may serve nobody",
        "    for mask in range(1, full + 1):",
        "        for every submask sub of mask:",
        "            if need[sub] <= cnt and reachable[mask ^ sub]:",
        "                nxt[mask] = True",
        "    reachable = nxt",
        "return reachable[full]",
      ],
      code: `from collections import Counter

def can_distribute(nums, quantity):
    counts = list(Counter(nums).values())
    m = len(quantity)
    full = (1 << m) - 1

    need = [0] * (full + 1)
    for mask in range(1, full + 1):
        low = mask & -mask
        i = low.bit_length() - 1
        need[mask] = need[mask ^ low] + quantity[i]

    reachable = [False] * (full + 1)
    reachable[0] = True
    for cnt in counts:
        nxt = reachable[:]
        for mask in range(1, full + 1):
            sub = mask
            while sub:
                if need[sub] <= cnt and reachable[mask ^ sub]:
                    nxt[mask] = True
                    break
                sub = (sub - 1) & mask
        reachable = nxt
    return reachable[full]`,
      steps: [
        {
          title: "One bit per customer",
          body:
            "With `m` customers there are `2^m` subsets, encoded as bitmasks: bit `i` is 1 when customer `i` is included. Here `m = 2`, so the masks are 00, 01, 10 and 11.\n\n`reachable[mask]` will mean: the piles processed so far can serve exactly the customers in `mask`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "quantity",
              values: [2, 2],
              indexLabels: ["bit 0", "bit 1"],
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "full", value: "11₂ = 3" },
                { name: "masks", value: "4" },
              ],
            },
          ],
        },
        {
          title: "What each subset needs",
          body:
            "`need[mask]` is the total number of integers the customers in `mask` ordered. It is built from one bit of the mask plus the rest: `need[11] = need[10] + quantity[0]`.\n\nOnly `2^m` subsets exist, so this table is cheap.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "00", value: "0" },
                { key: "01", value: "2" },
                { key: "10", value: "2" },
                { key: "11", value: "4" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdictText: "need[11] = quantity[0] + quantity[1]",
            },
          ],
        },
        {
          title: "Before any pile: only mask 0",
          body:
            "`reachable[0] = True` - with no piles used, only the empty set of customers is served. Every other mask is unreachable for now.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "reachable",
              values: ["T", "F", "F", "F"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Pile of 2 serves customer 0",
          body:
            "Take the first pile, `cnt = 2`, and copy the old row: a value may always serve nobody. For `mask = 01`, the submask `sub = 01` needs 2 ≤ 2, and `reachable[00]` is true - so `nxt[01] = True`.\n\nThe same argument gives `nxt[10] = True`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "nxt",
              values: ["T", "T", "T", "F"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "2",
              result: "true",
              verdict: "match",
              verdictText: "need[01] fits in a pile of 2",
            },
          ],
        },
        {
          title: "Mask 11 asks for 4",
          body:
            "For `mask = 11` both customers are in the subset and `need[11] = 4`. This pile has only 2 copies, so `sub = 11` is impossible: `4 > 2`.\n\nThe other submasks (`10`, `01`) fit, but they would need `reachable[01]` or `reachable[10]` to be true - and the old row had only mask 0. So `nxt[11]` stays false.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "2",
              result: "true",
              verdict: "too-big",
              verdictText: "need[11] = 4 exceeds this pile",
            },
            {
              kind: "hash",
              label: "submasks of 11",
              entries: [
                { key: "sub 11 · need 4", value: "4 > 2 → no", state: "muted" },
                { key: "sub 10 · need 2", value: "reachable[01] = F", state: "muted" },
                { key: "sub 01 · need 2", value: "reachable[10] = F", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Second pile completes mask 11",
          body:
            "After the first pile `reachable = [T, T, T, F]`. With the next pile of 2 copies, `mask = 11` tries `sub = 10`: `need[10] = 2 ≤ 2` and `reachable[11 ^ 10] = reachable[01] = T`.\n\nSo `nxt[11] = True` - customer 1 takes this pile, customer 0 keeps the earlier one.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "reachable",
              values: ["T", "T", "T", "T"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 3: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "2",
              result: "true",
              verdict: "match",
              verdictText: "need[10] fits · mask 01 already reachable",
            },
          ],
        },
        {
          title: "No piles left: return reachable[11]",
          body:
            "Every pile has been offered, and mask `11` - both customers - is reachable, so the answer is `true`.\n\nEach pile updates `2^m` subset states, and enumerating submasks adds up to `3^m` work per pile: polynomial in the number of piles, exponential only in `m ≤ 10`.",
          pseudoLine: 14,
          codeLine: 26,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "reachable[11] · O(n + m·2^m + d·3^m)",
            },
          ],
        },
      ],
    },
  ],
};
