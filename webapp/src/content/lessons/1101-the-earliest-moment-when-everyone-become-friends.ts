import type { Lesson } from "../../lib/types";

const LOGS = [
  [20190101, 0, 1],
  [20190104, 3, 4],
  [20190107, 2, 3],
  [20190211, 1, 5],
  [20190224, 2, 4],
  [20190301, 0, 3],
  [20190312, 1, 2],
  [20190322, 4, 5],
];

export const earliestMomentEveryoneBecomeFriends: Lesson = {
  question: 1101,
  statement:
    "There are `n` people labelled `0` to `n-1`. Each `logs[i] = [timestamp, a, b]` means a and b became friends at that timestamp, and friendship is transitive - friends of friends are friends too. Return the earliest timestamp at which everybody belongs to one friend group, or `-1` if that never happens.",
  example: {
    input:
      "logs = [[20190101,0,1],[20190104,3,4],[20190107,2,3],[20190211,1,5],[20190224,2,4],[20190301,0,3],[20190312,1,2],[20190322,4,5]], n = 6",
    output: "20190301",
    explanation: "At 20190301 the edge 0-3 merges the group {0,1,5} with the group {2,3,4} - one group remains.",
  },
  tags: ["Union Find", "Graph", "Sorting"],
  approaches: [
    {
      id: "check-every-prefix",
      name: "Check after every log",
      tagline: "Replay the sorted logs one by one and run a DFS from person 0 after each one.",
      time: "O(m²)",
      space: "O(m + n)",
      pseudocode: [
        "logs.sort()",
        "for i in 0..len(logs)-1:",
        "    graph = edges from logs[0..i]",
        "    reachable = DFS from node 0",
        "    if len(reachable) == n:",
        "        return logs[i][0]",
        "return -1",
      ],
      code: `def earliest_acq(logs, n):
    logs.sort()
    for i in range(len(logs)):
        graph = [[] for _ in range(n)]
        for _, a, b in logs[:i + 1]:
            graph[a].append(b)
            graph[b].append(a)
        seen, stack = set(), [0]
        while stack:
            u = stack.pop()
            if u not in seen:
                seen.add(u)
                stack.extend(graph[u])
        if len(seen) == n:
            return logs[i][0]
    return -1`,
      steps: [
        {
          title: "Replay the logs, check connectivity",
          body:
            "After sorting, add the friendship events one at a time. After each one, run a DFS from person 0 and count how many people it can reach.\n\nEverybody is friends exactly when that count hits `n = 6`. The first log where it happens gives the answer timestamp.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "logs (sorted)", rows: LOGS, caption: "row = [timestamp, a, b]" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "reachable from 0", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 0: only 0 and 1 are friends",
          body:
            "The first log adds the edge 0-1. DFS from 0: pop 0, push its neighbour 1; pop 1, its only neighbour 0 is already seen.\n\n`seen = {0, 1}`, so 2 people are reachable - compare with n = 6.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1]", state: "new" },
                { key: "1", value: "[0]", state: "new" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }] },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "2 < 6 → keep going",
            },
          ],
        },
        {
          title: "i = 1, 2: a second group forms",
          body:
            "Edges 3-4 and 2-3 create the cluster 2-3-4, but none of them touches 0's group. DFS from 0 still reaches only `{0, 1}`.\n\nTwo separate groups: `2 == 6` is false.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[0]" },
                { key: "2", value: "[3]", state: "new" },
                { key: "3", value: "[4, 2]", state: "new" },
                { key: "4", value: "[3]", state: "new" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }] },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "still 2 < 6",
            },
          ],
        },
        {
          title: "i = 3: 5 joins 0's group",
          body:
            "Edge 1-5 links person 5 to person 1, and 1 is already with 0. DFS from 0 now reaches `{0, 1, 5}`.\n\n`3 == 6` is false.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[0, 5]", state: "new" },
                { key: "2", value: "[3]" },
                { key: "3", value: "[4, 2]" },
                { key: "4", value: "[3]" },
                { key: "5", value: "[1]", state: "new" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }, { key: "5", value: "✓", state: "new" }] },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "3 < 6 → keep going",
            },
          ],
        },
        {
          title: "i = 4: 2-4 helps only the other group",
          body:
            "Edge 2-4 is inside the 2-3-4 cluster - it adds no path from 0. The reachable set is still `{0, 1, 5}`.\n\n`3 == 6` is false.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "4,0": "active", "4,1": "active", "4,2": "active" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[0, 5]" },
                { key: "2", value: "[3, 4]", state: "new" },
                { key: "3", value: "[4, 2]" },
                { key: "4", value: "[3, 2]", state: "new" },
                { key: "5", value: "[1]" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }, { key: "5", value: "✓" }] },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "still 3 < 6",
            },
          ],
        },
        {
          title: "i = 5: 0-3 bridges the groups",
          body:
            "Edge 0-3 connects the two clusters. DFS from 0: 0 → 1 and 3; 1 → 5; 3 → 4 and 2. Every person is reached.\n\n`6 == 6` is true - the first such prefix, so the timestamp of this log is the answer.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "visited", "2,1": "visited", "2,2": "visited", "3,0": "visited", "3,1": "visited", "3,2": "visited", "4,0": "visited", "4,1": "visited", "4,2": "visited", "5,0": "active", "5,1": "active", "5,2": "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓", state: "new" },
                { key: "4", value: "✓", state: "new" },
                { key: "5", value: "✓" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "==",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "everyone reached → answer",
            },
          ],
        },
        {
          title: "Return 20190301",
          body:
            "Return `logs[5][0] = 20190301`.\n\nIf the loop had finished without ever reaching all n people, the function would return -1. Rebuilding the graph and re-running DFS after every log is what makes this O(m²).",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "5,0": "found", "5,1": "found", "5,2": "found" },
            },
            { kind: "answer", label: "return", value: "20190301", sub: "the timestamp of the bridging log" },
          ],
        },
      ],
    },
    {
      id: "merge-groups",
      name: "Sort + merge groups",
      tagline: "Keep an explicit set per friend group and merge the two sets an edge connects.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "logs.sort()",
        "groups = [{0}, {1}, ..., {n-1}]",
        "for t, a, b in logs:",
        "    ga = the group containing a",
        "    gb = the group containing b",
        "    if ga is not gb:",
        "        merge gb into ga",
        "    if len(groups) == 1:",
        "        return t",
        "return -1",
      ],
      code: `def earliest_acq(logs, n):
    logs.sort()
    groups = [{i} for i in range(n)]
    for t, a, b in logs:
        ga = next(g for g in groups if a in g)
        gb = next(g for g in groups if b in g)
        if ga is not gb:
            ga |= gb
            groups.remove(gb)
        if len(groups) == 1:
            return t
    return -1`,
      steps: [
        {
          title: "Six people, six singleton groups",
          body:
            "Instead of rebuilding a graph, store the groups themselves: a list of sets, one per person at the start. `groups[i]` is person i's friend group.\n\nThe bar under each person shows their group label - initially everyone is alone.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "group of each person",
              values: [0, 1, 2, 3, 4, 5],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "label = which set the person belongs to",
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "{0}", value: "0" },
                { key: "{1}", value: "1" },
                { key: "{2}", value: "2" },
                { key: "{3}", value: "3" },
                { key: "{4}", value: "4" },
                { key: "{5}", value: "5" },
              ],
            },
            { kind: "vars", items: [{ name: "len(groups)", value: "6" }] },
          ],
        },
        {
          title: "First log: find the group of 0 and of 1",
          body:
            "The first log is `[20190101, 0, 1]`. Scan the sets: person 0 is in `{0}`, person 1 is in `{1}`.\n\nThis lookup is the computation - compare the two labels before touching anything.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "group of each person",
              values: [0, 1, 2, 3, 4, 5],
              pointers: [{ name: "a", index: 0 }, { name: "b", index: 1, tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            {
              kind: "vars",
              items: [
                { name: "ga", value: "{0}" },
                { name: "gb", value: "{1}" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "≠",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "different groups → merge",
            },
          ],
        },
        {
          title: "Merge {1} into {0}: 5 groups left",
          body:
            "Union the sets: `{0} | {1} = {0, 1}`, and drop the old `{1}`. Person 1's label becomes 0.\n\n`len(groups)` drops from 6 to 5 - it is still far from 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "group of each person",
              values: [0, 0, 2, 3, 4, 5],
              states: { 0: "found", 1: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "after the merge: person 1 is relabelled to 0",
            },
            { kind: "vars", items: [{ name: "len(groups)", value: "5", state: "active" }] },
          ],
        },
        {
          title: "3-4 merges → 4 groups",
          body:
            "Next log `[20190104, 3, 4]`: labels 3 and 4 differ, so `{4}` is absorbed into `{3}` and persons 3 and 4 share label 3.\n\nComponents: 5 → 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "array",
              label: "group of each person",
              values: [0, 0, 2, 3, 3, 5],
              states: { 3: "found", 4: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            {
              kind: "calc",
              left: "3",
              op: "≠",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "merge → groups = 4",
            },
          ],
        },
        {
          title: "2-3 merges two pairs → 3 groups",
          body:
            "Log `[20190107, 2, 3]`: person 2 is alone (label 2) but person 3 already represents `{3, 4}`. Merging relabels **both** 3 and 4 to 2.\n\nThis is the weakness of explicit sets: the whole group must be rewritten. Components: 4 → 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "array",
              label: "group of each person",
              values: [0, 0, 2, 2, 2, 5],
              states: { 2: "found", 3: "found", 4: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "3 and 4 were relabelled to 2",
            },
            { kind: "vars", items: [{ name: "len(groups)", value: "3", state: "active" }] },
          ],
        },
        {
          title: "1-5 merges → 2 groups",
          body:
            "Log `[20190211, 1, 5]`: person 1 has label 0 and person 5 has label 5, so `{5}` joins `{0, 1}`.\n\nComponents: 3 → 2. Only two groups are left.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
            },
            {
              kind: "array",
              label: "group of each person",
              values: [0, 0, 2, 2, 2, 0],
              states: { 0: "found", 5: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "vars", items: [{ name: "len(groups)", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2-4: same group → nothing to merge",
          body:
            "Log `[20190224, 2, 4]`: both people carry label 2 - they were already merged through 3. Compare `2 == 2`: no merge, and `len(groups)` stays 2.\n\nRedundant edges cost a full lookup and change nothing.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "4,0": "active", "4,1": "active", "4,2": "active" },
            },
            {
              kind: "array",
              label: "group of each person",
              values: [0, 0, 2, 2, 2, 0],
              pointers: [{ name: "a", index: 2 }, { name: "b", index: 4, tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "already together → skip",
            },
            { kind: "vars", items: [{ name: "len(groups)", value: "2" }] },
          ],
        },
        {
          title: "0-3: the last merge → 1 group",
          body:
            "Log `[20190301, 0, 3]`: person 0 has label 0, person 3 has label 2. Different! Merge the two big sets - every label becomes 0.\n\n`len(groups)` is now 1, so the timestamp 20190301 is the answer.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "5,0": "active", "5,1": "active", "5,2": "active" },
            },
            {
              kind: "array",
              label: "group of each person",
              values: [0, 0, 0, 0, 0, 0],
              states: { 0: "found", 2: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "all six people now share label 0",
            },
            {
              kind: "calc",
              left: "0",
              op: "≠",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "merge → len(groups) = 1",
            },
          ],
        },
        {
          title: "Return 20190301",
          body:
            "Return the timestamp of the merging log: `20190301`.\n\nEach merge can rewrite a whole set of size n, so the worst case is O(m·n) - correct, but the union-find approach replaces the rewrite with two pointer changes.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "20190301", sub: "first time one group remains" }],
        },
      ],
    },
    {
      id: "union-find",
      name: "Sort + Union-Find",
      tagline: "Parent pointers instead of relabelling: merge two roots and decrement the component count.",
      time: "O(m log m)",
      space: "O(n)",
      pseudocode: [
        "logs.sort()",
        "parent = [0, 1, ..., n-1]",
        "count = n",
        "find(x): follow parent pointers, compressing",
        "for t, a, b in logs:",
        "    ra, rb = find(a), find(b)",
        "    if ra != rb:",
        "        parent[rb] = ra",
        "        count -= 1",
        "    if count == 1:",
        "        return t",
        "return -1",
      ],
      code: `def earliest_acq(logs, n):
    logs.sort()
    parent = list(range(n))
    count = n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for t, a, b in logs:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[rb] = ra
            count -= 1
        if count == 1:
            return t
    return -1`,
      steps: [
        {
          title: "Every person is their own root",
          body:
            "Union-Find stores a forest in one array: `parent[x]` points toward x's root, and a root points at itself. Start with `parent = [0, 1, 2, 3, 4, 5]` and `count = n = 6` components.\n\nFor each friendship the question is: do a and b already share a root?",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "index = person · value = their parent",
            },
            { kind: "vars", items: [{ name: "count", value: "6" }] },
          ],
        },
        {
          title: "Log 0-1: compute the roots",
          body:
            "First log `[20190101, 0, 1]`. `find(0)` is 0 (a root), `find(1)` is 1 (a root).\n\nNothing is merged yet - the roots are just computed and shown.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5],
              pointers: [{ name: "a", index: 0 }, { name: "b", index: 1, tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            {
              kind: "vars",
              items: [
                { name: "ra = find(0)", value: "0" },
                { name: "rb = find(1)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Roots differ → merge, count 5",
          body:
            "Compare: `0 != 1`, so the people are in different sets. Point root 1 at root 0 (`parent[1] = 0`) and decrement the component count 6 → 5.\n\nNo relabelling of members - one pointer change.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "≠",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "different roots → union",
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 3, 4, 5],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 1, to: 0, label: "1 → 0", tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "after the union: 1 points at 0",
            },
            { kind: "vars", items: [{ name: "count", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Log 3-4: merge, count 4",
          body:
            "`[20190104, 3, 4]`: `find(3) = 3` and `find(4) = 4`. Since `3 != 4`, set `parent[4] = 3` and decrement 5 → 4.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "calc",
              left: "3",
              op: "≠",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "different roots → union",
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 3, 3, 5],
              states: { 3: "found", 4: "found" },
              connectors: [{ from: 4, to: 3, label: "4 → 3", tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Log 2-3: merge, count 3",
          body:
            "`[20190107, 2, 3]`: `find(2) = 2`, `find(3) = 3`. Different → `parent[3] = 2` and count 4 → 3.\n\nPerson 4 now reaches root 2 through 4 → 3 → 2.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "≠",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "different roots → union",
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 2, 3, 5],
              states: { 2: "found", 3: "found" },
              connectors: [{ from: 3, to: 2, label: "3 → 2", tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Log 1-5: find(1) walks to 0",
          body:
            "`[20190211, 1, 5]`: person 1 is no longer a root - `find(1)` follows 1 → 0. Person 5 is still `find(5) = 5`.\n\nRoots 0 and 5 differ → `parent[5] = 0`, count 3 → 2.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 2, 3, 5],
              states: { 1: "compare", 0: "found" },
              pointers: [{ name: "a", index: 1 }, { name: "b", index: 5, tone: "mint" }],
              connectors: [{ from: 1, to: 0, label: "find(1) → 0", tone: "amber" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            {
              kind: "calc",
              left: "0",
              op: "≠",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "union → parent[5] = 0",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Log 2-4: same root → no merge",
          body:
            "`[20190224, 2, 4]`: `find(2) = 2`, and `find(4)` walks 4 → 3 → 2, so it is 2 as well. Path compression rewrites `parent[4] = 2` on the way.\n\nCompare `2 == 2`: same set, so count stays 2.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "4,0": "active", "4,1": "active", "4,2": "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 2, 2, 0],
              states: { 2: "found", 3: "visited", 4: "compare" },
              connectors: [
                { from: 4, to: 3, label: "4 → 3", tone: "muted" },
                { from: 3, to: 2, label: "3 → 2", tone: "amber" },
              ],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "after compression: 4 points straight at 2",
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "already one set → skip the union",
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Log 0-3: last union, count 1",
          body:
            "`[20190301, 0, 3]`: `find(0) = 0` and `find(3)` follows 3 → 2, so 2. They differ → `parent[2] = 0` and count 2 → 1.\n\nEvery person now reaches root 0.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "logs (sorted)",
              rows: LOGS,
              states: { "5,0": "active", "5,1": "active", "5,2": "active" },
            },
            {
              kind: "calc",
              left: "0",
              op: "≠",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "union → parent[2] = 0",
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 0, 2, 2, 0],
              states: { 0: "found", 2: "found" },
              connectors: [{ from: 3, to: 2, label: "3 → 2", tone: "amber" }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "count == 1 → return 20190301",
          body:
            "The check `if count == 1` succeeds right after this edge, so return its timestamp: `20190301`.\n\nSorting costs O(m log m); each find is nearly O(1) thanks to path compression - the best of the three approaches.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "parent (final)",
              values: [0, 0, 0, 2, 2, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "every chain ends at root 0",
            },
            { kind: "answer", label: "return", value: "20190301", sub: "O(m log m) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
