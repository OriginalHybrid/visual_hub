import type { Lesson } from "../../lib/types";

const NUMS = [4, 6, 15, 35];

export const largestComponentSize: Lesson = {
  question: 952,
  statement:
    "You are given an array `nums` of unique positive integers. Build a graph with one node per number and an edge between `nums[i]` and `nums[j]` whenever they share a common factor greater than 1. Return the size of the largest connected component - numbers may be connected through a chain of other numbers.",
  example: {
    input: "nums = [4, 6, 15, 35]",
    output: "4",
    explanation:
      "4-6 share 2, 6-15 share 3 and 15-35 share 5, so a chain links all four numbers.",
  },
  tags: ["Array", "Math", "Union Find", "Number Theory"],
  approaches: [
    {
      id: "pairwise-gcd-bfs",
      name: "Pairwise GCD + BFS",
      tagline: "Check every pair for a shared factor, then flood-fill each component.",
      time: "O(n² log M)",
      space: "O(n)",
      pseudocode: [
        "best = 0; visited = [False] * n",
        "for i in 0..n-1:",
        "    if visited[i]: continue",
        "    visited[i] = True; queue = [i]; size = 0",
        "    while queue:",
        "        u = queue.pop(); size += 1",
        "        for v in 0..n-1:",
        "            if not visited[v] and gcd(nums[u], nums[v]) > 1:",
        "                visited[v] = True; queue.append(v)",
        "    best = max(best, size)",
        "return best",
      ],
      code: `from math import gcd

def largest_component(nums):
    n = len(nums)
    visited = [False] * n
    best = 0
    for i in range(n):
        if visited[i]:
            continue
        visited[i] = True
        queue, size = [i], 0
        while queue:
            u = queue.pop()
            size += 1
            for v in range(n):
                if not visited[v] and gcd(nums[u], nums[v]) > 1:
                    visited[v] = True
                    queue.append(v)
        best = max(best, size)
    return best`,
      steps: [
        {
          title: "Start a component at index 0",
          body:
            "The outer loop looks for an index that is not visited yet. `visited[0]` is False, so index 0 (value 4) opens a new component: mark it visited, put it in the queue and reset `size = 0`.\n\nA small BFS will now collect every index connected to 0.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "visited", value: "[T, F, F, F]" },
                { name: "queue", value: "[0]" },
                { name: "size", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compute gcd(4, 6)",
          body:
            "Pop index 0 - `size` becomes 1 - and compare it with the other indices. For `v = 1` (value 6) the code computes `gcd(4, 6)`.\n\n4 = 2·2 and 6 = 2·3, so the greatest common divisor is 2. This step only computes it; the decision comes next.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "u", index: 0 },
                { name: "v", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "gcd?", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "gcd", right: "6", result: "2" },
            { kind: "vars", items: [{ name: "size", value: "1" }] },
          ],
        },
        {
          title: "2 > 1 → index 1 joins",
          body:
            "Now the test `gcd(...) > 1` runs: 2 > 1 is true, so 4 and 6 really share a factor. Mark index 1 visited and push it onto the queue.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "found" },
              pointers: [
                { name: "u", index: 0 },
                { name: "v", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "gcd",
              right: "6",
              result: "2",
              verdict: "match",
              verdictText: "2 > 1 → connect",
            },
            { kind: "vars", items: [{ name: "queue", value: "[1]" }] },
          ],
        },
        {
          title: "gcd(4, 15) and gcd(4, 35)",
          body:
            "The scan of neighbours continues for `u = 0`. With `v = 2` (15): 4 = 2·2 and 15 = 3·5 share nothing, gcd = 1. With `v = 3` (35): 35 = 5·7, again gcd = 1.\n\nNeither is greater than 1, so no more edges leave index 0.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: "4", op: "gcd", right: "15", result: "1" },
            { kind: "calc", left: "4", op: "gcd", right: "35", result: "1" },
            { kind: "vars", items: [{ name: "edge?", value: "no (1 is not > 1)" }] },
          ],
        },
        {
          title: "Pop 6 → compute gcd(6, 15)",
          body:
            "Index 0 is done, so the queue hands back index 1 (value 6) and `size` becomes 2. The next unvisited index is 2 (value 15): compute gcd(6, 15).\n\n6 = 2·3 and 15 = 3·5, so they share 3.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "active", 2: "compare", 3: "muted" },
              pointers: [
                { name: "u", index: 1 },
                { name: "v", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "gcd?", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "gcd", right: "15", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "size", value: "2" },
                { name: "queue", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "3 > 1 → 15 joins",
          body:
            "3 > 1, so index 2 joins the component: mark it visited and enqueue it.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "found", 3: "muted" },
            },
            {
              kind: "calc",
              left: "6",
              op: "gcd",
              right: "15",
              result: "3",
              verdict: "match",
              verdictText: "3 > 1 → connect",
            },
            { kind: "vars", items: [{ name: "queue", value: "[2]" }] },
          ],
        },
        {
          title: "Pop 15 → compute gcd(15, 35)",
          body:
            "Pop index 2, so `size` becomes 3. The only unvisited index left is 3 (value 35): compute gcd(15, 35).\n\n15 = 3·5 and 35 = 5·7 - the shared factor is 5.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare" },
              pointers: [
                { name: "u", index: 2 },
                { name: "v", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "gcd?", tone: "amber" }],
            },
            { kind: "calc", left: "15", op: "gcd", right: "35", result: "5" },
            { kind: "vars", items: [{ name: "size", value: "3" }] },
          ],
        },
        {
          title: "5 > 1 → 35 joins, size 4",
          body:
            "5 > 1, so index 3 joins too. Once it is popped, `size` reaches 4 and the queue empties - all four numbers sit in a single component.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[3] → []" },
                { name: "size", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "`best = max(0, 4) = 4`. Indices 1-3 are already visited, so the outer loop skips them and the function returns 4.\n\nThe cost: every component scan compares each pair of numbers, which is O(n²) gcd calls.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "one component holds all four numbers",
            },
          ],
        },
      ],
    },
    {
      id: "factor-groups-bfs",
      name: "Factor groups + BFS",
      tagline: "Group indices by prime factor, then walk groups instead of pairs.",
      time: "O(n·√M)",
      space: "O(n + p)",
      pseudocode: [
        "groups = {}                     # prime factor -> indices",
        "for i, x in enumerate(nums):",
        "    for f in factors(x):",
        "        groups[f].append(i)",
        "seen, best = set(), 0",
        "for start in 0..n-1:",
        "    if start in seen: continue",
        "    seen.add(start); queue = [start]; size = 0",
        "    while queue:",
        "        u = queue.popleft(); size += 1",
        "        for f in factors(nums[u]):",
        "            for v in groups[f]:",
        "                if v not in seen:",
        "                    seen.add(v); queue.append(v)",
        "    best = max(best, size)",
        "return best",
      ],
      code: `from collections import defaultdict, deque

def factors(x):
    fs, d = [], 2
    while d * d <= x:
        if x % d == 0:
            fs.append(d)
            while x % d == 0:
                x //= d
        d += 1
    if x > 1:
        fs.append(x)
    return fs

def largest_component(nums):
    groups = defaultdict(list)
    for i, x in enumerate(nums):
        for f in factors(x):
            groups[f].append(i)
    seen, best = set(), 0
    for start in range(len(nums)):
        if start in seen:
            continue
        seen.add(start)
        queue, size = deque([start]), 0
        while queue:
            u = queue.popleft()
            size += 1
            for f in factors(nums[u]):
                for v in groups[f]:
                    if v not in seen:
                        seen.add(v)
                        queue.append(v)
        best = max(best, size)
    return best`,
      steps: [
        {
          title: "Factor 4: only the prime 2",
          body:
            "Instead of comparing pairs, group indices by prime factor: `groups[f]` lists every index whose number is divisible by f. Two numbers share a factor exactly when they appear in the same group.\n\nFor 4: d = 2 divides it (2 × 2 = 4), so index 0 joins group 2. Both copies of 2 are stripped and 4 becomes 1 - nothing left to test.",
          pseudoLine: 4,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "2 divides 4",
            },
            { kind: "hash", label: "groups", entries: [{ key: "2", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "Factor 6: groups 2 and 3",
          body:
            "6 = 2 × 3, so both primes divide it: index 1 joins group 2 (together with 4) and group 3.",
          pseudoLine: 4,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "2 and 3 divide 6" },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "2", value: "[0, 1]", state: "found" },
                { key: "3", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Factor 15: groups 3 and 5",
          body:
            "15 = 3 × 5. Group 3 already contains index 1, so 15 is linked to the earlier numbers through 3. It also opens group 5.",
          pseudoLine: 4,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "3", op: "×", right: "5", result: "15", verdict: "match", verdictText: "3 and 5 divide 15" },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "2", value: "[0, 1]" },
                { key: "3", value: "[1, 2]", state: "found" },
                { key: "5", value: "[2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Factor 35: groups 5 and 7",
          body:
            "35 = 5 × 7. Group 5 now holds index 3 together with 15, and group 7 is new.\n\nThe groups form one chain: 2 links 4-6, 3 links 6-15, 5 links 15-35.",
          pseudoLine: 4,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "5", op: "×", right: "7", result: "35", verdict: "match", verdictText: "5 and 7 divide 35" },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "2", value: "[0, 1]" },
                { key: "3", value: "[1, 2]" },
                { key: "5", value: "[2, 3]", state: "found" },
                { key: "7", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "BFS from 0: group 2 holds [0, 1]",
          body:
            "Now walk the groups. Start at index 0: `seen = {0}`, queue = [0]. Pop 0 (size 1) and take its factor 2. Group 2 is [0, 1], so index 1 is reachable - it is not seen yet, so enqueue it.",
          pseudoLine: 12,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "u", index: 0 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "2", value: "[0, 1]", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{0, 1}" },
                { name: "queue", value: "[1]" },
                { name: "size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop 1: group 3 holds [1, 2]",
          body:
            "Index 1 (6) has factors 2 and 3. Group 2 only repeats [0, 1]; group 3 is [1, 2] and index 2 is new → enqueue it.",
          pseudoLine: 12,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "u", index: 1 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "2", value: "[0, 1]", state: "muted" },
                { key: "3", value: "[1, 2]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{0, 1, 2}" },
                { name: "queue", value: "[2]" },
                { name: "size", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: group 5 holds [2, 3]",
          body:
            "Index 2 (15) has factors 3 and 5. Group 3 is exhausted, group 5 = [2, 3] → index 3 enqueued.",
          pseudoLine: 12,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "u", index: 2 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "3", value: "[1, 2]", state: "muted" },
                { key: "5", value: "[2, 3]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{0, 1, 2, 3}" },
                { name: "queue", value: "[3]" },
                { name: "size", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pop 3: size 4, best = 4",
          body:
            "Index 3 (35) has factors 5 and 7; both groups only contain indices that are already seen, so nothing new is queued. `size` becomes 4, the queue empties and `best = 4`.",
          pseudoLine: 10,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "Every index has been seen, so no component can start again. Return 4.\n\nFactoring costs O(√M) per number, and each index is expanded once - far cheaper than checking all n² pairs.",
          pseudoLine: 16,
          codeLine: 35,
          visual: [
            {
              kind: "hash",
              label: "groups (final)",
              entries: [
                { key: "2", value: "[0, 1]" },
                { key: "3", value: "[1, 2]" },
                { key: "5", value: "[2, 3]" },
                { key: "7", value: "[3]" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "all four indices in one component" },
          ],
        },
      ],
    },
    {
      id: "prime-factor-union-find",
      name: "Union-find over prime factors",
      tagline: "Each prime factor owns one representative index; union numbers through their factors.",
      time: "O(n·f·α(n))",
      space: "O(n + p)",
      pseudocode: [
        "parent = [0..n-1]; size = [1] * n",
        "first = {}                      # prime factor -> first index",
        "for i, x in enumerate(nums):",
        "    for p in factors(x):",
        "        if p not in first:",
        "            first[p] = i",
        "        else:",
        "            ra, rb = find(i), find(first[p])",
        "            if ra != rb:",
        "                if size[ra] < size[rb]: swap ra, rb",
        "                parent[rb] = ra; size[ra] += size[rb]",
        "return max(size)",
      ],
      code: `def factors(x):
    fs, d = [], 2
    while d * d <= x:
        if x % d == 0:
            fs.append(d)
            while x % d == 0:
                x //= d
        d += 1
    if x > 1:
        fs.append(x)
    return fs

def largest_component(nums):
    parent = list(range(len(nums)))
    size = [1] * len(nums)

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    first = {}                       # prime factor -> first index seen
    for i, x in enumerate(nums):
        for p in factors(x):
            if p in first:
                ra, rb = find(i), find(first[p])
                if ra != rb:
                    if size[ra] < size[rb]:
                        ra, rb = rb, ra
                    parent[rb] = ra
                    size[ra] += size[rb]
            else:
                first[p] = i
    return max(size)`,
      steps: [
        {
          title: "Start with n separate components",
          body:
            "Union-find keeps a forest: `parent[i]` is the root above i, and `size[i]` counts the members when i is a root. Every number begins alone, so parent[i] = i and size[i] = 1.\n\nThe answer will be the largest value in `size` after all unions.",
          pseudoLine: 1,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "parent (index → root)",
              values: [0, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "bars", label: "size", values: [1, 1, 1, 1] },
          ],
        },
        {
          title: "Factor 4 → first[2] = 0",
          body:
            "For each number, take its prime factors. 4 = 2 × 2, so its only prime is 2. Factor 2 has not been seen yet, so record which index owns it: `first[2] = 0`.",
          pseudoLine: 6,
          codeLine: 34,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "match", verdictText: "prime factor 2" },
            { kind: "hash", label: "first", entries: [{ key: "2", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Factor 6 → primes 2 and 3",
          body:
            "6 = 2 × 3, so index 1 must be processed once for 2 and once for 3. The next steps handle 2 first - it already belongs to index 0.",
          pseudoLine: 4,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "primes 2 and 3" },
            { kind: "hash", label: "first", entries: [{ key: "2", value: "0" }] },
          ],
        },
        {
          title: "find(1) and find(0) before any union",
          body:
            "Factor 2 is already owned by index 0, so we need the roots of both indices. `find(1)` is 1 - it is its own root. `find(0)` is 0.\n\nThe roots are 1 and 0: different, so a union is needed.",
          pseudoLine: 8,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "parent (index → root)",
              values: [0, 1, 2, 3],
              states: { 0: "compare", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "find(1)", value: "1" },
                { name: "find(0)", value: "0" },
                { name: "same root?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Merge: parent[0] = 1, size[1] = 2",
          body:
            "Sizes are equal (1 and 1), so no swap: attach root 0 under root 1. Then add the sizes: `1 + 1 = 2`.",
          pseudoLine: 11,
          codeLine: 32,
          visual: [
            {
              kind: "array",
              label: "parent (index → root)",
              values: [1, 1, 2, 3],
              states: { 0: "found", 1: "active" },
            },
            { kind: "bars", label: "size", values: [1, 2, 1, 1], states: { 1: "found" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "size[1] = size[1] + size[0]" },
          ],
        },
        {
          title: "Next prime of 6: first[3] = 1",
          body:
            "The second factor of 6 is 3. Nothing owns 3 yet, so store it: `first[3] = 1`.",
          pseudoLine: 6,
          codeLine: 34,
          visual: [
            { kind: "hash", label: "first", entries: [{ key: "2", value: "0" }, { key: "3", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Factor 15 → roots 2 and 1",
          body:
            "15 = 3 × 5. Factor 3 is owned by index 1, so index 2 must join that component. First get the roots: `find(2) = 2`, `find(1) = 1`.\n\nThey differ, so a union follows.",
          pseudoLine: 8,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "×", right: "5", result: "15", verdict: "match", verdictText: "primes 3 and 5" },
            {
              kind: "array",
              label: "parent (index → root)",
              values: [1, 1, 2, 3],
              states: { 1: "compare", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "find(2)", value: "2" },
                { name: "find(1)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Smaller tree goes under bigger: size[1] = 3",
          body:
            "Here sizes differ: size[2] = 1 but size[1] = 2, so swap - the bigger root 1 stays on top. `parent[2] = 1` and `size[1] = 2 + 1 = 3`.\n\nBalancing by size keeps the trees shallow.",
          pseudoLine: 11,
          codeLine: 32,
          visual: [
            {
              kind: "array",
              label: "parent (index → root)",
              values: [1, 1, 1, 3],
              states: { 2: "found", 1: "active" },
            },
            { kind: "bars", label: "size", values: [1, 3, 1, 1], states: { 1: "found" } },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdictText: "size[1] = size[1] + size[2]" },
          ],
        },
        {
          title: "Next prime of 15: first[5] = 2",
          body: "The second factor of 15 is 5 - new, so `first[5] = 2`.",
          pseudoLine: 6,
          codeLine: 34,
          visual: [
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "2", value: "0" },
                { key: "3", value: "1" },
                { key: "5", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Factor 35 → roots 3 and 1",
          body:
            "35 = 5 × 7. Factor 5 is owned by index 2, whose root is 1. For index 3: `find(3) = 3`, `find(2) = 1`.\n\nDifferent roots again - union time.",
          pseudoLine: 8,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "5", op: "×", right: "7", result: "35", verdict: "match", verdictText: "primes 5 and 7" },
            {
              kind: "array",
              label: "parent (index → root)",
              values: [1, 1, 1, 3],
              states: { 2: "compare", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "find(3)", value: "3" },
                { name: "find(2)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Merge again: size[1] = 4",
          body:
            "size[3] = 1 is smaller than size[1] = 3, so root 3 is attached under root 1: `parent[3] = 1`, `size[1] = 3 + 1 = 4`.",
          pseudoLine: 11,
          codeLine: 32,
          visual: [
            {
              kind: "array",
              label: "parent (index → root)",
              values: [1, 1, 1, 1],
              states: { 3: "found", 1: "active" },
            },
            { kind: "bars", label: "size", values: [1, 4, 1, 1], states: { 1: "found" } },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdictText: "size[1] = size[1] + size[3]" },
          ],
        },
        {
          title: "Return max(size) = 4",
          body:
            "All four indices now hang under root 1, whose size is 4. Every factor was processed once, so the whole algorithm is near-linear in the number of prime factors.",
          pseudoLine: 12,
          codeLine: 35,
          visual: [
            {
              kind: "array",
              label: "parent (index → root)",
              values: [1, 1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "max(size) = 4" },
          ],
        },
      ],
    },
  ],
};
