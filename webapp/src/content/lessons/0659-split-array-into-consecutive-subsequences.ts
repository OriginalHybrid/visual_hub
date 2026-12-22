import type { Lesson } from "../../lib/types";

export const splitArrayIntoConsecutiveSubsequences: Lesson = {
  question: 659,
  statement:
    "You are given an integer array `nums` sorted in non-decreasing order. Return `true` if you can split it into one or more subsequences such that every subsequence is a run of consecutive integers and has length at least 3.",
  example: {
    input: "nums = [1,2,3,3,4,5]",
    output: "true",
    explanation: "Split into [1,2,3] and [3,4,5] - two consecutive runs, both at least length 3.",
  },
  tags: ["Array", "Hash Table", "Greedy", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Try every way of extending a chain before starting a new one.",
      time: "Exponential",
      space: "O(n)",
      pseudocode: [
        "chains = []                    # each chain is [start, end]",
        "def assign(i):",
        "    if i == len(nums):",
        "        return all(end - start + 1 >= 3 for start, end in chains)",
        "    x = nums[i]",
        "    for c in chains:",
        "        if c[1] == x - 1:       # x continues this chain",
        "            c[1] = x",
        "            if assign(i + 1): return True",
        "            c[1] = x - 1       # undo",
        "    chains.append([x, x])      # or start a new chain",
        "    ok = assign(i + 1)",
        "    chains.pop()",
        "    return ok",
        "return assign(0)",
      ],
      code: `def is_possible(nums):
    chains = []                        # each chain is [start, end]

    def assign(i):
        if i == len(nums):
            return all(end - start >= 2 for start, end in chains)
        x = nums[i]
        for c in chains:
            if c[1] == x - 1:           # x continues this chain
                c[1] = x
                if assign(i + 1):
                    return True
                c[1] = x - 1           # undo
        chains.append([x, x])          # or start a new chain
        ok = assign(i + 1)
        chains.pop()
        return ok

    return assign(0)`,
      steps: [
        {
          title: "Every number must join a chain",
          body:
            "`nums` is sorted, so a subsequence is simply a chain of consecutive values: the current number `x` can extend any chain that ends at `x - 1`, or it can start a new chain.\n\nThe brute force tries **every** choice recursively. `chains` stores each chain as `[start, end]` and `i` is the next number to place.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "sorted input - chains only grow rightward",
            },
            { kind: "hash", label: "chains", entries: [], emptyHint: "no chains yet" },
          ],
        },
        {
          title: "x = 1 starts a chain",
          body:
            "No chain ends at `0`, so 1 has nothing to continue: create `[1, 1]` - start and end are both 1.\n\nThen recurse on `i = 1`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "chains", entries: [{ key: "chain 1", value: "1 → 1 · len 1", state: "new" }] },
          ],
        },
        {
          title: "x = 2 extends chain 1",
          body:
            "Compute the predecessor first: `2 - 1 = 1`. Chain 1 ends at 1, so it is a valid continuation - extend it to `[1, 2]` and recurse.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "chain 1 ends at 1 → extend",
            },
            { kind: "hash", label: "chains", entries: [{ key: "chain 1", value: "1 → 2 · len 2", state: "found" }] },
          ],
        },
        {
          title: "x = 3 extends again",
          body:
            "`3 - 1 = 2` and the chain now ends at 2, so `[1, 2]` becomes `[1, 2, 3]` - length 3 already, but the chain stays open in case a 4 still needs it.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "chain ends at 2 → extend",
            },
            { kind: "hash", label: "chains", entries: [{ key: "chain 1", value: "1 → 3 · len 3", state: "found" }] },
          ],
        },
        {
          title: "The second 3 starts fresh",
          body:
            "The next number is 3 again. This time `3 - 1 = 2`, but chain 1 ends at 3 - nothing ends at 2 - so this copy starts its own chain `[3, 3]`.\n\nNow there are two chains: `[1, 3]` and `[3, 3]`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "hash",
              label: "chains",
              entries: [
                { key: "chain 1", value: "1 → 3 · len 3" },
                { key: "chain 2", value: "3 → 3 · len 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Two chains end at 3",
          body:
            "`4 - 1 = 3` - and both chains end at 3, so there are two branches. Try chain 1 first: `[1, 3]` becomes `[1, 4]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "match", verdictText: "both chains end at 3" },
            {
              kind: "hash",
              label: "chains",
              entries: [
                { key: "chain 1", value: "1 → 4 · len 4", state: "found" },
                { key: "chain 2", value: "3 → 3 · len 1" },
              ],
            },
          ],
        },
        {
          title: "x = 5 extends chain 1",
          body:
            "`5 - 1 = 4` matches chain 1, so it grows to `[1, 5]`. All six numbers are placed - the recursion reaches the base case.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdict: "match", verdictText: "chain 1 ends at 4 → extend" },
            {
              kind: "hash",
              label: "chains",
              entries: [
                { key: "chain 1", value: "1 → 5 · len 5", state: "found" },
                { key: "chain 2", value: "3 → 3 · len 1" },
              ],
            },
          ],
        },
        {
          title: "Dead end: chain 2 is short",
          body:
            "The base case requires every chain to have length at least 3: `[1, 5]` passes with length 5, but `[3, 3]` has length 1.\n\nSo this branch returns `False` - and every other choice for 5 fails the same way.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "chains",
              entries: [
                { key: "chain 1", value: "1 → 5 · len 5" },
                { key: "chain 2", value: "3 → 3 · len 1", state: "muted" },
              ],
            },
            { kind: "vars", label: "base case", items: [{ name: "all chains ≥ 3", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Backtrack: undo the extension",
          body:
            "The failed calls unwind, each undoing its `c[1] = x`: the extension at 5 is reverted and then the one at 4, so chain 1 returns to `[1, 3]`. Then the `for` loop moves to the next chain that ends at 3 - chain 2.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "chains",
              entries: [
                { key: "chain 1", value: "1 → 3 · len 3", state: "active" },
                { key: "chain 2", value: "3 → 3 · len 1" },
              ],
            },
          ],
        },
        {
          title: "Same 4, other chain",
          body:
            "Now `[3, 3]` is extended instead: `[3, 4]`. Chain 1 is left untouched at length 3 - exactly the outcome the first branch could not produce.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "match", verdictText: "chain 2 ends at 3 → extend" },
            {
              kind: "hash",
              label: "chains",
              entries: [
                { key: "chain 1", value: "1 → 3 · len 3" },
                { key: "chain 2", value: "3 → 4 · len 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 5 completes chain 2",
          body:
            "`5 - 1 = 4` matches chain 2, giving `[3, 5]`. Both chains now have length 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdict: "match", verdictText: "chain 2 ends at 4 → extend" },
            {
              kind: "hash",
              label: "chains",
              entries: [
                { key: "chain 1", value: "1 → 3 · len 3" },
                { key: "chain 2", value: "3 → 5 · len 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Both chains pass → true",
          body:
            "The base case checks `[1, 3]` and `[3, 5]`: both lengths are 3, so the recursion returns `True` all the way up.\n\nBacktracking is correct but exponential - the greedy approaches avoid the branching entirely.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "chains",
              entries: [
                { key: "chain 1", value: "1 → 3 · len 3", state: "found" },
                { key: "chain 2", value: "3 → 5 · len 3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "[1,2,3] and [3,4,5]" },
          ],
        },
      ],
    },
    {
      id: "greedy-heap",
      name: "Greedy + min-heap",
      tagline: "Always extend the shortest chain ending just before the current number, so no short chain gets stranded.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "tails = {}                     # value -> min-heap of chain lengths ending there",
        "for x in nums:",
        "    if tails.get(x - 1):       # some chain ends at x - 1",
        "        length = heappop(tails[x - 1]) + 1",
        "    else:",
        "        length = 1             # start a new chain",
        "    heappush(tails.setdefault(x, []), length)",
        "return all(L >= 3 for heap in tails.values() for L in heap)",
      ],
      code: `import heapq

def is_possible(nums):
    tails = {}                  # value -> min-heap of chain lengths ending there
    for x in nums:
        if tails.get(x - 1):    # some chain ends at x - 1
            length = heapq.heappop(tails[x - 1]) + 1
        else:
            length = 1          # start a new chain
        heapq.heappush(tails.setdefault(x, []), length)
    return all(L >= 3 for heap in tails.values() for L in heap)`,
      steps: [
        {
          title: "Store chains by their lengths",
          body:
            "Instead of remembering every chain, `tails` maps an ending value to a **min-heap** of the lengths of chains ending there.\n\nWhy a heap? The shortest chain is the most urgent one: a chain of length 1 or 2 that stops growing is dead, while a long chain can always stop safely.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "tails", entries: [], emptyHint: "no chains yet" },
          ],
        },
        {
          title: "x = 1: nothing ends at 0",
          body:
            "Compute the predecessor: `1 - 1 = 0`. `tails[0]` is empty, so 1 starts a new chain of length 1, pushed at value 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "hash", label: "tails", entries: [{ key: "1", value: "[1]", state: "new" }] },
          ],
        },
        {
          title: "x = 2 extends the chain",
          body:
            "`2 - 1 = 1` and `tails[1] = [1]`. Pop the shortest length (1), add 1 → length 2, and push it at value 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "tails",
              entries: [
                { key: "1", value: "[]", state: "muted" },
                { key: "2", value: "[2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 3 completes a chain",
          body:
            "`3 - 1 = 2`, pop 2 → length 3 at value 3. This chain `[1, 2, 3]` is already valid, but the heap keeps it in case a 4 needs it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "hash",
              label: "tails",
              entries: [
                { key: "2", value: "[]", state: "muted" },
                { key: "3", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The second 3 starts over",
          body:
            "`3 - 1 = 2`, but `tails[2]` is empty now - the only chain ends at 3. So this 3 starts a new chain and `tails[3]` becomes `[1, 3]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "hash", label: "tails", entries: [{ key: "3", value: "[1, 3]", state: "new" }] },
          ],
        },
        {
          title: "x = 4: always the shortest",
          body:
            "`4 - 1 = 3` and `tails[3] = [1, 3]`. The heap hands back the **smallest** length, 1, so the length-1 chain `[3]` becomes `[3, 4]`.\n\nHad we extended the length-3 chain instead, `[3]` would be stuck at length 1 forever.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "hash",
              label: "tails",
              entries: [
                { key: "3", value: "[3]", state: "muted" },
                { key: "4", value: "[2]", state: "new" },
              ],
            },
            { kind: "vars", label: "pop from tails[3]", items: [{ name: "heap", value: "[1, 3]" }, { name: "min", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 5 finishes the job",
          body:
            "`5 - 1 = 4`, pop 2 → length 3 at value 5. Every chain now has length at least 3.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 4, 5],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "x", index: 5 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "hash",
              label: "tails",
              entries: [
                { key: "4", value: "[]", state: "muted" },
                { key: "5", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All lengths ≥ 3 → true",
          body:
            "Scan every heap: `tails[3] = [3]` and `tails[5] = [3]` - both at least 3, so the split exists: `[1, 2, 3]` and `[3, 4, 5]`.\n\nEach number does one heap pop and push: O(n log n) time, O(n) space.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "tails",
              entries: [
                { key: "3", value: "[3]" },
                { key: "5", value: "[3]" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "[1,2,3] and [3,4,5] · O(n log n)" },
          ],
        },
      ],
    },
    {
      id: "count-by-length",
      name: "Count chains by length",
      tagline: "Only how many chains of length 1, 2 and 3+ end at the previous value matters - no chains stored at all.",
      time: "O(n)",
      space: "O(1) counters (+ frequencies)",
      pseudocode: [
        "count = Counter(nums)",
        "prev, c1, c2, c3 = -inf, 0, 0, 0   # chains of length 1, 2, 3+ ending at prev",
        "for x, c in count.items():        # nums is sorted, so x is sorted",
        "    if x != prev + 1:           # gap: no chain can cross it",
        "        if c1 or c2: return False",
        "        c1, c2, c3 = c, 0, 0",
        "    else:",
        "        if c < c1 + c2: return False   # every short chain needs one x",
        "        c1, c2, c3 = max(0, c-(c1+c2+c3)), c1, c2 + min(c3, c-(c1+c2))",
        "    prev = x",
        "return c1 == 0 and c2 == 0",
      ],
      code: `from collections import Counter

def is_possible(nums):
    count = Counter(nums)
    prev, c1, c2, c3 = float("-inf"), 0, 0, 0
    for x, c in count.items():
        if x != prev + 1:
            if c1 or c2:
                return False
            c1, c2, c3 = c, 0, 0
        else:
            if c < c1 + c2:
                return False
            c1, c2, c3 = (max(0, c - (c1 + c2 + c3)),
                          c1,
                          c2 + min(c3, c - (c1 + c2)))
        prev = x
    return c1 == 0 and c2 == 0`,
      steps: [
        {
          title: "Only three counters matter",
          body:
            "At any moment, the open chains ending at the current value come in three flavours: length 1, length 2, and length 3 or more.\n\n`c1`, `c2`, `c3` count them. Chains of length 1 or 2 **must** be extended by the next value - chains of length 3+ are already safe.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "−∞" },
                { name: "c1", value: "0" },
                { name: "c2", value: "0" },
                { name: "c3", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: a gap before it",
          body:
            "`prev = -∞`, so `x != prev + 1` holds - nothing precedes 1 and no chain can cross into it. No short chains exist yet, so nothing is stranded, and `c1 = count[1] = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1", state: "active" }, { key: "2", value: "1" }, { key: "3", value: "2" }, { key: "4", value: "1" }, { key: "5", value: "1" }] },
            { kind: "vars", items: [{ name: "prev", value: "1" }, { name: "c1", value: "1", state: "new" }, { name: "c2", value: "0" }, { name: "c3", value: "0" }] },
          ],
        },
        {
          title: "x = 2: one short chain",
          body:
            "`1 + 1 = 2` equals x, so chains continue. Every length-1 and length-2 chain needs one copy of 2: `c1 + c2 = 1 + 0 = 1`, and we have `c = 1` - just enough.\n\nUpdate with the old values: `c1' = max(0, 1 - 1) = 0`, `c2' = c1 = 1`, `c3' = 0 + min(0, 0) = 0`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "equals x = 2 → consecutive" },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1", state: "muted" }, { key: "2", value: "1", state: "active" }, { key: "3", value: "2" }, { key: "4", value: "1" }, { key: "5", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "c1 + c2 (must extend)", value: "1" },
                { name: "c1 →", value: "0", state: "new" },
                { name: "c2 →", value: "1", state: "new" },
                { name: "c3 →", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 3: two copies",
          body:
            "`2 + 1 = 3` - consecutive again. Short chains needing 3: `c1 + c2 = 0 + 1 = 1`; we have `c = 2`, so one copy is left over.\n\n`c1' = 2 - (0 + 1 + 0) = 1` starts a new chain `[3]`, `c2' = 0`, and `c3' = 1 + min(0, 1) = 1`: the chain `[1, 2, 3]` is complete.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "equals x = 3 → consecutive" },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1", state: "muted" }, { key: "2", value: "1", state: "muted" }, { key: "3", value: "2", state: "active" }, { key: "4", value: "1" }, { key: "5", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "c", value: "2" },
                { name: "c1 + c2 (must extend)", value: "1" },
                { name: "c1 →", value: "1", state: "new" },
                { name: "c2 →", value: "0", state: "new" },
                { name: "c3 →", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 4: just enough",
          body:
            "`3 + 1 = 4`. Short chains: `c1 + c2 = 1 + 0 = 1`, and `c = 1` - exactly one 4, so it must extend the length-1 chain `[3]` into `[3, 4]`.\n\n`c1' = max(0, 1 - 2) = 0`, `c2' = 1`, `c3' = 0 + min(1, 0) = 0`: the finished `[1, 2, 3]` is no longer tracked.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "equals x = 4 → consecutive" },
            { kind: "hash", label: "count", entries: [{ key: "3", value: "2", state: "muted" }, { key: "4", value: "1", state: "active" }, { key: "5", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "c1 + c2 (must extend)", value: "1" },
                { name: "c1 →", value: "0", state: "new" },
                { name: "c2 →", value: "1", state: "new" },
                { name: "c3 →", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 5: close the last chain",
          body:
            "`4 + 1 = 5`. Short chains: `0 + 1 = 1 ≤ c = 1`. Update: `c1' = 0`, `c2' = 0`, `c3' = 1 + min(0, 0) = 1` - `[3, 4, 5]` is complete.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "equals x = 5 → consecutive" },
            { kind: "hash", label: "count", entries: [{ key: "4", value: "1", state: "muted" }, { key: "5", value: "1", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "c1 + c2 (must extend)", value: "1" },
                { name: "c1 →", value: "0", state: "new" },
                { name: "c2 →", value: "0", state: "new" },
                { name: "c3 →", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "No short chains remain → true",
          body:
            "The final test is `c1 == 0 and c2 == 0`: every chain either reached length 3 or was already longer.\n\nOne pass over the frequencies: O(n) time.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "c1", value: "0", state: "found" },
                { name: "c2", value: "0", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time" },
          ],
        },
        {
          title: "The trap: [1,2,3,4,4,5]",
          body:
            "Replay the same logic on `[1,2,3,4,4,5]`. After 5, `c2 = 1`: one chain is still length 2 - it became `[4, 5]` while another chain finished `[1, 2, 3, 4]`.\n\nA length-2 chain can never grow again (6 is missing), so the final test fails.",
          pseudoLine: 11,
          codeLine: 18,
          note: {
            kind: "warn",
            title: "The tuple order matters",
            text: "Python evaluates the right-hand side of the tuple assignment with the OLD values first. c2 uses the old c1, c3 uses the old c2 and c3 - never the ones being assigned.",
          },
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "0" },
                { name: "c2", value: "1", state: "found" },
                { name: "c2 == 0?", value: "no → False", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "false", sub: "[4,5] is too short" },
          ],
        },
      ],
    },
  ],
};
