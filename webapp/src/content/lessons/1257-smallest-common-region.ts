import type { Lesson } from "../../lib/types";

export const smallestCommonRegion: Lesson = {
  question: 1257,
  statement:
    "You are given `regions`, where each row `[r, c1, c2, ...]` says that `c1, c2, ...` are directly inside region `r`, plus two regions `region1` and `region2`. Return the smallest region that contains both of them - the lowest common ancestor of the two in the region tree.",
  example: {
    input:
      'regions = [["Earth","North America","South America"],["North America","United States","Canada"],["United States","New York","Boston"],["Canada","Ontario","Quebec"],["South America","Brazil"]], region1 = "Quebec", region2 = "New York"',
    output: '"North America"',
    explanation:
      "Quebec sits under Canada and New York under United States; both branches meet at North America.",
  },
  tags: ["Array", "Hash Table", "String", "Tree"],
  approaches: [
    {
      id: "compare-ancestor-pairs",
      name: "Compare every ancestor pair",
      tagline: "Climb both regions to the root, then test every ancestor of one against every ancestor of the other.",
      time: "O(d1·d2)",
      space: "O(d1 + d2)",
      pseudocode: [
        "parents = {child: parent for every row}",
        "path1 = [region1] and climb to the root",
        "path2 = [region2] and climb to the root",
        "for a in path1:            # closest ancestor first",
        "    for b in path2:",
        "        if a == b: return a",
      ],
      code: `def find_smallest_region(regions, region1, region2):
    parents = {}
    for region in regions:
        for child in region[1:]:
            parents[child] = region[0]
    path1 = [region1]
    while path1[-1] in parents:
        path1.append(parents[path1[-1]])
    path2 = [region2]
    while path2[-1] in parents:
        path2.append(parents[path2[-1]])
    for a in path1:
        for b in path2:
            if a == b:
                return a`,
      steps: [
        {
          title: "Each row: head owns the rest",
          body:
            "`regions` describes a tree. In every row the first name is a region and the names after it are its direct sub-regions: row 0 puts North America and South America inside Earth.\n\nWe need the smallest region containing both `Quebec` and `New York` - the lowest common ancestor of the two.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "regions (row → names)",
              entries: [
                { key: "0", value: "Earth, North America, South America" },
                { key: "1", value: "North America, United States, Canada" },
                { key: "2", value: "United States, New York, Boston" },
                { key: "3", value: "Canada, Ontario, Quebec" },
                { key: "4", value: "South America, Brazil" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "region1", value: "Quebec" },
                { name: "region2", value: "New York" },
              ],
            },
          ],
        },
        {
          title: "Flip rows into child → parent",
          body:
            "For every child after a row's head, record `parents[child] = region[0]`. Nine children give nine entries, because in a tree every region except the root has exactly one parent.\n\nQuebec points to Canada while New York points to United States - the two inputs already sit in different branches.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "parents",
              entries: [
                { key: "North America", value: "Earth" },
                { key: "South America", value: "Earth" },
                { key: "United States", value: "North America" },
                { key: "Canada", value: "North America" },
                { key: "New York", value: "United States", state: "found" },
                { key: "Boston", value: "United States" },
                { key: "Ontario", value: "Canada" },
                { key: "Quebec", value: "Canada", state: "found" },
                { key: "Brazil", value: "South America" },
              ],
            },
          ],
        },
        {
          title: "path1 starts at Quebec",
          body:
            "Build the first path by climbing. It starts as `[Quebec]`, and the loop asks one question: does the last element have a parent?\n\nYes - `Quebec` is a key of `parents` - so the loop body will run.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "path1",
              values: ["Quebec"],
              states: { 0: "active" },
              pointers: [{ name: "end", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "path1[-1]", value: "Quebec" },
                { name: "in parents?", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Quebec's parent is Canada",
          body:
            "`parents[Quebec] = Canada`, so Canada is appended to the path. The list stays closest-first: Quebec, then Canada.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "parents (this lookup)",
              entries: [{ key: "Quebec", value: "Canada", state: "found" }],
            },
            {
              kind: "array",
              label: "path1",
              values: ["Quebec", "Canada"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "end", index: 1 }],
            },
          ],
        },
        {
          title: "Climb on: North America, Earth",
          body:
            "Canada's parent is North America, and North America's parent is Earth - each is appended in turn. Then Earth is not a key of `parents`, the while condition fails and the path is final: `[Quebec, Canada, North America, Earth]`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path1",
              values: ["Quebec", "Canada", "North America", "Earth"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "end", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "Earth in parents?", value: "no → stop" },
                { name: "len(path1)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "path2: New York climbs too",
          body:
            "`New York → United States → North America → Earth`. Both paths end at Earth, as any two nodes of one tree must.\n\nNow the double loop starts: every element of path1 is tested against every element of path2.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "path2",
              values: ["New York", "United States", "North America", "Earth"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "end", index: 3 }],
            },
          ],
        },
        {
          title: "a = Quebec: no match",
          body:
            "The outer loop fixes `a = path1[0] = Quebec` and the inner loop tries all four `b` values: New York, United States, North America, Earth.\n\nNone of them equals Quebec, so the pair loop moves on.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "path1",
              values: ["Quebec", "Canada", "North America", "Earth"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "array",
              label: "path2",
              values: ["New York", "United States", "North America", "Earth"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "Quebec" },
                { name: "matches", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "a = Canada: still no match",
          body:
            "Next candidate is Canada. Compare it with each of New York, United States, North America, Earth - again nothing is equal.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "path1",
              values: ["Quebec", "Canada", "North America", "Earth"],
              states: { 0: "out", 1: "active", 2: "muted", 3: "muted" },
            },
            {
              kind: "array",
              label: "path2",
              values: ["New York", "United States", "North America", "Earth"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "Canada" },
                { name: "matches", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "a = North America: match",
          body:
            "Third candidate. `b` reaches `path2[2] = North America` and the equality check succeeds, so the function returns North America.\n\nThe double loop is correct but wasteful - path2 is rescanned from the start for every candidate.",
          pseudoLine: 6,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "Both paths share one suffix, yet every ancestor pair is compared separately: d1·d2 checks even when the answer is found early.",
          },
          visual: [
            {
              kind: "array",
              label: "path1",
              values: ["Quebec", "Canada", "North America", "Earth"],
              states: { 0: "out", 1: "out", 2: "found", 3: "muted" },
            },
            {
              kind: "array",
              label: "path2",
              values: ["New York", "United States", "North America", "Earth"],
              states: { 0: "out", 1: "out", 2: "found", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "North America" },
                { name: "b", value: "North America" },
                { name: "a == b", value: "true", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "North America", sub: "the lowest region on both paths" },
          ],
        },
      ],
    },
    {
      id: "root-first-paths",
      name: "Root-first paths",
      tagline: "Reverse both ancestor lists and walk down together: the last node that still agrees is the answer.",
      time: "O(d1 + d2)",
      space: "O(d1 + d2)",
      pseudocode: [
        "parents = {child: parent for every row}",
        "path(node) = climb to the root, return root-first",
        "p1, p2 = path(region1), path(region2)",
        "answer = p1[0]",
        "for a, b in zip(p1, p2):",
        "    if a != b: break",
        "    answer = a",
        "return answer",
      ],
      code: `def find_smallest_region(regions, region1, region2):
    parents = {}
    for region in regions:
        for child in region[1:]:
            parents[child] = region[0]
    def path(node):
        chain = [node]
        while node in parents:
            node = parents[node]
            chain.append(node)
        return chain[::-1]           # root first
    p1 = path(region1)
    p2 = path(region2)
    answer = p1[0]
    for a, b in zip(p1, p2):
        if a != b:
            break
        answer = a
    return answer`,
      steps: [
        {
          title: "Parent links first",
          body:
            "Any common-ancestor search needs the parent of every region, so the map is built exactly as before: each child after a row's head points at the head.\n\nOnce it exists, climbing from any region reaches Earth.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "parents",
              entries: [
                { key: "North America", value: "Earth" },
                { key: "South America", value: "Earth" },
                { key: "United States", value: "North America" },
                { key: "Canada", value: "North America" },
                { key: "New York", value: "United States" },
                { key: "Boston", value: "United States" },
                { key: "Ontario", value: "Canada" },
                { key: "Quebec", value: "Canada" },
                { key: "Brazil", value: "South America" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "region1", value: "Quebec" },
                { name: "region2", value: "New York" },
              ],
            },
          ],
        },
        {
          title: "Quebec climbs, then flips",
          body:
            "`path` builds the chain closest-first - Quebec, Canada, North America, Earth - and `chain[::-1]` reverses it so the root sits at index 0.\n\nRoot-first is the key change: two paths now share a **prefix**, not a suffix.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "p1 = path(Quebec)",
              values: ["Earth", "North America", "Canada", "Quebec"],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "p1[0]", value: "Earth" }],
            },
          ],
        },
        {
          title: "New York's path, root first",
          body:
            "The same climb for New York gives `[Earth, North America, United States, New York]`.\n\nCompare the two arrays: both start with Earth, both continue with North America - and then they split.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "p1",
              values: ["Earth", "North America", "Canada", "Quebec"],
            },
            {
              kind: "array",
              label: "p2",
              values: ["Earth", "North America", "United States", "New York"],
            },
          ],
        },
        {
          title: "Index 0: Earth == Earth",
          body:
            "`answer` starts as `p1[0] = Earth`, and the first zip pair agrees, so `answer` is set to Earth. Nothing can be returned yet - the paths might agree for longer.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "p1",
              values: ["Earth", "North America", "Canada", "Quebec"],
              states: { 0: "found" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "p2",
              values: ["Earth", "North America", "United States", "New York"],
              states: { 0: "found" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "vars", items: [{ name: "answer", value: "Earth", state: "found" }] },
          ],
        },
        {
          title: "Index 1: North America == North America",
          body:
            "The second pair agrees too, so `answer` moves down to North America.\n\nThis is the deepest node reached so far - precisely what the problem asks to keep.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "p1",
              values: ["Earth", "North America", "Canada", "Quebec"],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "array",
              label: "p2",
              values: ["Earth", "North America", "United States", "New York"],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "b", index: 1 }],
            },
            { kind: "vars", items: [{ name: "answer", value: "North America", state: "found" }] },
          ],
        },
        {
          title: "Index 2: Canada ≠ United States",
          body:
            "The third entries differ: Canada versus United States. Because both lists are root-first, everything after this point is below the split - no later pair can agree.\n\nSo the loop breaks immediately.",
          pseudoLine: 6,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why a prefix is enough",
            text: "In a tree the ancestors of any node form one chain to the root, so the shared ancestors of two nodes are exactly a prefix of their root-first paths.",
          },
          visual: [
            {
              kind: "array",
              label: "p1",
              values: ["Earth", "North America", "Canada", "Quebec"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "a", index: 2 }],
            },
            {
              kind: "array",
              label: "p2",
              values: ["Earth", "North America", "United States", "New York"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "b", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "Canada" },
                { name: "b", value: "United States" },
                { name: "a == b", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the last shared node",
          body:
            "`answer` still holds North America - the last node both paths agreed on before the split. That is the smallest common region.\n\nEach path is walked once, so the work is linear in the two depths.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "North America", sub: "O(d1 + d2) time · O(d1 + d2) space" },
          ],
        },
      ],
    },
    {
      id: "ancestor-set",
      name: "Ancestor set",
      tagline: "Collect one region's whole lineage in a set, then climb the other until it hits the set.",
      time: "O(d1 + d2)",
      space: "O(d1)",
      pseudocode: [
        "parents = {child: parent for every row}",
        "ancestors = {region1}",
        "while region1 in parents:",
        "    region1 = parents[region1]",
        "    ancestors.add(region1)",
        "while region2 not in ancestors:",
        "    region2 = parents[region2]",
        "return region2",
      ],
      code: `def find_smallest_region(regions, region1, region2):
    parents = {}
    for region in regions:
        for child in region[1:]:
            parents[child] = region[0]
    ancestors = {region1}
    while region1 in parents:
        region1 = parents[region1]
        ancestors.add(region1)
    while region2 not in ancestors:
        region2 = parents[region2]
    return region2`,
      steps: [
        {
          title: "Parent map in one pass",
          body:
            "Same input, same first move: turn every row into `child → parent` links. Each region except Earth gets exactly one entry.\n\nThe two queries start at opposite sides of the tree: Quebec on the Canada side, New York on the United States side.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "parents",
              entries: [
                { key: "North America", value: "Earth" },
                { key: "South America", value: "Earth" },
                { key: "United States", value: "North America" },
                { key: "Canada", value: "North America" },
                { key: "New York", value: "United States" },
                { key: "Boston", value: "United States" },
                { key: "Ontario", value: "Canada" },
                { key: "Quebec", value: "Canada" },
                { key: "Brazil", value: "South America" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "region1", value: "Quebec" },
                { name: "region2", value: "New York" },
              ],
            },
          ],
        },
        {
          title: "Seed the set with Quebec",
          body:
            "Instead of a list, store the lineage in a **set** - later we only need `in` tests. It starts with region1 itself.\n\nThe climb below adds every ancestor of Quebec to this set.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "ancestors",
              entries: [{ key: "Quebec", value: "in set", state: "new" }],
            },
          ],
        },
        {
          title: "Quebec → Canada, add it",
          body:
            "First the lookup: `parents[Quebec] = Canada`. Then the two lines of the loop body: `region1` becomes Canada and Canada joins the set.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "parents (lookup)",
              entries: [{ key: "Quebec", value: "Canada", state: "found" }],
            },
            {
              kind: "hash",
              label: "ancestors",
              entries: [
                { key: "Quebec", value: "in set", state: "muted" },
                { key: "Canada", value: "in set", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Canada → North America, add it",
          body:
            "`parents[Canada] = North America`, so North America is added as well. The set always holds a single chain from the start region up to the current node.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "parents (lookup)",
              entries: [{ key: "Canada", value: "North America", state: "found" }],
            },
            {
              kind: "hash",
              label: "ancestors",
              entries: [
                { key: "Quebec", value: "in set", state: "muted" },
                { key: "Canada", value: "in set", state: "muted" },
                { key: "North America", value: "in set", state: "new" },
              ],
            },
          ],
        },
        {
          title: "North America → Earth, add it",
          body:
            "One more hop: `parents[North America] = Earth`. Earth joins the set - and Earth has no parent, so the while condition fails right after.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "parents (lookup)",
              entries: [{ key: "North America", value: "Earth", state: "found" }],
            },
            {
              kind: "hash",
              label: "ancestors",
              entries: [
                { key: "Quebec", value: "in set", state: "muted" },
                { key: "Canada", value: "in set", state: "muted" },
                { key: "North America", value: "in set", state: "muted" },
                { key: "Earth", value: "in set", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Earth has no parent → set is done",
          body:
            "The first loop ends because Earth is not a key of `parents`. Final set: `{Quebec, Canada, North America, Earth}`.\n\nEverything that could possibly contain Quebec is now one cheap membership test away.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "ancestors (final)",
              entries: [
                { key: "Quebec", value: "in set" },
                { key: "Canada", value: "in set" },
                { key: "North America", value: "in set" },
                { key: "Earth", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "Earth in parents?", value: "no → stop" }],
            },
          ],
        },
        {
          title: "New York in the set? No",
          body:
            "Now walk region2 upward, but only until it lands in the set. First check: is New York in `{Quebec, Canada, North America, Earth}`? No.\n\nSo the loop body runs and New York becomes United States.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "region2's branch",
              values: ["New York", "United States", "North America", "Earth"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "region2", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "New York in set?", value: "no", state: "muted" },
                { name: "next", value: "United States" },
              ],
            },
          ],
        },
        {
          title: "United States? No → climb again",
          body:
            "`parents[New York] = United States`, and United States is not in the set either. The loop assigns `region2 = parents[region2]` once more, reaching North America.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "region2's branch",
              values: ["New York", "United States", "North America", "Earth"],
              states: { 0: "out", 1: "active", 2: "muted", 3: "muted" },
              pointers: [{ name: "region2", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "United States in set?", value: "no", state: "muted" },
                { name: "next", value: "North America" },
              ],
            },
          ],
        },
        {
          title: "North America? Yes → return",
          body:
            "North America **is** in the set - it was added while climbing from Quebec. The while condition fails, so the loop stops and region2 is returned.\n\nOne path became a set, the other walked until it hit it: each node is visited once.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "Membership is O(1) and only one lineage is stored, so time is O(d1 + d2) with O(d1) extra space.",
          },
          visual: [
            {
              kind: "array",
              label: "region2's branch",
              values: ["New York", "United States", "North America", "Earth"],
              states: { 0: "out", 1: "out", 2: "found", 3: "muted" },
              pointers: [{ name: "region2", index: 2 }],
            },
            {
              kind: "vars",
              items: [{ name: "North America in set?", value: "yes", state: "found" }],
            },
            { kind: "answer", label: "return", value: "North America", sub: "O(d1 + d2) time · O(d1) space" },
          ],
        },
      ],
    },
  ],
};
