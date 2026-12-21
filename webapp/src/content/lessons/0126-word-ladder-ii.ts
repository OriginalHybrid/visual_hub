import type { Lesson } from "../../lib/types";

export const wordLadderII: Lesson = {
  question: 126,
  statement:
    "Given `beginWord`, `endWord` and a dictionary `wordList`, return **all** the shortest transformation sequences from `beginWord` to `endWord`. Each step changes exactly one letter and every intermediate word must be in `wordList`. Return an empty list if no sequence exists.",
  example: {
    input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
    output: '[["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]',
    explanation: "Both ladders use 5 words - no 4-word ladder exists.",
  },
  tags: ["Hash Table", "String", "Backtracking", "Breadth-First Search", "Graph"],
  approaches: [
    {
      id: "bfs-over-paths",
      name: "BFS over full paths",
      tagline: "Queue whole ladders instead of words. The first ladder that ends at cog sets the best length.",
      time: "O(paths · w)",
      space: "O(paths · d)",
      pseudocode: [
        "words = set(wordList); if end not in words: return []",
        "best = ∞; result = []; queue = [[begin]]",
        "while queue:",
        "    path = queue.pop(0)",
        "    if len(path) > best: continue",
        "    if path[-1] == end:",
        "        best = len(path); result.append(path); continue",
        "    for nxt in words:",
        "        if nxt not in path and one_apart(path[-1], nxt):",
        "            queue.append(path + [nxt])",
        "return result",
      ],
      code: `def find_ladders(begin, end, wordList):
    words = set(wordList)
    if end not in words:
        return []
    queue = [[begin]]
    result = []
    best = float('inf')
    while queue:
        path = queue.pop(0)
        if len(path) > best:
            continue
        word = path[-1]
        if word == end:
            best = len(path)
            result.append(path)
            continue
        for nxt in words:
            if nxt not in path and sum(a != b for a, b in zip(word, nxt)) == 1:
                queue.append(path + [nxt])
    return result`,
      steps: [
        {
          title: "Start: one path in the queue",
          body:
            "The most literal way to collect **all** shortest ladders is to BFS over entire paths: each queue item is a ladder prefix, and extending it by one word is one edge.\n\n`best` is the length of the shortest completed ladder so far - it starts at infinity, so any completed ladder will prune longer ones behind it.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "queue", values: ["[hit]"] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop [hit]: hot is one letter away",
          body:
            "Compare `hit` with every word: `hot` differs in one position, everything else differs in two or three.\n\nSo the only child is `[hit, hot]` - enqueued at the back.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hot", "dot", "dog", "lot", "log", "cog"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "letter diffs from hit",
              entries: [
                { key: "hot", value: "1 ✓", state: "found" },
                { key: "dot", value: "2" },
                { key: "dog", value: "3" },
                { key: "lot", value: "2" },
                { key: "log", value: "3" },
                { key: "cog", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pop [hit,hot]: dot and lot",
          body:
            "From `hot`, the unvisited words one letter away are `dot` and `lot`. Both prefixes enter the queue - the same level now has two members.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "array", label: "queue", values: ["[hit,hot,dot]", "[hit,hot,lot]"] },
            {
              kind: "hash",
              label: "letter diffs from hot",
              entries: [
                { key: "dot", value: "1 ✓", state: "found" },
                { key: "lot", value: "1 ✓", state: "found" },
                { key: "dog", value: "2" },
                { key: "log", value: "2" },
                { key: "cog", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop [hit,hot,dot]: dog and lot again",
          body:
            "`dot` is one letter from `dog` **and** from `lot` - and `lot` was never on this path, so it is enqueued again under a new prefix.\n\nThis is where the approach shows its cost: the same word is explored once per prefix that reaches it.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["[hit,hot,lot]", "[hit,hot,dot,dog]", "[hit,hot,dot,lot]"],
            },
            { kind: "vars", items: [{ name: "lot appears", value: "under 2 prefixes", state: "muted" }] },
          ],
        },
        {
          title: "The queue fills with duplicates",
          body:
            "A few pops later the queue holds many prefixes that all describe the same few words in different orders. Every arrival at `dot` or `lot` re-opens their whole neighbourhood.\n\nSo far nothing has ended at `cog`, and `best` is still infinity.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queue (a slice)",
              values: [
                "[hit,hot,lot,dot]",
                "[hit,hot,lot,log]",
                "[hit,hot,dot,dog,log]",
                "[hit,hot,dot,dog,cog]",
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "First end path: best = 5",
          body:
            "Finally a prefix ends at `cog`: `[hit,hot,dot,dog,cog]`, length 5. The base case computes `best = min(∞, 5) = 5` and records the path.\n\nFrom now on any prefix longer than 5 is pruned.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["hit", "hot", "dot", "dog", "cog"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
            { kind: "calc", label: "completed ladder", left: "best", op: "=", right: "min(∞, 5)", result: "5" },
            { kind: "vars", items: [{ name: "result", value: "[dog-path]", state: "found" }] },
          ],
        },
        {
          title: "Second end path: 5 again, kept",
          body:
            "The next completed ladder is `[hit,hot,lot,log,cog]`, also length 5. It is **not** shorter, but the prune is `len(path) > best`, so equal-length paths are still appended.\n\nThat is exactly what makes the result contain every shortest ladder.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["hit", "hot", "lot", "log", "cog"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
            { kind: "calc", left: "best", op: "=", right: "min(5, 5)", result: "5", verdictText: "tie - still appended" },
            { kind: "vars", items: [{ name: "result", value: "2 ladders", state: "found" }] },
          ],
        },
        {
          title: "A 6-word prefix is pruned",
          body:
            "`[hit,hot,dot,dog,log,lot]` has length 6. Compute the check `6 > 5` - true - so the prefix is skipped before any neighbour is generated.\n\nWithout this line the queue would keep growing long after the answer is known.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "path popped",
              values: ["hit", "hot", "dot", "dog", "log", "lot"],
              states: { 5: "compare" },
            },
            { kind: "calc", label: "prune test", left: "6", op: ">", right: "5", result: "True", verdict: "too-big", verdictText: "skip this prefix" },
          ],
        },
        {
          title: "Return both ladders",
          body:
            "When the queue is empty, `result` holds every shortest sequence. Both ladders have 5 words, which is the minimum.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2 ladders",
              sub: "hit→hot→dot→dog→cog · hit→hot→lot→log→cog",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-distances-dfs",
      name: "BFS distances + DFS backtrack",
      tagline: "First BFS records each word's distance from hit, then a DFS walks backward only through distance-1 edges.",
      time: "O(w² · L + paths)",
      space: "O(w)",
      pseudocode: [
        "words = set(wordList)",
        "if end not in words: return []",
        "dist, frontier = {begin: 0}, [begin]",
        "while frontier and end not in dist:",
        "    nxt = []",
        "    for word in frontier:",
        "        for w in words:",
        "            if w not in dist and one_apart(word, w):",
        "                dist[w] = dist[word] + 1",
        "                nxt.append(w)",
        "    frontier = nxt",
        "def dfs(word, path):",
        "    if word == begin: return [[begin] + reverse(path)]",
        "    return [p for prev in words",
        "            if dist.get(prev) == dist[word] - 1 and one_apart(prev, word)",
        "            for p in dfs(prev, path + [word])]",
        "return dfs(end, []) if end in dist else []",
      ],
      code: `def one_apart(a, b):
    return sum(x != y for x, y in zip(a, b)) == 1
def find_ladders(begin, end, wordList):
    words = set(wordList)
    if end not in words:
        return []
    dist, frontier = {begin: 0}, [begin]
    while frontier and end not in dist:
        nxt = []
        for word in frontier:
            for w in words:
                if w not in dist and one_apart(word, w):
                    dist[w] = dist[word] + 1
                    nxt.append(w)
        frontier = nxt
    def dfs(word, path):
        if word == begin:
            return [[begin] + path[::-1]]
        return [p for prev in words
                if dist.get(prev) == dist[word] - 1 and one_apart(prev, word)
                for p in dfs(prev, path + [word])]
    return dfs(end, []) if end in dist else []`,
      steps: [
        {
          title: "Level 0: dist[hit] = 0",
          body:
            "BFS from `hit` labels every word with its distance - the number of transformations needed to reach it. `dist` doubles as the visited set, and `frontier` is the current level.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "dist", entries: [{ key: "hit", value: "0", state: "active" }] },
            { kind: "array", label: "frontier", values: ["hit"], states: { 0: "active" } },
          ],
        },
        {
          title: "Expand hit: hot is one letter away",
          body:
            "Compare `hit` with each word: only `hot` differs in exactly one letter. Its distance is computed from the parent: `dist[hit] + 1 = 0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hot", "dot", "dog", "lot", "log", "cog"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "calc", label: "dist[hot]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "hit", value: "0" },
                { key: "hot", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 1: dot and lot at distance 2",
          body:
            "`hot` is one letter from `dot` and `lot`, so both get `1 + 1 = 2`. They form the next frontier together - this is what makes BFS levels.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "children of hot", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "hit", value: "0" },
                { key: "hot", value: "1" },
                { key: "dot", value: "2", state: "new" },
                { key: "lot", value: "2", state: "new" },
              ],
            },
            { kind: "array", label: "frontier", values: ["dot", "lot"], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "Level 2: dog and log at distance 3",
          body:
            "`dot` reaches `dog` and `lot` reaches `log`: both get `2 + 1 = 3`. Note `dog` and `log` are also one letter apart - but a word is labelled only once, so later edges to it are ignored.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "children of level 2", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "hit", value: "0" },
                { key: "hot", value: "1" },
                { key: "dot", value: "2" },
                { key: "lot", value: "2" },
                { key: "dog", value: "3", state: "new" },
                { key: "log", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 3: cog at distance 4 → stop",
          body:
            "`dog` is one letter from `cog`, so `dist[cog] = 3 + 1 = 4`. The moment `cog` enters `dist`, the while condition `end not in dist` fails and BFS stops.\n\nEvery shortest path must go through a word at level 3, and all of those are already labelled.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "dist[cog]", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "end found - stop BFS" },
            {
              kind: "hash",
              label: "dist (final)",
              entries: [
                { key: "hit", value: "0" },
                { key: "hot", value: "1" },
                { key: "dot", value: "2" },
                { key: "lot", value: "2" },
                { key: "dog", value: "3" },
                { key: "log", value: "3" },
                { key: "cog", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "DFS from cog: who sits one level up?",
          body:
            "Walk backward from `cog`. A predecessor must satisfy two checks: `dist[prev] == dist[cog] - 1` (it is one level closer to `hit`) **and** it differs by one letter.\n\n`dog` and `log` both pass: level 3 and one letter from `cog`. `hot` fails on distance (1 ≠ 3).",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "dist - candidates tested from cog",
              entries: [
                { key: "dog", value: "3 ✓ · 1 diff", state: "found" },
                { key: "log", value: "3 ✓ · 1 diff", state: "found" },
                { key: "hot", value: "1 ✗", state: "muted" },
                { key: "hit", value: "0 ✗", state: "muted" },
                { key: "dot", value: "2 ✗", state: "muted" },
                { key: "lot", value: "2 ✗", state: "muted" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: 'dfs("cog")', state: "active" }] },
          ],
        },
        {
          title: "First ladder: hit→hot→dot→dog→cog",
          body:
            "Take the `dog` branch: `dog` → `dot` (level 2) → `hot` (level 1) → `hit` (level 0). At `hit` the base case emits the path, reversed into reading order.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: 'dfs("hit")', state: "active" },
                { name: 'dfs("hot")', state: "waiting" },
                { name: 'dfs("dot")', state: "waiting" },
                { name: 'dfs("dog")', state: "waiting" },
                { name: 'dfs("cog")', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "path emitted",
              values: ["hit", "hot", "dot", "dog", "cog"],
              states: { 4: "found" },
            },
          ],
        },
        {
          title: "Second ladder: hit→hot→lot→log→cog",
          body:
            "Back at `cog`, the other predecessor `log` opens a second branch: `log` → `lot` (level 2) → `hot` (level 1) → `hit`. A second path is emitted.\n\nThe distance labels guaranteed that no word on these walks could be skipped or repeated.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: 'dfs("hit")', state: "active" },
                { name: 'dfs("hot")', state: "waiting" },
                { name: 'dfs("lot")', state: "waiting" },
                { name: 'dfs("log")', state: "waiting" },
                { name: 'dfs("cog")', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "path emitted",
              values: ["hit", "hot", "lot", "log", "cog"],
              states: { 4: "found" },
            },
          ],
        },
        {
          title: "Return both ladders",
          body:
            "The DFS returns one path per shortest route; the list comprehension flattens every branch into a single result. Each edge was walked once per path it belongs to.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2 ladders",
              sub: "every path uses 5 words",
            },
          ],
        },
      ],
    },
    {
      id: "bidirectional-bfs",
      name: "Bidirectional BFS + backtrack",
      tagline: "Expand the smaller frontier from both ends, record each edge once, then rebuild every shortest path from the tree.",
      time: "O(b^(d/2) · L)",
      space: "O(w · L)",
      pseudocode: [
        "words = set(wordList)",
        "if end not in words: return []",
        "tree = {}                       # child → its parents toward begin",
        "left, right, flip = {begin}, {end}, False",
        "while left and not meet:",
        "    words -= left              # never revisit",
        "    nxt = set()",
        "    for word in left:",
        "        for w in words:",
        "            if one_apart(word, w):",
        "                meet = meet or w in right",
        "                nxt.add(w)",
        "                add edge word ↔ w to tree (orientation depends on flip)",
        "    left = nxt",
        "    if len(left) > len(right): swap(left, right); flip = not flip",
        "build paths by walking tree from end back to begin",
        "return all built paths",
      ],
      code: `def find_ladders(begin, end, wordList):
    words = set(wordList)
    if end not in words:
        return []
    tree = {}
    left, right, flip = {begin}, {end}, False
    meet = False
    while left and not meet:
        words -= left
        nxt = set()
        for word in left:
            for w in words:
                if sum(a != b for a, b in zip(word, w)) == 1:
                    meet = meet or w in right
                    nxt.add(w)
                    p, c = (w, word) if flip else (word, w)
                    tree.setdefault(c, set()).add(p)
        left = nxt
        if len(left) > len(right):
            left, right, flip = right, left, not flip
    def build(word, path):
        return [[begin] + path[::-1]] if word == begin else [
            p for prev in tree[word] for p in build(prev, [word] + path)]
    return build(end, [])`,
      steps: [
        {
          title: "Two ends, two frontiers",
          body:
            "Search from both sides at once: `left = {hit}` grows from the start, `right = {cog}` grows from the goal. `flip` remembers which side is which so edges can always be stored pointing back toward `hit`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "frontiers",
              entries: [
                { key: "hit", value: "left", state: "active" },
                { key: "cog", value: "right", state: "active" },
              ],
            },
            { kind: "hash", label: "tree", entries: [], emptyHint: "no edges recorded yet" },
            { kind: "vars", items: [{ name: "flip", value: "False" }, { name: "meet", value: "False" }] },
          ],
        },
        {
          title: "Expand hit: hot is one letter away",
          body:
            "Compare `hit` with every remaining word - only `hot` differs in one letter. It is not in `right` (`{cog}`), so no meeting, but the edge is recorded: `tree[hot] = {hit}`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hot", "dot", "dog", "lot", "log", "cog"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "letter diffs from hit",
              entries: [
                { key: "hot", value: "1 ✓", state: "found" },
                { key: "dot", value: "2" },
                { key: "dog", value: "3" },
                { key: "lot", value: "2" },
                { key: "log", value: "3" },
                { key: "cog", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Expand hot: dot and lot",
          body:
            "`left` becomes `{hot}`, so `hot` is removed from `words` and expanded: `dot` and `lot` are one letter away. Both edges are stored: `tree[dot] = {hot}`, `tree[lot] = {hot}`.\n\nNeither is in `right`, so the searches have not touched yet.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "letter diffs from hot",
              entries: [
                { key: "dot", value: "1 ✓", state: "found" },
                { key: "lot", value: "1 ✓", state: "found" },
                { key: "dog", value: "2" },
                { key: "log", value: "2" },
                { key: "cog", value: "2" },
              ],
            },
            {
              kind: "hash",
              label: "tree (child → parents)",
              entries: [
                { key: "hot", value: "hit" },
                { key: "dot", value: "hot", state: "new" },
                { key: "lot", value: "hot", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Left is bigger → swap sides",
          body:
            "`left` now holds 2 words, `right` only 1. Expanding the smaller frontier is cheaper, so swap: the next level starts from `cog`, and `flip` becomes True.\n\nFrom now on, discovered edges are stored in the opposite orientation so the tree still points toward `hit`.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "sizes", left: "2", op: ">", right: "1", result: "True", verdictText: "swap left and right" },
            {
              kind: "hash",
              label: "frontiers after swap",
              entries: [
                { key: "cog", value: "left", state: "active" },
                { key: "dot", value: "right" },
                { key: "lot", value: "right" },
              ],
            },
            { kind: "vars", items: [{ name: "flip", value: "True", state: "new" }] },
          ],
        },
        {
          title: "Expand cog: dog and log",
          body:
            "From `cog`, the remaining one-letter words are `dog` and `log`. Because `flip` is True, these edges are stored as `tree[cog] = {dog, log}` - the parents of `cog` on the way back to `hit`.\n\nNeither word is in `right`, so still no meet.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "letter diffs from cog",
              entries: [
                { key: "dog", value: "1 ✓", state: "found" },
                { key: "log", value: "1 ✓", state: "found" },
                { key: "dot", value: "2" },
                { key: "lot", value: "2" },
              ],
            },
            {
              kind: "hash",
              label: "tree (child → parents)",
              entries: [
                { key: "hot", value: "hit" },
                { key: "dot", value: "hot" },
                { key: "lot", value: "hot" },
                { key: "cog", value: "dog, log", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Expand dog: dot is in right → meet",
          body:
            "Expanding `{dog, log}`: `dog` is one letter from `dot`, which sits in `right` - compute `meet = True`. `log` is one letter from `lot`, also in `right`.\n\nThe level finishes so both meeting edges are recorded, then the loop stops. `tree[dog] = {dot}` and `tree[log] = {lot}`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "edges found at the meeting level",
              entries: [
                { key: "dog", value: "dot · in right ✓", state: "found" },
                { key: "log", value: "lot · in right ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "meet", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Walk the tree from cog",
          body:
            "`build` starts at `end` and follows parents: `cog → dog → dot → hot → hit` gives the first ladder, and the `log` branch gives `cog → log → lot → hot → hit`.\n\nEvery recorded edge is on a shortest path, so every walk is a valid answer.",
          pseudoLine: 16,
          codeLine: 22,
          visual: [
            {
              kind: "frames",
              label: "build stack (top = current)",
              frames: [
                { name: 'build("hit")', state: "active" },
                { name: 'build("hot")', state: "waiting" },
                { name: 'build("dot")', state: "waiting" },
                { name: 'build("dog")', state: "waiting" },
                { name: 'build("cog")', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "first path rebuilt",
              values: ["hit", "hot", "dot", "dog", "cog"],
              states: { 4: "found" },
            },
          ],
        },
        {
          title: "Return both ladders",
          body:
            "Two branches of the tree produce exactly the two shortest ladders. Because each side only expands its own levels, the search never wanders past the meeting point.",
          pseudoLine: 17,
          codeLine: 24,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2 ladders",
              sub: "hit→hot→dot→dog→cog · hit→hot→lot→log→cog",
            },
          ],
        },
      ],
    },
  ],
};
