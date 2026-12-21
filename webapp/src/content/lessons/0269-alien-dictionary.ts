import type { Lesson } from "../../lib/types";

export const alienDictionary: Lesson = {
  question: 269,
  statement:
    "An alien language writes with the English letters but in an unknown order. You are given `words`, sorted lexicographically by that order. Return any string of the distinct letters in a valid order, or `\"\"` if the words contradict each other.",
  example: {
    input: 'words = ["wrt", "wrf", "er", "ett", "rftt"]',
    output: '"wertf"',
    explanation:
      '"wrt" < "wrf" gives t < f, "wrf" < "er" gives w < e, "er" < "ett" gives r < t and "ett" < "rftt" gives e < r - so w < e < r < t < f.',
  },
  tags: ["Array", "String", "Graph", "Topological Sort", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "repeated-scan",
      name: "Repeated scan",
      tagline: "Build the letter graph, then keep taking any letter nobody points at - rescanning after every pick.",
      time: "O(V² · E)",
      space: "O(V + E)",
      pseudocode: [
        "graph = {each letter: empty set of successors}",
        "for each adjacent pair (w1, w2):",
        "    if w1 is longer and starts with w2: return \"\"",
        "    for (c1, c2) in zip(w1, w2):",
        "        if c1 != c2:",
        "            graph[c1].add(c2)",
        "            break",
        "order = []",
        "while graph not empty:",
        "    ready = letters with no remaining predecessor",
        "    if ready is empty: return \"\"        # cycle",
        "    order.append(ready[0])",
        "    remove ready[0] from graph",
        "return \"\".join(order)",
      ],
      code: `def alien_order(words):
    graph = {c: set() for w in words for c in w}
    for w1, w2 in zip(words, words[1:]):
        if len(w1) > len(w2) and w1.startswith(w2):
            return ""
        for c1, c2 in zip(w1, w2):
            if c1 != c2:
                graph[c1].add(c2)
                break
    order = []
    while graph:
        ready = [c for c in graph if not any(c in s for s in graph.values())]
        if not ready:
            return ""
        order.append(ready[0])
        del graph[ready[0]]
    return "".join(order)`,
      steps: [
        {
          title: "Five letters → five nodes",
          body:
            "Every letter that appears in any word is a node. Reading the words left to right gives `w, r, t, f, e`, and each starts with an empty set of successors.\n\nThe graph will collect rules of the form `a → b`: `a` must come before `b`.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "warn",
            title: "Prefix trap",
            text: 'If a longer word comes before a shorter word that is its prefix - like "abc" before "ab" - no letter order can explain the list, so the prefix check returns "" immediately.',
          },
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["wrt", "wrf", "er", "ett", "rftt"],
            },
            {
              kind: "hash",
              label: "graph (letter → must come after)",
              entries: [
                { key: "w", value: "∅" },
                { key: "r", value: "∅" },
                { key: "t", value: "∅" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "wrt vs wrf: t ≠ f at index 2",
          body:
            "Compare from index 0: `w = w`, `r = r`, then `t ≠ f` at index 2.\n\nThe shared prefix carries no ordering information. The first difference says `t` comes before `f`, so add the edge `t → f`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'w1 = "wrt"',
              chars: true,
              values: ["w", "r", "t"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: 'w2 = "wrf"',
              chars: true,
              values: ["w", "r", "f"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "∅" },
                { key: "r", value: "∅" },
                { key: "t", value: "→ f", state: "new" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "wrf vs er: w ≠ e at index 0",
          body:
            "The first characters already differ: `w ≠ e`.\n\nSo `w` must come before `e` - add `w → e`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'w1 = "wrf"',
              chars: true,
              values: ["w", "r", "f"],
              states: { 0: "compare", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: 'w2 = "er"',
              chars: true,
              values: ["e", "r"],
              states: { 0: "compare", 1: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e", state: "new" },
                { key: "r", value: "∅" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "er vs ett: r ≠ t at index 1",
          body:
            "Index 0 matches (`e = e`), index 1 differs: `r ≠ t`.\n\nAdd `r → t`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'w1 = "er"',
              chars: true,
              values: ["e", "r"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: 'w2 = "ett"',
              chars: true,
              values: ["e", "t", "t"],
              states: { 0: "visited", 1: "compare", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e" },
                { key: "r", value: "→ t", state: "new" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "ett vs rftt: e ≠ r at index 0",
          body:
            "`e` versus `r` at index 0 - the first difference.\n\nAdd `e → r`. The graph now reads `w → e → r → t → f`: one long chain.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'w1 = "ett"',
              chars: true,
              values: ["e", "t", "t"],
              states: { 0: "compare", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: 'w2 = "rftt"',
              chars: true,
              values: ["r", "f", "t", "t"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e" },
                { key: "r", value: "→ t" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "→ r", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Scan: nobody points at w",
          body:
            "Count who still points at each letter: `e ← w`, `r ← e`, `t ← r`, `f ← t`, and `w` is pointed at by nobody.\n\nSo `ready = [w]` - the only letter that may start the order. Take it: `order = \"w\"`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "predecessors",
              entries: [
                { key: "w", value: "0", state: "found" },
                { key: "r", value: "1 ← e" },
                { key: "t", value: "1 ← r" },
                { key: "f", value: "1 ← t" },
                { key: "e", value: "1 ← w" },
              ],
            },
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "w is gone → e is free",
          body:
            "Deleting `w` also deletes `w → e`, so `e` drops to 0 predecessors. Rescanning gives `ready = [e]`.\n\n`order` grows to `\"we\"`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "predecessors",
              entries: [
                { key: "r", value: "1 ← e" },
                { key: "t", value: "1 ← r" },
                { key: "f", value: "1 ← t" },
                { key: "e", value: "0", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w", "e"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "e is gone → r is free",
          body:
            "`e` was `r`'s only predecessor. After deleting it, `r` has 0 and becomes `ready[0]`.\n\n`order = \"wer\"`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "predecessors",
              entries: [
                { key: "t", value: "1 ← r" },
                { key: "f", value: "1 ← t" },
                { key: "r", value: "0", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w", "e", "r"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "r is gone → t is free",
          body:
            "Same move: `t` loses its last predecessor and is taken.\n\n`order = \"wert\"`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "predecessors",
              entries: [
                { key: "f", value: "1 ← t" },
                { key: "t", value: "0", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w", "e", "r", "t"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "t is gone → f is free",
          body:
            "The last letter: `f` has 0 predecessors and is taken.\n\n`order = \"wertf\"` and the graph is empty, so the while loop ends.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "predecessors",
              entries: [{ key: "f", value: "0", state: "found" }],
            },
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w", "e", "r", "t", "f"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Return wertf",
          body:
            "`\"\".join(order)` is `\"wertf\"`.\n\nHad a cycle existed (say an extra edge `e → w`), some round would find no ready letter and the `if not ready` check would return `\"\"` instead.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w", "e", "r", "t", "f"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '"wertf"',
              sub: "one letter at a time · fine for 26 letters",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-postorder",
      name: "DFS + postorder",
      tagline: "Finish all successors of a letter, append it on the way out, then reverse the list.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "graph = {each letter: empty set of successors}",
        "for each adjacent pair (w1, w2):",
        "    if w1 is longer and starts with w2: return \"\"",
        "    for (c1, c2) in zip(w1, w2):",
        "        if c1 != c2:",
        "            graph[c1].add(c2)",
        "            break",
        "order, state = [], {}            # 0 = on the path, 1 = finished",
        "dfs(c):",
        "    if c already in state:",
        "        return state[c] == 1     # False means a cycle",
        "    state[c] = 0",
        "    for nxt in graph[c]:",
        "        if not dfs(nxt): return False",
        "    state[c] = 1",
        "    order.append(c)",
        "for c in graph:",
        "    if not dfs(c): return \"\"",
        "return \"\".join(reversed(order))",
      ],
      code: `def alien_order(words):
    graph = {c: set() for w in words for c in w}
    for w1, w2 in zip(words, words[1:]):
        if len(w1) > len(w2) and w1.startswith(w2):
            return ""
        for c1, c2 in zip(w1, w2):
            if c1 != c2:
                graph[c1].add(c2)
                break
    order, state = [], {}  # 0 = visiting, 1 = done

    def dfs(c):
        if c in state:
            return state[c] == 1
        state[c] = 0
        for nxt in graph[c]:
            if not dfs(nxt):
                return False
        state[c] = 1
        order.append(c)
        return True

    for c in graph:
        if not dfs(c):
            return ""
    return "".join(reversed(order))`,
      steps: [
        {
          title: "Five letters → five nodes",
          body:
            "Same graph shape as before: every letter is a node, and an edge `a → b` means `a` must come before `b`.\n\nThe DFS also keeps a `state` map: `0` = on the current path, `1` = finished. Initially nothing is visited.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "∅" },
                { key: "r", value: "∅" },
                { key: "t", value: "∅" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
            { kind: "hash", label: "state", entries: [], emptyHint: "no letter visited yet" },
          ],
        },
        {
          title: "wrt vs wrf: t ≠ f at index 2",
          body:
            "Compare from index 0: `w = w`, `r = r`, then `t ≠ f` at index 2.\n\nFirst difference → edge `t → f`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'w1 = "wrt"',
              chars: true,
              values: ["w", "r", "t"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: 'w2 = "wrf"',
              chars: true,
              values: ["w", "r", "f"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "∅" },
                { key: "r", value: "∅" },
                { key: "t", value: "→ f", state: "new" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "wrf vs er: w ≠ e at index 0",
          body: "`w` versus `e` at index 0 - first difference → edge `w → e`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'w1 = "wrf"',
              chars: true,
              values: ["w", "r", "f"],
              states: { 0: "compare", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: 'w2 = "er"',
              chars: true,
              values: ["e", "r"],
              states: { 0: "compare", 1: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e", state: "new" },
                { key: "r", value: "∅" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "er vs ett: r ≠ t at index 1",
          body: "Index 0 matches, index 1 differs: `r ≠ t` → edge `r → t`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'w1 = "er"',
              chars: true,
              values: ["e", "r"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: 'w2 = "ett"',
              chars: true,
              values: ["e", "t", "t"],
              states: { 0: "visited", 1: "compare", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e" },
                { key: "r", value: "→ t", state: "new" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "ett vs rftt: e ≠ r at index 0",
          body:
            "`e` versus `r` at index 0 → edge `e → r`.\n\nThe graph is now the chain `w → e → r → t → f`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'w1 = "ett"',
              chars: true,
              values: ["e", "t", "t"],
              states: { 0: "compare", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: 'w2 = "rftt"',
              chars: true,
              values: ["r", "f", "t", "t"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e" },
                { key: "r", value: "→ t" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "→ r", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(w): mark w visiting",
          body:
            "The outer loop starts at the first node, `w`. `state[w] = 0` marks it *on the current path*, then `graph[w] = {e}` sends the loop into `dfs(e)`.\n\nA letter is only appended after all of its successors are finished.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e", state: "active" },
                { key: "r", value: "→ t" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "→ r" },
              ],
            },
            { kind: "hash", label: "state", entries: [{ key: "w", value: "0 · visiting", state: "active" }] },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [{ name: "dfs(w)", args: "successor e", state: "active" }],
            },
          ],
        },
        {
          title: "The calls nest: e → r → t → f",
          body:
            "Each letter has one successor and none is finished, so the calls stack up: `e` calls `r`, `r` calls `t`, `t` calls `f`.\n\n`graph[f]` is empty, so the descent stops - five frames deep.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "state",
              entries: [
                { key: "w", value: "0 · visiting" },
                { key: "e", value: "0 · visiting" },
                { key: "r", value: "0 · visiting" },
                { key: "t", value: "0 · visiting" },
                { key: "f", value: "0 · visiting", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs(f)", args: "called by t", state: "active" },
                { name: "dfs(t)", args: "waiting on f", state: "waiting" },
                { name: "dfs(r)", args: "waiting on t", state: "waiting" },
                { name: "dfs(e)", args: "waiting on r", state: "waiting" },
                { name: "dfs(w)", args: "waiting on e", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "f has no successors → finish",
          body:
            "The loop over `graph[f] = ∅` runs zero times, so `state[f] = 1` and `f` is appended: `order = [f]`. The call returns True.\n\nAppending *after* the successors is the postorder trick.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            { kind: "hash", label: "graph[f]", entries: [], emptyHint: "no successors - loop runs 0 times" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs(f)", args: "returns True", state: "returning" },
                { name: "dfs(t)", args: "waiting", state: "waiting" },
                { name: "dfs(r)", args: "waiting", state: "waiting" },
                { name: "dfs(e)", args: "waiting", state: "waiting" },
                { name: "dfs(w)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "array", label: "order", chars: true, values: ["f"], states: { 0: "found" } },
          ],
        },
        {
          title: "Unwind: t, r, e, w finish",
          body:
            "Each waiting call gets True from its only child and finishes in turn, appending itself: `t`, then `r`, then `e`, then `w` → `order = [f, t, r, e, w]`.\n\nEvery letter appears after all letters it must precede - that is reverse topological order.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "state",
              entries: [
                { key: "w", value: "1 · done" },
                { key: "e", value: "1 · done" },
                { key: "r", value: "1 · done" },
                { key: "t", value: "1 · done" },
                { key: "f", value: "1 · done" },
              ],
            },
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["f", "t", "r", "e", "w"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Reverse → wertf",
          body:
            "`\"\".join(reversed(order))` gives `\"wertf\"`. The letter that must come first finished last, so reversing restores the direction.\n\nIf a call had met a letter still marked 0, it would have returned False and the answer would be `\"\"`.",
          pseudoLine: 19,
          codeLine: 26,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"wertf"',
              sub: "reverse postorder · O(V + E)",
            },
          ],
        },
      ],
    },
    {
      id: "kahn-bfs",
      name: "Kahn's BFS",
      tagline: "Count incoming edges, queue every zero, and peel letters off one by one - a cycle leaves the queue empty too early.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "graph = {each letter: empty set of successors}",
        "for each adjacent pair (w1, w2):",
        "    if w1 is longer and starts with w2: return \"\"",
        "    for (c1, c2) in zip(w1, w2):",
        "        if c1 != c2:",
        "            graph[c1].add(c2)",
        "            break",
        "indegree = incoming-edge count for every letter",
        "queue = letters with indegree 0",
        "order = []",
        "while queue not empty:",
        "    c = queue.popleft()",
        "    order.append(c)",
        "    for nxt in graph[c]:",
        "        indegree[nxt] -= 1",
        "        if indegree[nxt] == 0:",
        "            queue.append(nxt)",
        "return \"\".join(order) if all letters ordered else \"\"",
      ],
      code: `from collections import deque

def alien_order(words):
    graph = {c: set() for w in words for c in w}
    for w1, w2 in zip(words, words[1:]):
        if len(w1) > len(w2) and w1.startswith(w2):
            return ""
        for c1, c2 in zip(w1, w2):
            if c1 != c2:
                graph[c1].add(c2)
                break
    indegree = {c: 0 for c in graph}
    for successors in graph.values():
        for c in successors:
            indegree[c] += 1
    queue = deque(c for c in graph if indegree[c] == 0)
    order = []
    while queue:
        c = queue.popleft()
        order.append(c)
        for nxt in graph[c]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return "".join(order) if len(order) == len(graph) else ""`,
      steps: [
        {
          title: "Five letters → five nodes",
          body:
            "Kahn's algorithm needs two structures: the successor graph and an `indegree` count - how many letters must come before each letter.\n\nStart with the five nodes and no edges.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "∅" },
                { key: "r", value: "∅" },
                { key: "t", value: "∅" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "w", value: "0" },
                { key: "r", value: "0" },
                { key: "t", value: "0" },
                { key: "f", value: "0" },
                { key: "e", value: "0" },
              ],
            },
          ],
        },
        {
          title: "wrt vs wrf: t ≠ f at index 2",
          body:
            "Compare from index 0: `w = w`, `r = r`, then `t ≠ f` at index 2.\n\nFirst difference → edge `t → f`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'w1 = "wrt"',
              chars: true,
              values: ["w", "r", "t"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: 'w2 = "wrf"',
              chars: true,
              values: ["w", "r", "f"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "∅" },
                { key: "r", value: "∅" },
                { key: "t", value: "→ f", state: "new" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "wrf vs er: w ≠ e at index 0",
          body: "`w` versus `e` at index 0 - first difference → edge `w → e`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'w1 = "wrf"',
              chars: true,
              values: ["w", "r", "f"],
              states: { 0: "compare", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: 'w2 = "er"',
              chars: true,
              values: ["e", "r"],
              states: { 0: "compare", 1: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e", state: "new" },
                { key: "r", value: "∅" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "er vs ett: r ≠ t at index 1",
          body: "Index 0 matches, index 1 differs: `r ≠ t` → edge `r → t`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'w1 = "er"',
              chars: true,
              values: ["e", "r"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: 'w2 = "ett"',
              chars: true,
              values: ["e", "t", "t"],
              states: { 0: "visited", 1: "compare", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e" },
                { key: "r", value: "→ t", state: "new" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "ett vs rftt: e ≠ r at index 0",
          body:
            "`e` versus `r` at index 0 → edge `e → r`.\n\nAll edges are in: `w → e → r → t → f`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'w1 = "ett"',
              chars: true,
              values: ["e", "t", "t"],
              states: { 0: "compare", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: 'w2 = "rftt"',
              chars: true,
              values: ["r", "f", "t", "t"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "w", value: "→ e" },
                { key: "r", value: "→ t" },
                { key: "t", value: "→ f" },
                { key: "f", value: "∅" },
                { key: "e", value: "→ r", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count indegrees → queue = [w]",
          body:
            "Each edge adds one incoming count: `e ← w`, `r ← e`, `t ← r`, `f ← t`. So `w: 0, e: 1, r: 1, t: 1, f: 1`.\n\nOnly letters with indegree 0 can go first: `queue = [w]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "indegree (incoming edges)",
              entries: [
                { key: "w", value: "0", state: "found" },
                { key: "r", value: "1 ← e" },
                { key: "t", value: "1 ← r" },
                { key: "f", value: "1 ← t" },
                { key: "e", value: "1 ← w" },
              ],
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "w", args: "indegree 0", state: "active" }],
            },
          ],
        },
        {
          title: "Pop w → order w, unlock e",
          body:
            "`popleft()` gives `w`: append it (`order = \"w\"`) and relax its successors. For `e`: `indegree[e] = 1 − 1 = 0`.\n\nZero means every letter before `e` is placed, so `e` joins the queue.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w"],
              states: { 0: "found" },
            },
            {
              kind: "calc",
              label: "relax successor e",
              left: "indegree[e]",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "reached 0 → enqueue",
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "e", args: "just unlocked", state: "active" }],
            },
          ],
        },
        {
          title: "Pop e → order we, unlock r",
          body:
            "`e` is appended and `r` loses its last prerequisite: `1 − 1 = 0`, so `r` is enqueued.\n\n`order = \"we\"`.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w", "e"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              label: "relax successor r",
              left: "indegree[r]",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "reached 0 → enqueue",
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "r", args: "just unlocked", state: "active" }],
            },
          ],
        },
        {
          title: "Pop r → order wer, unlock t",
          body:
            "`t`'s only predecessor was `r`: `1 − 1 = 0` → enqueue `t`.\n\n`order = \"wer\"`.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w", "e", "r"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              label: "relax successor t",
              left: "indegree[t]",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "reached 0 → enqueue",
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "t", args: "just unlocked", state: "active" }],
            },
          ],
        },
        {
          title: "Pop t → order wert, unlock f",
          body:
            "`f`'s only predecessor was `t`: `1 − 1 = 0` → enqueue `f`.\n\n`order = \"wert\"`.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w", "e", "r", "t"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              label: "relax successor f",
              left: "indegree[f]",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "reached 0 → enqueue",
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "f", args: "just unlocked", state: "active" }],
            },
          ],
        },
        {
          title: "Pop f → order complete",
          body:
            "`f` has no successors, so the inner loop does nothing and the queue drains. `len(order) = 5` equals the number of letters, so the join is returned.\n\nHad a cycle blocked some letters, that length check would return `\"\"` instead.",
          pseudoLine: 18,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "order",
              chars: true,
              values: ["w", "e", "r", "t", "f"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "frames", label: "queue (front first)", frames: [] },
            {
              kind: "answer",
              label: "return",
              value: '"wertf"',
              sub: "all 5 letters ordered · O(V + E)",
            },
          ],
        },
      ],
    },
  ],
};
