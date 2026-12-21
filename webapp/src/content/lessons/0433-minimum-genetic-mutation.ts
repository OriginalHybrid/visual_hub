import type { Lesson } from "../../lib/types";

export const minimumGeneticMutation: Lesson = {
  question: 433,
  statement:
    "A gene string is 8 characters long, each one of `A`, `C`, `G`, `T`. One mutation changes a single character, and a gene may only be used if it appears in `bank`. Given `startGene`, `endGene` and `bank`, return the minimum number of mutations needed to reach `endGene`, or `-1` if it is impossible. `startGene` is assumed valid even when it is not in the bank.",
  example: {
    input: 'startGene = "AACCGGTT", endGene = "AACCGGTA", bank = ["AACCGGTA"]',
    output: "1",
    explanation:
      "Change the last character from T to A: AACCGGTT → AACCGGTA, which is in the bank.",
  },
  tags: ["Hash Table", "String", "Breadth-First Search", "Graph"],
  approaches: [
    {
      id: "dfs-all-paths",
      name: "DFS over every path",
      tagline: "Walk every mutation sequence and keep the shortest one that reaches endGene.",
      time: "O(24^b) worst case",
      space: "O(b)",
      pseudocode: [
        "best = ∞",
        "dfs(gene, steps, visited):",
        "    if gene == endGene: best = min(best, steps); return",
        "    if steps >= best: return",
        "    for i in 0..7:",
        '        for c in "ACGT":',
        "            if c == gene[i]: continue",
        "            nxt = gene with gene[i] replaced by c",
        "            if nxt in bank and nxt not in visited:",
        "                visited.add(nxt)",
        "                dfs(nxt, steps + 1, visited)",
        "                visited.remove(nxt)",
        "dfs(startGene, 0, {startGene})",
        "return best if best < ∞ else -1",
      ],
      code: `def min_mutation(start, end, bank):
    bank = set(bank)
    best = float('inf')
    def dfs(gene, steps, visited):
        nonlocal best
        if gene == end:
            best = min(best, steps)
            return
        if steps >= best:
            return
        for i in range(len(gene)):
            for c in "ACGT":
                if c == gene[i]:
                    continue
                nxt = gene[:i] + c + gene[i+1:]
                if nxt in bank and nxt not in visited:
                    visited.add(nxt)
                    dfs(nxt, steps + 1, visited)
                    visited.remove(nxt)
    dfs(start, 0, {start})
    return best if best < float('inf') else -1`,
      steps: [
        {
          title: "best starts at infinity",
          body:
            "The most literal solution explores **every** mutation path from `startGene` and remembers the shortest one that reaches `endGene`. A path never revisits a gene, so `visited` starts as `{AACCGGTT}`.\n\n`best = ∞` means no path has finished yet. The search begins with `dfs(AACCGGTT, 0, visited)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "startGene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "steps", value: "0" },
                { name: "visited", value: "{AACCGGTT}" },
              ],
            },
          ],
        },
        {
          title: "Is AACCGGTT the end? No",
          body:
            "`dfs` first compares the whole gene with `endGene`. Line them up: seven characters match, only index 7 differs (`T` vs `A`).\n\nSo this gene is not the target - the base case is skipped and the loops start generating mutations.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "gene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              states: { 7: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            {
              kind: "array",
              label: "endGene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "A"],
              states: { 7: "compare" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "vars", items: [{ name: "gene == endGene", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Position 0: three alternatives, none valid",
          body:
            "For index 0 the letter is `A`, so only `C`, `G`, `T` are legal replacements - `A` itself is skipped to avoid a no-op. That gives `CACCGGTT`, `GACCGGTT`, `TACCGGTT`.\n\nEach candidate is looked up in `bank = {AACCGGTA}` before anything is recursed into: all three miss. Positions 1-6 repeat the same story, because the only bank gene differs at index 7.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "gene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              states: { 0: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            {
              kind: "hash",
              label: "candidates at position 0",
              entries: [
                { key: "CACCGGTT", value: "not in bank", state: "muted" },
                { key: "GACCGGTT", value: "not in bank", state: "muted" },
                { key: "TACCGGTT", value: "not in bank", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "bank",
              entries: [{ key: "AACCGGTA", value: "only entry", state: "active" }],
            },
          ],
        },
        {
          title: "Position 7: T → A is in the bank",
          body:
            "At index 7 the letter is `T`, and `A` is one of its alternatives: `AACCGGTA`. Compare it with the current gene - exactly **one** character differs, so it costs exactly 1 mutation.\n\nThe next depth would be `steps + 1 = 0 + 1 = 1`. And `AACCGGTA` is in `bank` and not yet visited, so the recursion is allowed.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "gene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "index 7: T is replaced by A",
            },
            {
              kind: "calc",
              label: "next depth = steps + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "hash",
              label: "bank lookup",
              entries: [{ key: "AACCGGTA", value: "found ✓", state: "found" }],
            },
          ],
        },
        {
          title: "dfs(AACCGGTA, 1): it is the end",
          body:
            "The recursive call enters with `steps = 1`. Now `gene == endGene` is true, so `best` is updated: `min(∞, 1) = 1`.\n\nThis branch stops here - there is nothing deeper to explore on this path.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'dfs("AACCGGTA")', args: "steps = 1", state: "active" },
                { name: 'dfs("AACCGGTT")', args: "steps = 0", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "best",
              op: "=",
              right: "min(∞, 1)",
              result: "1",
              verdict: "match",
              verdictText: "first complete path",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Backtrack: remove AACCGGTA",
          body:
            "After the call returns, `visited.remove(AACCGGTA)` undoes the choice so other paths could still use it. Every position of `AACCGGTT` is now exhausted, and no other bank gene exists.\n\nThe stack unwinds back to the first call.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "visited after backtracking",
              entries: [
                { key: "AACCGGTT", value: "still on the path" },
                { key: "AACCGGTA", value: "removed", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'dfs("AACCGGTT")', args: "steps = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "With all paths explored, `best = 1` - the single mutation `AACCGGTT → AACCGGTA`.\n\nOn a dense bank the same code would explore path after path with no sharing between them, which is exactly why BFS is next.",
          pseudoLine: 14,
          codeLine: 21,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Up to 24 neighbours per gene and no global visited set: the same gene is expanded once per path that reaches it, so the work grows exponentially with the bank size.",
          },
          visual: [
            {
              kind: "array",
              label: "startGene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              states: { 7: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "answer", label: "return", value: "1", sub: "AACCGGTT → AACCGGTA" },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "Breadth-first search",
      tagline: "Expand genes level by level - the first time endGene is popped, its distance is minimal.",
      time: "O(b · L)",
      space: "O(b)",
      pseudocode: [
        "bank = set(bank)",
        "queue = deque([(startGene, 0)])",
        "seen = {startGene}",
        "while queue:",
        "    gene, steps = queue.popleft()",
        "    if gene == endGene: return steps",
        "    for i in 0..7:",
        '        for c in "ACGT":',
        "            if c == gene[i]: continue",
        "            nxt = gene with gene[i] replaced by c",
        "            if nxt in bank and nxt not in seen:",
        "                seen.add(nxt)",
        "                queue.append((nxt, steps + 1))",
        "return -1",
      ],
      code: `def min_mutation(start, end, bank):
    bank = set(bank)
    queue = deque([(start, 0)])
    seen = {start}
    while queue:
        gene, steps = queue.popleft()
        if gene == end:
            return steps
        for i in range(len(gene)):
            for c in "ACGT":
                if c == gene[i]:
                    continue
                nxt = gene[:i] + c + gene[i+1:]
                if nxt in bank and nxt not in seen:
                    seen.add(nxt)
                    queue.append((nxt, steps + 1))
    return -1`,
      steps: [
        {
          title: "Queue = [(AACCGGTT, 0)]",
          body:
            "BFS turns the problem into a graph walk: genes are nodes, and a one-character mutation between two bank genes is an edge. `bank` becomes a set so membership is O(1).\n\nThe queue stores `(gene, steps)` pairs and `seen` stops a gene from entering twice. The start is enqueued at distance 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "bank",
              entries: [{ key: "AACCGGTA", value: "valid gene", state: "active" }],
            },
            { kind: "array", label: "queue", values: ["(AACCGGTT, 0)"] },
            { kind: "hash", label: "seen", entries: [{ key: "AACCGGTT", value: "✓" }] },
          ],
        },
        {
          title: "Pop the front: (AACCGGTT, 0)",
          body:
            "`popleft` takes the oldest entry - BFS is FIFO, so genes are processed in order of their distance from the start. The popped pair is `AACCGGTT` at `steps = 0`.\n\nThe queue is empty again until we push its neighbours.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue (before pop)",
              values: ["(AACCGGTT, 0)"],
              states: { 0: "active" },
              caption: "popleft removes index 0",
            },
            {
              kind: "vars",
              items: [
                { name: "gene", value: "AACCGGTT" },
                { name: "steps", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Is it the end? No",
          body:
            "Compare the popped gene with `endGene`: seven characters match, index 7 differs (`T` vs `A`). The condition is false, so nothing is returned yet.\n\nInstead the gene's mutations are expanded into the next level.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "gene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              states: { 7: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            {
              kind: "array",
              label: "endGene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "A"],
              states: { 7: "compare" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "vars", items: [{ name: "gene == endGene", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Position 0: three alternatives, none valid",
          body:
            "For each index, replace the letter with the other three: `8 positions × 3 letters = 24` candidates in total. At index 0 they are `CACCGGTT`, `GACCGGTT`, `TACCGGTT`.\n\nEach one is checked against `bank` and `seen` - all three miss the bank, so none is enqueued.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "gene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "calc", label: "candidates in total", left: "8", op: "×", right: "3", result: "24" },
            {
              kind: "hash",
              label: "position 0 candidates",
              entries: [
                { key: "CACCGGTT", value: "not in bank", state: "muted" },
                { key: "GACCGGTT", value: "not in bank", state: "muted" },
                { key: "TACCGGTT", value: "not in bank", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Position 7: T → A = AACCGGTA",
          body:
            "At index 7, `T` can become `A`: `AACCGGTA`. Compare it with the current gene - one character differs, so this is **1 mutation**, and the candidate's distance is `steps + 1 = 0 + 1 = 1`.\n\nLookup: `AACCGGTA` is in `bank` and not in `seen`, so the check passes.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "gene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "index 7: T is replaced by A",
            },
            {
              kind: "calc",
              label: "candidate distance",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "hash",
              label: "checks for AACCGGTA",
              entries: [
                { key: "in bank?", value: "yes", state: "found" },
                { key: "in seen?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Enqueue (AACCGGTA, 1)",
          body:
            "The candidate is marked seen and appended with its distance. The queue now holds one item at level 1 - every item in that level is exactly one mutation farther from the start than the start itself.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "array", label: "queue", values: ["(AACCGGTA, 1)"] },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "AACCGGTT", value: "✓" },
                { key: "AACCGGTA", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop AACCGGTA: gene == endGene → return 1",
          body:
            "The next `popleft` returns `AACCGGTA` with `steps = 1`, and this time `gene == endGene` is true, so `return steps` runs.\n\nBFS guarantees no shorter path exists: every level-0 gene was finished before any level-1 gene was popped. Answer: **1**.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "gene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "A"],
              states: { 7: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "answer", label: "return", value: "1", sub: "one mutation · AACCGGTT → AACCGGTA" },
          ],
        },
      ],
    },
    {
      id: "bidirectional-bfs",
      name: "Bidirectional BFS",
      tagline: "Grow a frontier from each end, always expanding the smaller one, and stop when they meet.",
      time: "O(b^(d/2))",
      space: "O(b^(d/2))",
      pseudocode: [
        "if startGene == endGene: return 0",
        "bank = set(bank)",
        "if endGene not in bank: return -1",
        "front, back = {startGene}, {endGene}",
        "seen, steps = {startGene, endGene}, 0",
        "while front:",
        "    nxt = set()",
        "    for gene in front:",
        "        for i in 0..7:",
        '            for c in "ACGT":',
        "                cand = gene with gene[i] replaced by c",
        "                if cand not in bank: continue",
        "                if cand in back: return steps + 1",
        "                if cand not in seen:",
        "                    seen.add(cand)",
        "                    nxt.add(cand)",
        "    front, steps = nxt, steps + 1",
        "    if len(front) > len(back): front, back = back, front",
        "return -1",
      ],
      code: `def min_mutation(start, end, bank):
    if start == end:
        return 0
    bank = set(bank)
    if end not in bank:
        return -1
    front, back = {start}, {end}
    seen, steps = {start, end}, 0
    while front:
        nxt = set()
        for gene in front:
            for i in range(len(gene)):
                for c in "ACGT":
                    cand = gene[:i] + c + gene[i+1:]
                    if cand not in bank:
                        continue
                    if cand in back:
                        return steps + 1
                    if cand not in seen:
                        seen.add(cand)
                        nxt.add(cand)
        front, steps = nxt, steps + 1
        if len(front) > len(back):
            front, back = back, front
    return -1`,
      steps: [
        {
          title: "Guard: endGene must be in bank",
          body:
            "Bidirectional BFS grows a frontier from each end at the same time. First the guards: `startGene == endGene`? No (`AACCGGTT` ≠ `AACCGGTA`), so 0 is not the answer.\n\nIs `endGene` in the bank? Yes - `AACCGGTA` is the bank's only gene. Without it the answer would be `-1` immediately.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "bank",
              entries: [{ key: "AACCGGTA", value: "contains endGene ✓", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "start == end", value: "False", state: "muted" },
                { name: "end in bank", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Two frontiers, one seen set",
          body:
            "`front = {AACCGGTT}` grows from the start, `back = {AACCGGTA}` grows from the end, and both ends are already in `seen`. `steps = 0` counts how many levels each frontier has moved.\n\nThe loop always expands the **smaller** frontier, so the search stays shallow on both sides.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "frontiers",
              entries: [
                { key: "AACCGGTT", value: "front", state: "active" },
                { key: "AACCGGTA", value: "back", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "0" },
                { name: "front size", value: "1" },
                { name: "back size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Expand front: 24 variants, only 1 in bank",
          body:
            "Sizes are 1 and 1, so `front` is expanded. For `AACCGGTT`, each of the 8 positions yields 3 new strings - `8 × 3 = 24` candidates - and each is filtered by `bank` first.\n\nAt index 0 the three candidates are `CACCGGTT`, `GACCGGTT`, `TACCGGTT`: none is in `bank`, so all are skipped.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "gene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "calc", label: "candidates in total", left: "8", op: "×", right: "3", result: "24" },
            {
              kind: "hash",
              label: "position 0 candidates",
              entries: [
                { key: "CACCGGTT", value: "not in bank", state: "muted" },
                { key: "GACCGGTT", value: "not in bank", state: "muted" },
                { key: "TACCGGTT", value: "not in bank", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Position 7: T → A is one mutation",
          body:
            "At index 7, replacing `T` with `A` gives `AACCGGTA`. It differs from `AACCGGTT` in exactly one position, so it is **1 mutation** away - and it is in `bank`, so the filter passes.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "gene",
              chars: true,
              values: ["A", "A", "C", "C", "G", "G", "T", "T"],
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "index 7: T is replaced by A",
            },
            {
              kind: "hash",
              label: "candidate AACCGGTA",
              entries: [
                { key: "differs at", value: "index 7 only" },
                { key: "mutations", value: "1", state: "found" },
                { key: "in bank?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "AACCGGTA is in back → the searches meet",
          body:
            "Before adding a candidate to `nxt`, the code asks whether the **other** frontier already contains it. Here `back = {AACCGGTA}`, and the candidate is exactly that gene.\n\nThe meet is the whole point: a path from start to end has been found, with length `steps + 1 = 0 + 1 = 1`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "frontiers",
              entries: [
                { key: "AACCGGTT", value: "front", state: "active" },
                { key: "AACCGGTA", value: "back · candidate hit it", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "total mutations",
              left: "steps",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "front touched back",
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "One mutation is enough: `AACCGGTT → AACCGGTA`.\n\nEach side only had to go half as deep - for a long ladder that is the difference between exploring `b^d` nodes and roughly `b^(d/2)`.",
          pseudoLine: 13,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why expand the smaller side?",
            text: "The frontier that grows slower stays cheap to expand. Swapping whenever the front becomes larger keeps both searches balanced around the middle.",
          },
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "O(b^(d/2)) expansions per side" },
          ],
        },
      ],
    },
  ],
};
