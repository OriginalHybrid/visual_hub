import type { Lesson } from "../../lib/types";

export const maximumXORWithAnElementFromArray: Lesson = {
  question: 1707,
  statement:
    "Given an array `nums` of non-negative integers and a 2D array `queries` where `queries[i] = [xi, mi]`, return an array where the i-th value is the maximum of `xi XOR nums[j]` over every `nums[j] <= mi`. If no element is small enough, that query answers `-1`.",
  example: {
    input: "nums = [0, 1, 2, 3, 4], queries = [[3, 1], [1, 3], [5, 6]]",
    output: "[3, 3, 7]",
    explanation:
      "For [3,1] only 0 and 1 qualify: max(3^0, 3^1) = 3. For [1,3]: max(1^0, 1^1, 1^2, 1^3) = 3. For [5,6] every value qualifies and 5^2 = 7.",
  },
  tags: ["Array", "Bit Manipulation", "Trie", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every query, try every number and keep the best XOR that respects the limit.",
      time: "O(q · n)",
      space: "O(1)",
      pseudocode: [
        "answer = []",
        "for x, m in queries:",
        "    best = -1",
        "    for num in nums:",
        "        if num <= m:",
        "            best = max(best, x ^ num)",
        "    answer.append(best)",
        "return answer",
      ],
      code: `def maximize_xor(nums, queries):
    answer = []
    for x, m in queries:
        best = -1
        for num in nums:
            if num <= m:
                best = max(best, x ^ num)
        answer.append(best)
    return answer`,
      steps: [
        {
          title: "Query 0: x = 3, m = 1",
          body:
            "Each query wants the best XOR with a number that is at most `m`. Start with `[3, 1]`: `x = 3`, `m = 1`, and `best = -1` means 'no usable number yet'.\n\nThe brute force looks at every element of `nums` and skips the ones above `m`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [3, 1],
                [1, 3],
                [5, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "row 0: x = 3, m = 1",
            },
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "m", value: "1" },
                { name: "best", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "num = 0 passes → 3 ^ 0",
          body:
            "The first candidate is `nums[0] = 0`. It passes the guard `num <= m` because `0 <= 1`. Before touching `best`, compute the XOR: `3 ^ 0 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "calc", label: "x ^ num", left: "3", op: "^", right: "0", result: "3" },
          ],
        },
        {
          title: "best = max(−1, 3) = 3",
          body: "3 beats the placeholder −1, so `best` becomes 3 - the only value carried from one candidate to the next.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "visited" } },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "num = 1 → 3 ^ 1 = 2",
          body: "Next candidate `1 <= 1` passes too. Compute its XOR: `3 ^ 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", label: "x ^ num", left: "3", op: "^", right: "1", result: "2" },
          ],
        },
        {
          title: "2 loses to 3 → keep best",
          body: "`max(3, 2)` is still 3, so `best` does not change. We compared first and decided after - never the other way around.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "visited", 1: "visited" } },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "candidate 2 is smaller → best stays 3",
            },
          ],
        },
        {
          title: "2, 3, 4 are above m → skipped",
          body: "The remaining values are all greater than `m = 1`, so the guard fails for each and no XOR is computed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "out", 4: "out" },
              caption: "2 > 1, 3 > 1, 4 > 1",
            },
          ],
        },
        {
          title: "Query 0 answer: 3",
          body: "The inner loop is done, so append `best` to `answer`: `answer = [3]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "answer", entries: [{ key: "0", value: "3", state: "new" }] },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [3, 1],
                [1, 3],
                [5, 6],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "active" },
            },
          ],
        },
        {
          title: "Query 1: x = 1, m = 3",
          body:
            "Now `[1, 3]`: values 0, 1, 2 and 3 qualify, 4 does not. Their XORs with 1 are `1, 0, 3, 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [3, 1],
                [1, 3],
                [5, 6],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out" },
            },
            { kind: "array", label: "x ^ num", values: [1, 0, 3, 2], indexLabels: [0, 1, 2, 3] },
          ],
        },
        {
          title: "Best for query 1: 3",
          body: "The largest of 1, 0, 3, 2 is 3, produced by `1 ^ 2`. Append it: `answer = [3, 3]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "x ^ num", values: [1, 0, 3, 2], indexLabels: [0, 1, 2, 3], states: { 2: "found" } },
            {
              kind: "hash",
              label: "answer",
              entries: [
                { key: "0", value: "3" },
                { key: "1", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query 2: x = 5, m = 6",
          body: "For `[5, 6]` every number qualifies since the maximum is 4. The XORs are `5, 4, 7, 6, 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [3, 1],
                [1, 3],
                [5, 6],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "array", label: "x ^ num", values: [5, 4, 7, 6, 1], indexLabels: [0, 1, 2, 3, 4] },
          ],
        },
        {
          title: "Best for query 2: 7",
          body: "`5 ^ 2 = 7` is the maximum. `answer` becomes `[3, 3, 7]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "x ^ num", values: [5, 4, 7, 6, 1], indexLabels: [0, 1, 2, 3, 4], states: { 2: "found" } },
            {
              kind: "hash",
              label: "answer",
              entries: [
                { key: "0", value: "3" },
                { key: "1", value: "3" },
                { key: "2", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return [3, 3, 7]",
          body: "Every query processed, every pair checked. Correct - but the inner loop touched all `n` numbers for every query, even when only a prefix could qualify.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "[3, 3, 7]", sub: "O(q · n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "sort-bisect",
      name: "Sort + binary search cutoff",
      tagline: "Sort nums once so each query only scans the prefix that is actually allowed.",
      time: "O(n log n + q · n)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "answer = []",
        "for x, m in queries:",
        "    limit = bisect_right(nums, m)",
        "    best = -1",
        "    for i in range(limit):",
        "        best = max(best, x ^ nums[i])",
        "    answer.append(best)",
        "return answer",
      ],
      code: `from bisect import bisect_right

def maximize_xor(nums, queries):
    nums.sort()
    answer = []
    for x, m in queries:
        limit = bisect_right(nums, m)
        best = -1
        for i in range(limit):
            best = max(best, x ^ nums[i])
        answer.append(best)
    return answer`,
      steps: [
        {
          title: "Sort once: [0, 1, 2, 3, 4]",
          body:
            "If `nums` is sorted, all values `<= m` form a prefix. Find where that prefix ends and the rest of the array can be ignored completely.\n\nHere it is already sorted, but the code sorts defensively.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [0, 1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "queries", value: "3" }] },
          ],
        },
        {
          title: "Binary search m = 1: mid = 2",
          body:
            "`bisect_right` finds the first index whose value is greater than `m` - everything before it qualifies. `lo = 0`, `hi = 5`, `mid = 2`: `nums[2] = 2 > 1`, so the cutoff must be to the left: `hi = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4],
              states: { 0: "compare", 1: "compare", 2: "active", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "hi", value: "5" }, { name: "nums[mid]", value: "2" }] },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "too-big", verdictText: "cutoff is left → hi = 2" },
          ],
        },
        {
          title: "mid = 1 → lo = 2 → limit = 2",
          body:
            "Now `mid = 1`: `nums[1] = 1 <= 1`, so index 1 still qualifies and `lo = 2`. The bounds meet (`lo = hi = 2`), so `limit = 2`: only `nums[0..1]` can ever be used for this query.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "out", 4: "out" },
              pointers: [{ name: "lo = hi", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "≤", right: "1", result: "True", verdictText: "still allowed → lo = 2" },
            { kind: "vars", items: [{ name: "limit", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Scan only 0..1: 3 ^ 0 = 3",
          body: "The first usable index is 0. Compute `3 ^ 0 = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "x ^ nums[i]", left: "3", op: "^", right: "0", result: "3" },
          ],
        },
        {
          title: "best = 3",
          body: "First real candidate, so `best` becomes 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "vars", items: [{ name: "best", value: "3", state: "new" }] }],
        },
        {
          title: "i = 1: 3 ^ 1 = 2 → keep 3",
          body: "The second usable value gives `3 ^ 1 = 2`, which does not beat 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: "^", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "too-small", verdictText: "best stays 3" },
          ],
        },
        {
          title: "answer[0] = 3",
          body: "The prefix is exhausted, so append the best: `answer = [3]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "hash", label: "answer", entries: [{ key: "0", value: "3", state: "new" }] }],
        },
        {
          title: "Query 1: limit = 4",
          body:
            "For `m = 3`, `bisect_right` lands on index 4 - the first value above 3. So `nums[0..3]` are usable, one more than before.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "out" },
              pointers: [{ name: "limit", index: 4, tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "limit", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Query 1 scan: best 3",
          body:
            "XORs with `x = 1`: `1^0=1`, `1^1=0`, `1^2=3`, `1^3=2` → best 3. Append: `answer = [3, 3]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "x ^ num", values: [1, 0, 3, 2], indexLabels: [0, 1, 2, 3], states: { 2: "found" } },
            {
              kind: "hash",
              label: "answer",
              entries: [
                { key: "0", value: "3" },
                { key: "1", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query 2: limit = 5",
          body: "For `m = 6`, even 4 is below the limit, so all five values qualify.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" } },
            { kind: "vars", items: [{ name: "limit", value: "5 = n", state: "found" }] },
          ],
        },
        {
          title: "Query 2 scan: best 7",
          body:
            "XORs with `x = 5`: `5^0=5`, `5^1=4`, `5^2=7`, `5^3=6`, `5^4=1` → best 7. Append: `answer = [3, 3, 7]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "x ^ num", values: [5, 4, 7, 6, 1], indexLabels: [0, 1, 2, 3, 4], states: { 2: "found" } },
            {
              kind: "hash",
              label: "answer",
              entries: [
                { key: "0", value: "3" },
                { key: "1", value: "3" },
                { key: "2", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return [3, 3, 7]",
          body:
            "The cutoff avoids scanning values that could never be used, but the scan inside the prefix is still linear - worst case `q · n`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[3, 3, 7]", sub: "O(n log n + q · n) time" }],
        },
      ],
    },
    {
      id: "offline-trie",
      name: "Offline sort + trie",
      tagline: "Grow a bit trie as m increases, then answer each query by greedily taking the opposite bit.",
      time: "O((n + q) · 32)",
      space: "O(n · 32)",
      pseudocode: [
        "nums.sort()",
        "order = query indices sorted by m",
        "trie, answer, j = empty trie, [-1] * q, 0",
        "for qi in order:",
        "    x, m = queries[qi]",
        "    while j < n and nums[j] <= m:",
        "        insert nums[j] into the trie, bit 31 → 0",
        "        j += 1",
        "    if the trie is empty: continue",
        "    node, best = root, 0",
        "    for bit from 31 down to 0:",
        "        b = (x >> bit) & 1",
        "        if the (1 - b) child exists: take it, best |= 1 << bit",
        "        else: take the b child",
        "    answer[qi] = best",
        "return answer",
      ],
      code: `def maximize_xor(nums, queries):
    nums.sort()
    order = sorted(range(len(queries)), key=lambda i: queries[i][1])
    trie, ans, j = {}, [-1] * len(queries), 0
    for qi in order:
        x, m = queries[qi]
        while j < len(nums) and nums[j] <= m:
            node = trie
            for bit in range(31, -1, -1):
                node = node.setdefault((nums[j] >> bit) & 1, {})
            j += 1
        if not trie:
            continue
        node, best = trie, 0
        for bit in range(31, -1, -1):
            b = (x >> bit) & 1
            if 1 - b in node:
                b = 1 - b
                best |= 1 << bit
            node = node[b]
        ans[qi] = best
    return ans`,
      steps: [
        {
          title: "Sort both sides",
          body:
            "Sort `nums` ascending and process the queries in increasing `m`. Here the m values are already 1, 3, 6, so `order = [0, 1, 2]`.\n\nWhy does that help? A query with a bigger `m` may use everything a smaller one could, plus more. As `m` grows, each number is inserted into the trie exactly once.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [0, 1, 2, 3, 4] },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [3, 1],
                [1, 3],
                [5, 6],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active" },
              caption: "m column: 1, 3, 6 → already ascending",
            },
            { kind: "vars", items: [{ name: "order", value: "[0, 1, 2]" }] },
          ],
        },
        {
          title: "Query 0: insert 0 (path 000)",
          body:
            "`m = 1`, `j = 0`: `nums[0] = 0 <= 1`, so 0 enters the trie. Its 3-bit path is `000`.\n\nThe example only needs 3 bits because every value is below 8; the real code walks bits 31 down to 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "active" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "hash", label: "trie leaves (bit path → value)", entries: [{ key: "000", value: "0", state: "new" }] },
            { kind: "calc", left: "0", op: "≤", right: "1", result: "True" },
          ],
        },
        {
          title: "Insert 1 (path 001), then stop",
          body:
            "`nums[1] = 1 <= 1` → insert path `001`. The next value is `2 > 1`, so the while loop stops with `j = 2`: the trie holds exactly {0, 1}.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "visited", 1: "active", 2: "out" }, pointers: [{ name: "j", index: 1 }] },
            {
              kind: "hash",
              label: "trie leaves (bit path → value)",
              entries: [
                { key: "000", value: "0" },
                { key: "001", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "≤", right: "1", result: "True" },
          ],
        },
        {
          title: "Walk x = 3, bit 2: want 1, get 0",
          body:
            "Now answer `[3, 1]`. Greedy from the highest bit: at bit 2 `x = 3` has a 0, so a 1 in the trie would make the XOR's top bit 1. Both stored values start with 0 - no 1 child - so follow 0 and gain nothing.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "visited", 1: "visited" } },
            {
              kind: "hash",
              label: "trie leaves (bit path → value)",
              entries: [
                { key: "000", value: "0", state: "active" },
                { key: "001", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "2 (= 4)" },
                { name: "x bit", value: "0" },
                { name: "want", value: "1" },
                { name: "child 1", value: "missing", state: "muted" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "bit 1: want 0 → exists → best = 2",
          body:
            "At bit 1 `x` has a 1, so we want a 0. The prefix `00` exists (both 0 and 1 start with 00), so take it: this XOR bit becomes 1 and `best = 2`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "trie leaves (bit path → value)",
              entries: [
                { key: "000", value: "0", state: "found" },
                { key: "001", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "1 (= 2)" },
                { name: "x bit", value: "1" },
                { name: "want", value: "0" },
                { name: "child 0", value: "exists", state: "found" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "bit 0: want 0 → exists → best = 3",
          body:
            "At bit 0 `x` has a 1, want 0: path `000` exists → take it and `best = 3`. The matched value is 0, and indeed `3 ^ 0 = 3`, so `answer[0] = 3`.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "trie leaves (bit path → value)",
              entries: [
                { key: "000", value: "0", state: "found" },
                { key: "001", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", left: "3", op: "^", right: "0", result: "3", verdict: "match", verdictText: "best possible for this query" },
            { kind: "vars", items: [{ name: "answer[0]", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Query 1: insert 2 and 3",
          body:
            "`m = 3`: both 2 and 3 pass `nums[j] <= m`, so paths `010` and `011` are added. Now `j = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "active", 3: "active" }, pointers: [{ name: "j", index: 2 }] },
            {
              kind: "hash",
              label: "trie leaves (bit path → value)",
              entries: [
                { key: "000", value: "0" },
                { key: "001", value: "1" },
                { key: "010", value: "2", state: "new" },
                { key: "011", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Walk x = 1 → best 3",
          body:
            "bit 2: x bit 0, want 1 - missing → take 0, best 0.\nbit 1: x bit 0, want 1 - `01` exists → best 2.\nbit 0: x bit 1, want 0 - `010` exists → best 3.\n\n`1 ^ 2 = 3`, so `answer[1] = 3`.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "walk for x = 1",
              rows: [
                ["bit", "x bit", "want", "take", "best"],
                [2, 0, 1, 0, 0],
                [1, 0, 1, 1, 2],
                [0, 1, 0, 0, 3],
              ],
              states: { "3,4": "found" },
            },
            {
              kind: "hash",
              label: "trie leaves (bit path → value)",
              entries: [
                { key: "000", value: "0", state: "muted" },
                { key: "001", value: "1", state: "muted" },
                { key: "010", value: "2", state: "found" },
                { key: "011", value: "3", state: "muted" },
              ],
            },
            { kind: "calc", left: "1", op: "^", right: "2", result: "3", verdict: "match", verdictText: "answer[1] = 3" },
          ],
        },
        {
          title: "Query 2: insert 4",
          body:
            "`m = 6`: every remaining value qualifies. 4 enters as `100`, and `j` reaches `5 = n`, so the while loop is done for good.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [0, 1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" }, pointers: [{ name: "j", index: 4 }] },
            {
              kind: "hash",
              label: "trie leaves (bit path → value)",
              entries: [
                { key: "000", value: "0" },
                { key: "001", value: "1" },
                { key: "010", value: "2" },
                { key: "011", value: "3" },
                { key: "100", value: "4", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "j", value: "5 = n", state: "found" }] },
          ],
        },
        {
          title: "Walk x = 5 → best 7",
          body:
            "bit 2: x bit 1, want 0 - exists → best 4.\nbit 1: x bit 0, want 1 - `01` exists → best 6.\nbit 0: x bit 1, want 0 - `010` exists → best 7.\n\n`5 ^ 2 = 7`, so `answer[2] = 7`.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "walk for x = 5",
              rows: [
                ["bit", "x bit", "want", "take", "best"],
                [2, 1, 0, 0, 4],
                [1, 0, 1, 1, 6],
                [0, 1, 0, 0, 7],
              ],
              states: { "3,4": "found" },
            },
            {
              kind: "hash",
              label: "trie leaves (bit path → value)",
              entries: [
                { key: "000", value: "0", state: "muted" },
                { key: "001", value: "1", state: "muted" },
                { key: "010", value: "2", state: "found" },
                { key: "011", value: "3", state: "muted" },
                { key: "100", value: "4", state: "muted" },
              ],
            },
            { kind: "calc", left: "5", op: "^", right: "2", result: "7", verdict: "match", verdictText: "answer[2] = 7" },
          ],
        },
        {
          title: "Return [3, 3, 7]",
          body:
            "Every number was inserted once and each query walked a single 32-bit path: `O((n + q) · 32)` after the sorts. That is the optimal approach - no query ever rescans the array.",
          pseudoLine: 16,
          codeLine: 22,
          visual: [
            { kind: "answer", label: "return", value: "[3, 3, 7]", sub: "queries answered in original order" },
          ],
        },
      ],
    },
  ],
};
