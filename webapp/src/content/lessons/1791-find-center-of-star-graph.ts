import type { Lesson } from "../../lib/types";

export const findCenterOfStarGraph: Lesson = {
  question: 1791,
  statement:
    "There is an undirected star graph with `n` nodes labeled from 1 to `n`: one center node is connected to every other node, so the graph has exactly `n - 1` edges. Given `edges` where `edges[i] = [u, v]` is an edge between `u` and `v`, return the center of the star.",
  example: {
    input: "edges = [[1, 2], [2, 3], [4, 2]]",
    output: "2",
    explanation: "Node 2 is connected to 1, 3 and 4 - it appears in every edge.",
  },
  tags: ["Graph"],
  approaches: [
    {
      id: "degree-count",
      name: "Degree count",
      tagline: "Tally how many edges touch each node - the center touches all of them.",
      time: "O(E)",
      space: "O(V)",
      pseudocode: [
        "degree = {}                    # node -> edge count",
        "for u, v in edges:",
        "    degree[u] = degree.get(u, 0) + 1",
        "    degree[v] = degree.get(v, 0) + 1",
        "n = len(edges) + 1              # nodes in a star",
        "for node, d in degree.items():",
        "    if d == n - 1:              # connected to every other node",
        "        return node",
      ],
      code: `def find_center(edges):
    degree = {}
    for u, v in edges:
        degree[u] = degree.get(u, 0) + 1
        degree[v] = degree.get(v, 0) + 1
    n = len(edges) + 1
    for node, d in degree.items():
        if d == n - 1:
            return node`,
      steps: [
        {
          title: "The center is the busiest node",
          body:
            "In a star every edge contains the center, so the center has the largest **degree** - the number of edges touching it - namely `n - 1`. Every leaf has degree 1.\n\nThe most literal plan: count how many edges touch every node. `degree` starts as an empty map.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 3],
                [4, 2],
              ],
              caption: "each row is one edge [u, v]",
            },
            { kind: "hash", label: "degree", entries: [], emptyHint: "no node counted yet" },
          ],
        },
        {
          title: "Edge [1, 2]: count both ends",
          body:
            "Take edge 0. Both endpoints are seen once: `degree[1] = 0 + 1 = 1` and `degree[2] = 0 + 1 = 1`.\n\nNo comparison happens yet - we only tally.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 3],
                [4, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "degree[1]", value: "0 + 1 = 1" },
                { name: "degree[2]", value: "0 + 1 = 1" },
              ],
            },
          ],
        },
        {
          title: "Edge [2, 3]: 2 becomes 2",
          body:
            "Edge 1 is `[2, 3]`. Node 2 was already counted once, so `degree[2] = 1 + 1 = 2`. Node 3 is new: `degree[3] = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 3],
                [4, 2],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "degree[2]", value: "1 + 1 = 2", state: "active" },
                { name: "degree[3]", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Edge [4, 2]: 2 reaches 3",
          body:
            "The last edge is `[4, 2]`. Node 4 appears for the first time (`0 + 1 = 1`) and node 2 is met again: `degree[2] = 2 + 1 = 3`.\n\nNode 2 has now been in every edge.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 3],
                [4, 2],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
            },
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "degree[2]", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "n = 4, so the center needs degree 3",
          body:
            "A star with `n` nodes has exactly `n - 1` edges, so `n = len(edges) + 1 = 4`. The center is connected to all three other nodes, so its degree must be `n - 1 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "degree of the center = n − 1",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "needed degree", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Only node 2 has degree 3",
          body:
            "Scan the map: node 1 has degree 1, node 2 has degree 3, nodes 3 and 4 have degree 1. Only node 2 matches `n - 1 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "degree of 2", value: "3" },
                { name: "needed", value: "n − 1 = 3" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Node 2 is the unique node with degree 3, so the function returns 2.\n\nThis used every edge and every node. The next approach shrinks the candidate set to just two nodes.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "degree",
              entries: [
                { key: "2", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "the hub of the star" },
          ],
        },
      ],
    },
    {
      id: "two-candidates",
      name: "Count only the first edge's nodes",
      tagline: "The center must be an endpoint of edge 0 - count those two nodes instead of all of them.",
      time: "O(E)",
      space: "O(1)",
      pseudocode: [
        "a, b = edges[0]              # the center is one of these",
        "count_a = count_b = 0",
        "for edge in edges:",
        "    if a in edge: count_a += 1",
        "    if b in edge: count_b += 1",
        "return a if count_a > count_b else b",
      ],
      code: `def find_center(edges):
    a, b = edges[0]
    count_a = count_b = 0
    for edge in edges:
        if a in edge:
            count_a += 1
        if b in edge:
            count_b += 1
    return a if count_a > count_b else b`,
      steps: [
        {
          title: "Only 1 or 2 can be the center",
          body:
            "Every edge contains the center, so edge 0 = `[1, 2]` already gives the only two candidates: `a = 1` and `b = 2`.\n\nInstead of counting all nodes, count how many edges each candidate appears in - the winner is the center.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 3],
                [4, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Edge [1, 2]: both count",
          body:
            "Edge 0 contains both candidates, so both checks succeed: `count_a = 0 + 1 = 1` and `count_b = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 3],
                [4, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "0 + 1 = 1", state: "new" },
                { name: "count_b", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Edge [2, 3]: only 2 counts",
          body:
            "Check `1 in [2, 3]` → no, so `count_a` stays 1. Check `2 in [2, 3]` → yes, so `count_b = 1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 3],
                [4, 2],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "edges[1]",
              values: [2, 3],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "1 (no change)", state: "muted" },
                { name: "count_b", value: "1 + 1 = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Edge [4, 2]: 2 again",
          body:
            "`1 in [4, 2]` → no; `2 in [4, 2]` → yes. So `count_b = 2 + 1 = 3` while `count_a` stays 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 3],
                [4, 2],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
            },
            {
              kind: "array",
              label: "edges[2]",
              values: [4, 2],
              states: { 0: "compare", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "1", state: "muted" },
                { name: "count_b", value: "2 + 1 = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "count_b = 3 wins → return b",
          body:
            "After the loop `count_a = 1` and `count_b = 3`. Node 2 appeared in all three edges while node 1 appeared in only one, so `count_a > count_b` is false and the else branch returns `b = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "1" },
                { name: "count_b", value: "3", state: "found" },
                { name: "count_a > count_b", value: "1 > 3 = False", state: "muted" },
                { name: "winner", value: "b = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The answer is 2. The counts only ever mattered for two nodes - the next approach decides with fewer than all edges.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(E) time · O(1) space" }],
        },
      ],
    },
    {
      id: "common-endpoint",
      name: "Common endpoint",
      tagline: "Any two edges share exactly the center - check four numbers and stop.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "a, b = edges[0]",
        "if a in edges[1]:",
        "    return a",
        "return b",
      ],
      code: `def find_center(edges):
    a, b = edges[0]
    if a in edges[1]:
        return a
    return b`,
      steps: [
        {
          title: "Start from the first edge",
          body:
            "The center lies in every edge, so it is either `a = 1` or `b = 2` from the first edge.\n\nThis approach never looks at a third edge - only `edges[1]` is checked.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 3],
                [4, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Any two edges share the center",
          body:
            "A leaf appears in exactly one edge - it has degree 1 - so only the center can belong to both of the first two edges. The node shared by `[1, 2]` and `[2, 3]` is therefore exactly the center.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why two edges are enough",
            text: "The shared node of the first two edges is the center. No later edge can change it, because the center is in every edge.",
          },
          visual: [
            {
              kind: "array",
              label: "edges[0]",
              values: [1, 2],
              states: { 1: "found" },
            },
            {
              kind: "array",
              label: "edges[1]",
              values: [2, 3],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Is 1 in [2, 3]?",
          body:
            "Check the first candidate: `a = 1`. The second edge contains 2 and 3, not 1 - the membership test is **false**.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "edges[1]",
              values: [2, 3],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "vars",
              items: [{ name: "1 in [2, 3]", value: "no", state: "muted" }],
            },
          ],
        },
        {
          title: "No → 1 is eliminated",
          body:
            "The `if` body is skipped. If 1 were the center it would also be in `edges[1]` - it is not, so 1 is just a leaf and is out.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "edges[0]",
              values: [1, 2],
              states: { 0: "out", 1: "active" },
              caption: "1 is dropped, 2 is still possible",
            },
          ],
        },
        {
          title: "Then 2 must be shared: yes",
          body:
            "The two edges do share a node - both contain 2. Verify: `2 in [2, 3]` → yes. So `b = 2` is in every edge and is the center.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "edges[1]",
              values: [2, 3],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "2 in [2, 3]", value: "yes", state: "found" }],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "`return b` gives 2. Two edges and four numbers - constant time no matter how large the graph is.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(1) time · O(1) space" }],
        },
      ],
    },
  ],
};
