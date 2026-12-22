import type { Lesson } from "../../lib/types";

export const smallestStringWithSwaps: Lesson = {
  question: 1202,
  statement:
    "You are given a string `s` and a list of index pairs. For any pair `[a, b]` you may swap the characters at `s[a]` and `s[b]`, as many times as you like. Return the lexicographically smallest string that `s` can become.",
  example: {
    input: 's = "dcab", pairs = [[0,3],[1,2]]',
    output: '"bacd"',
    explanation: 'Swap s[0] and s[3] → "bcad", then swap s[1] and s[2] → "bacd". No smaller arrangement is reachable.',
  },
  tags: ["Hash Table", "String", "Depth-First Search", "Breadth-First Search", "Union Find", "Sorting"],
  approaches: [
    {
      id: "explore-all-strings",
      name: "Explore every reachable string",
      tagline: "Strings are nodes and swaps are edges - walk the whole swap graph and keep the smallest string seen.",
      time: "O(n! · n) worst case",
      space: "O(n!)",
      pseudocode: [
        "seen, frontier, best = {s}, [s], s",
        "while frontier:",
        "    cur = frontier.pop()",
        "    for i, j in pairs:",
        "        nxt = cur with cur[i], cur[j] swapped",
        "        if nxt not in seen:",
        "            seen.add(nxt); frontier.append(nxt)",
        "            best = min(best, nxt)",
        "return best",
      ],
      code: `def smallest_string_with_swaps(s, pairs):
    seen = {s}
    frontier = [s]
    best = s
    while frontier:
        cur = frontier.pop()
        for i, j in pairs:
            nxt = list(cur)
            nxt[i], nxt[j] = nxt[j], nxt[i]
            nxt = "".join(nxt)
            if nxt not in seen:
                seen.add(nxt)
                frontier.append(nxt)
                best = min(best, nxt)
    return best`,
      steps: [
        {
          title: "Start with one string: dcab",
          body:
            "A swap always turns a reachable string into another reachable string, so the reachable set is a graph we can walk exhaustively: strings are nodes, legal swaps are edges.\n\n`seen` records what we visited, `frontier` holds strings left to expand, and `best` is the smallest string found so far - initially `s = 'dcab'` itself.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["d", "c", "a", "b"] },
            { kind: "hash", label: "seen", entries: [{ key: "dcab", value: "start" }] },
            {
              kind: "vars",
              items: [
                { name: "frontier", value: "['dcab']" },
                { name: "best", value: "'dcab'" },
              ],
            },
          ],
        },
        {
          title: "Swap pair [0, 3]: d ↔ b",
          body:
            "Pop `dcab` and apply the first pair `[0, 3]`: exchange the characters at those two indices.\n\n`d` and `b` trade places, giving `bcad`. This is only the computation - whether to keep it comes next.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["d", "c", "a", "b"],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "d ↔ b", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "'bcad'" }] },
          ],
        },
        {
          title: "bcad is new → keep it",
          body:
            "Look `bcad` up in `seen`: absent, so add it and push it onto the frontier.\n\nThen compare it with `best`: `bcad < dcab` is decided by the very first character, `b < d` → true, so `best` becomes `bcad`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "dcab", value: "start", state: "muted" },
                { key: "bcad", value: "new", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "'bcad'",
              op: "<",
              right: "'dcab'",
              result: "true",
              verdict: "match",
              verdictText: "b < d → new best",
            },
            {
              kind: "vars",
              items: [
                { name: "frontier", value: "[bcad]" },
                { name: "best", value: "'bcad'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Back to dcab: swap [1, 2] → dacb",
          body:
            "The loop continues with the same string and the second pair `[1, 2]`: `c` and `a` swap, giving `dacb`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cur",
              chars: true,
              values: ["d", "c", "a", "b"],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "c ↔ a", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "'dacb'" }] },
          ],
        },
        {
          title: "dacb is new, but not smaller",
          body:
            "`dacb` is unseen too, so the frontier becomes `[bcad, dacb]`.\n\nThe comparison keeps the old best: `dacb < bcad` is false because `d > b` at the first character.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "dcab", value: "start", state: "muted" },
                { key: "bcad", value: "kept" },
                { key: "dacb", value: "new", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "'dacb'",
              op: "<",
              right: "'bcad'",
              result: "false",
              verdict: "too-big",
              verdictText: "d > b → best unchanged",
            },
            {
              kind: "vars",
              items: [
                { name: "frontier", value: "[bcad, dacb]" },
                { name: "best", value: "'bcad'" },
              ],
            },
          ],
        },
        {
          title: "Pop dacb: [0, 3] gives bacd",
          body:
            "`frontier.pop()` takes the last string, so `dacb` is expanded next. Pair `[0, 3]` swaps `d` and `b`, giving `bacd`. Pair `[1, 2]` swaps `a` and `c` → `dcab`, already seen, discard.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cur = dacb",
              chars: true,
              values: ["d", "a", "c", "b"],
              states: { 0: "active", 3: "compare" },
              connectors: [
                { from: 0, to: 3, label: "d ↔ b", tone: "amber" },
                { from: 1, to: 2, label: "back to dcab", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "'bacd'" }] },
          ],
        },
        {
          title: "bacd becomes the best",
          body:
            "`bacd` is unseen → frontier `[bcad, bacd]`.\n\nCompare: `bacd < bcad` → the first characters are equal (`b = b`), then `a < c` → true. `best` drops to `bacd`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "dcab", value: "start", state: "muted" },
                { key: "bcad", value: "kept", state: "muted" },
                { key: "dacb", value: "kept" },
                { key: "bacd", value: "new", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "'bacd'",
              op: "<",
              right: "'bcad'",
              result: "true",
              verdict: "match",
              verdictText: "b = b, then a < c",
            },
            {
              kind: "vars",
              items: [
                { name: "frontier", value: "[bcad, bacd]" },
                { name: "best", value: "'bacd'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Frontier drains → return bacd",
          body:
            "Expanding `bacd` and then `bcad` produces only strings already in `seen`. The frontier empties.\n\nAll four reachable strings were `dcab, bcad, dacb, bacd`, and the smallest is `bacd`. The walk was exhaustive, so nothing better exists.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "seen (final)",
              entries: [
                { key: "dcab", value: "reachable" },
                { key: "bcad", value: "reachable" },
                { key: "dacb", value: "reachable" },
                { key: "bacd", value: "smallest", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"bacd"', sub: "smallest of the 4 reachable strings" },
          ],
        },
      ],
    },
    {
      id: "dfs-components",
      name: "DFS components + sort",
      tagline: "Find each connected component of the swap graph, then sort its characters into its positions.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "adj = defaultdict(list) from pairs",
        "seen = set(); result = list(s)",
        "for i in range(len(s)):",
        "    if i in seen: continue",
        "    component = []; dfs(i, component)",
        "    component.sort()",
        "    chars = sorted(result[k] for k in component)",
        "    for k, ch in zip(component, chars): result[k] = ch",
        'return "".join(result)',
      ],
      code: `from collections import defaultdict

def smallest_string_with_swaps(s, pairs):
    adj = defaultdict(list)
    for i, j in pairs:
        adj[i].append(j)
        adj[j].append(i)
    def dfs(i, seen, component):
        seen.add(i)
        component.append(i)
        for j in adj[i]:
            if j not in seen:
                dfs(j, seen, component)
    seen = set()
    result = list(s)
    for i in range(len(s)):
        if i in seen:
            continue
        component = []
        dfs(i, seen, component)
        component.sort()
        chars = sorted(result[k] for k in component)
        for k, ch in zip(component, chars):
            result[k] = ch
    return "".join(result)`,
      steps: [
        {
          title: "Swaps form an undirected graph",
          body:
            "If index 0 can swap with 3 then 3 can swap with 0 - the relation is symmetric. Build adjacency lists from the pairs.\n\nInside one connected component a character can travel anywhere: swap it along a path. Components never mix, so the problem splits into independent pieces.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "[3]" },
                { key: "1", value: "[2]" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[0]" },
              ],
            },
            { kind: "array", label: "s", chars: true, values: ["d", "c", "a", "b"] },
            { kind: "vars", items: [{ name: "pairs", value: "[[0, 3], [1, 2]]" }] },
          ],
        },
        {
          title: "i = 0 unseen → DFS visits 0 then 3",
          body:
            "The outer loop reaches index 0 first and it is not in `seen`, so `dfs(0)` starts: mark 0, then follow its only neighbour 3 and mark it too.\n\n3's neighbour 0 is already seen, so the walk returns. The component is `[0, 3]`.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "c", "a", "b"],
              states: { 0: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "visited", state: "found" },
                { key: "3", value: "visited", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=3 · neighbour 0 seen", state: "returning" },
                { name: "dfs", args: "i=0 · start", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Sort the component's positions and characters",
          body:
            "Two sorts happen here. The positions `[0, 3]` keep their order, and the characters living there are collected and sorted: `s[0] = d`, `s[3] = b` → `['b', 'd']`.\n\nSorting positions keeps the write-back aligned; sorting characters puts the smallest one first.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "c", "a", "b"],
              states: { 0: "active", 3: "active" },
              caption: "component = [0, 3]",
            },
            {
              kind: "vars",
              items: [
                { name: "component", value: "[0, 3]" },
                { name: "chars", value: "['b', 'd']", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Write back: 0 ← b, 3 ← d",
          body:
            "Zip positions with characters: `result[0] = 'b'` and `result[3] = 'd'`. The string becomes `bcad`.\n\nThe smallest character went to the smallest index of the component - that is what makes the result lexicographically smallest.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["b", "c", "a", "d"],
              states: { 0: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Second component: DFS visits 1 → 2",
          body:
            "The loop continues at i = 1, still unseen: `dfs(1)` marks 1, then 2, and 2's neighbour 1 is already seen. Component `[1, 2]`.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["b", "c", "a", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "visited", state: "muted" },
                { key: "1", value: "visited", state: "found" },
                { key: "2", value: "visited", state: "found" },
                { key: "3", value: "visited", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Sort and write back → bacd",
          body:
            "Characters at `[1, 2]` are `c` and `a` → sorted `['a', 'c']`. Write them into the same positions: `result[1] = 'a'`, `result[2] = 'c'`.\n\nEvery component has now been rearranged to its smallest arrangement.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["b", "a", "c", "d"],
              states: { 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "component", value: "[1, 2]" },
                { name: "chars", value: "['a', 'c']", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return bacd",
          body:
            "Each index is visited once by the DFS, and each component costs `k log k` to sort - total `O(n log n)`. Joining the characters gives the answer.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["b", "a", "c", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"bacd"', sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "union-find-sorted",
      name: "Union-find + sorted characters",
      tagline: "Union every pair into components, bucket the characters by root, then pop the smallest one for each position.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "parent = list(range(len(s)))",
        "for a, b in pairs:",
        "    ra, rb = find(a), find(b)",
        "    if ra != rb: parent[max(ra, rb)] = min(ra, rb)",
        "groups = defaultdict(list)",
        "for i, ch in enumerate(s):",
        "    groups[find(i)].append(ch)",
        "for chars in groups.values():",
        "    chars.sort(reverse=True)      # pop() then yields the smallest",
        "result = [groups[find(i)].pop() for i in range(len(s))]",
        'return "".join(result)',
      ],
      code: `from collections import defaultdict

def smallest_string_with_swaps(s, pairs):
    parent = list(range(len(s)))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for a, b in pairs:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[max(ra, rb)] = min(ra, rb)
    groups = defaultdict(list)
    for i, ch in enumerate(s):
        groups[find(i)].append(ch)
    for chars in groups.values():
        chars.sort(reverse=True)
    result = []
    for i in range(len(s)):
        result.append(groups[find(i)].pop())
    return "".join(result)`,
      steps: [
        {
          title: "parent: every index its own root",
          body:
            "Union-find keeps one representative per component. At the start nothing is merged: `parent = [0, 1, 2, 3]`, each index pointing at itself.\n\n`find(x)` walks up to the root, compressing the path on the way.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "parent", values: [0, 1, 2, 3], indexLabels: [0, 1, 2, 3] },
            { kind: "vars", items: [{ name: "s", value: "'dcab'" }, { name: "pairs", value: "[[0, 3], [1, 2]]" }] },
          ],
        },
        {
          title: "Pair [0, 3]: roots 0 and 3 differ",
          body:
            "Compute both roots first: `find(0) = 0`, `find(3) = 3`. They are different, so the two components merge - attach the larger root under the smaller: `parent[max(0, 3)] = parent[3] = 0`.\n\nUsing min/max keeps each root the smallest index of its component, which makes the next steps predictable.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "array", label: "parent", values: [0, 1, 2, 0], states: { 3: "found" }, indexLabels: [0, 1, 2, 3] },
            { kind: "vars", items: [{ name: "ra = find(0)", value: "0" }, { name: "rb = find(3)", value: "3" }, { name: "parent[3]", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Pair [1, 2]: parent[2] = 1",
          body:
            "Same procedure: `find(1) = 1`, `find(2) = 2`, different → `parent[max(1, 2)] = parent[2] = 1`.\n\nNow there are exactly two components: root 0 owns `{0, 3}` and root 1 owns `{1, 2}`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "array", label: "parent", values: [0, 1, 1, 0], states: { 2: "found" }, indexLabels: [0, 1, 2, 3] },
            { kind: "vars", items: [{ name: "ra = find(1)", value: "1" }, { name: "rb = find(2)", value: "2" }, { name: "parent[2]", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Bucket each character under its root",
          body:
            "Walk the string and append each character to the bucket of `find(i)`:\n\n`i = 0 → root 0 → d`, `i = 1 → root 1 → c`, `i = 2 → root 1 → a`, `i = 3 → root 0 → b`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "c", "a", "b"],
              indexLabels: [0, 1, 1, 0],
              caption: "label = find(index), the component root",
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "0", value: "[d, b]" },
                { key: "1", value: "[c, a]" },
              ],
            },
          ],
        },
        {
          title: "Sort each bucket descending",
          body:
            "Each bucket is sorted **descending**, so `pop()` - which removes the last element - always hands back the smallest remaining character.\n\nHere `['d', 'b']` and `['c', 'a']` were already descending, so they happen to look unchanged. Think of each bucket as a min-heap built backwards.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "groups (sorted)",
              entries: [
                { key: "0", value: "[d, b]  ← pop gives b" },
                { key: "1", value: "[c, a]  ← pop gives a" },
              ],
            },
          ],
        },
        {
          title: "Positions 0 and 1: pop b, then a",
          body:
            "For position 0, `find(0) = 0` → pop bucket 0 → `b` (bucket becomes `[d]`). For position 1, `find(1) = 1` → pop bucket 1 → `a` (bucket becomes `[c]`).\n\nResult so far: `ba`.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "groups after two pops",
              entries: [
                { key: "0", value: "[d]" },
                { key: "1", value: "[c]" },
              ],
            },
            { kind: "array", label: "result", chars: true, values: ["b", "a"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Positions 2 and 3: pop c, then d",
          body:
            "Position 2 also belongs to root 1 → pop `c`. Position 3 belongs to root 0 → pop `d`.\n\nEvery position received the smallest character still available in its component - the greedy choice that makes the whole string minimal.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "groups after four pops",
              entries: [
                { key: "0", value: "[]", state: "muted" },
                { key: "1", value: "[]", state: "muted" },
              ],
            },
            { kind: "array", label: "result", chars: true, values: ["b", "a", "c", "d"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Return bacd",
          body:
            "Union-find merges each pair with path compression, the bucketing is linear, and the sorts dominate: `O(n log n)` time, `O(n)` space.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            { kind: "answer", label: "return", value: '"bacd"', sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
