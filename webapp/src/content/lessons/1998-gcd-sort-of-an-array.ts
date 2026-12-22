import type { Lesson } from "../../lib/types";

export const gcdSortOfAnArray: Lesson = {
  question: 1998,
  statement:
    "You are given an integer array `nums`. In one operation, pick two indices `i < j` with `gcd(nums[i], nums[j]) > 1` and swap those two elements. Return `true` if `nums` can be sorted in non-decreasing order using any number of operations, and `false` otherwise.",
  example: {
    input: "nums = [7, 21, 3]",
    output: "true",
    explanation: "Swap 7 and 21 (gcd 7) → [21, 7, 3], then swap 21 and 3 (gcd 3) → [3, 7, 21].",
  },
  tags: ["Array", "Math", "Union Find", "Sorting", "Number Theory"],
  approaches: [
    {
      id: "dfs-all-swaps",
      name: "Explore every swap",
      tagline: "Search the whole space of reachable arrangements until one is sorted.",
      time: "O(n! · n²)",
      space: "O(n! · n)",
      pseudocode: [
        "target = sorted(nums)",
        "dfs(cur, seen):",
        "    if cur == target: return True",
        "    if cur in seen: return False",
        "    seen.add(cur)",
        "    for each pair i < j:",
        "        if gcd(cur[i], cur[j]) > 1:",
        "            swap cur[i], cur[j]",
        "            if dfs(cur, seen): return True",
        "            swap back",
        "    return False",
        "return dfs(nums, {})",
      ],
      code: `from math import gcd
from itertools import combinations

def gcd_sort(nums):
    target = sorted(nums)

    def dfs(cur, seen):
        if cur == target:
            return True
        if tuple(cur) in seen:
            return False
        seen.add(tuple(cur))
        for i, j in combinations(range(len(cur)), 2):
            if gcd(cur[i], cur[j]) > 1:
                cur[i], cur[j] = cur[j], cur[i]
                if dfs(cur, seen):
                    return True
                cur[i], cur[j] = cur[j], cur[i]
        return False

    return dfs(nums[:], set())`,
      steps: [
        {
          title: "Goal: [3, 7, 21]",
          body:
            "Any sequence of legal swaps is allowed, so the real question is: is the sorted arrangement reachable? `target = sorted(nums) = [3, 7, 21]`.\n\nA DFS explores arrangements: each call holds the current array, and a `seen` set prevents exploring the same arrangement twice.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [7, 21, 3] },
            { kind: "array", label: "target", values: [3, 7, 21] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "cur = [7, 21, 3]", state: "active" }],
            },
          ],
        },
        {
          title: "Not sorted - try pair (0, 1)",
          body:
            "`[7, 21, 3]` differs from `[3, 7, 21]`, so this call keeps going and tries every pair of indices in order: (0,1), (0,2), (1,2).\n\nFirst pair: 7 and 21.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cur",
              values: [7, 21, 3],
              states: { 0: "active", 1: "compare", 2: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "cur = [7, 21, 3]", state: "active" }],
            },
          ],
        },
        {
          title: "gcd(7, 21) = 7 → allowed",
          body:
            "Before swapping, check the gate: `gcd(7, 21) = 7`, which is greater than 1 - the swap is legal.\n\nThe shared factor 7 is exactly why 7 and 21 belong to the same swappable family.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "cur",
              values: [7, 21, 3],
              states: { 0: "active", 1: "compare", 2: "muted" },
              connectors: [{ from: 0, to: 1, label: "gcd = 7", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "swap allowed?",
              left: "7",
              op: "gcd",
              right: "21",
              result: "7",
              verdict: "match",
              verdictText: "7 > 1 → swap",
            },
          ],
        },
        {
          title: "Swap → [21, 7, 3]",
          body:
            "Swap the pair and recurse on `[21, 7, 3]`. It is not sorted either, so it starts trying pairs of its own - beginning with (0,1) again: 21 and 7.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "cur",
              values: [21, 7, 3],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "cur = [21, 7, 3]", state: "active" },
                { name: "dfs", args: "cur = [7, 21, 3]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Swapping back is a dead end",
          body:
            "From `[21, 7, 3]`, swapping 21 and 7 returns to `[7, 21, 3]` - an arrangement already in `seen`. That recursive call returns `False` at once, so the swap is undone and the branch is abandoned.\n\nThe `seen` set is what keeps the search finite: every arrangement is explored at most once.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "[7, 21, 3]", value: "explored", state: "muted" },
                { key: "[21, 7, 3]", value: "explored", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "cur = [7, 21, 3] - seen", state: "returning" },
                { name: "dfs", args: "cur = [21, 7, 3]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Next pair: gcd(21, 3) = 3",
          body:
            "Back in `[21, 7, 3]`, pair (0,1) is exhausted. Next pair (0,2): 21 and 3. `gcd(21, 3) = 3 > 1`, so this swap is legal too.\n\n(Pair (1,2), 7 and 3, has gcd 1 - but we never need it.)",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "cur",
              values: [21, 7, 3],
              states: { 0: "active", 1: "muted", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "gcd = 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "21",
              op: "gcd",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "3 > 1 → swap",
            },
          ],
        },
        {
          title: "Swap → [3, 7, 21]",
          body:
            "Swap to get `[3, 7, 21]` and recurse. This call is sorted, so it returns `True` on its very first check - and every caller passes that `True` up.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "cur",
              values: [3, 7, 21],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "cur = [3, 7, 21]", state: "active" },
                { name: "dfs", args: "cur = [21, 7, 3]", state: "waiting" },
                { name: "dfs", args: "cur = [7, 21, 3]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Sorted → return true",
          body:
            "The answer is `true`, witnessed by two swaps: `[7,21,3] → [21,7,3] → [3,7,21]`.\n\nBut the search can visit up to `n!` arrangements - fine for tiny inputs, hopeless for `n = 10⁵`. The next approach gets the same answer without searching.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "cur = [3, 7, 21] - sorted", state: "returning" },
                { name: "dfs", args: "cur = [21, 7, 3]", state: "returning" },
                { name: "dfs", args: "cur = [7, 21, 3]", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "2 swaps reach the sorted order" },
          ],
        },
      ],
    },
    {
      id: "pairwise-union",
      name: "GCD graph + union-find",
      tagline: "Numbers that share a factor form one movable group; only groups matter.",
      time: "O(n² · log m)",
      space: "O(m)",
      pseudocode: [
        "m = max(nums)",
        "parent = [0, 1, ..., m]          # every value starts in its own set",
        "for x in nums:",
        "    for y in nums:",
        "        if gcd(x, y) > 1:",
        "            union the sets of x and y",
        "return all(find(x) == find(y) for x, y in zip(nums, sorted(nums)))",
      ],
      code: `from math import gcd

def gcd_sort(nums):
    m = max(nums)
    parent = list(range(m + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x in nums:
        for y in nums:
            if gcd(x, y) > 1:
                parent[find(y)] = find(x)

    return all(find(x) == find(y) for x, y in zip(nums, sorted(nums)))`,
      steps: [
        {
          title: "One set per value",
          body:
            "Think of values as nodes and a legal swap as an edge. Values connected by edges can be shuffled among themselves, so instead of tracking arrangements we track connected groups.\n\n`parent[v]` starts as `v`: every value is its own group. Only values that appear in `nums` matter, so the table shows just 3, 7 and 21.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [7, 21, 3] },
            {
              kind: "hash",
              label: "parent (only values that matter)",
              entries: [
                { key: "3", value: "3" },
                { key: "7", value: "7" },
                { key: "21", value: "21" },
              ],
            },
          ],
        },
        {
          title: "gcd(7, 21) = 7 → edge",
          body:
            "For every ordered pair `(x, y)` check the swap gate. 7 and 21 share the factor 7, so there is an edge between them.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 21, 3],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "gcd = 7", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "7",
              op: "gcd",
              right: "21",
              result: "7",
              verdict: "match",
              verdictText: "> 1 → same group",
            },
          ],
        },
        {
          title: "Union 7 and 21",
          body:
            "Attach one root under the other: `parent[find(21)] = find(7)`. Now 21 points at 7, so `find(21)` returns 7.\n\nFrom here on a pair only needs its two roots compared - never the whole array.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "3", value: "3" },
                { key: "7", value: "7" },
                { key: "21", value: "7", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(7)", value: "7" },
                { name: "find(21)", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "gcd(21, 3) = 3 → edge",
          body:
            "Next pair with a shared factor: 21 and 3. `gcd(21, 3) = 3 > 1`, so 3 joins the same group.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 21, 3],
              states: { 0: "muted", 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "gcd = 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "21",
              op: "gcd",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "> 1 → same group",
            },
          ],
        },
        {
          title: "Union 21 and 3",
          body:
            "`parent[find(3)] = find(21) = 7`, so 3 points straight at 7. All three values now share root 7 - one movable group.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "3", value: "7", state: "new" },
                { key: "7", value: "7" },
                { key: "21", value: "7" },
              ],
            },
          ],
        },
        {
          title: "gcd(7, 3) = 1 → no edge",
          body:
            "The last pair has nothing in common: `gcd(7, 3) = 1`. No union - and none is needed, because 7 and 3 are already connected through 21.\n\nThis is the point of groups: connectivity is transitive even when a direct swap is not allowed.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [7, 21, 3],
              states: { 0: "compare", 1: "muted", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "gcd = 1", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "7",
              op: "gcd",
              right: "3",
              result: "1",
              verdict: "too-small",
              verdictText: "not > 1 → no direct swap",
            },
          ],
        },
        {
          title: "Compare with the sorted array",
          body:
            "Sort a copy: `[3, 7, 21]`. For each position, the current value and the sorted value must share a root: `find(7)=find(3)`, `find(21)=find(7)`, `find(3)=find(21)` - all 7.\n\nEvery element can travel to where the sorted array wants it, so the answer is `true`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "array", label: "nums", values: [7, 21, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "sorted", values: [3, 7, 21], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "true", sub: "every value reaches root 7" },
          ],
        },
      ],
    },
    {
      id: "prime-factor-sieve",
      name: "Prime factors + sieve",
      tagline: "Don't test pairs - a shared prime is the only reason two numbers can swap.",
      time: "O(m log log m + n log n)",
      space: "O(m)",
      pseudocode: [
        "parent = [0, 1, ..., m]",
        "present = set(nums)",
        "is_prime = [True] * (m + 1)",
        "for p in 2 .. m:",
        "    if not is_prime[p]: continue",
        "    for multiple in 2p, 3p, ... <= m:",
        "        is_prime[multiple] = False",
        "        if multiple in present:",
        "            union p with multiple",
        "return all(find(x) == find(y) for x, y in zip(nums, sorted(nums)))",
      ],
      code: `def gcd_sort(nums):
    m = max(nums)
    parent = list(range(m + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    present = set(nums)
    is_prime = [True] * (m + 1)
    for p in range(2, m + 1):
        if not is_prime[p]:
            continue
        for multiple in range(2 * p, m + 1, p):
            is_prime[multiple] = False
            if multiple in present:
                parent[find(multiple)] = find(p)

    return all(find(x) == find(y) for x, y in zip(nums, sorted(nums)))`,
      steps: [
        {
          title: "Every number is a product of primes",
          body:
            "Two numbers can be swapped exactly when they share a prime factor. So make every prime a hub and connect each number in `nums` to its prime factors.\n\n`parent` starts flat and `is_prime` starts all `True` - the sieve marks composites as it sweeps.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [7, 21, 3] },
            {
              kind: "hash",
              label: "parent (relevant values)",
              entries: [
                { key: "3", value: "3" },
                { key: "7", value: "7" },
                { key: "21", value: "21" },
              ],
            },
          ],
        },
        {
          title: "p = 3 sweeps its multiples",
          body:
            "The sieve visits 2 first: none of 2, 4, ..., 20 appears in `nums`, so nothing is unioned. Then `p = 3` - every multiple is marked composite, and multiples that are present in `nums` become edges.\n\nHere 21 = 3 · 7 is in `nums`, so 3 and 21 must be connected.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "multiples of 3",
              values: [3, 6, 9, 12, 15, 18, 21],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "found" },
              caption: "21 is the only multiple present in nums",
            },
            {
              kind: "array",
              label: "nums",
              values: [7, 21, 3],
              states: { 1: "compare", 2: "active" },
            },
          ],
        },
        {
          title: "Union 3 and 21",
          body:
            "`parent[find(21)] = find(3)`, so 21 points at 3. Numbers are now linked to their prime factors, and primes act as shared meeting points.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "3", value: "3" },
                { key: "7", value: "7" },
                { key: "21", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "p = 7 sweeps its multiples",
          body:
            "Multiples of 7 up to 21: 7, 14, 21. Both 7 and 21 are in `nums` - 21 for the second time - so the sieve unions 7 with 21 as well.\n\nThis is why prime hubs are so strong: 21 is glued to both 3 and 7, so 3 and 7 become connected without ever computing `gcd(3, 7)`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "multiples of 7",
              values: [7, 14, 21],
              states: { 0: "active", 1: "muted", 2: "found" },
              caption: "7 and 21 are present",
            },
            {
              kind: "array",
              label: "nums",
              values: [7, 21, 3],
              states: { 0: "active", 1: "compare", 2: "visited" },
            },
          ],
        },
        {
          title: "Union 7 and 21",
          body:
            "`parent[find(21)] = find(7)`: `find(21)` walks 21 → 3 and returns 3, so `parent[3] = 7`. The chain is now 21 → 3 → 7.\n\nPath compression inside `find` flattens chains like this as they are walked, keeping lookups nearly constant time. No other prime up to 21 has a multiple in `nums`, so the sieve is done.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "3", value: "7", state: "new" },
                { key: "7", value: "7" },
                { key: "21", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Sorted check → true",
          body:
            "Compare `nums` with `sorted(nums)` position by position: `find(7)`, `find(21)` and `find(3)` all resolve to root 7.\n\nEvery value can reach the position the sorted array needs it in, so the answer is `true`. The sieve costs `O(m log log m)` and the unions are almost linear.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            { kind: "array", label: "nums", values: [7, 21, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "sorted", values: [3, 7, 21], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "true", sub: "all roots equal 7" },
          ],
        },
      ],
    },
  ],
};
