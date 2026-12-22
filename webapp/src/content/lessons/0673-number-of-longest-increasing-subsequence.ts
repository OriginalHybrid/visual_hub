import type { Lesson } from "../../lib/types";

export const numberOfLIS: Lesson = {
  question: 673,
  statement:
    "Given an integer array `nums`, return the number of longest increasing subsequences. Subsequences are counted by index choices, so equal values at different positions form different subsequences.",
  example: {
    input: "nums = [1,3,5,4,7]",
    output: "2",
    explanation: "The longest increasing subsequences have length 4: [1,3,5,7] and [1,3,4,7].",
  },
  tags: ["Array", "Dynamic Programming", "Binary Indexed Tree"],
  approaches: [
    {
      id: "enumerate-every-subsequence",
      name: "Enumerate every subsequence",
      tagline: "Walk the take/skip tree, score every leaf, keep the longest ones.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "best_len, best_count = 0, 0",
        "dfs(i, last, length):",
        "    if i == n: update best_len / best_count; return",
        "    if nums[i] > last:",
        "        dfs(i+1, nums[i], length+1)     # take",
        "    dfs(i+1, last, length)              # skip",
        "dfs(0, -inf, 0)",
        "return best_count",
      ],
      code: `def find_number_of_lis(nums):
    best_len, best_count = 0, 0
    def dfs(i, last, length):
        nonlocal best_len, best_count
        if i == len(nums):
            if length > best_len:
                best_len, best_count = length, 1
            elif length == best_len:
                best_count += 1
            return
        if nums[i] > last:
            dfs(i + 1, nums[i], length + 1)
        dfs(i + 1, last, length)
    dfs(0, float('-inf'), 0)
    return best_count`,
      steps: [
        {
          title: "A decision tree over 5 indexes",
          body:
            "Every subsequence is a choice per index: **take** it or **skip** it - that is 2⁵ = 32 leaves for this array. `dfs(i, last, length)` walks that tree: `i` is the current index, `last` the last taken value, `length` how many were taken.\n\nAt every leaf we compare `length` with the best seen so far.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7] },
            {
              kind: "frames",
              label: "dfs call stack",
              frames: [{ name: "dfs(0, −∞, 0)", args: "i = 0 · last = −∞ · length = 0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "best_len", value: "0" },
                { name: "best_count", value: "0" },
                { name: "leaves", value: "2⁵ = 32" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 > −∞ → take",
          body:
            "First compute the guard for `nums[0] = 1`: `1 > −∞` is trivially True, so taking it is legal.\n\nThe take branch is pushed - length becomes 1 and `last` becomes 1.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 0: "active" } },
            { kind: "calc", left: "1", op: ">", right: "−∞", result: "True", verdict: "match", verdictText: "taking 1 is always legal" },
            {
              kind: "frames",
              label: "dfs call stack",
              frames: [
                { name: "dfs(1, 1, 1)", args: "took 1", state: "active" },
                { name: "dfs(0, −∞, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 1, 2: take 3 and 5",
          body:
            "`3 > 1` and `5 > 3` both hold, so the dive keeps extending: [1, 3, 5] with length 3.\n\nNothing has been compared to the best yet - leaves are only scored when `i` runs off the end.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True", verdict: "match", verdictText: "extend to length 3" },
            {
              kind: "frames",
              label: "dfs call stack",
              frames: [
                { name: "dfs(3, 5, 3)", args: "i = 3 · last = 5 · length = 3", state: "active" },
                { name: "dfs(2, 3, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, −∞, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 4 > 5 is False → skip",
          body:
            "Now `nums[3] = 4` against `last = 5`: the guard computes `4 > 5`, which is False. Taking is illegal - a subsequence must increase strictly.\n\nSo the only move is the skip branch: continue with the same `last` and `length`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 2: "visited", 3: "compare" } },
            { kind: "calc", left: "4", op: ">", right: "5", result: "False", verdict: "too-small", verdictText: "4 cannot extend 5" },
            {
              kind: "frames",
              label: "dfs call stack",
              frames: [
                { name: "dfs(4, 5, 3)", args: "skipped 4", state: "active" },
                { name: "dfs(3, 5, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 7 > 5 → take → leaf",
          body:
            "`7 > 5` is True, so 7 is taken: `dfs(5, 7, 4)`. Index 5 is past the end, so this is a leaf with a run of length 4 - the subsequence [1, 3, 5, 7].\n\nNow the leaf logic runs.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 2: "visited", 3: "out", 4: "active" } },
            { kind: "calc", left: "7", op: ">", right: "5", result: "True", verdict: "match", verdictText: "take 7 → length 4" },
            {
              kind: "frames",
              label: "dfs call stack",
              frames: [
                { name: "dfs(5, 7, 4)", args: "i = 5 = n → leaf", state: "active" },
                { name: "dfs(4, 5, 3)", args: "waiting", state: "waiting" },
                { name: "dfs(3, 5, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf: 4 > 0 → new record",
          body:
            "At the leaf, compare `length = 4` with `best_len = 0`: `4 > 0` is True, so this is a new record - `best_len = 4` and the counter resets to 1.\n\nHad it been equal, we would add to the counter instead.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: ">", right: "0", result: "True", verdict: "match", verdictText: "new longest run" },
            {
              kind: "vars",
              items: [
                { name: "best_len", value: "4", state: "found" },
                { name: "best_count", value: "1", state: "found" },
              ],
            },
            { kind: "array", label: "witness", values: [1, 3, 5, 7], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Backtrack: take 4, then 7",
          body:
            "After the leaf the search unwinds. The frame at `i = 3` (with `last = 5`) is done; back at `i = 2` the **skip** branch runs: `dfs(3, last=3, length=2)`.\n\nThere `4 > 3` is True → take → then `7 > 4` is True → another length-4 leaf: [1, 3, 4, 7].",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 1: "visited", 3: "active", 4: "compare" } },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdictText: "take 4 after 3" },
            { kind: "calc", left: "7", op: ">", right: "4", result: "True", verdict: "match", verdictText: "another length-4 leaf" },
            {
              kind: "frames",
              label: "dfs call stack",
              frames: [
                { name: "dfs(5, 7, 4)", args: "leaf", state: "active" },
                { name: "dfs(4, 4, 3)", args: "waiting", state: "waiting" },
                { name: "dfs(3, 3, 2)", args: "skip branch of i = 2", state: "waiting" },
                { name: "dfs(2, 3, 2)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Tie: 4 == 4 → count = 2",
          body:
            "At this leaf `length = 4` is not greater than `best_len = 4`, but it is equal: `4 == 4` is True → `best_count += 1` becomes 2.\n\nEvery remaining leaf is shorter (the best other chains have length 3, e.g. [3, 5, 7]), so the count is final.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "tie → add to the counter" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "best_len", value: "4" },
                { name: "best_count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best_count = 2",
          body:
            "The two longest subsequences are [1, 3, 5, 7] and [1, 3, 4, 7] - both length 4, and nothing longer exists.\n\nBrute force is exponential: every index doubles the tree, 2ⁿ leaves.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "[1,3,5,7] and [1,3,4,7]" },
          ],
        },
      ],
    },
    {
      id: "length-and-count-dp",
      name: "Length + count DP",
      tagline: "For each index store the best chain length and how many chains reach it - extend and merge.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "length = [1]*n; count = [1]*n",
        "for i in range(n):",
        "    for j in range(i):",
        "        if nums[j] < nums[i]:",
        "            cand = length[j] + 1",
        "            if cand > length[i]:",
        "                length[i] = cand; count[i] = count[j]",
        "            elif cand == length[i]:",
        "                count[i] += count[j]",
        "best = max(length)",
        "return sum(count[i] for length[i] == best)",
      ],
      code: `def find_number_of_lis(nums):
    n = len(nums)
    length = [1] * n
    count = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                cand = length[j] + 1
                if cand > length[i]:
                    length[i] = cand
                    count[i] = count[j]
                elif cand == length[i]:
                    count[i] += count[j]
    best = max(length)
    return sum(count[i] for i in range(n) if length[i] == best)`,
      steps: [
        {
          title: "length[i] and count[i]",
          body:
            "For every index keep two numbers: `length[i]` - the longest increasing chain **ending** at `nums[i]`, and `count[i]` - how many chains achieve it.\n\nEvery element alone is a chain of length 1, so both arrays start as all ones.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7] },
            { kind: "array", label: "length", values: [1, 1, 1, 1, 1], caption: "length[i] = longest chain ending at i" },
            { kind: "array", label: "count", values: [1, 1, 1, 1, 1], caption: "count[i] = how many chains reach length[i]" },
          ],
        },
        {
          title: "i = 1, j = 0: 1 < 3 → cand 2",
          body:
            "Look at `i = 1` (value 3) and its only predecessor `j = 0` (value 1). The guard `1 < 3` passes, so the candidate is `length[0] + 1 = 1 + 1 = 2`.\n\nOnly now compare: `2 > length[1] = 1` → the chain is longer, so `length[1] = 2` and `count[1] = count[0] = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "cand", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "length[1] = 2, count[1] = 1" },
            { kind: "array", label: "length", values: [1, 2, 1, 1, 1], states: { 1: "found" } },
            { kind: "array", label: "count", values: [1, 1, 1, 1, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2: 5 extends 3 → length 3",
          body:
            "`i = 2` (value 5) first checks `j = 0`: `1 < 5` → cand 2 > 1 → `length[2] = 2`. Then `j = 1`: `3 < 5` passes and `length[1] + 1 = 2 + 1 = 3` beats 2, so `length[2] = 3` and `count[2] = count[1] = 1`.\n\nThe best chain ending at 5 is [1, 3, 5].",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "cand", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "match", verdictText: "beats the earlier length 2" },
            { kind: "array", label: "length", values: [1, 2, 3, 1, 1], states: { 2: "found" } },
            { kind: "array", label: "count", values: [1, 1, 1, 1, 1] },
          ],
        },
        {
          title: "i = 3: 4 extends 3, rejects 5",
          body:
            "`i = 3` (value 4). `j = 0` already set `length[3] = 2`; now `j = 1`: `3 < 4` passes → `2 + 1 = 3 > 2` → `length[3] = 3`, `count[3] = 1`. Next `j = 2`: `5 < 4` is False - no candidate is computed at all.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 1: "compare", 2: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "cand", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "3", op: ">", right: "1", result: "True", verdict: "match", verdictText: "length[3] = 3" },
            { kind: "calc", left: "5", op: "<", right: "4", result: "False", verdict: "too-big", verdictText: "j = 2 cannot extend" },
            { kind: "array", label: "length", values: [1, 2, 3, 3, 1], states: { 3: "found" } },
          ],
        },
        {
          title: "i = 4: 7 extends 5 → length 4",
          body:
            "`i = 4` (value 7). After `j = 0` and `j = 1` set `length[4]` to 2 then 3, `j = 2` gives `length[2] + 1 = 3 + 1 = 4`, which beats 3 - so `length[4] = 4`, `count[4] = count[2] = 1`.\n\nOne chain reaches length 4 so far: [1, 3, 5, 7].",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 2: "compare", 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "cand", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdict: "match", verdictText: "length[4] = 4" },
            { kind: "array", label: "length", values: [1, 2, 3, 3, 4], states: { 4: "found" } },
            { kind: "array", label: "count", values: [1, 1, 1, 1, 1] },
          ],
        },
        {
          title: "i = 4, j = 3: 4 < 7 → cand also 4",
          body:
            "The next predecessor `j = 3` (value 4) also passes `4 < 7`, and `length[3] + 1 = 3 + 1 = 4`.\n\nBut this candidate is **not greater** than `length[4] = 4`: `4 > 4` is False. No length update - the tie is a separate case.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 3: "compare", 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "cand", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", left: "4", op: ">", right: "4", result: "False", verdictText: "not longer - but equal" },
            { kind: "array", label: "length", values: [1, 2, 3, 3, 4] },
            { kind: "array", label: "count", values: [1, 1, 1, 1, 1] },
          ],
        },
        {
          title: "Tie: 4 == 4 → add the counts",
          body:
            "The `elif` fires: `4 == 4` is True. Both length-4 chains are distinct ([1, 3, 5, 7] and [1, 3, 4, 7]), so their counts add: `count[4] = 1 + 1 = 2`.\n\n`length[4]` stays 4 - a tie never lengthens anything, it only increases the count.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "same length → add counts" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "count", values: [1, 1, 1, 1, 2], states: { 4: "found" } },
            { kind: "array", label: "length", values: [1, 2, 3, 3, 4] },
          ],
        },
        {
          title: "best = 4, sum the counts → 2",
          body:
            "Finally `best = max(length) = 4`. Only index 4 has length 4, so the answer is `count[4] = 2`.\n\nIf several indexes ended at length 4, their counts would all be summed - each LIS ends at exactly one index.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "length", values: [1, 2, 3, 3, 4], states: { 4: "found" } },
            { kind: "array", label: "count", values: [1, 1, 1, 1, 2], states: { 4: "found" } },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(length) = 4" },
                { name: "sum", value: "count[4] = 2" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "fenwick-tree",
      name: "Fenwick tree of (length, count)",
      tagline: "A binary indexed tree over value ranks answers \"best chain below x\" in O(log n).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "ranks = compress values to 1..m",
        "tree = [(0, 0)] * (m + 1)             # (length, count)",
        "merge(a, b) = longer wins, equal length adds counts",
        "query(i): merge nodes i, i-lowbit(i), ... while i > 0",
        "update(i, item): merge item into i, i+lowbit(i), ... while i <= m",
        "for x in nums:",
        "    length, count = query(ranks[x] - 1)",
        "    update(ranks[x], (length + 1, count))",
        "return query(m)[1]",
      ],
      code: `def find_number_of_lis(nums):
    ranks = {v: r + 1 for r, v in enumerate(sorted(set(nums)))}
    tree = [(0, 0)] * (len(ranks) + 1)     # (length, count)
    def merge(a, b):
        if a[0] != b[0]:
            return max(a, b)               # longer chain wins
        return (a[0], a[1] + b[1])         # same length: add counts
    def query(i):
        best = (0, 1)                     # empty chain, counted once
        while i > 0:
            best = merge(best, tree[i])
            i -= i & -i
        return best
    def update(i, item):
        while i < len(tree):
            tree[i] = merge(tree[i], item)
            i += i & -i
    for x in nums:
        length, count = query(ranks[x] - 1)
        update(ranks[x], (length + 1, count))
    return query(len(ranks))[1]`,
      steps: [
        {
          title: "Compress values to ranks",
          body:
            "The Fenwick tree is indexed by **value order**, not position. Sort the distinct values and give each a rank: 1→1, 3→2, 4→3, 5→4, 7→5.\n\nThen `rank - 1` means exactly \"all values strictly smaller\" - perfect for strictly increasing chains, and duplicates never leak in.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7] },
            {
              kind: "hash",
              label: "ranks",
              entries: [
                { key: "1", value: "rank 1" },
                { key: "3", value: "rank 2" },
                { key: "4", value: "rank 3" },
                { key: "5", value: "rank 4" },
                { key: "7", value: "rank 5" },
              ],
            },
          ],
        },
        {
          title: "tree[i] = (length, count)",
          body:
            "Each tree cell stores a pair: the best chain length in its range and how many chains reach it. Empty cells hold `(0, 0)` - no chain yet - while a query seeds itself with `(0, 1)`, the empty chain counted once, so the first real chain always wins.\n\n`tree` has m + 1 = 6 slots; index 0 is unused.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "tree[1]", value: "(0, 0)", state: "muted" },
                { key: "tree[2]", value: "(0, 0)", state: "muted" },
                { key: "tree[3]", value: "(0, 0)", state: "muted" },
                { key: "tree[4]", value: "(0, 0)", state: "muted" },
                { key: "tree[5]", value: "(0, 0)", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "m", value: "5 distinct values" }] },
          ],
        },
        {
          title: "x = 1: query(0) → (0, 1)",
          body:
            "Take the values in position order. For `x = 1` the rank is 1, so `query(0)` asks for the best chain among ranks ≤ 0 - there are none, and the answer is the identity `(0, 1)`.\n\nAppending 1 gives length `0 + 1 = 1` with count 1, and `update` merges `(1, 1)` into nodes 1 → 2 → 4.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 0: "active" }, pointers: [{ name: "x", index: 0 }] },
            { kind: "calc", label: "length = query + 1", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "tree[1]", value: "(1, 1)", state: "new" },
                { key: "tree[2]", value: "(1, 1)", state: "new" },
                { key: "tree[3]", value: "(0, 0)", state: "muted" },
                { key: "tree[4]", value: "(1, 1)", state: "new" },
                { key: "tree[5]", value: "(0, 0)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 3: query(1) → (1, 1)",
          body:
            "Rank of 3 is 2. `query(1)` visits node 1 only: `(1, 1)` - the best chain among values ≤ 1 has length 1, and there is one of it.\n\nAppending 3 gives length `1 + 1 = 2`, count 1. The update path 2 → 4 stores `(2, 1)` in both nodes: 3 is a better tail than 1 for those ranges.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 0: "visited", 1: "active" }, pointers: [{ name: "x", index: 1 }] },
            { kind: "calc", label: "length = query + 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "tree[1]", value: "(1, 1)" },
                { key: "tree[2]", value: "(2, 1)", state: "new" },
                { key: "tree[3]", value: "(0, 0)", state: "muted" },
                { key: "tree[4]", value: "(2, 1)", state: "new" },
                { key: "tree[5]", value: "(0, 0)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 5: query(3) → (2, 1)",
          body:
            "Rank of 5 is 4. `query(3)` walks 3 → 2: node 3 is empty, node 2 holds `(2, 1)`. So the best chain ending below 5 has length 2.\n\nAppending 5 gives length 3, count 1, and the update of node 4 replaces `(2, 1)` with `(3, 1)`.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5, 4, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "length = query + 1", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "tree[1]", value: "(1, 1)" },
                { key: "tree[2]", value: "(2, 1)" },
                { key: "tree[3]", value: "(0, 0)", state: "muted" },
                { key: "tree[4]", value: "(3, 1)", state: "new" },
                { key: "tree[5]", value: "(0, 0)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 4: query(2) → (2, 1)",
          body:
            "Rank of 4 is 3, so the query only reads node 2: `(2, 1)`. Same result as for 5 - length 3, count 1.\n\nBut the update is about to do something new: node 4 already holds a length-3 entry from 5.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 2: "visited", 3: "active" }, pointers: [{ name: "x", index: 3 }] },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "tree[1]", value: "(1, 1)" },
                { key: "tree[2]", value: "(2, 1)" },
                { key: "tree[3]", value: "(0, 0)", state: "muted" },
                { key: "tree[4]", value: "(3, 1)" },
                { key: "tree[5]", value: "(0, 0)", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "query(2)", value: "(2, 1)" },
                { name: "length", value: "3" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "update merges node 4 → (3, 2)",
          body:
            "`update(3, (3, 1))` writes node 3, then reaches node 4 where `(3, 1)` already sits. The merge sees equal lengths and **adds the counts**: `(3, 1) + (3, 1) = (3, 2)`.\n\nThat single cell now counts both length-3 chains - the one ending at 5 and the one ending at 4.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "merge equal lengths", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "tree[1]", value: "(1, 1)" },
                { key: "tree[2]", value: "(2, 1)" },
                { key: "tree[3]", value: "(3, 1)", state: "new" },
                { key: "tree[4]", value: "(3, 2)", state: "found" },
                { key: "tree[5]", value: "(0, 0)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 7: query(4) → (3, 2)",
          body:
            "Rank of 7 is 5. `query(4)` reads node 4: `(3, 2)` - the longest chain below 7 has length 3, and there are 2 of them.\n\nAppending 7 gives length `3 + 1 = 4`, and the count carries over unchanged: 2. Node 5 stores `(4, 2)`.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5, 4, 7], states: { 3: "visited", 4: "active" }, pointers: [{ name: "x", index: 4 }] },
            { kind: "calc", label: "length = query + 1", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "tree[1]", value: "(1, 1)" },
                { key: "tree[2]", value: "(2, 1)" },
                { key: "tree[3]", value: "(3, 1)" },
                { key: "tree[4]", value: "(3, 2)" },
                { key: "tree[5]", value: "(4, 2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return query(5).count = 2",
          body:
            "The final `query(m) = query(5)` merges node 5 `(4, 2)` with node 4 `(3, 2)`: the longer length wins, so `(4, 2)`. The answer is the count: 2.\n\nEach element costs O(log m) for the query and O(log m) for the update - O(n log n) in total.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "tree[1]", value: "(1, 1)" },
                { key: "tree[2]", value: "(2, 1)" },
                { key: "tree[3]", value: "(3, 1)" },
                { key: "tree[4]", value: "(3, 2)", state: "found" },
                { key: "tree[5]", value: "(4, 2)", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
