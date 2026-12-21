import type { Lesson } from "../../lib/types";

export const sequenceReconstruction: Lesson = {
  question: 444,
  statement:
    "You are given `nums`, a permutation of the integers `1..n`, and `sequences`, a list of arrays that are each subsequences of `nums`. Return `true` if `nums` is the only shortest common supersequence of `sequences` - the unique shortest array that contains every sequence in order - and `false` otherwise.",
  example: {
    input: "nums = [1,2,3], sequences = [[1,2],[1,3]]",
    output: "false",
    explanation: "Both [1,2,3] and [1,3,2] contain every sequence, so the shortest common supersequence is not unique.",
  },
  tags: ["Array", "Graph", "Topological Sort"],
  approaches: [
    {
      id: "try-all-permutations",
      name: "Try every permutation",
      tagline: "Enumerate all n! orders, keep the ones that contain every sequence, and count them.",
      time: "O(n! · n · s)",
      space: "O(n)",
      pseudocode: [
        "from itertools import permutations",
        "present = every number that appears in sequences",
        "if present != set(nums): return False",
        "count, last = 0, None",
        "for perm in permutations(nums):",
        "    if every seq is a subsequence of perm:",
        "        count += 1; last = perm",
        "return count == 1 and list(last) == nums",
      ],
      code: `from itertools import permutations

def is_subseq(seq, perm):
    i = 0
    for x in perm:
        if i < len(seq) and seq[i] == x:
            i += 1
    return i == len(seq)

def sequence_reconstruction(nums, sequences):
    present = {x for seq in sequences for x in seq}
    if present != set(nums):
        return False
    count, last = 0, None
    for perm in permutations(nums):
        if all(is_subseq(seq, perm) for seq in sequences):
            count += 1
            last = perm
    return count == 1 and list(last) == nums`,
      steps: [
        {
          title: "Coverage check first",
          body:
            "A shortest common supersequence only contains numbers that appear somewhere in `sequences`. Here `present = {1, 2, 3}` and `set(nums) = {1, 2, 3}`, so they match and we continue.\n\nWith `n = 3` there are `3! = 6` permutations to test.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            {
              kind: "hash",
              label: "present (numbers seen in sequences)",
              entries: [
                { key: "1", value: "seen" },
                { key: "2", value: "seen" },
                { key: "3", value: "seen" },
              ],
            },
            { kind: "vars", items: [{ name: "set(nums)", value: "{1, 2, 3}" }, { name: "equal?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Perm 1,2,3: check 1,2",
          body:
            "The first permutation is `(1, 2, 3)`. To test whether `[1, 2]` is a subsequence, walk the permutation once: `1` matches `seq[0]` so `i` becomes 1, `2` matches `seq[1]` so `i` becomes 2, and `3` is ignored because the sequence is already consumed.\n\n`i = 2` equals `len(seq) = 2` → this sequence fits.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "perm", values: [1, 2, 3], states: { 0: "visited", 1: "found", 2: "muted" } },
            { kind: "array", label: "seq", values: [1, 2], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "len(seq)", value: "2" }, { name: "subsequence?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Perm 1,2,3: check 1,3",
          body:
            "The second sequence `[1, 3]`: `1` matches, `2` is skipped, `3` matches → `i = 2` → fits too.\n\nEvery sequence fits, so this permutation is recorded: `count = 1`, `last = (1, 2, 3)`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "array", label: "perm", values: [1, 2, 3], states: { 0: "visited", 1: "muted", 2: "found" } },
            { kind: "array", label: "seq", values: [1, 3], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "last", value: "(1, 2, 3)", state: "new" }] },
          ],
        },
        {
          title: "Perm 1,3,2 also fits",
          body:
            "Try `(1, 3, 2)`. `[1, 2]`: 1 matches, 3 is skipped, 2 matches → fits. `[1, 3]`: 1 matches, 3 matches → fits.\n\nNow `count = 2` with `last = (1, 3, 2)` - two different shortest supersequences already.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "array", label: "perm", values: [1, 3, 2], states: { 0: "visited", 1: "visited", 2: "found" } },
            { kind: "array", label: "valid so far", values: ["(1,2,3)", "(1,3,2)"], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "count", value: "2" }, { name: "last", value: "(1, 3, 2)", state: "new" }] },
          ],
        },
        {
          title: "Perm 2,1,3 fails",
          body:
            "Try `(2, 1, 3)` against `[1, 2]`: `2` does not match `seq[0] = 1`, then `1` matches → `i = 1`, and `3` does not match `seq[1] = 2`.\n\n`i = 1` is smaller than `len(seq) = 2` → not a subsequence, so this permutation is skipped.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "perm", values: [2, 1, 3], states: { 0: "muted", 1: "visited", 2: "compare" } },
            { kind: "array", label: "seq", values: [1, 2], states: { 0: "found", 1: "active" } },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "len(seq)", value: "2" }, { name: "subsequence?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Two valid orders → false",
          body:
            "After all six permutations, exactly two contain every sequence, so `count == 1` is false → return `False`.\n\nThe same problem with `sequences = [[1, 2]]` is also false: the coverage check fails because 3 never appears, and the shortest supersequence is `[1, 2]`, not `[1, 2, 3]`.",
          pseudoLine: 8,
          codeLine: 19,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "n! grows brutally: 10 numbers already means 3.6 million permutations. The next approaches use the sequences' order information directly.",
          },
          visual: [
            {
              kind: "hash",
              label: "valid supersequences",
              entries: [
                { key: "(1,2,3)", value: "contains all", state: "found" },
                { key: "(1,3,2)", value: "contains all", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }, { name: "count == 1?", value: "false", state: "muted" }] },
            { kind: "answer", label: "return", value: "false", sub: "nums is not the unique reconstruction" },
          ],
        },
      ],
    },
    {
      id: "position-map",
      name: "Position map + adjacent pairs",
      tagline: "Every adjacent pair in nums must be forced by some sequence; if all are, the order is unique.",
      time: "O(n + total sequence length)",
      space: "O(n)",
      pseudocode: [
        "if not sequences: return False",
        "pos = {value: index} for nums",
        "matched = set()",
        "for seq in sequences:",
        "    if any value is not in pos: return False",
        "    for a, b in consecutive pairs of seq:",
        "        if pos[a] >= pos[b]: return False",
        "        if pos[b] == pos[a] + 1:",
        "            matched.add(a)",
        "return len(matched) == len(nums) - 1",
      ],
      code: `def sequence_reconstruction(nums, sequences):
    if not sequences:
        return False
    pos = {v: i for i, v in enumerate(nums)}
    matched = set()
    for seq in sequences:
        for v in seq:
            if v not in pos:
                return False
        for a, b in zip(seq, seq[1:]):
            if pos[a] >= pos[b]:
                return False
            if pos[b] == pos[a] + 1:
                matched.add(a)
    return len(matched) == len(nums) - 1`,
      steps: [
        {
          title: "Map value → index",
          body:
            "`pos` turns the question “does a come before b?” into a number comparison. `nums = [1,2,3]` gives `pos = {1: 0, 2: 1, 3: 2}`.\n\nA value missing from `pos` would mean a sequence uses a number that is not in nums - that is checked next.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], indexLabels: [0, 1, 2], caption: "index under each value" },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pair 1,2: 0 < 1 → order ok",
          body:
            "The first sequence is `[1, 2]`, so `zip(seq, seq[1:])` yields the single pair `(1, 2)`. Compute both positions: `pos[1] = 0` and `pos[2] = 1`.\n\n`0 < 1`, so the pair respects nums' order.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "seq", values: [1, 2], states: { 0: "active", 1: "compare" }, connectors: [{ from: 0, to: 1, label: "pair", tone: "amber" }] },
            { kind: "calc", label: "pos[a] < pos[b]?", left: "0", op: "<", right: "1", result: "True", verdict: "match", verdictText: "b comes after a" },
          ],
        },
        {
          title: "Pair 1,2 is adjacent",
          body:
            "The distance between the two positions decides whether this pair is **forced**: `pos[b] - pos[a] = 1 - 0 = 1`.\n\nA distance of exactly 1 means b must be the immediate successor of a, so `matched.add(1)`. Each adjacent pair of nums matched this way pins one more link of the chain.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "pos[b] − pos[a]", left: "1", op: "−", right: "0", result: "1", verdict: "match", verdictText: "distance 1 → adjacent" },
            { kind: "hash", label: "matched", entries: [{ key: "1", value: "pinned after 1", state: "new" }] },
          ],
        },
        {
          title: "Pair 1,3: 0 < 2 → order ok",
          body:
            "Next sequence `[1, 3]`, pair `(1, 3)`. Positions: `pos[1] = 0`, `pos[3] = 2`, and `0 < 2` - still a valid order.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "seq", values: [1, 3], states: { 0: "active", 1: "compare" }, connectors: [{ from: 0, to: 1, label: "pair", tone: "amber" }] },
            { kind: "calc", label: "pos[a] < pos[b]?", left: "0", op: "<", right: "2", result: "True", verdict: "match", verdictText: "b comes after a" },
          ],
        },
        {
          title: "Pair 1,3 is not adjacent",
          body:
            "Distance: `2 - 0 = 2`. That is not 1, so 3 is not forced to follow 1 directly - something else could sit between them.\n\n`matched` stays `{1}`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "pos[b] − pos[a]", left: "2", op: "−", right: "0", result: "2", verdict: "too-big", verdictText: "distance 2 ≠ 1 → not adjacent" },
            { kind: "hash", label: "matched", entries: [{ key: "1", value: "pinned after 1" }] },
          ],
        },
        {
          title: "1 matched, 2 needed → false",
          body:
            "`nums` has `len(nums) - 1 = 2` adjacent links: `1→2` and `2→3`. Only `1→2` was matched, so the chain is incomplete → return `False`.\n\nFor `sequences = [[1, 2]]` the result is false too: only `1→2` is matched and 3 is never constrained.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "matched", entries: [{ key: "1", value: "yes", state: "found" }, { key: "2", value: "missing", state: "muted" }] },
            { kind: "vars", items: [{ name: "len(matched)", value: "1" }, { name: "len(nums) − 1", value: "2" }, { name: "equal?", value: "no", state: "muted" }] },
            { kind: "answer", label: "return", value: "false", sub: "some adjacent pair of nums is not forced" },
          ],
        },
      ],
    },
    {
      id: "topological-sort",
      name: "Topological sort (unique order)",
      tagline: "Turn each adjacent pair into a directed edge; a unique topological order exists only if the queue never holds two nodes.",
      time: "O(V + E)",
      space: "O(E)",
      pseudocode: [
        "graph, indegree = defaultdict(set), defaultdict(int)",
        "for seq in sequences:",
        "    for a, b in zip(seq, seq[1:]):",
        "        if b not in graph[a]:",
        "            graph[a].add(b); indegree[b] += 1",
        "    for x in seq:",
        "        indegree.setdefault(x, 0)",
        "queue = [v for v in indegree if indegree[v] == 0]",
        "order = []",
        "while queue:",
        "    if len(queue) > 1: return False   # two choices = not unique",
        "    v = queue.pop()",
        "    order.append(v)",
        "    for nxt in graph[v]:",
        "        indegree[nxt] -= 1",
        "        if indegree[nxt] == 0:",
        "            queue.append(nxt)",
        "return order == nums",
      ],
      code: `from collections import defaultdict

def sequence_reconstruction(nums, sequences):
    graph, indegree = defaultdict(set), defaultdict(int)
    for seq in sequences:
        for a, b in zip(seq, seq[1:]):
            if b not in graph[a]:
                graph[a].add(b)
                indegree[b] += 1
        for x in seq:
            indegree.setdefault(x, 0)
    queue = [v for v in indegree if indegree[v] == 0]
    order = []
    while queue:
        if len(queue) > 1:
            return False
        v = queue.pop(0)
        order.append(v)
        for nxt in graph[v]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return order == nums`,
      steps: [
        {
          title: "Pair 1,2 → edge 1 → 2",
          body:
            "Every consecutive pair `(a, b)` means “b must come after a”, a directed edge. For `[1, 2]`: is 2 already in `graph[1]`? No → add it and increment `indegree[2]` from 0 to 1.\n\n`indegree.setdefault` also registers both numbers, so 1 gets count 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "→ 2", state: "new" }] },
            { kind: "hash", label: "indegree", entries: [{ key: "1", value: "0" }, { key: "2", value: "1", state: "new" }] },
            { kind: "calc", label: "indegree[2]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Pair 1,3 → edge 1 → 3",
          body:
            "For `[1, 3]`: 3 is not in `graph[1]` yet → add it and `indegree[3]` becomes `0 + 1 = 1`.\n\nFinal structures: `graph = {1: {2, 3}}`, `indegree = {1: 0, 2: 1, 3: 1}`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "→ 2, 3", state: "found" }] },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "indegree[3]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Only 1 sits at indegree 0",
          body:
            "Read every count before enqueueing: `0, 1, 1`. Exactly one node has no prerequisites, so `queue = [1]` - and the uniqueness check `len(queue) > 1` passes.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "1", value: "0 → ready", state: "found" },
                { key: "2", value: "1 → waiting", state: "muted" },
                { key: "3", value: "1 → waiting", state: "muted" },
              ],
            },
            { kind: "frames", label: "queue (front first)", frames: [{ name: "1", args: "ready", state: "active" }] },
          ],
        },
        {
          title: "Pop 1 → order [1]",
          body:
            "`queue.pop()` removes 1 and it is appended to `order`. Node 1 now has a fixed place in the reconstruction.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "array", label: "order", values: [1], states: { 0: "found" } },
            { kind: "frames", label: "queue (front first)", frames: [] },
          ],
        },
        {
          title: "Decrement both neighbours",
          body:
            "Every edge out of 1 relaxes one count: `indegree[2] = 1 - 1 = 0` and `indegree[3] = 1 - 1 = 0`.\n\nThis is the computation - the enqueue decision comes after it.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "neighbour 2", left: "indegree[2]", op: "−", right: "1", result: "0", verdict: "match", verdictText: "reached 0" },
            { kind: "calc", label: "neighbour 3", left: "indegree[3]", op: "−", right: "1", result: "0", verdict: "match", verdictText: "reached 0" },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "found" },
                { key: "3", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Both zeros → enqueue 2,3",
          body:
            "Both counts hit 0, so both nodes enter the queue: `queue = [2, 3]`. Either could be next - the order is no longer forced.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [{ name: "2", args: "ready" }, { name: "3", args: "ready" }] },
            { kind: "array", label: "order", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Two choices → false",
          body:
            "At the top of the loop, `len(queue) = 2 > 1`: two different next elements would produce two different valid orders → return `False`.\n\nIf the input also had `[2, 3]`, then `indegree[3]` would be 2 and 3 could only enter after 2 - the queue would never hold two, and `order == nums` would give `True`.",
          pseudoLine: 11,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why unique order == unique supersequence",
            text: "Any topological order of the edges is a shortest supersequence. Exactly one zero-indegree choice at every step means exactly one such order.",
          },
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [{ name: "2", args: "ready" }, { name: "3", args: "ready" }] },
            { kind: "vars", items: [{ name: "len(queue)", value: "2" }, { name: "unique?", value: "no", state: "muted" }] },
            { kind: "answer", label: "return", value: "false", sub: "[1,2,3] and [1,3,2] are both possible" },
          ],
        },
      ],
    },
  ],
};
