import type { Lesson } from "../../lib/types";

export const minimizeHammingDistance: Lesson = {
  question: 1722,
  statement:
    "You are given two integer arrays `source` and `target` of length `n`, and a list of allowed index pairs. For every pair `[i, j]` in `allowedSwaps` you may swap `source[i]` and `source[j]` any number of times. Return the minimum Hamming distance between `source` and `target` after any sequence of swaps.",
  example: {
    input: "source = [1, 2, 3, 4], target = [2, 1, 4, 5], allowedSwaps = [[0, 1], [2, 3]]",
    output: "1",
    explanation:
      "Indices {0, 1} can exchange values: source has {1, 2}, target needs {2, 1} - both positions can match. Indices {2, 3}: source has {3, 4}, target needs {4, 5} - 5 has no partner, so one position must differ.",
  },
  tags: ["Array", "Graph", "Union Find"],
  approaches: [
    {
      id: "flood-fill-components",
      name: "Flood fill components + counters",
      tagline: "Swaps make a graph - each connected group can be permuted freely, so count value mismatches group by group.",
      time: "O(n + m) where m = len(allowedSwaps)",
      space: "O(n + m)",
      pseudocode: [
        "adj = [[] for each index]",
        "for i, j in allowedSwaps: connect i and j",
        "seen = set(); result = 0",
        "for i in range(n):",
        "    if i in seen: continue",
        "    comp = flood fill from i",
        "    src = Counter(source[j] for j in comp)",
        "    tgt = Counter(target[j] for j in comp)",
        "    result += sum((src - tgt).values())",
        "return result",
      ],
      code: `def minimum_hamming_distance(source, target, allowedSwaps):
    n = len(source)
    adj = [[] for _ in range(n)]
    for i, j in allowedSwaps:
        adj[i].append(j)
        adj[j].append(i)
    seen, result = set(), 0
    for i in range(n):
        if i in seen:
            continue
        comp, stack = [], [i]
        while stack:
            node = stack.pop()
            if node in seen:
                continue
            seen.add(node)
            comp.append(node)
            stack.extend(adj[node])
        src = Counter(source[j] for j in comp)
        tgt = Counter(target[j] for j in comp)
        result += sum((src - tgt).values())
    return result`,
      steps: [
        {
          title: "Swaps become graph edges",
          body:
            "A swap is undirected and repeatable, so every index connected by allowed swaps can exchange values with every other one in its group. Build an adjacency list: each pair adds both directions.\n\nIn the example, 0 ↔ 1 and 2 ↔ 3 form two separate groups.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "source / target",
              rows: [
                [1, 2, 3, 4],
                [2, 1, 4, 5],
              ],
              caption: "row 0 = source · row 1 = target · columns = indices",
            },
            {
              kind: "array",
              label: "indices",
              values: [0, 1, 2, 3],
              connectors: [
                { from: 0, to: 1, label: "swap", tone: "amber" },
                { from: 2, to: 3, label: "swap", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[0]" },
                { key: "2", value: "[3]" },
                { key: "3", value: "[2]" },
              ],
            },
          ],
        },
        {
          title: "Flood fill starts at index 0",
          body:
            "The outer loop reaches index 0 and it is not in `seen`, so a new component begins: `comp = []`, `stack = [0]`.\n\nThe stack drives the walk; `seen` prevents visiting an index twice.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "indices",
              values: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "0", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{}" },
                { name: "comp", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Component {0, 1} complete",
          body:
            "Pop 0 → add it to `seen` and `comp`, push neighbour 1. Pop 1 → add it, push 0 back. Pop 0 again → already seen, discarded. The stack empties, so the component is exactly `[0, 1]`.\n\nEvery index in this component can trade values with every other, so their positions can be filled from the multiset of their source values.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "indices",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "muted" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{0, 1}" },
                { name: "comp", value: "[0, 1]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count values in {0, 1}",
          body:
            "For this component, count how often each value appears in `source` and in `target` at those indices.\n\nsource: 1 and 2. target: 2 and 1 - the same multiset, just reordered.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "source / target",
              rows: [
                [1, 2, 3, 4],
                [2, 1, 4, 5],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "columns 0 and 1 belong to this component",
            },
            {
              kind: "hash",
              label: "src count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "tgt count",
              entries: [
                { key: "2", value: "1" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "src − tgt is empty → +0",
          body:
            "`Counter` subtraction keeps only values that appear more often in `source`. Both counts cancel here, so the sum is 0 - no mismatch is forced in this component.\n\n`result` stays at 0.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            { kind: "hash", label: "src − tgt", entries: [], emptyHint: "empty - every value matched" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "Component {2, 3} complete",
          body:
            "The next unseen index is 2. 0 and 1 are skipped because they are in `seen`; the fill from 2 reaches 3 and stops - the second component is `[2, 3]`.\n\nAfter this, every index belongs to exactly one component.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "indices",
              values: [0, 1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{0, 1, 2, 3}" },
                { name: "comp", value: "[2, 3]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count values in {2, 3}",
          body:
            "Same counting for the second component: source contributes 3 and 4, target asks for 4 and 5.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "source / target",
              rows: [
                [1, 2, 3, 4],
                [2, 1, 4, 5],
              ],
              states: { "0,2": "active", "0,3": "active", "1,2": "active", "1,3": "active" },
              caption: "columns 2 and 3 belong to this component",
            },
            {
              kind: "hash",
              label: "src count",
              entries: [
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "tgt count",
              entries: [
                { key: "4", value: "1" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "One extra 3 → result 1",
          body:
            "Subtracting: 4 cancels 4, but source's 3 has no partner and target's 5 has no source value. The leftover `{3: 1}` sums to 1, so one position in this component must mismatch.\n\n`result = 0 + 1 = 1`.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "src − tgt",
              entries: [{ key: "3", value: "1 extra", state: "found" }],
              emptyHint: "nothing left over",
            },
            { kind: "calc", label: "result", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "All components were processed. The only forced mismatch is the 5 that no swap can ever bring in.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "component {0,1} costs 0 · component {2,3} costs 1" }],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find + counters",
      tagline: "Merge swap pairs into sets with near-constant find, then run the same counter check per root.",
      time: "O((n + m) · α(n)) ≈ O(n + m)",
      space: "O(n)",
      pseudocode: [
        "parent = list(range(n))",
        "find(x): follow parents, compress the path",
        "for i, j in allowedSwaps:",
        "    parent[find(i)] = find(j)",
        "groups = defaultdict(list)",
        "for i in range(n):",
        "    groups[find(i)].append(i)",
        "result = 0",
        "for comp in groups.values():",
        "    src = Counter(source[j] for j in comp)",
        "    tgt = Counter(target[j] for j in comp)",
        "    result += sum((src - tgt).values())",
        "return result",
      ],
      code: `def minimum_hamming_distance(source, target, allowedSwaps):
    parent = list(range(len(source)))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for i, j in allowedSwaps:
        parent[find(i)] = find(j)
    groups = defaultdict(list)
    for i in range(len(source)):
        groups[find(i)].append(i)
    result = 0
    for comp in groups.values():
        src = Counter(source[j] for j in comp)
        tgt = Counter(target[j] for j in comp)
        result += sum((src - tgt).values())
    return result`,
      steps: [
        {
          title: "Every index is its own set",
          body:
            "`parent[x]` is x's parent; a root points at itself. Initially `parent = [0, 1, 2, 3]`, so there are four singleton sets.\n\nUnion-Find answers one question very fast: are two indices in the same swappable group?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "index = element · value = its parent",
            },
          ],
        },
        {
          title: "Union [0, 1]: find both roots",
          body:
            "For the pair `[0, 1]`, first look up each root. `find` climbs parent pointers until a node points at itself: `find(0) = 0`, `find(1) = 1`.\n\nTwo different roots mean the sets are still separate.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(0)", value: "0" },
                { name: "find(1)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Attach 0 under 1 → [1, 1, 2, 3]",
          body:
            "`parent[find(i)] = find(j)` makes the root of 0 point at the root of 1. The sets {0} and {1} become one, so 0 and 1 can now exchange values.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2, 3],
              states: { 0: "found", 1: "found" },
              caption: "0 now points at root 1",
            },
          ],
        },
        {
          title: "Union [2, 3] → [1, 1, 3, 3]",
          body:
            "The second pair merges 2 and 3 the same way: `parent[2] = 3`.\n\nNow the parent array encodes both swap groups.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 3, 3],
              states: { 2: "found", 3: "found" },
              caption: "2 now points at root 3",
            },
          ],
        },
        {
          title: "Group indices by root",
          body:
            "Walk every index once and append it to the bucket of its root: `find(0) = find(1) = 1` and `find(2) = find(3) = 3`.\n\nThe buckets are exactly the components the flood fill found, without any graph traversal.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "1", value: "[0, 1]" },
                { key: "3", value: "[2, 3]" },
              ],
            },
          ],
        },
        {
          title: "Count values in {0, 1}",
          body:
            "For each component, count the source values and the target values at its indices.\n\nHere both multisets are {1, 2} - a perfect match is possible.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "source / target",
              rows: [
                [1, 2, 3, 4],
                [2, 1, 4, 5],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "columns 0 and 1 belong to this component",
            },
            {
              kind: "hash",
              label: "src count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "tgt count",
              entries: [
                { key: "2", value: "1" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Empty difference → result 0",
          body:
            "`src - tgt` is empty, so this component adds 0 to `result`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "src − tgt", entries: [], emptyHint: "empty - every value matched" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "Count values in {2, 3}",
          body:
            "The second component: source has {3, 4}, target needs {4, 5}.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "source / target",
              rows: [
                [1, 2, 3, 4],
                [2, 1, 4, 5],
              ],
              states: { "0,2": "active", "0,3": "active", "1,2": "active", "1,3": "active" },
              caption: "columns 2 and 3 belong to this component",
            },
            {
              kind: "hash",
              label: "src count",
              entries: [
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "tgt count",
              entries: [
                { key: "4", value: "1" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "One extra 3 → result 1",
          body:
            "The 4s cancel; the leftover 3 has no target partner. `result = 0 + 1 = 1`.\n\nEach index is touched a constant number of times plus the `find` calls, so the whole thing is near-linear.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "src − tgt",
              entries: [{ key: "3", value: "1 extra", state: "found" }],
              emptyHint: "nothing left over",
            },
            { kind: "calc", label: "result", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "Path compression keeps `find` nearly constant, so Union-Find matches the flood fill's result with less traversal bookkeeping.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "groups {0,1} and {2,3} · 1 unmatched value" }],
        },
      ],
    },
  ],
};
