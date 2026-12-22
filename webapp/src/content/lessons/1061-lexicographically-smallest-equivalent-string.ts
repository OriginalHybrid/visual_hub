import type { Lesson } from "../../lib/types";

export const lexSmallestEquivalentString: Lesson = {
  question: 1061,
  statement:
    "You are given two strings `s1` and `s2` of equal length, where `s1[i]` and `s2[i]` are equivalent characters, and a string `baseStr`. Equivalence is transitive: if a ↔ b and b ↔ c then a ↔ c. Return the lexicographically smallest string equivalent to `baseStr` - for each position pick the smallest letter in that position's equivalence class.",
  example: {
    input: 's1 = "parker", s2 = "morris", baseStr = "parser"',
    output: '"makkek"',
    explanation:
      'The classes are {p, m} → m, {a, o} → a, {e, i} → e and {k, r, s} → k. Mapping "parser": p→m, a→a, r→k, s→k, e→e, r→k.',
  },
  tags: ["String", "Union Find", "Graph", "Hash Table"],
  approaches: [
    {
      id: "graph-bfs",
      name: "Graph + BFS per character",
      tagline: "Pairs are edges; for every baseStr letter explore its component and keep the smallest letter.",
      time: "O(|baseStr| · (26 + n))",
      space: "O(26 + n)",
      pseudocode: [
        "graph[c] = [] for c in 'a'..'z'",
        "for a, b in zip(s1, s2): connect a and b",
        "for c in baseStr:",
        "    seen, queue, best = {c}, [c], c",
        "    while queue:",
        "        x = queue.pop()",
        "        best = min(best, x)",
        "        push unseen neighbours of x",
        "    result += best",
        "return result",
      ],
      code: `def smallest_equivalent(s1, s2, base):
    graph = {c: [] for c in 'abcdefghijklmnopqrstuvwxyz'}
    for a, b in zip(s1, s2):
        graph[a].append(b)
        graph[b].append(a)
    result = []
    for c in base:
        seen, queue, best = {c}, [c], c
        while queue:
            x = queue.pop()
            best = min(best, x)
            for y in graph[x]:
                if y not in seen:
                    seen.add(y)
                    queue.append(y)
        result.append(best)
    return "".join(result)`,
      steps: [
        {
          title: "Wire the pairs into a graph",
          body:
            "Each pair is an undirected edge: p-m, a-o, r-r, k-s, e-i, r-s. Two letters are equivalent exactly when they sit in the same **connected component**.\n\nThe alignment below is the input itself - s1 above s2, column by column.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["p", "a", "r", "k", "e", "r"],
              states: { 2: "visited", 3: "active", 5: "active" },
            },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["m", "o", "r", "r", "i", "s"],
              states: { 2: "visited", 3: "active", 5: "active" },
            },
            {
              kind: "hash",
              label: "graph (the r/s/k component)",
              entries: [
                { key: "r", value: "s" },
                { key: "s", value: "k, r" },
                { key: "k", value: "s" },
              ],
            },
          ],
        },
        {
          title: "Process baseStr[2] = 'r'",
          body:
            "For each character of `baseStr` we restart a fresh search. Start with `seen = {r}`, `queue = [r]` and `best = r` - the smallest letter seen so far.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "baseStr",
              chars: true,
              values: ["p", "a", "r", "s", "e", "r"],
              states: { 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "r", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "r" },
                { name: "queue", value: "[r]" },
              ],
            },
          ],
        },
        {
          title: "Pop r → best = min(r, r) = r",
          body:
            "Take the next node off the queue and fold it into the minimum: `min(r, r) = r`. The queue is now empty, but r has a neighbour.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "baseStr",
              chars: true,
              values: ["p", "a", "r", "s", "e", "r"],
              states: { 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [{ key: "r", value: "s", state: "found" }],
            },
            { kind: "vars", items: [{ name: "best", value: "min(r, r) = r" }, { name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Push neighbour s",
          body:
            "`graph[r] = [s]` and s has not been seen, so add it to `seen` and append it to the queue.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "r", value: "✓" },
                { key: "s", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[s]" }, { name: "best", value: "r" }] },
          ],
        },
        {
          title: "Pop s → best = min(r, s) = s",
          body:
            "Compute the new minimum before doing anything else: `min(r, s) = s`, so `best` becomes s. Then s exposes its neighbours k and r.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [{ key: "s", value: "k, r", state: "found" }],
            },
            { kind: "vars", items: [{ name: "best", value: "min(r, s) = s", state: "active" }, { name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Push k (r is already seen)",
          body:
            "k is new → `seen = {r, s, k}`, queue `[k]`. r is already in `seen`, so the guard skips it.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "r", value: "✓", state: "muted" },
                { key: "s", value: "✓" },
                { key: "k", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[k]" }, { name: "best", value: "s" }] },
          ],
        },
        {
          title: "Pop k → best = min(s, k) = k",
          body:
            "`k` is the smallest letter so far, and its only neighbour s is already seen. Queue empty → the component is fully explored: {r, s, k}, minimum k.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [{ key: "k", value: "s", state: "found" }],
            },
            { kind: "vars", items: [{ name: "best", value: "min(s, k) = k", state: "found" }, { name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "r maps to k - repeat for every letter",
          body:
            "`result += best` stores k for this position. The other positions repeat the same walk: p → {p, m} → m, a → {a, o} → a, e → {e, i} → e, s → k.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "baseStr",
              chars: true,
              values: ["p", "a", "r", "s", "e", "r"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "visited", 5: "found" },
            },
            {
              kind: "hash",
              label: "mapping",
              entries: [
                { key: "p", value: "m" },
                { key: "a", value: "a" },
                { key: "e", value: "e" },
                { key: "r", value: "k" },
                { key: "s", value: "k" },
              ],
            },
          ],
        },
        {
          title: 'Return "makkek"',
          body:
            "Every position contributed its component minimum: `m a k k e k`. Correct, but each character re-explores its whole component - that repetition is what the next approaches remove.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: '"makkek"', sub: "one BFS per baseStr character" },
          ],
        },
      ],
    },
    {
      id: "label-components",
      name: "Label every component once",
      tagline: "One DFS over all 26 letters writes the class minimum into a table; baseStr then becomes a lookup.",
      time: "O(n + 26 + |baseStr|)",
      space: "O(26 + n)",
      pseudocode: [
        "graph[c] = [] for c in 'a'..'z'",
        "for a, b in zip(s1, s2): connect a and b",
        "smallest = {}",
        "for c in 'a'..'z':",
        "    if c already labeled: skip",
        "    seen, queue, best = {c}, [c], c",
        "    while queue:",
        "        x = queue.pop(); best = min(best, x)",
        "        push unseen neighbours of x",
        "    for x in seen: smallest[x] = best",
        "return map baseStr through smallest",
      ],
      code: `def smallest_equivalent(s1, s2, base):
    graph = {c: [] for c in 'abcdefghijklmnopqrstuvwxyz'}
    for a, b in zip(s1, s2):
        graph[a].append(b)
        graph[b].append(a)
    smallest = {}
    for c in 'abcdefghijklmnopqrstuvwxyz':
        if c in smallest:
            continue
        seen, queue, best = {c}, [c], c
        while queue:
            x = queue.pop()
            best = min(best, x)
            for y in graph[x]:
                if y not in seen:
                    seen.add(y)
                    queue.append(y)
        for x in seen:
            smallest[x] = best
    return "".join(smallest[c] for c in base)`,
      steps: [
        {
          title: "One table for all 26 letters",
          body:
            "The previous approach recomputes the same component for every occurrence. Instead, walk the alphabet once: each unlabeled letter starts a search, and **every** letter of its component receives the component minimum.\n\n`smallest` starts empty. Letters are visited in alphabetical order; we join the loop at c = 'k'.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "alphabet",
              chars: true,
              values: [
                "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
              ],
              states: { 4: "visited", 10: "active", 12: "visited", 14: "visited", 15: "visited", 17: "active", 18: "active" },
              caption: "highlighted: letters involved in the pairs",
            },
            { kind: "hash", label: "smallest", entries: [], emptyHint: "nothing labeled yet" },
          ],
        },
        {
          title: "c = k: start a search",
          body:
            "`k` is not in `smallest`, so it begins a fresh component: `seen = {k}`, `queue = [k]`, `best = k`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "k", value: "s" }] },
            { kind: "hash", label: "seen", entries: [{ key: "k", value: "✓" }] },
            { kind: "vars", items: [{ name: "best", value: "k" }, { name: "queue", value: "[k]" }] },
          ],
        },
        {
          title: "Pop k → best = min(k, k) = k",
          body: "The first node can only lower `best` to itself. Then look at its neighbours.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "k", value: "s", state: "found" }] },
            { kind: "vars", items: [{ name: "best", value: "min(k, k) = k" }, { name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Push s",
          body: "s is unseen → `seen = {k, s}`, queue `[s]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "k", value: "✓" },
                { key: "s", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[s]" }] },
          ],
        },
        {
          title: "Pop s → best = min(k, s) = k",
          body: "`s` is larger than k, so `best` stays k. s has neighbours k and r; k is seen, r is not.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "s", value: "k, r", state: "found" }] },
            { kind: "vars", items: [{ name: "best", value: "min(k, s) = k" }, { name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Push r",
          body: "r is unseen → `seen = {k, s, r}`, queue `[r]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "k", value: "✓" },
                { key: "s", value: "✓" },
                { key: "r", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[r]" }] },
          ],
        },
        {
          title: "Pop r → best stays k",
          body:
            "`min(k, r) = k`, and r's only neighbour s is already seen. Queue empty → the component is done, its minimum is k.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "r", value: "s", state: "found" }] },
            { kind: "vars", items: [{ name: "best", value: "min(k, r) = k", state: "found" }, { name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Write k for the whole component",
          body:
            "`for x in seen: smallest[x] = best` stamps all three letters at once. Later letters skip because `if c in smallest: continue`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "smallest",
              entries: [
                { key: "k", value: "k", state: "new" },
                { key: "s", value: "k", state: "new" },
                { key: "r", value: "k", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "component", value: "{k, s, r}" }, { name: "minimum", value: "k" }] },
          ],
        },
        {
          title: 'Map baseStr → "makkek"',
          body:
            "After the alphabet pass the table also holds p → m, a → a, e → e. Each baseStr character is now a single O(1) lookup: `m a k k e k`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "baseStr",
              chars: true,
              values: ["p", "a", "r", "s", "e", "r"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "visited", 5: "found" },
            },
            { kind: "answer", label: "return", value: '"makkek"', sub: "every component labeled once" },
          ],
        },
      ],
    },
    {
      id: "union-find-min-root",
      name: "Union-find, smallest root",
      tagline: "Merge classes so the root is always the smallest letter - then each answer is one find.",
      time: "O((n + |baseStr|) · α(26))",
      space: "O(26)",
      pseudocode: [
        "parent[i] = i for every letter",
        "find(x): follow parent links to the root",
        "for a, b in zip(s1, s2):",
        "    ra, rb = find(a), find(b)",
        "    if ra != rb:",
        "        parent[max(ra, rb)] = min(ra, rb)",
        "return the root of each baseStr character",
      ],
      code: `def smallest_equivalent(s1, s2, base):
    parent = list(range(26))
    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    for a, b in zip(s1, s2):
        ra, rb = find(ord(a) - 97), find(ord(b) - 97)
        if ra != rb:
            parent[max(ra, rb)] = min(ra, rb)
    return "".join(chr(find(ord(c) - 97) + 97) for c in base)`,
      steps: [
        {
          title: "Every letter is its own root",
          body:
            "A union-find keeps one `parent` pointer per letter. Initially `parent[i] = i`: 26 tiny classes, each root is itself.\n\nWhen two classes merge, the **smaller root wins** - that is the whole trick for lexicographic minimality.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "alphabet",
              chars: true,
              values: [
                "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
              ],
              caption: "parent[i] = i for every letter",
            },
            {
              kind: "vars",
              items: [
                { name: "classes", value: "26" },
                { name: "rule", value: "smallest root wins" },
              ],
            },
          ],
        },
        {
          title: "Pair p-m: find both roots first",
          body:
            "Before merging anything, ask each letter for its root: `find(p)` and `find(m)`. Both are still roots of themselves.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "alphabet",
              chars: true,
              values: [
                "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
              ],
              states: { 12: "compare", 15: "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "p", value: "p" },
                { key: "m", value: "m" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra = find(p)", value: "p (15)" },
                { name: "rb = find(m)", value: "m (12)" },
              ],
            },
          ],
        },
        {
          title: "Different roots → parent[p] = m",
          body:
            "Compute the choice: `max(15, 12) = 15` (p) must hang under `min(15, 12) = 12` (m). Now p's root is m, the smaller letter.\n\n`if ra != rb` guards the case where both letters already share a class.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "p", value: "m", state: "new" },
                { key: "m", value: "m" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "max(ra, rb)", value: "p (15)" },
                { name: "min(ra, rb)", value: "m (12)" },
                { name: "action", value: "parent[p] = m", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pair a-o: roots a and o",
          body: "Same query for the next pair: `find(a) = a (0)`, `find(o) = o (14)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "p", value: "m" },
                { key: "a", value: "a" },
                { key: "o", value: "o" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra", value: "a (0)" },
                { name: "rb", value: "o (14)" },
              ],
            },
          ],
        },
        {
          title: "14 > 0 → parent[o] = a",
          body: "The larger root o is attached under a, so a stays the representative of {a, o}.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "p", value: "m" },
                { key: "a", value: "a" },
                { key: "o", value: "a", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair k-s: parent[s] = k",
          body:
            "`find(k) = k (10)` and `find(s) = s (18)`. Since 10 < 18, s is attached under k.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "p", value: "m" },
                { key: "a", value: "a" },
                { key: "o", value: "a" },
                { key: "k", value: "k" },
                { key: "s", value: "k", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra = find(k)", value: "k (10)" },
                { name: "rb = find(s)", value: "s (18)" },
              ],
            },
          ],
        },
        {
          title: "Pair r-s: find(s) walks s → k",
          body:
            "This is why `find` exists. `find(r) = r`, but `find(s)` follows `parent[s] = k` and returns k - a class can be reached through a chain, not just one hop.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "r", value: "r", state: "active" },
                { key: "s", value: "k", state: "found" },
                { key: "k", value: "k" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(r)", value: "r (17)" },
                { name: "find(s)", value: "s → k (10)" },
              ],
            },
          ],
        },
        {
          title: "17 > 10 → parent[r] = k",
          body:
            "Now the roots are r (17) and k (10): the larger is attached to the smaller. r, s and k end up in one class whose root is k - exactly the class minimum.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "p", value: "m" },
                { key: "a", value: "a" },
                { key: "o", value: "a" },
                { key: "k", value: "k" },
                { key: "s", value: "k" },
                { key: "r", value: "k", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "max", value: "r (17)" },
                { name: "min", value: "k (10)" },
              ],
            },
          ],
        },
        {
          title: 'Map baseStr → "makkek"',
          body:
            "For each character of `baseStr` call `find` once more and turn the root back into a letter: p → m, a → a, r → k, s → k, e → e, r → k.\n\nNearly linear time, constant space - the optimal approach.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "baseStr",
              chars: true,
              values: ["p", "a", "r", "s", "e", "r"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "p", value: "m" },
                { key: "a", value: "a" },
                { key: "e", value: "e" },
                { key: "r", value: "k" },
                { key: "s", value: "k" },
              ],
            },
            { kind: "answer", label: "return", value: '"makkek"', sub: "O((n + m) · α(26)) time · O(26) space" },
          ],
        },
      ],
    },
  ],
};
