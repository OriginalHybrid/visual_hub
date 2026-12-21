import type { Lesson } from "../../lib/types";

export const wordLadder: Lesson = {
  question: 127,
  statement:
    "Given `beginWord`, `endWord` and a dictionary `wordList`, return the number of words in the shortest transformation sequence from `beginWord` to `endWord`, or `0` if no such sequence exists. Each step changes exactly one letter, and every transformed word must be in `wordList`.",
  example: {
    input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
    output: "5",
    explanation: '"hit" → "hot" → "dot" → "dog" → "cog" is one shortest ladder; "hit" → "hot" → "lot" → "log" → "cog" is the other.',
  },
  tags: ["Hash Table", "String", "Breadth-First Search", "Graph"],
  approaches: [
    {
      id: "dfs-all-paths",
      name: "DFS over every path",
      tagline: "Walk every simple path from begin to end and keep the shortest one seen.",
      time: "O(N^d) worst case",
      space: "O(d) depth",
      pseudocode: [
        "best = ∞",
        "dfs(begin, [begin]):",
        "    if word == end: best = min(best, len(path)); return",
        "    for w in wordList:",
        "        if w not in path and one_apart(word, w):",
        "            dfs(w, path + [w])",
        "return best if best < ∞ else 0",
      ],
      code: `def ladder_length(begin, end, wordList):
    best = float('inf')
    def dfs(word, path):
        nonlocal best
        if word == end:
            best = min(best, len(path))
            return
        for w in wordList:
            if w not in path and sum(a != b for a, b in zip(word, w)) == 1:
                dfs(w, path + [w])
    dfs(begin, [begin])
    return best if best < float('inf') else 0`,
      steps: [
        {
          title: "Nothing found yet: best = ∞",
          body:
            "The most literal solution explores **every path** from `hit` to `cog` and remembers the shortest one. `best` starts at infinity, so the first completed ladder will always replace it.\n\nThen `dfs` is called with the single-word path `[hit]` - every ladder grows out of that call.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "wordList",
              values: ["hot", "dot", "dog", "lot", "log", "cog"],
              caption: "six candidates to walk through",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "path", value: "[hit]" },
              ],
            },
          ],
        },
        {
          title: "dfs(hit): only hot is one letter away",
          body:
            "Inside `dfs`, every candidate is compared letter by letter with the current word. Against `hit`: `hot` differs in one position (`i` → `o`); `dot` and `lot` differ in two; `dog`, `log` and `cog` in three.\n\nOnly a difference of exactly **1** is a legal move, so the loop will recurse into `hot` - compute first, then act.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'dfs("hit")', args: "path = [hit]", state: "active" }],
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
          title: "Descend into hot",
          body:
            "`hot` is not the end, so `dfs` is called again with the extended path. The previous call is now suspended in its loop - it will resume only after this whole branch returns.\n\nThe stack grows one frame per step of the ladder.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'dfs("hot")', args: "path = [hit, hot]", state: "active" },
                { name: 'dfs("hit")', args: "path = [hit]", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "path",
              values: ["hit", "hot"],
              states: { 0: "visited", 1: "active" },
            },
          ],
        },
        {
          title: "dfs(hot): dot and lot branch off",
          body:
            "Compare `hot` with the rest of the list. `hit` is skipped because it is already in the path; `dot` and `lot` differ in exactly one letter, so both become recursive calls.\n\n`dot` goes first because it appears earlier in `wordList`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'dfs("hot")', args: "path = [hit, hot]", state: "active" },
                { name: 'dfs("hit")', args: "path = [hit]", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "letter diffs from hot",
              entries: [
                { key: "hit", value: "1 · in path", state: "muted" },
                { key: "dot", value: "1 ✓", state: "found" },
                { key: "dog", value: "2" },
                { key: "lot", value: "1 ✓", state: "found" },
                { key: "log", value: "2" },
                { key: "cog", value: "2" },
              ],
            },
          ],
        },
        {
          title: "First full ladder: 6 words",
          body:
            "Following the branches (`dot` → `dog` → `log`) eventually pops out at `cog`. After a dead-end detour through `lot`, the path `hit, hot, dot, dog, log, cog` completes with 6 words.\n\nSo `best = min(∞, 6) = 6`. Note this is **not** the shortest ladder - DFS finds *a* ladder first, not the best one.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: 'dfs("cog")', args: "path = [hit, hot, dot, dog, log, cog]", state: "active" },
                { name: 'dfs("log")', state: "waiting" },
                { name: 'dfs("dog")', state: "waiting" },
                { name: 'dfs("dot")', state: "waiting" },
                { name: 'dfs("hot")', state: "waiting" },
                { name: 'dfs("hit")', state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "base case reached",
              left: "best",
              op: "=",
              right: "min(∞, 6)",
              result: "6",
            },
          ],
        },
        {
          title: "A shorter ladder: 5 words",
          body:
            "Back inside `dog`, the loop continues and `dog` → `cog` is tried directly. That path is `hit, hot, dot, dog, cog` - only 5 words.\n\nNow `min(6, 5) = 5`, so `best` drops.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: 'dfs("cog")', args: "path = [hit, hot, dot, dog, cog]", state: "active" },
                { name: 'dfs("dog")', state: "waiting" },
                { name: 'dfs("dot")', state: "waiting" },
                { name: 'dfs("hot")', state: "waiting" },
                { name: 'dfs("hit")', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "path",
              values: ["hit", "hot", "dot", "dog", "cog"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
            {
              kind: "calc",
              left: "best",
              op: "=",
              right: "min(6, 5)",
              result: "5",
              verdict: "match",
              verdictText: "shorter ladder found",
            },
          ],
        },
        {
          title: "lot branch: another 5, no change",
          body:
            "Later, `hot → lot → log → cog` also reaches the end with 5 words. `min(5, 5)` stays 5 - only **strictly shorter** ladders update `best`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: 'dfs("cog")', args: "path = [hit, hot, lot, log, cog]", state: "active" },
                { name: 'dfs("log")', state: "waiting" },
                { name: 'dfs("lot")', state: "waiting" },
                { name: 'dfs("hot")', state: "waiting" },
                { name: 'dfs("hit")', state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "best",
              op: "=",
              right: "min(5, 5)",
              result: "5",
              verdictText: "tie - unchanged",
            },
          ],
        },
        {
          title: "No global visited → repeated work",
          body:
            "The check is `w not in path` - **per path**, not global. After the `dot` subtree returns, `dot` can be reached again through another path, and its whole subtree is explored again from scratch.\n\nThe work therefore grows with the number of simple paths, which explodes even for medium word lists.",
          pseudoLine: 4,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Exponential without sharing",
            text: "There is no memo and no shared visited set, so the same word is expanded once per path that reaches it. A BFS that marks words globally will fix this.",
          },
          visual: [
            {
              kind: "array",
              label: "wordList",
              values: ["hot", "dot", "dog", "lot", "log", "cog"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "every word can be re-entered from many different paths",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "5" },
                { name: "paths explored", value: "exponential" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "When every path has been tried, `best` holds the length of the shortest ladder: **5**. One of them is `hit → hot → dot → dog → cog`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "hit → hot → dot → dog → cog",
            },
          ],
        },
      ],
    },
    {
      id: "pattern-bfs",
      name: "BFS with wildcard patterns",
      tagline: "Index words by masks like h*t, then BFS level by level - the first time cog appears is the shortest.",
      time: "O(w · L²) build + BFS",
      space: "O(w · L)",
      pseudocode: [
        "words = set(wordList) | {begin}",
        "if end not in words: return 0",
        "patterns = {}                    # \"h*t\" → [hit, hot]",
        "for w in words:",
        "    for i in range(len(w)):",
        "        patterns[w[:i] + '*' + w[i+1:]].append(w)",
        "queue, seen = [(begin, 1)], {begin}",
        "while queue:",
        "    word, dist = queue.pop(0)",
        "    if word == end: return dist",
        "    for i in range(len(word)):",
        "        for nxt in patterns[word[:i] + '*' + word[i+1:]]:",
        "            if nxt not in seen:",
        "                seen.add(nxt); queue.append((nxt, dist + 1))",
      ],
      code: `def ladder_length(begin, end, wordList):
    words = set(wordList) | {begin}
    if end not in words:
        return 0
    patterns = {}
    for w in words:
        for i in range(len(w)):
            patterns.setdefault(w[:i] + '*' + w[i+1:], []).append(w)
    queue, seen = [(begin, 1)], {begin}
    while queue:
        word, dist = queue.pop(0)
        if word == end:
            return dist
        for i in range(len(word)):
            key = word[:i] + '*' + word[i+1:]
            for nxt in patterns[key]:
                if nxt not in seen:
                    seen.add(nxt)
                    queue.append((nxt, dist + 1))
    return 0`,
      steps: [
        {
          title: "Words in a set; end must exist",
          body:
            "First the dictionary becomes a hash set, with `beginWord` added so the graph has an entry point. Then the guard: if `endWord` is missing, no ladder can ever end there - return 0 immediately.\n\nHere `cog` **is** present, so the search continues.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hit", "hot", "dot", "dog", "lot", "log", "cog"],
              states: { 0: "active", 6: "found" },
              caption: "wordList plus beginWord",
            },
            {
              kind: "vars",
              items: [
                { name: "begin", value: "hit" },
                { name: "end", value: "cog" },
                { name: "end in words?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Index every word by its wildcards",
          body:
            "For each word, mask each position with `*`: `hot` becomes `*ot`, `h*t`, `ho*`. Words landing in the same bucket differ in exactly one letter - the bucket **is** the graph edge.\n\nLook at the hubs: `*ot` holds `hot, dot, lot` and `*og` holds `dog, log, cog`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "patterns - shared buckets (singletons omitted)",
              entries: [
                { key: "*ot", value: "hot, dot, lot", state: "active" },
                { key: "*og", value: "dog, log, cog", state: "active" },
                { key: "h*t", value: "hit, hot" },
                { key: "do*", value: "dot, dog" },
                { key: "lo*", value: "lot, log" },
              ],
            },
          ],
        },
        {
          title: "Queue starts with (hit, 1)",
          body:
            "BFS carries the distance with each word. `hit` is at distance 1 (counting itself), and `seen` already contains it so it is never enqueued twice.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "queue", values: ["(hit, 1)"] },
            { kind: "hash", label: "seen", entries: [{ key: "hit", value: "✓" }] },
          ],
        },
        {
          title: "hit's buckets: h*t reveals hot",
          body:
            "Take the front of the queue and generate its three wildcard keys: `*it`, `h*t`, `hi*`. Two contain only `hit` itself; `h*t` also contains `hot`, which is new.\n\nCompute the distance for it: `dist + 1 = 1 + 1 = 2`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "buckets of hit",
              entries: [
                { key: "*it", value: "hit" },
                { key: "h*t", value: "hit, hot", state: "active" },
                { key: "hi*", value: "hit" },
              ],
            },
            {
              kind: "calc",
              label: "distance for hot",
              left: "dist",
              op: "+",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "Enqueue hot at distance 2",
          body:
            "`hot` was not in `seen`, so add it and append `(hot, 2)`. The queue now holds exactly one item.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            { kind: "array", label: "queue", values: ["(hot, 2)"] },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "hit", value: "✓" },
                { key: "hot", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop hot: *ot opens dot and lot",
          body:
            "`hot`'s buckets are `*ot`, `h*t`, `ho*`. The first holds `dot` and `lot` - both unseen - so both join at distance `2 + 1 = 3`. `hit` in `h*t` is already seen and skipped.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "*ot bucket",
              entries: [
                { key: "hot", value: "seen", state: "muted" },
                { key: "dot", value: "new → 3", state: "new" },
                { key: "lot", value: "new → 3", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: ["(dot, 3)", "(lot, 3)"] },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "hit", value: "✓" },
                { key: "hot", value: "✓" },
                { key: "dot", value: "✓", state: "new" },
                { key: "lot", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop dot: do* adds dog",
          body:
            "`dot` looks up `*ot` (all seen), `d*t` (just itself) and `do*` = `dot, dog`. Only `dog` is new, at distance `3 + 1 = 4`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "do* bucket",
              entries: [
                { key: "dot", value: "seen", state: "muted" },
                { key: "dog", value: "new → 4", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: ["(lot, 3)", "(dog, 4)"] },
          ],
        },
        {
          title: "Pop lot: lo* adds log",
          body:
            "`lot` finds `log` through `lo*`, also at distance 4. The queue keeps its level order: everything at distance 3 comes before anything at distance 4.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "lo* bucket",
              entries: [
                { key: "lot", value: "seen", state: "muted" },
                { key: "log", value: "new → 4", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: ["(dog, 4)", "(log, 4)"] },
          ],
        },
        {
          title: "Pop dog: *og adds cog at 5",
          body:
            "`*og` = `dog, log, cog`. `log` is already seen; `cog` is new at `4 + 1 = 5`.\n\nNotice the lookup cost: one bucket read instead of comparing against every word in the list.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "*og bucket",
              entries: [
                { key: "dog", value: "seen", state: "muted" },
                { key: "log", value: "seen", state: "muted" },
                { key: "cog", value: "new → 5", state: "new" },
              ],
            },
            { kind: "calc", left: "dist", op: "+", right: "1", result: "5" },
            { kind: "array", label: "queue", values: ["(log, 4)", "(cog, 5)"] },
          ],
        },
        {
          title: "Pop log: nothing new",
          body:
            "Every bucket of `log` points at words already in `seen` (`dog`, `cog`, `lot`), so nothing is enqueued. Each word is expanded once - that is the O(w · L²) bound.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "buckets of log",
              entries: [
                { key: "*og", value: "dog, log, cog", state: "muted" },
                { key: "l*g", value: "log", state: "muted" },
                { key: "lo*", value: "lot, log", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop cog: word == end → return 5",
          body:
            "When `cog` reaches the front, its stored distance is 5 - and BFS guarantees no shorter ladder exists. Return it.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "hit → hot → dot → dog → cog",
            },
          ],
        },
      ],
    },
    {
      id: "bidirectional-bfs",
      name: "Bidirectional BFS",
      tagline: "Grow a frontier from both ends and always expand the smaller one - the searches meet in the middle.",
      time: "O(b^(d/2))",
      space: "O(w · L)",
      pseudocode: [
        "words = set(wordList); if end not in words: return 0",
        "front, back = {begin}, {end}",
        "steps = 1",
        "while front:",
        "    words -= front               # every word expanded once",
        "    nxt = set()",
        "    for word in front:",
        "        for cand in one_letter_variants(word):",
        "            if cand not in words: continue",
        "            if cand in back: return steps + 1",
        "            nxt.add(cand)",
        "    front = nxt; steps += 1",
        "    if len(front) > len(back): front, back = back, front",
        "return 0",
      ],
      code: `def ladder_length(begin, end, wordList):
    words = set(wordList)
    if end not in words:
        return 0
    front, back = {begin}, {end}
    steps = 1
    while front:
        words -= front
        nxt = set()
        for word in front:
            for i in range(len(word)):
                for c in ascii_lowercase:
                    cand = word[:i] + c + word[i+1:]
                    if cand in words:
                        if cand in back:
                            return steps + 1
                        nxt.add(cand)
        front = nxt
        steps += 1
        if len(front) > len(back):
            front, back = back, front
    return 0`,
      steps: [
        {
          title: "Grow two frontiers at once",
          body:
            "Instead of expanding only from `hit`, keep a frontier at each end: `front = {hit}` and `back = {cog}`. A ladder exists as soon as an expansion touches the other side.\n\nAlways expanding the **smaller** frontier keeps both searches shallow - that is the whole trick.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "frontiers",
              entries: [
                { key: "hit", value: "front", state: "active" },
                { key: "cog", value: "back", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "1" },
                { name: "front size", value: "1" },
                { name: "back size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Expand hit: only hot is a real word",
          body:
            "Replace each of the 3 positions with each of 26 letters: `3 × 26 = 78` candidate strings. Intersect with `wordList` and only `hot` survives.\n\n`hot` is not in `back` (`{cog}`), so there is no meeting yet.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "variants of hit", left: "3", op: "×", right: "26", result: "78" },
            {
              kind: "array",
              label: "wordList",
              values: ["hot", "dot", "dog", "lot", "log", "cog"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "hot is the only valid one-letter variant of hit",
            },
            { kind: "vars", items: [{ name: "hot in back?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "No meet → front = {hot}",
          body:
            "The level is done: `front` becomes `{hot}` and `steps` becomes 2. Both frontiers have size 1, so no swap happens.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "frontiers",
              entries: [
                { key: "hot", value: "front", state: "active" },
                { key: "cog", value: "back" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "2", state: "new" },
                { name: "front size", value: "1" },
                { name: "back size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Expand hot: dot and lot",
          body:
            "From `hot`, the valid one-letter words still unvisited are `dot` and `lot`. `hit` is skipped: `words` only ever held dictionary words, and each one is removed as its level is expanded. Neither `dot` nor `lot` is in `back = {cog}`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "wordList",
              values: ["hot", "dot", "dog", "lot", "log", "cog"],
              states: { 0: "active", 1: "found", 3: "found", 2: "muted", 4: "muted", 5: "muted" },
              caption: "hit is already out of the word set",
            },
            { kind: "vars", items: [{ name: "nxt", value: "{dot, lot}", state: "new" }] },
          ],
        },
        {
          title: "Front is bigger → swap sides",
          body:
            "`front` now has 2 words but `back` has only 1. Expanding the smaller side is cheaper, so swap them: the next level starts from `cog`, and `back` becomes `{dot, lot}`.\n\n`steps` becomes 3 - one more word will be needed in the ladder.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              label: "sizes",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdictText: "swap front and back",
            },
            {
              kind: "hash",
              label: "frontiers after swap",
              entries: [
                { key: "cog", value: "front", state: "active" },
                { key: "dot", value: "back" },
                { key: "lot", value: "back" },
              ],
            },
            { kind: "vars", items: [{ name: "steps", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Expand cog: dog and log",
          body:
            "From `cog`, the valid unvisited words are `dog` and `log`. Neither is in `back = {dot, lot}`, so still no meet. Sizes are 2 and 2 - no swap.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "wordList",
              values: ["hot", "dot", "dog", "lot", "log", "cog"],
              states: { 5: "active", 2: "found", 4: "found", 1: "muted", 3: "muted", 0: "muted" },
            },
            { kind: "vars", items: [{ name: "steps", value: "4" }] },
          ],
        },
        {
          title: "Expand dog: dot is in back → meet",
          body:
            "From `dog`, `dot` is one letter away - and `dot` sits exactly in `back`. The two searches have joined: the ladder length is `steps + 1 = 4 + 1 = 5`.\n\n`log` would also touch `lot`; both meetings give the same length.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words still unexpanded",
              values: ["dot", "lot"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "front", index: 0, tone: "mint" }],
              caption: "dog sees dot · log sees lot",
            },
            {
              kind: "calc",
              label: "ladder length",
              left: "steps",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "front touched back",
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "hit → hot → dot → dog → cog",
            },
          ],
        },
      ],
    },
  ],
};
