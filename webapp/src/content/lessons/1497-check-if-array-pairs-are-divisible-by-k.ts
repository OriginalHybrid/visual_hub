import type { Lesson } from "../../lib/types";

export const canArrange: Lesson = {
  question: 1497,
  statement:
    "Given an array `arr` of even length `n` and an integer `k`, split the array into exactly `n / 2` pairs so that the sum of every pair is divisible by `k`. Return `true` if such a split exists, `false` otherwise.",
  example: {
    input: "arr = [1,2,3,4,5,6], k = 7",
    output: "true",
    explanation: "1 + 6 = 7, 2 + 5 = 7 and 3 + 4 = 7 - every pair sums to a multiple of 7.",
  },
  tags: ["Array", "Hash Table", "Counting"],
  approaches: [
    {
      id: "backtracking",
      name: "Brute force backtracking",
      tagline: "Pair the first free element with every possible partner and recurse until nothing is left.",
      time: "Exponential, O(n!!) worst case",
      space: "O(n)",
      pseudocode: [
        "used = [False] * n",
        "def backtrack(pairs_left):",
        "    if pairs_left == 0: return True",
        "    i = first unused index",
        "    used[i] = True",
        "    for j from i+1 to n-1:",
        "        if not used[j] and (arr[i] + arr[j]) % k == 0:",
        "            used[j] = True",
        "            if backtrack(pairs_left - 1): return True",
        "            used[j] = False",
        "    used[i] = False",
        "    return False",
        "return backtrack(n // 2)",
      ],
      code: `def can_arrange(arr, k):
    n = len(arr)
    used = [False] * n
    def backtrack(pairs_left):
        if pairs_left == 0:
            return True
        i = next(i for i in range(n) if not used[i])
        used[i] = True
        for j in range(i + 1, n):
            if not used[j] and (arr[i] + arr[j]) % k == 0:
                used[j] = True
                if backtrack(pairs_left - 1):
                    return True
                used[j] = False
        used[i] = False
        return False
    return backtrack(n // 2)`,
      steps: [
        {
          title: "Pin the first free element",
          body:
            "`backtrack(pairs_left)` builds the pairing one pair at a time. Take the **first unused** index `i = 0` (value 1), mark it used, then try every later index as its partner.\n\nWith 6 elements we need `pairs_left = 3` successful pairs.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "7" },
                { name: "pairs_left", value: "3" },
                { name: "used", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Try j = 1: 1 + 2 = 3",
          body:
            "The first candidate partner is `j = 1` (value 2). Compute the sum `1 + 2 = 3` and test divisibility: `3 % 7 = 3`, not 0.\n\nSo this `j` is skipped and the loop moves on.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 + 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-small",
              verdictText: "3 % 7 = 3 ≠ 0 - skip",
            },
          ],
        },
        {
          title: "j = 5: 1 + 6 = 7 → pair",
          body:
            "For `j = 2, 3, 4` the sums are 4, 5, 6 - none divisible by 7. At `j = 5`: `1 + 6 = 7`, and `7 % 7 = 0`.\n\nBoth indexes are marked used and we recurse: `backtrack(2)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 5, label: "1 + 6", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "6",
              result: "7",
              verdict: "match",
              verdictText: "7 % 7 = 0 - valid pair",
            },
          ],
        },
        {
          title: "Recurse: i = 1, pairs_left = 2",
          body:
            "The recursive call re-enters the function. The first unused index is now 1 (value 2), so it is pinned and the partner scan restarts at `j = 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "active", 5: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "pairs_left", value: "2" }] },
          ],
        },
        {
          title: "Try j = 2: 2 + 3 = 5",
          body:
            "`2 + 3 = 5`, and `5 % 7 = 5 ≠ 0` - not a pair. The scan moves on to the next `j`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "active", 2: "compare", 5: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "2 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "too-small",
              verdictText: "5 % 7 = 5 ≠ 0 - skip",
            },
          ],
        },
        {
          title: "j = 4: 2 + 5 = 7 → pair",
          body:
            "`j = 3` gives `2 + 4 = 6`, still not divisible. At `j = 4`: `2 + 5 = 7`, divisible by 7.\n\nMark used and recurse with `pairs_left = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "muted", 4: "found", 5: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 4, label: "2 + 5", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "5",
              result: "7",
              verdict: "match",
              verdictText: "7 % 7 = 0 - valid pair",
            },
          ],
        },
        {
          title: "Recurse: i = 2, pairs_left = 1",
          body:
            "Only indexes 2 and 3 are still free. `i = 2` (value 3) is pinned, and the only partner left is `j = 3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "pairs_left", value: "1" }] },
          ],
        },
        {
          title: "Last pair: 3 + 4 = 7",
          body:
            "`3 + 4 = 7`, divisible by 7, so the last two indexes are marked used and we recurse once more.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "visited", 5: "visited" },
              connectors: [{ from: 2, to: 3, label: "3 + 4", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "4",
              result: "7",
              verdict: "match",
              verdictText: "7 % 7 = 0 - valid pair",
            },
          ],
        },
        {
          title: "pairs_left = 0 → True",
          body:
            "The innermost call sees `pairs_left == 0` and returns `True`. Every parent call passes that `True` straight up, so the whole search succeeds.\n\nCorrect, but backtracking can try exponentially many pairings - fine for 6 elements, hopeless for 100,000.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "three disjoint pairs found" }],
        },
      ],
    },
    {
      id: "greedy-complement",
      name: "Greedy complement pool",
      tagline: "Each remainder has exactly one complement - match it whenever it is waiting, otherwise let it wait.",
      time: "O(n)",
      space: "O(min(n, k))",
      pseudocode: [
        "pool = {}",
        "for x in arr:",
        "    r = x % k",
        "    need = (k - r) % k",
        "    if pool[need] > 0:",
        "        pool[need] -= 1",
        "    else:",
        "        pool[r] += 1",
        "return pool is empty",
      ],
      code: `def can_arrange(arr, k):
    pool = {}
    for x in arr:
        r = x % k
        need = (k - r) % k
        if pool.get(need, 0) > 0:
            pool[need] -= 1
        else:
            pool[r] = pool.get(r, 0) + 1
    return all(v == 0 for v in pool.values())`,
      steps: [
        {
          title: "Pair remainders, not sums",
          body:
            "A sum is divisible by `k` exactly when the two remainders add up to `k` (or are both 0). So each remainder `r` has a single possible partner: `need = (k - r) % k`.\n\nKeep a pool of remainders that are still waiting for that partner.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "pool", entries: [], emptyHint: "no unpaired remainders yet" },
            { kind: "vars", items: [{ name: "k", value: "7" }] },
          ],
        },
        {
          title: "x = 1: need 6 → wait",
          body:
            "`r = 1 % 7 = 1`, so `need = (7 - 1) % 7 = 6`. Nothing in the pool has remainder 6, so 1 joins the pool and waits.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              label: "r = x % k",
              left: "1",
              op: "%",
              right: "7",
              result: "1",
            },
            {
              kind: "calc",
              label: "need = (k − r) % k",
              left: "6",
              op: "%",
              right: "7",
              result: "6",
            },
            {
              kind: "hash",
              label: "pool (remainder → count)",
              entries: [{ key: "1", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "x = 2: need 5 → wait",
          body:
            "`r = 2`, `need = 5`. The pool holds only 1, so 5 is missing and 2 joins the pool too.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "r = x % k", left: "2", op: "%", right: "7", result: "2" },
            { kind: "calc", label: "need = (k − r) % k", left: "5", op: "%", right: "7", result: "5" },
            {
              kind: "hash",
              label: "pool (remainder → count)",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 3: need 4 → wait",
          body:
            "`r = 3`, `need = 4`. Still no 4 in the pool - three remainders are now waiting.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "r = x % k", left: "3", op: "%", right: "7", result: "3" },
            { kind: "calc", label: "need = (k − r) % k", left: "4", op: "%", right: "7", result: "4" },
            {
              kind: "hash",
              label: "pool (remainder → count)",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 4: need 3 → pair!",
          body:
            "`r = 4`, `need = (7 - 4) % 7 = 3`. The pool contains a 3, so 4 pairs with that earlier 3: `3 + 4 = 7` is divisible by 7.\n\nConsume one 3 from the pool instead of adding 4.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why matching immediately is safe",
            text: "A remainder has only one complement, so the waiting 3 can never be needed by anything except a 4. Taking it now cannot hurt any later element.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "3 + 4", tone: "mint" }],
            },
            { kind: "calc", label: "r = x % k", left: "4", op: "%", right: "7", result: "4" },
            { kind: "calc", label: "need = (k − r) % k", left: "3", op: "%", right: "7", result: "3" },
            {
              kind: "hash",
              label: "pool (remainder → count)",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 5: need 2 → pair!",
          body:
            "`r = 5`, `need = 2`. A 2 is waiting, so 5 pairs with it: `2 + 5 = 7`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
              connectors: [{ from: 1, to: 4, label: "2 + 5", tone: "mint" }],
            },
            { kind: "calc", label: "need = (k − r) % k", left: "2", op: "%", right: "7", result: "2" },
            {
              kind: "hash",
              label: "pool (remainder → count)",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "0", state: "found" },
                { key: "3", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 6: need 1 → pair!",
          body:
            "`r = 6`, `need = 1`. The last waiting remainder is 1, so 6 pairs with it: `1 + 6 = 7`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "active",
              },
              pointers: [{ name: "x", index: 5 }],
              connectors: [{ from: 0, to: 5, label: "1 + 6", tone: "mint" }],
            },
            { kind: "calc", label: "need = (k − r) % k", left: "1", op: "%", right: "7", result: "1" },
            {
              kind: "hash",
              label: "pool (remainder → count)",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pool empty → true",
          body:
            "Every remainder found its complement, so the final check `all(v == 0 ...)` is true.\n\nEach element is processed once: `O(n)` time and `O(min(n, k))` space - the streaming version of the counting idea.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "pool (remainder → count)",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "all remainders paired up" },
          ],
        },
      ],
    },
    {
      id: "count-remainders",
      name: "Count remainders",
      tagline: "Bucket the remainders and check that every bucket r has exactly as many elements as bucket k - r.",
      time: "O(n + k)",
      space: "O(k)",
      pseudocode: [
        "count = [0] * k",
        "for x in arr:",
        "    count[x % k] += 1",
        "if count[0] is odd: return False",
        "for r from 1 to k // 2:",
        "    if r == k - r and count[r] is odd: return False",
        "    if r != k - r and count[r] != count[k - r]: return False",
        "return True",
      ],
      code: `def can_arrange(arr, k):
    count = [0] * k
    for x in arr:
        count[x % k] += 1
    if count[0] % 2:
        return False
    for r in range(1, k // 2 + 1):
        if r == k - r:
            if count[r] % 2:
                return False
        elif count[r] != count[k - r]:
            return False
    return True`,
      steps: [
        {
          title: "Bucket every remainder",
          body:
            "Pairing only depends on `x % k`, so count how many elements land in each remainder bucket: `[1,2,3,4,5,6]` gives one element for each of 1..6 and zero for 0.\n\n`count = [0, 1, 1, 1, 1, 1, 1]` - index is the remainder, value is the number of elements.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
            },
            {
              kind: "array",
              label: "count (index = remainder)",
              values: [0, 1, 1, 1, 1, 1, 1],
              caption: "count[0..6] - how many elements have that remainder",
            },
          ],
        },
        {
          title: "Remainder 0 must be even",
          body:
            "Remainder 0 can only pair with another 0: `0 + 0 = 0` is divisible by `k`. If the count is odd, one 0 is left over - impossible.\n\nHere `count[0] = 0`, and `0 % 2 = 0`, so the check passes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "count (index = remainder)",
              values: [0, 1, 1, 1, 1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "count[0]", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even - no leftover zeros",
            },
          ],
        },
        {
          title: "r = 1 pairs with 6",
          body:
            "Remainders 1 and 6 add to 7, so they must come in equal numbers. Compare `count[1] = 1` with `count[6] = 1` - equal, so the check passes.\n\nIf they differed, at least one element could never find a partner.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "count (index = remainder)",
              values: [0, 1, 1, 1, 1, 1, 1],
              states: { 1: "active", 6: "compare" },
              pointers: [
                { name: "r", index: 1 },
                { name: "k − r", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "count[r]", value: "1" },
                { name: "count[k − r]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "r = 2 pairs with 5",
          body:
            "`count[2] = 1` and `count[5] = 1` - equal again. Two more remainders are accounted for.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "count (index = remainder)",
              values: [0, 1, 1, 1, 1, 1, 1],
              states: { 1: "out", 6: "out", 2: "active", 5: "compare" },
              pointers: [
                { name: "r", index: 2 },
                { name: "k − r", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "2" },
                { name: "count[r]", value: "1" },
                { name: "count[k − r]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "r = 3 pairs with 4",
          body:
            "The loop only runs while `r <= k // 2 = 3`, so `r = 3` is the last check: `count[3] = 1` equals `count[4] = 1`.\n\nWhen `k` is even, the middle remainder `r = k / 2` is its own partner - it needs an even count, which is why the code handles `r == k - r` separately.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "count (index = remainder)",
              values: [0, 1, 1, 1, 1, 1, 1],
              states: { 1: "out", 2: "out", 5: "out", 6: "out", 3: "active", 4: "compare" },
              pointers: [
                { name: "r", index: 3 },
                { name: "k − r", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "3" },
                { name: "count[r]", value: "1" },
                { name: "count[k − r]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "All buckets matched → True",
          body:
            "No check failed, so the pairing exists: 1+6, 2+5 and 3+4 all sum to 7.\n\nCounting is `O(n + k)` time with `O(k)` extra space - the expected interview solution.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "count (index = remainder)",
              values: [0, 1, 1, 1, 1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n + k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
