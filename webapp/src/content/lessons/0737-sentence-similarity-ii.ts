import type { Lesson } from "../../lib/types";

export const sentenceSimilarityII: Lesson = {
  question: 737,
  statement:
    "Given two sentences `sentence1` and `sentence2` (arrays of words) and a list of `similarPairs`, decide whether the sentences are similar. Position `i` matches when the two words are equal or connected through the pairs - and similarity is transitive: `great ~ fine` plus `fine ~ good` makes `great ~ good`. Every position must match.",
  example: {
    input:
      'sentence1 = ["great","acting","skills"], sentence2 = ["fine","drama","talent"], similarPairs = [["great","fine"],["drama","acting"],["skills","talent"]]',
    output: "true",
    explanation:
      "Each word is paired with its partner: great-fine, acting-drama, skills-talent.",
  },
  tags: ["Array", "Hash Table", "String", "Union Find"],
  approaches: [
    {
      id: "expand-by-rescanning",
      name: "Expand by rescanning pairs",
      tagline:
        "Grow a set from each word by re-reading every pair until nothing new appears - transitivity for free.",
      time: "O(n · p²)",
      space: "O(p)",
      pseudocode: [
        "for (w1, w2) in sentence pairs:",
        "    similar, grew = {w1}, True",
        "    while grew:",
        "        grew = False",
        "        for (a, b) in similarPairs:",
        "            if a in similar and b not in similar:",
        "                similar.add(b); grew = True",
        "            elif b in similar and a not in similar:",
        "                similar.add(a); grew = True",
        "    if w2 not in similar: return False",
        "return True",
      ],
      code: `def are_similar(sentence1, sentence2, pairs):
    if len(sentence1) != len(sentence2):
        return False
    for w1, w2 in zip(sentence1, sentence2):
        similar, grew = {w1}, True
        while grew:
            grew = False
            for a, b in pairs:
                if a in similar and b not in similar:
                    similar.add(b)
                    grew = True
                elif b in similar and a not in similar:
                    similar.add(a)
                    grew = True
        if w2 not in similar:
            return False
    return True`,
      steps: [
        {
          title: "First pair: great vs fine",
          body:
            "Compare the sentences position by position. For each word pair we grow a set `similar`, starting from the first word, and re-read the pair list until nothing new can be added.\n\nFirst pair: `w1 = great`, `w2 = fine`, so `similar = {great}` and `grew = True`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "similar", entries: [{ key: "great", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "w2", value: "fine" },
                { name: "grew", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Scan [great, fine]: test membership",
          body:
            "Take the first pair `[a, b] = [great, fine]` and test the condition before doing anything: is `a` in `similar`? Yes. Is `b` in `similar`? No.\n\nSo the `if` branch is armed - but nothing has been added yet.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "similar", entries: [{ key: "great", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "a", value: "great" },
                { name: "a in similar?", value: "yes", state: "found" },
                { name: "b", value: "fine" },
                { name: "b in similar?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Add fine, then rescan",
          body:
            "The condition held, so `similar.add(fine)` → `{great, fine}` and `grew` becomes True. The while loop rescans every pair: none connects to great or fine, so `grew` drops to False and the loop stops.\n\nThat rescan is exactly what makes similarity transitive.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "similar",
              entries: [
                { key: "great", value: "✓" },
                { key: "fine", value: "✓", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "grew", value: "False (rescan added nothing)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "fine is in similar → pair 1 passes",
          body:
            "After the expansion settles, check the target: `w2 = fine` is in `similar`, so position 0 is similar and we move to the next pair.\n\nIf it were missing, we would return False immediately.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "similar",
              entries: [
                { key: "great", value: "✓" },
                { key: "fine", value: "✓", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "w2", value: "fine" },
                { name: "w2 in similar?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second pair: acting vs drama",
          body:
            "Reset the set to the new first word: `similar = {acting}`, `grew = True`.\n\nSame procedure, fresh pair.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "similar", entries: [{ key: "acting", value: "✓" }] },
          ],
        },
        {
          title: "Scan [drama, acting]: b matches",
          body:
            "First pair `[great, fine]`: neither end is in `similar`, nothing happens. Second pair `[drama, acting]`: `a = drama` is not in `similar`, but `b = acting` is - so the `elif` branch fires.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "similar", entries: [{ key: "acting", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "a", value: "drama" },
                { name: "a in similar?", value: "no", state: "muted" },
                { name: "b", value: "acting" },
                { name: "b in similar?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Add drama → pair 2 passes",
          body:
            "`similar.add(drama)` → `{acting, drama}`, and after a fruitless rescan we check `w2 = drama` - present. Position 1 is similar.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "similar",
              entries: [
                { key: "acting", value: "✓" },
                { key: "drama", value: "✓", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "w2 in similar?", value: "drama → yes", state: "found" }],
            },
          ],
        },
        {
          title: "Third pair: skills vs talent",
          body: "Last pair: `similar = {skills}`, `w2 = talent`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "similar", entries: [{ key: "skills", value: "✓" }] },
          ],
        },
        {
          title: "Scan [skills, talent]: a matches",
          body:
            "`a = skills` is in `similar` and `b = talent` is not, so the `if` branch fires this time.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "similar", entries: [{ key: "skills", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "a", value: "skills" },
                { name: "a in similar?", value: "yes", state: "found" },
                { name: "b", value: "talent" },
                { name: "b in similar?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Add talent → pair 3 passes",
          body: "`similar = {skills, talent}` and `w2 = talent` is present. Every position has passed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "similar",
              entries: [
                { key: "skills", value: "✓" },
                { key: "talent", value: "✓", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "w2 in similar?", value: "talent → yes", state: "found" }],
            },
          ],
        },
        {
          title: "All pairs passed → return True",
          body:
            "The loop over the sentence pairs finished without returning False, so the sentences are similar: `True`.\n\nCost: each word pair can grow at most `p` words and every round rescans `p` pairs - O(p²) per position, O(n · p²) overall.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "every position is similar" },
          ],
        },
      ],
    },
    {
      id: "graph-dfs",
      name: "Similarity graph + DFS",
      tagline: "Words are nodes and pairs are edges - two words are similar exactly when a path connects them.",
      time: "O(n · (V + p))",
      space: "O(V + p)",
      pseudocode: [
        "graph = {}    # word -> neighbours",
        "for (a, b) in similarPairs:",
        "    graph[a] += [b]; graph[b] += [a]",
        "for (w1, w2) in sentence pairs:",
        "    if w1 == w2: continue",
        "    seen, stack = {w1}, [w1]",
        "    while stack:",
        "        word = stack.pop()",
        "        for nxt in graph[word]:",
        "            if nxt not in seen:",
        "                seen.add(nxt); stack.append(nxt)",
        "    if w2 not in seen: return False",
        "return True",
      ],
      code: `def are_similar(sentence1, sentence2, pairs):
    if len(sentence1) != len(sentence2):
        return False
    graph = {}
    for a, b in pairs:
        graph.setdefault(a, []).append(b)
        graph.setdefault(b, []).append(a)
    for w1, w2 in zip(sentence1, sentence2):
        if w1 == w2:
            continue
        seen, stack = {w1}, [w1]
        while stack:
            word = stack.pop()
            for nxt in graph.get(word, []):
                if nxt not in seen:
                    seen.add(nxt)
                    stack.append(nxt)
        if w2 not in seen:
            return False
    return True`,
      steps: [
        {
          title: "Build the adjacency graph",
          body:
            "Instead of rescanning pairs, store them once as a graph: every word maps to its neighbours. `great ↔ fine`, `drama ↔ acting`, `skills ↔ talent`.\n\nAfter this, similarity is plain reachability.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "great", value: "[fine]" },
                { key: "fine", value: "[great]" },
                { key: "drama", value: "[acting]" },
                { key: "acting", value: "[drama]" },
                { key: "skills", value: "[talent]" },
                { key: "talent", value: "[skills]" },
              ],
            },
          ],
        },
        {
          title: "Check great vs fine: open a DFS",
          body:
            "For each sentence position, search from `w1` for `w2`. Start with `seen = {great}` and `stack = [great]`.\n\nEqual words would be skipped by the `continue` before any search.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sentence1",
              values: ["great", "acting", "skills"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "sentence2",
              values: ["fine", "drama", "talent"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "great", value: "✓" }] },
            { kind: "stack", label: "stack", items: [{ value: "great" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop great, read its neighbours",
          body:
            "`word = great` leaves the stack, and the graph gives its neighbours: `[fine]`.\n\nNothing is pushed yet - first look at what is there.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "word", value: "great" },
                { name: "graph[great]", value: "[fine]" },
              ],
            },
          ],
        },
        {
          title: "fine is unseen → push it",
          body:
            "`fine` is not in `seen`, so mark it and push: `seen = {great, fine}`, `stack = [fine]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "great", value: "✓" },
                { key: "fine", value: "✓", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "fine" }], topLabel: "top" },
          ],
        },
        {
          title: "Stack empties → fine reached",
          body:
            "Pop `fine`: its only neighbour `great` is already seen. The stack is empty, and the check `w2 in seen` succeeds - position 0 is similar.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "great", value: "✓", state: "found" },
                { key: "fine", value: "✓", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "w2", value: "fine" },
                { name: "w2 in seen?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "acting vs drama: push drama",
          body:
            "Fresh search: `seen = {acting}`, `stack = [acting]`. Pop acting → neighbour `[drama]`, unseen → push. Then pop drama: its neighbour acting is seen, so the stack empties.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "acting", value: "✓" },
                { key: "drama", value: "✓", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "graph[acting]", value: "[drama]" },
                { name: "reached", value: "drama", state: "found" },
              ],
            },
          ],
        },
        {
          title: "drama in seen → position 1 passes",
          body:
            "`w2 = drama` is in `seen`, so position 1 is similar. The search explored the whole tiny component - just two words.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "acting", value: "✓", state: "found" },
                { key: "drama", value: "✓", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "w2 in seen?", value: "drama → yes", state: "found" }],
            },
          ],
        },
        {
          title: "skills vs talent: push talent",
          body:
            "Last search starts at `skills`: pop skills → neighbour `[talent]`, unseen → push. Pop talent → neighbour skills is already seen.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "skills", value: "✓" },
                { key: "talent", value: "✓", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "talent in seen → position 2 passes",
          body: "`w2 = talent` is in `seen`. All three positions matched.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "skills", value: "✓", state: "found" },
                { key: "talent", value: "✓", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "w2 in seen?", value: "talent → yes", state: "found" }],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "No position returned False, so the answer is `True`.\n\nBuilding the graph is O(p), and each search touches only its component - much less repeated work than rescanning every pair.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "all positions reachable" }],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Every pair unions two words; afterwards two words are similar exactly when find gives the same root.",
      time: "O((n + p) α(p))",
      space: "O(p)",
      pseudocode: [
        "parent = {}    # a root points to itself",
        "def find(x):",
        "    register x if new; climb to the root, compressing",
        "    return the root",
        "for (a, b) in similarPairs:",
        "    ra, rb = find(a), find(b)    # compute both roots first",
        "    if ra != rb: parent[rb] = ra    # merge the two sets",
        "for (w1, w2) in sentence pairs:",
        "    if w1 != w2 and find(w1) != find(w2):",
        "        return False",
        "return True",
      ],
      code: `def are_similar(sentence1, sentence2, pairs):
    if len(sentence1) != len(sentence2):
        return False
    parent = {}
    def find(x):
        parent.setdefault(x, x)
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for a, b in pairs:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[rb] = ra
    for w1, w2 in zip(sentence1, sentence2):
        if w1 != w2 and find(w1) != find(w2):
            return False
    return True`,
      steps: [
        {
          title: "Register great as a root",
          body:
            "Union-Find keeps a forest: `parent[word]` points one step toward the set's root, and a root points at itself. `find` registers unknown words on first use.\n\nFirst call: `find(great)` → `parent = {great: great}`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [{ key: "great", value: "great", state: "new" }],
            },
            { kind: "vars", items: [{ name: "find(great)", value: "great" }] },
          ],
        },
        {
          title: "Union great & fine: compute both roots",
          body:
            "The first pair `[great, fine]` is unioned. Before touching anything, resolve both ends: `find(great) = great`, `find(fine) = fine` (fine is registered as its own root here).\n\nTwo different roots - nothing merged yet.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "great", value: "great", state: "found" },
                { key: "fine", value: "fine", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra = find(great)", value: "great" },
                { name: "rb = find(fine)", value: "fine" },
              ],
            },
          ],
        },
        {
          title: "Different roots → parent[fine] = great",
          body:
            "Since `ra != rb`, attach one root under the other: `parent[fine] = great`. Both words now live in one set whose root is great.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "great", value: "great" },
                { key: "fine", value: "great", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "set", value: "{great, fine}" }] },
          ],
        },
        {
          title: "Union drama & acting: roots",
          body:
            "Next pair `[drama, acting]`. `find(drama) = drama` and `find(acting) = acting` - both newly registered, both roots.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "great", value: "great" },
                { key: "fine", value: "great" },
                { key: "drama", value: "drama", state: "new" },
                { key: "acting", value: "acting", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra", value: "drama" },
                { name: "rb", value: "acting" },
              ],
            },
          ],
        },
        {
          title: "Attach acting under drama",
          body: "`parent[acting] = drama`. One more set of two words.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "great", value: "great" },
                { key: "fine", value: "great" },
                { key: "drama", value: "drama" },
                { key: "acting", value: "drama", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "set", value: "{drama, acting}" }] },
          ],
        },
        {
          title: "Union skills & talent: roots",
          body: "Last pair: `find(skills) = skills`, `find(talent) = talent`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "great", value: "great" },
                { key: "fine", value: "great" },
                { key: "drama", value: "drama" },
                { key: "acting", value: "drama" },
                { key: "skills", value: "skills", state: "new" },
                { key: "talent", value: "talent", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra", value: "skills" },
                { name: "rb", value: "talent" },
              ],
            },
          ],
        },
        {
          title: "Attach talent under skills",
          body: "`parent[talent] = skills`. The forest has exactly three trees now - one per real group.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "great", value: "great" },
                { key: "fine", value: "great" },
                { key: "drama", value: "drama" },
                { key: "acting", value: "drama" },
                { key: "skills", value: "skills" },
                { key: "talent", value: "skills", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "sets", value: "3" }] },
          ],
        },
        {
          title: "Compare great vs fine: find both",
          body:
            "Now the sentence. `find(great)`: great is a root → great. `find(fine)`: fine → great, one hop → great.\n\nEqual roots → similar. The comparison comes after both lookups.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "great", value: "great", state: "found" },
                { key: "fine", value: "great", state: "found" },
                { key: "drama", value: "drama", state: "muted" },
                { key: "acting", value: "drama", state: "muted" },
                { key: "skills", value: "skills", state: "muted" },
                { key: "talent", value: "skills", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(great)", value: "great" },
                { name: "find(fine)", value: "great" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compare the other two positions",
          body:
            "`find(acting) = drama` and `find(drama) = drama` → equal. `find(skills) = skills` and `find(talent) = skills` → equal.\n\nEvery position matches.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "great", value: "great", state: "muted" },
                { key: "fine", value: "great", state: "muted" },
                { key: "drama", value: "drama", state: "found" },
                { key: "acting", value: "drama", state: "found" },
                { key: "skills", value: "skills", state: "found" },
                { key: "talent", value: "skills", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "acting vs drama", value: "drama = drama", state: "found" },
                { name: "skills vs talent", value: "skills = skills", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "No comparison failed, so `are_similar` returns `True`.\n\nNear-linear: each pair is one union and each position two finds, all almost O(1) with path compression - O((n + p) α(p)).",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "one root per group · O((n + p) α(p))" },
          ],
        },
      ],
    },
  ],
};
