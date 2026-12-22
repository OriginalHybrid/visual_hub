import type { Lesson } from "../../lib/types";

export const restoreTheArrayFromAdjacentPairs: Lesson = {
  question: 1743,
  statement:
    "An array `nums` of `n` unique integers was forgotten, but every pair of adjacent elements was written down. You are given `adjacentPairs`: the `n - 1` pairs in any order, each pair in either orientation. Rebuild `nums` - any valid direction is accepted.",
  example: {
    input: "adjacentPairs = [[2,1],[3,4],[3,2]]",
    output: "[1,2,3,4]",
    explanation:
      "The pairs say 1-2, 3-4 and 3-2 are neighbours, so the chain is 1-2-3-4. [4,3,2,1] is equally valid.",
  },
  tags: ["Array", "Hash Table", "Graph", "Depth-First Search"],
  approaches: [
    {
      id: "glue-pairs",
      name: "Glue the pairs",
      tagline: "Start with one pair and keep attaching pairs to either end of the chain.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "chain = first pair",
        "remaining = all other pairs",
        "while remaining is not empty:",
        "    for each pair (u, v) in remaining:",
        "        if u or v touches an end of chain:",
        "            attach it to that end and remove the pair",
        "return chain",
      ],
      code: `def restore(adjacentPairs):
    chain = list(adjacentPairs[0])
    remaining = adjacentPairs[1:]
    while remaining:
        for i, (u, v) in enumerate(remaining):
            if u == chain[0]:
                chain.insert(0, v)
            elif v == chain[0]:
                chain.insert(0, u)
            elif u == chain[-1]:
                chain.append(v)
            elif v == chain[-1]:
                chain.append(u)
            else:
                continue
            remaining.pop(i)
            break
    return chain`,
      steps: [
        {
          title: "Seed with the first pair",
          body:
            "Every pair is an edge of one long path, so any piece of the answer is contiguous. Take the first pair as a two-element chain and glue the rest on.\n\n`chain = [2, 1]`, and the other two pairs wait in `remaining`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "adjacentPairs",
              rows: [
                [2, 1],
                [3, 4],
                [3, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is one remembered pair",
            },
            {
              kind: "array",
              label: "chain",
              values: [2, 1],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "remaining", value: "2 pairs" }] },
          ],
        },
        {
          title: "Compare [3,4] with the ends",
          body:
            "The chain ends at `2` on the left and `1` on the right. The pair `[3, 4]` shares neither value with those ends, so it cannot be attached yet - the loop skips it and keeps scanning.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "adjacentPairs",
              rows: [
                [2, 1],
                [3, 4],
                [3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "compare", "1,1": "compare" },
            },
            {
              kind: "array",
              label: "chain",
              values: [2, 1],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "[3, 4]" },
                { name: "chain ends", value: "2 · 1" },
                { name: "match", value: "none", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Compare [3,2]: 2 matches the left end",
          body:
            "`[3, 2]` does share a value: `2` is exactly `chain[0]`. The check `v == chain[0]` succeeds, so this pair will be attached to the front.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "adjacentPairs",
              rows: [
                [2, 1],
                [3, 4],
                [3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "muted", "1,1": "muted", "2,0": "active", "2,1": "compare" },
            },
            {
              kind: "array",
              label: "chain",
              values: [2, 1],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "calc",
              label: "v == chain[0]",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "the pair touches the front",
            },
          ],
        },
        {
          title: "Prepend 3 → [3,2,1]",
          body:
            "Because the matching value was the front end, the other value `3` goes in at the front: `chain.insert(0, 3)`. The pair is popped from `remaining` and the scan restarts.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "adjacentPairs",
              rows: [
                [2, 1],
                [3, 4],
                [3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "muted", "1,1": "muted", "2,0": "found", "2,1": "found" },
            },
            {
              kind: "array",
              label: "chain",
              values: [3, 2, 1],
              states: { 0: "found", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "remaining", value: "1 pair" }] },
          ],
        },
        {
          title: "Compare [3,4]: 3 matches the front",
          body:
            "The chain is now `[3, 2, 1]`. The remaining pair `[3, 4]` contains `3`, which is `chain[0]` - a match at the front again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chain",
              values: [3, 2, 1],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "[3, 4]" },
                { name: "chain ends", value: "3 · 1" },
              ],
            },
            {
              kind: "calc",
              label: "u == chain[0]",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "attach at the front",
            },
          ],
        },
        {
          title: "Prepend 4 → [4,3,2,1]",
          body:
            "Insert `4` at the front and remove the last pair. `remaining` is empty, so the `while` loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chain",
              values: [4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "remaining", value: "0 pairs" }] },
          ],
        },
        {
          title: "Return the chain",
          body:
            "The chain contains every value exactly once, and every remembered pair is an edge inside it.\n\nIt came out as `[4, 3, 2, 1]` - the mirror of `[1, 2, 3, 4]`. The pairs never say which end is \"first\", so the problem accepts either direction.",
          pseudoLine: 7,
          codeLine: 18,
          note: {
            kind: "warn",
            title: "Why this is the slow one",
            text: "Each glued pair rescans all remaining pairs, and insert(0, ...) shifts the whole chain. Worst case that is O(n²) work.",
          },
          visual: [
            {
              kind: "array",
              label: "chain",
              values: [4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[4, 3, 2, 1]",
              sub: "mirror of [1, 2, 3, 4] - both accepted",
            },
          ],
        },
      ],
    },
    {
      id: "extend-both-ends",
      name: "Extend both ends",
      tagline: "Build the neighbour graph, then grow a chain from any pair in both directions.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "graph = {}                       # value -> neighbours",
        "for u, v in adjacentPairs:",
        "    add v to graph[u] and u to graph[v]",
        "chain = deque(first pair), n = len(adjacentPairs) + 1",
        "while len(chain) < n:",
        "    at the front, take the neighbour that is not chain[1]",
        "    at the back, take the neighbour that is not chain[-2]",
        "return list(chain)",
      ],
      code: `from collections import defaultdict, deque

def restore(adjacentPairs):
    graph = defaultdict(list)
    for u, v in adjacentPairs:
        graph[u].append(v)
        graph[v].append(u)

    def other(node, blocked):
        a, b = graph[node]
        return b if a == blocked else a

    chain = deque(adjacentPairs[0])
    n = len(adjacentPairs) + 1
    while len(chain) < n:
        if len(graph[chain[0]]) > 1:
            chain.appendleft(other(chain[0], chain[1]))
        if len(chain) < n and len(graph[chain[-1]]) > 1:
            chain.append(other(chain[-1], chain[-2]))
    return list(chain)`,
      steps: [
        {
          title: "Turn every pair into two graph edges",
          body:
            "`[2, 1]` means `1` is a neighbour of `2` **and** `2` is a neighbour of `1`, so each pair adds an edge in both directions.\n\nThe result is a graph where every value has degree 1 or 2 - a single path, just stored as a dictionary.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "adjacentPairs",
              rows: [
                [2, 1],
                [3, 4],
                [3, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "1, 3" },
                { key: "1", value: "2" },
                { key: "3", value: "4, 2" },
                { key: "4", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Start from any pair",
          body:
            "No endpoint search is needed here: seed a deque with the first pair and grow it at both ends.\n\n`chain = [2, 1]` and `n = 4` values in total.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "chain",
              values: [2, 1],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "len(chain)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Extend the front of 2",
          body:
            "`graph[2] = [1, 3]`. One neighbour is the chain's second value (`1`), so the other one - `3` - must come next on the left. `appendleft(3)` gives `[3, 2, 1]`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "1, 3", state: "active" },
                { key: "1", value: "2" },
                { key: "3", value: "4, 2" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "chain",
              values: [3, 2, 1],
              states: { 0: "found", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "The back end 1 has no other neighbour",
          body:
            "`graph[1] = [2]` has length 1, so `1` is an endpoint of the whole path - there is nothing to append. The `len(chain) < n` guard simply moves on.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "1, 3" },
                { key: "1", value: "2", state: "found" },
                { key: "3", value: "4, 2" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "chain",
              values: [3, 2, 1],
              states: { 0: "active", 1: "muted", 2: "active" },
            },
            { kind: "vars", items: [{ name: "back neighbour", value: "none", state: "muted" }] },
          ],
        },
        {
          title: "Extend the front of 3",
          body:
            "`graph[3] = [4, 2]`. `2` is already the chain's second value, so `4` is prepended: `chain = [4, 3, 2, 1]`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "1, 3" },
                { key: "1", value: "2" },
                { key: "3", value: "4, 2", state: "active" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "chain",
              values: [4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "muted", 3: "active" },
            },
          ],
        },
        {
          title: "Length 4 reached - return",
          body:
            "`len(chain) == n`, so every value is placed. Convert the deque to a list and return it.\n\nExtending both directions needed no endpoint analysis. The direction is arbitrary - `[4, 3, 2, 1]` is the mirror of `[1, 2, 3, 4]` - and the next approach walks from one end instead, with even less bookkeeping.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "chain",
              values: [4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[4, 3, 2, 1]",
              sub: "one O(n) pass over the graph",
            },
          ],
        },
      ],
    },
    {
      id: "endpoint-walk",
      name: "Find an endpoint, then walk",
      tagline: "An end of the array appears in exactly one pair. Start there and follow the chain.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "graph = {}                       # value -> neighbours",
        "for u, v in adjacentPairs:",
        "    add v to graph[u] and u to graph[v]",
        "start = a value with exactly one neighbour",
        "result = [start, graph[start][0]]",
        "while len(result) < len(adjacentPairs) + 1:",
        "    prev, curr = last two values of result",
        "    next = the neighbour of curr that is not prev",
        "    append next to result",
        "return result",
      ],
      code: `def restore(adjacentPairs):
    graph = {}
    for u, v in adjacentPairs:
        graph.setdefault(u, []).append(v)
        graph.setdefault(v, []).append(u)

    start = next(x for x in graph if len(graph[x]) == 1)
    result = [start, graph[start][0]]
    while len(result) < len(adjacentPairs) + 1:
        prev, curr = result[-2], result[-1]
        nxt = graph[curr][0] if graph[curr][0] != prev else graph[curr][1]
        result.append(nxt)
    return result`,
      steps: [
        {
          title: "Build the neighbour graph",
          body:
            "Same graph as before, built with `setdefault`: every value maps to the list of values it was paired with.\n\nEndpoints of the original array appear in exactly one pair, so their list has length 1; every middle value has length 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "adjacentPairs",
              rows: [
                [2, 1],
                [3, 4],
                [3, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "1, 3" },
                { key: "1", value: "2" },
                { key: "3", value: "4, 2" },
                { key: "4", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Start = first value with degree 1",
          body:
            "Scan the keys and take the first one whose neighbour list has a single entry. Here `2` has two neighbours but `1` has only `2`, so `start = 1`.\n\nStarting at an endpoint means the walk can only go forward - no direction guessing.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "1, 3", state: "muted" },
                { key: "1", value: "2", state: "found" },
                { key: "3", value: "4, 2", state: "muted" },
                { key: "4", value: "3", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "start", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Seed the result with the first edge",
          body:
            "The endpoint has exactly one neighbour, so the second value is forced: `result = [1, 2]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "prev", index: 0, tone: "muted" },
                { name: "curr", index: 1 },
              ],
            },
          ],
        },
        {
          title: "Last two values: prev = 1, curr = 2",
          body:
            "Each iteration reads the two most recent values. `prev` is where we came from, `curr` is where we stand.\n\nFrom `curr` we must pick the neighbour that is not `prev`, otherwise we would walk straight back.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "prev", index: 0, tone: "muted" },
                { name: "curr", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1", state: "muted" },
                { name: "curr", value: "2" },
              ],
            },
          ],
        },
        {
          title: "graph[2][0] == prev → take 3",
          body:
            "`graph[2] = [1, 3]`. Compare the first candidate with `prev`: `1 == 1` is true, so that one is the way back and the next value is `3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "1, 3", state: "active" },
                { key: "1", value: "2" },
                { key: "3", value: "4, 2" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "calc",
              label: "graph[curr][0] == prev",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
            },
          ],
        },
        {
          title: "Append 3 → [1,2,3]",
          body: "`result.append(3)`. The window slides right: `prev` becomes `2` and `curr` becomes `3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "compare", 2: "active" },
              pointers: [
                { name: "prev", index: 1, tone: "muted" },
                { name: "curr", index: 2 },
              ],
            },
          ],
        },
        {
          title: "graph[3][0] = 4 ≠ prev → take 4",
          body:
            "Now `prev = 2`, `curr = 3` and `graph[3] = [4, 2]`. The first candidate `4` is not `prev`, so it is taken directly: `result = [1, 2, 3, 4]`.\n\nThe length is now 4, so the loop stops.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "1, 3" },
                { key: "1", value: "2" },
                { key: "3", value: "4, 2", state: "active" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "calc",
              label: "graph[curr][0] == prev",
              left: "4",
              op: "==",
              right: "2",
              result: "False",
            },
          ],
        },
        {
          title: "Return [1,2,3,4]",
          body:
            "Every value was visited once and appended once, so the walk is O(n). The graph takes O(n) memory - that is the whole solution.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 3, 4]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
