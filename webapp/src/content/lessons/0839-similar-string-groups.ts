import type { Lesson } from "../../lib/types";

export const similarStringGroups: Lesson = {
  question: 839,
  statement:
    "Two strings are **similar** if they are equal, or if swapping two letters at different positions of one turns it into the other. Similarity spreads: if `a ~ b` and `b ~ c`, then `a`, `b` and `c` belong to the same group. Given a list of strings `strs`, return the number of groups.",
  example: {
    input: 'strs = ["tars","rats","arts","star"]',
    output: "2",
    explanation:
      "`tars ~ rats` (swap t and r) and `rats ~ arts` (swap r and a), so those three form one group. `star` is similar to none of them, so it is a group of its own.",
  },
  tags: ["Array", "String", "Hash Table", "Union Find"],
  approaches: [
    {
      id: "dfs-components",
      name: "Similarity graph + DFS",
      tagline: "Check every pair, then walk the graph and count connected components.",
      time: "O(n² · L)",
      space: "O(n)",
      pseudocode: [
        "def similar(a, b):",
        "    if a == b: return True",
        "    diff = positions where a and b differ",
        "    return len(diff) == 2 and a[diff[0]] == b[diff[1]] and a[diff[1]] == b[diff[0]]",
        "seen = [False] * n",
        "groups = 0",
        "for start in range(n):",
        "    if seen[start]: continue",
        "    stack = [start]; seen[start] = True",
        "    groups += 1",
        "    while stack:",
        "        u = stack.pop()",
        "        for v in range(n):",
        "            if not seen[v] and similar(strs[u], strs[v]):",
        "                seen[v] = True; stack.append(v)",
        "return groups",
      ],
      code: `def num_similar_groups(strs):
    def similar(a, b):
        diff = [i for i in range(len(a)) if a[i] != b[i]]
        if not diff:
            return True
        return (len(diff) == 2 and a[diff[0]] == b[diff[1]]
                and a[diff[1]] == b[diff[0]])

    n = len(strs)
    seen = [False] * n
    groups = 0
    for start in range(n):
        if seen[start]:
            continue
        stack, seen[start] = [start], True
        groups += 1
        while stack:
            u = stack.pop()
            for v in range(n):
                if not seen[v] and similar(strs[u], strs[v]):
                    seen[v] = True
                    stack.append(v)
    return groups`,
      steps: [
        {
          title: "Start a component at index 0",
          body:
            "We need the connected components of the graph where an edge means 'is similar'. Open the first component at index 0: mark it seen, push it on the stack, and count one group.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["tars", "rats", "arts", "star"],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "0" }] },
            {
              kind: "vars",
              items: [
                { name: "groups", value: "1" },
                { name: "seen", value: "T F F F" },
              ],
            },
          ],
        },
        {
          title: "Pop 0, compare with v = 1",
          body:
            "`u = 0`. For `v = 1`, `similar('tars', 'rats')` first collects the mismatching positions: index 0 (`t` vs `r`) and index 2 (`r` vs `t`).\n\nExactly two mismatches - but we still have to verify they are mirror images: `tars[0] = t = rats[2]` and `tars[2] = r = rats[0]`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tars",
              chars: true,
              values: ["t", "a", "r", "s"],
              states: { 0: "compare", 2: "compare" },
            },
            {
              kind: "array",
              label: "rats",
              chars: true,
              values: ["r", "a", "t", "s"],
              states: { 0: "compare", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "diff", value: "[0, 2]" }] },
          ],
        },
        {
          title: "Mirror images → similar → push 1",
          body:
            "The two mismatch pairs cross-match, so one swap (`t` ↔ `r`) turns `tars` into `rats`: similar. Index 1 is marked seen and pushed on the stack.\n\nFor `v = 2` and `v = 3` the diff list is longer than two entries, so they will be rejected.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["tars", "rats", "arts", "star"],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "[0, 2]" },
                { name: "swap works", value: "yes", state: "found" },
                { name: "seen", value: "T T F F" },
              ],
            },
          ],
        },
        {
          title: "v = 2: three mismatches → reject",
          body:
            "`tars` vs `arts` differs at 0 (`t` vs `a`), 1 (`a` vs `r`) and 2 (`r` vs `t`). Three mismatches can never be fixed by one swap, so `len(diff) == 2` is already false.\n\nIndex 2 stays unseen.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["tars", "rats", "arts", "star"],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "v", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "[0, 1, 2]" },
                { name: "len(diff)", value: "3 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "v = 3: every position differs",
          body:
            "`tars` vs `star`: `t/s`, `a/t`, `r/a`, `s/r` - all four positions differ, so `diff` has length 4. Reject again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["tars", "rats", "arts", "star"],
              states: { 0: "active", 3: "compare" },
              pointers: [{ name: "v", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "[0, 1, 2, 3]" },
                { name: "len(diff)", value: "4 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 1: rats vs arts → push 2",
          body:
            "The stack held 1, so `u = 1`. `rats` vs `arts` differs only at 0 (`r` vs `a`) and 1 (`a` vs `r`) - a clean mirror swap.\n\nIndex 2 is marked seen and pushed. The DFS keeps growing the same component through the chain `tars ~ rats ~ arts`.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "rats",
              chars: true,
              values: ["r", "a", "t", "s"],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "array",
              label: "arts",
              chars: true,
              values: ["a", "r", "t", "s"],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }] },
            { kind: "vars", items: [{ name: "seen", value: "T T T F" }] },
          ],
        },
        {
          title: "Pop 2: no new neighbours",
          body:
            "`u = 2` (`arts`): v = 0 and v = 1 are already seen, and `arts` vs `star` has four mismatches. The stack drains - the first component is `{tars, rats, arts}`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["tars", "rats", "arts", "star"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "u", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "seen", value: "T T T F" }] },
          ],
        },
        {
          title: "start = 3: second component",
          body:
            "Index 3 is still unseen, so the outer loop opens a second group: `star` is pushed, but it is similar to no unseen string. The stack empties immediately and `groups` ends at 2.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["tars", "rats", "arts", "star"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "start", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }] },
            { kind: "answer", label: "return", value: "2", sub: "O(n² · L) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "union-find-pairs",
      name: "Union-find on every pair",
      tagline: "Each string starts as its own set; every similar pair merges two sets.",
      time: "O(n² · L)",
      space: "O(n)",
      pseudocode: [
        "parent = list(range(n))",
        "def find(x):",
        "    while parent[x] != x:",
        "        parent[x] = parent[parent[x]]      # path halving",
        "        x = parent[x]",
        "    return x",
        "for i in range(n):",
        "    for j in range(i+1, n):",
        "        if similar(strs[i], strs[j]) and find(i) != find(j):",
        "            parent[find(j)] = find(i)",
        "return number of distinct find(i)",
      ],
      code: `def num_similar_groups(strs):
    def similar(a, b):
        diff = [i for i in range(len(a)) if a[i] != b[i]]
        return not diff or (len(diff) == 2 and a[diff[0]] == b[diff[1]]
                            and a[diff[1]] == b[diff[0]])

    n = len(strs)
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]      # path halving
            x = parent[x]
        return x

    for i in range(n):
        for j in range(i + 1, n):
            if similar(strs[i], strs[j]) and find(i) != find(j):
                parent[find(j)] = find(i)
    return len({find(i) for i in range(n)})`,
      steps: [
        {
          title: "Four strings, four sets",
          body:
            "Union-find stores one representative per set: initially `parent[i] = i`, so there are four singleton sets.\n\nA merge is just `parent[root_b] = root_a` - the number of distinct roots is the number of groups.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
              caption: "cell i holds the parent of string i",
            },
            { kind: "vars", items: [{ name: "groups", value: "4" }] },
          ],
        },
        {
          title: "Pair (0,1): tars vs rats",
          body:
            "`tars` and `rats` differ at 0 and 2, and the mismatches are mirror images (`t` ↔ `r`). So they are similar and should end up in one set.\n\nCompute that first, then touch the parent array.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["tars", "rats", "arts", "star"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "diff", value: "[0, 2]" }, { name: "similar", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Roots 0 and 1 differ → merge",
          body:
            "`find(0) = 0` and `find(1) = 1` - two different sets, so `parent[1] = 0`. Now 0 and 1 share one root and the group count drops to 3.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
              states: { 1: "found" },
              connectors: [{ from: 1, to: 0, label: "union", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "groups", value: "3" }] },
          ],
        },
        {
          title: "Pair (0,2): three mismatches",
          body:
            "`tars` vs `arts` differs at 0, 1 and 2 - no single swap can fix three positions, so no merge.\n\nThe parent array is untouched.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
            },
            { kind: "vars", items: [{ name: "diff", value: "[0, 1, 2]" }, { name: "similar", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Pair (1,2): rats vs arts → merge",
          body:
            "`rats` vs `arts` differs at 0 and 1, mirrored - similar. `find(1) = 0` and `find(2) = 2` differ, so `parent[2] = 0`.\n\nThe set `{0, 1, 2}` now has root 0 and the count drops to 2.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 0, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
              states: { 2: "found" },
              connectors: [{ from: 2, to: 0, label: "union", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "groups", value: "2" }] },
          ],
        },
        {
          title: "The remaining pairs fail",
          body:
            "`(0,3)`, `(1,3)` and `(2,3)` all compare with `star`, which differs from every other word in all four positions. No further merge happens.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 0, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
              states: { 3: "compare" },
            },
            { kind: "vars", items: [{ name: "similar to star", value: "none", state: "muted" }] },
          ],
        },
        {
          title: "Count distinct roots",
          body:
            "`find` on each index returns `0, 0, 0, 3` - two distinct roots, so the answer is 2.\n\nEvery pair is compared once: O(n²) similarity checks of O(L) each.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "root of each",
              values: [0, 0, 0, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "{tars, rats, arts} and {star}" },
          ],
        },
      ],
    },
    {
      id: "anagram-buckets",
      name: "Anagram buckets + union-find",
      tagline: "Only anagrams can be one swap apart - bucket by sorted letters, then union inside each bucket.",
      time: "O(n · L log L + Σ b² · L)",
      space: "O(n)",
      pseudocode: [
        "buckets = {}                  # sorted word -> indices",
        "for i, word in enumerate(strs):",
        "    buckets[sorted(word)].append(i)",
        "parent = list(range(n))       # union-find as before",
        "for members in buckets.values():",
        "    for every pair (i, j) in members:",
        "        if similar(strs[i], strs[j]) and find(i) != find(j):",
        "            parent[find(j)] = find(i)",
        "return number of distinct find(i)",
      ],
      code: `def num_similar_groups(strs):
    parent = list(range(len(strs)))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def similar(a, b):
        diff = [i for i in range(len(a)) if a[i] != b[i]]
        return not diff or (len(diff) == 2 and a[diff[0]] == b[diff[1]]
                            and a[diff[1]] == b[diff[0]])

    buckets = {}
    for i, word in enumerate(strs):
        buckets.setdefault(''.join(sorted(word)), []).append(i)
    for members in buckets.values():
        for x, i in enumerate(members):
            for j in members[x + 1:]:
                if similar(strs[i], strs[j]) and find(i) != find(j):
                    parent[find(j)] = find(i)
    return len({find(i) for i in range(len(strs))})`,
      steps: [
        {
          title: "Sort each word for a signature",
          body:
            "A single swap only rearranges letters, so two similar strings must contain exactly the same multiset of characters. Sorting each word gives a cheap signature for that multiset: `tars` → `arst`.\n\nWords with different signatures can never merge.",
          pseudoLine: 3,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["tars", "rats", "arts", "star"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "hash",
              label: "sorted(word)",
              entries: [
                { key: "tars", value: "arst" },
                { key: "rats", value: "arst" },
                { key: "arts", value: "arst" },
                { key: "star", value: "arst" },
              ],
            },
          ],
        },
        {
          title: "All four share one bucket",
          body:
            "The buckets map `arst` → `[0, 1, 2, 3]`. Compare with the all-pairs approach: with 10,000 random words most buckets hold a single word, so the expensive O(bucket²) comparisons almost never run.\n\nThe bucket is only a candidate filter - anagrams are not automatically similar, as `star` is about to show.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [{ key: "arst", value: "[0, 1, 2, 3]", state: "active" }],
            },
            { kind: "vars", items: [{ name: "pairs in this bucket", value: "6 = C(4, 2)" }] },
          ],
        },
        {
          title: "(0,1): tars vs rats → union",
          body:
            "Inside the bucket, compare the first pair: `tars` vs `rats` differs at 0 and 2, mirrored - similar. Roots 0 and 1 differ, so `parent[1] = 0`.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
              states: { 1: "found" },
              connectors: [{ from: 1, to: 0, label: "union", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "diff", value: "[0, 2]" }, { name: "groups", value: "3" }] },
          ],
        },
        {
          title: "(0,2): three mismatches → skip",
          body:
            "`tars` vs `arts` differs at 0, 1 and 2 - not a single swap. No merge, even though the two words sit in the same anagram bucket.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
            },
            { kind: "vars", items: [{ name: "diff", value: "[0, 1, 2]" }, { name: "similar", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "(0,3): star differs everywhere",
          body:
            "`tars` vs `star`: all four positions differ, so no merge. The anagram bucket could not rule this pair out - only the swap check can.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
            },
            { kind: "vars", items: [{ name: "diff", value: "[0, 1, 2, 3]" }, { name: "similar", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "(1,2): rats vs arts → union",
          body:
            "`rats` vs `arts` differs at 0 and 1, mirrored - similar. `find(1) = 0`, `find(2) = 2`, so `parent[2] = 0` and the count drops to 2.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 0, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
              states: { 2: "found" },
              connectors: [{ from: 2, to: 0, label: "union", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "diff", value: "[0, 1]" }, { name: "groups", value: "2" }] },
          ],
        },
        {
          title: "(1,3) and (2,3): star fails both",
          body:
            "`rats` vs `star` and `arts` vs `star` each differ in all four positions. The parent array stays `[0, 0, 0, 3]`.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 0, 3],
              indexLabels: ["tars", "rats", "arts", "star"],
              states: { 3: "compare" },
            },
            { kind: "vars", items: [{ name: "diff", value: "4 and 4" }, { name: "similar", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Count roots → 2",
          body:
            "`find` gives `0, 0, 0, 3`: two groups, `{tars, rats, arts}` and `{star}`.\n\nThe bucket only decides *which* pairs are worth checking - the swap check and union-find still do the real work.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "buckets used",
              entries: [{ key: "arst", value: "[0, 1, 2, 3] → 2 roots" }],
            },
            { kind: "answer", label: "return", value: "2", sub: "Σ over buckets, not all n² pairs" },
          ],
        },
      ],
    },
  ],
};
