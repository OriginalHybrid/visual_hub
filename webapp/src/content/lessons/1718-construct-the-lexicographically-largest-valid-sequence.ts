import type { Lesson } from "../../lib/types";

export const constructTheLexLargestValidSequence: Lesson = {
  question: 1718,
  statement:
    "Given an integer `n`, build a sequence of length `2n − 1` that contains `1` once and every integer from `2` to `n` twice, where the two occurrences of `i` are exactly `i` positions apart. Return the lexicographically largest such sequence.",
  example: {
    input: "n = 3",
    output: "[3, 1, 2, 3, 2]",
    explanation: "The 3s sit at indices 0 and 3 (gap 3), the 2s at 2 and 4 (gap 2), and 1 appears once.",
  },
  tags: ["Backtracking", "Sequence", "Recursion"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations",
      tagline: "Generate every arrangement of the multiset, keep the valid ones, take the largest.",
      time: "O((2n−1)! · n)",
      space: "O((2n−1)!)",
      pseudocode: [
        "pool = [1] + two copies of each of 2..n",
        "best = []",
        "for seq in sorted distinct arrangements:",
        "    if is_valid(seq) and seq > best:",
        "        best = seq",
        "return best",
        "",
        "def is_valid(seq):",
        "    for x in 2..n:",
        "        i, j = the two positions of x",
        "        if j - i != x: return False",
        "    return True",
      ],
      code: `from itertools import permutations

def construct_distanced_sequence(n):
    pool = [1] + [x for x in range(2, n + 1) for _ in range(2)]
    best = []
    for seq in sorted(set(permutations(pool))):
        if is_valid(seq, n) and list(seq) > best:
            best = list(seq)
    return best

def is_valid(seq, n):
    for x in range(2, n + 1):
        pos = [i for i, v in enumerate(seq) if v == x]
        if pos[1] - pos[0] != x:
            return False
    return True`,
      steps: [
        {
          title: "The pool: 1 once, 2..n twice",
          body:
            "For n = 3 the pool is [1, 2, 2, 3, 3], and a valid answer must fill 2·3 − 1 = 5 slots.\n\nThe brute force lists every arrangement of the pool, keeps the ones that satisfy the distance rule, and remembers the largest.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [1, 2, 2, 3, 3],
              states: { 0: "active" },
              caption: "1 appears once, 2 and 3 appear twice",
            },
            { kind: "calc", label: "length", left: "2 × 3", op: "−", right: "1", result: "5" },
          ],
        },
        {
          title: "Check [1,2,2,3,3]: reject",
          body:
            "The validator looks at 2 first: its copies sit at indices 1 and 2 - one slot apart, but they must be 2 apart.\n\nA single failed distance discards the whole arrangement.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [1, 2, 2, 3, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "the two 2s", tone: "amber" }],
            },
            { kind: "calc", label: "gap of the 2s", left: "2", op: "−", right: "1", result: "1", verdict: "too-small", verdictText: "needs 2 → invalid" },
          ],
        },
        {
          title: "Check [2,3,2,1,3]: valid",
          body:
            "2s at 0 and 2: gap 2 ✓. 3s at 1 and 4: gap 3 ✓. And 1 appears once.\n\nThis is a legal sequence, so it becomes the first `best`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [2, 3, 2, 1, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 2: "found", 1: "found", 4: "found" },
              connectors: [
                { from: 0, to: 2, label: "2", tone: "mint" },
                { from: 1, to: 4, label: "3", tone: "accent" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "gap of the 2s ✓" },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "match", verdictText: "gap of the 3s ✓" },
            { kind: "vars", items: [{ name: "best", value: "[2, 3, 2, 1, 3]", state: "new" }] },
          ],
        },
        {
          title: "Check [3,1,2,3,2]: new best",
          body:
            "3s at 0 and 3: gap 3 ✓. 2s at 2 and 4: gap 2 ✓.\n\nIt is valid - and lexicographically larger than the previous best, because its first element is 3 > 2. So `best` is replaced.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [3, 1, 2, 3, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 3: "found", 2: "found", 4: "found" },
              connectors: [
                { from: 0, to: 3, label: "3", tone: "mint" },
                { from: 2, to: 4, label: "2", tone: "amber" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3", verdict: "match", verdictText: "gap of the 3s ✓" },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "gap of the 2s ✓" },
            { kind: "vars", items: [{ name: "best", value: "[3, 1, 2, 3, 2]", state: "found" }] },
          ],
        },
        {
          title: "Check [3,2,1,3,2]: reject",
          body:
            "The 3s look fine at 0 and 3, but the 2s sit at indices 1 and 4 - three apart, while 2 needs a gap of exactly 2.\n\nEven though it starts with 3, it is not valid.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [3, 2, 1, 3, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 4, label: "the two 2s", tone: "amber" }],
            },
            { kind: "calc", label: "gap of the 2s", left: "4", op: "−", right: "1", result: "3", verdict: "too-big", verdictText: "needs 2 → invalid" },
          ],
        },
        {
          title: "30 arrangements, 2 valid, max wins",
          body:
            "There are 5! = 120 orderings, but identical copies make only 120 / (2! · 2!) = 30 distinct arrangements. Exactly two pass the distance check: [2,3,2,1,3] and [3,1,2,3,2].\n\nThe largest is returned - correct, but the factorial explodes as n grows.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "distinct arrangements", left: "120", op: "÷", right: "4", result: "30" },
            {
              kind: "hash",
              label: "valid arrangements",
              entries: [
                { key: "[2, 3, 2, 1, 3]", value: "valid", state: "muted" },
                { key: "[3, 1, 2, 3, 2]", value: "max", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[3, 1, 2, 3, 2]", sub: "largest valid arrangement" },
          ],
        },
      ],
    },
    {
      id: "backtracking-keep-max",
      name: "Backtracking (keep max)",
      tagline: "Build the sequence slot by slot, exploring every choice, and remember the best completed one.",
      time: "O(n!)",
      space: "O(n)",
      pseudocode: [
        "def backtrack(i):",
        "    if i == length: save result as candidate; return",
        "    if result[i] is filled: backtrack(i + 1); return",
        "    for x in 1..n:",
        "        j = i if x == 1 else i + x",
        "        if x is used or j is out of range or result[j] is filled: skip",
        "        place x at both i and j",
        "        backtrack(i + 1)",
        "        undo both placements",
        "backtrack(0)",
        "return best",
      ],
      code: `def construct_distanced_sequence(n):
    length = 2 * n - 1
    result, best = [0] * length, []

    def backtrack(i):
        nonlocal best
        if i == length:
            best = max(best, result[:])
            return
        if result[i]:
            return backtrack(i + 1)
        for x in range(1, n + 1):
            j = i if x == 1 else i + x
            if x in result or j >= length or result[j]:
                continue
            result[i] = result[j] = x
            backtrack(i + 1)
            result[i] = result[j] = 0

    backtrack(0)
    return best`,
      steps: [
        {
          title: "Start with five empty slots",
          body:
            "Backtracking fills the leftmost empty slot, tries every number, and undoes the choice when it gets stuck. Unlike permutations, invalid prefixes are pruned immediately.\n\n`best` collects the largest **complete** sequence seen so far.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["·", "·", "·", "·", "·"],
              indexLabels: [0, 1, 2, 3, 4],
              caption: "· = empty slot",
            },
            { kind: "vars", items: [{ name: "length", value: "5" }, { name: "best", value: "[]" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack(0)", state: "active" }] },
          ],
        },
        {
          title: "i = 0: try 1 first",
          body:
            "The loop tries x = 1, 2, 3 in that order. For x = 1 there is no gap to respect - it is placed alone at index 0.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, "·", "·", "·", "·"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "x", value: "1" }, { name: "j", value: "0" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "after placing 1", state: "active" },
                { name: "backtrack(0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 goes to index 3",
          body:
            "Slot 1 is empty, so try x = 1 (used), x = 2: the partner must sit at j = 1 + 2 = 3, and slot 3 is free. Place both copies.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, "·", 2, "·"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "2 apart", tone: "mint" }],
            },
            { kind: "calc", label: "partner index", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "slot 3 is free" },
          ],
        },
        {
          title: "i = 2: 3 would need index 5",
          body:
            "Slot 2 is empty: 1 and 2 are used, so only x = 3 remains. Its partner would be at j = 2 + 3 = 5 - outside the 5 slots. Dead end, so this call returns False.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, "·", 2, "·"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active" },
            },
            { kind: "calc", label: "partner index", left: "2", op: "+", right: "3", result: "5", verdict: "too-big", verdictText: "5 ≥ length 5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(2)", args: "no x fits", state: "returning" },
                { name: "backtrack(1)", state: "waiting" },
                { name: "backtrack(0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Undo: the 1-branch dies",
          body:
            "The call at i = 2 fails, so `backtrack(1)` removes the 2s and tries x = 3: partner 1 + 3 = 4 → [1,3,·,·,3]. Then i = 2 tries x = 2, whose partner index 4 is already taken - another dead end.\n\nWith nothing left, the whole branch starting with 1 is undone.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["·", "·", "·", "·", "·"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1)", args: "tried 2, 3 - both died", state: "returning" },
                { name: "backtrack(0)", args: "undo 1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "[]" }] },
          ],
        },
        {
          title: "i = 0: now try 2",
          body:
            "The next x at index 0 is 2, placed at 0 and 2. Then i = 1 gets 1, and i = 3 finds that 3 has no partner - so 1 is undone and 3 is placed at 1 and 4.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 3, 2, "·", 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 2: "found", 1: "active", 4: "active" },
              connectors: [
                { from: 0, to: 2, label: "2", tone: "mint" },
                { from: 1, to: 4, label: "3", tone: "accent" },
              ],
            },
            { kind: "calc", label: "3's partner", left: "3", op: "+", right: "3", result: "6", verdict: "too-big", verdictText: "6 ≥ 5 → undo 1" },
          ],
        },
        {
          title: "Complete: [2,3,2,1,3] → best",
          body:
            "i = 3 takes x = 1, and i = 4 is filled, so i reaches length: a complete valid sequence. `best` is updated to [2,3,2,1,3].",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 3, 2, 1, 3],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "2s are 2 apart ✓" },
            { kind: "vars", items: [{ name: "best", value: "[2, 3, 2, 1, 3]", state: "new" }] },
          ],
        },
        {
          title: "Later: [3,1,2,3,2] beats it",
          body:
            "The search keeps exploring every branch. When [3,1,2,3,2] completes, `max` compares it with the old best: 3 > 2 at the first element, so it wins.\n\nKeeping the maximum is what makes this correct - but it never stops early.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 1, 2, 3, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best before", value: "[2, 3, 2, 1, 3]", state: "muted" },
                { name: "candidate", value: "[3, 1, 2, 3, 2]", state: "new" },
                { name: "best after", value: "[3, 1, 2, 3, 2]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the best",
          body:
            "When the outermost call finishes, every branch has been explored and `best` holds the lexicographically largest valid sequence: [3,1,2,3,2].",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack(0)", args: "all branches explored", state: "done" }],
            },
            { kind: "answer", label: "return", value: "[3, 1, 2, 3, 2]", sub: "max over every completed sequence" },
          ],
        },
      ],
    },
    {
      id: "backtracking-largest-first",
      name: "Backtracking, largest first",
      tagline: "Try n down to 1 in every slot: the first complete sequence is automatically the largest.",
      time: "O(n!)",
      space: "O(n)",
      pseudocode: [
        "def place(i):",
        "    if i == length: return True",
        "    if result[i] is filled: return place(i + 1)",
        "    for x from n down to 1:",
        "        j = i if x == 1 else i + x",
        "        if x used or j out of range or result[j] filled: skip",
        "        place x at i and j",
        "        if place(i + 1): return True",
        "        undo x at i and j",
        "    return False",
        "place(0)",
        "return result",
      ],
      code: `def construct_distanced_sequence(n):
    length = 2 * n - 1
    result = [0] * length

    def place(i):
        if i == length:
            return True
        if result[i]:
            return place(i + 1)
        for x in range(n, 0, -1):
            j = i if x == 1 else i + x
            if x in result or j >= length or result[j]:
                continue
            result[i] = result[j] = x
            if place(i + 1):
                return True
            result[i] = result[j] = 0
        return False

    place(0)
    return result`,
      steps: [
        {
          title: "Fill the front with the biggest",
          body:
            "Lexicographic order is decided left to right, so at every empty slot try x = n, n−1, ..., 1. The first complete sequence found must be the largest.\n\nThat means no search of the whole tree: one success and we return immediately.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["·", "·", "·", "·", "·"],
              indexLabels: [0, 1, 2, 3, 4],
              caption: "· = empty slot",
            },
            { kind: "calc", label: "length", left: "2 × 3", op: "−", right: "1", result: "5" },
            { kind: "frames", label: "call stack", frames: [{ name: "place(0)", state: "active" }] },
          ],
        },
        {
          title: "i = 0: place 3 at 0 and 3",
          body:
            "The first try is x = 3. Its partner goes at j = 0 + 3 = 3, which is empty - place both copies.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, "·", "·", 3, "·"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "3 apart", tone: "mint" }],
            },
            { kind: "calc", label: "partner index", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "slot 3 is free" },
          ],
        },
        {
          title: "i = 1: 3 is already used",
          body:
            "Slot 1 is empty, so the loop starts at x = 3 again - but both 3s are on the board. Skip it and try 2.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, "·", "·", 3, "·"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 3: "found", 1: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "x", value: "3" }, { name: "used", value: "yes", state: "muted" }] },
          ],
        },
        {
          title: "i = 1: 2 lands on index 3",
          body:
            "Next x = 2: the partner would be at j = 1 + 2 = 3 - but index 3 already holds a 3. Skip it too.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, "·", "·", 3, "·"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 3: "compare" },
            },
            { kind: "calc", label: "partner index", left: "1", op: "+", right: "2", result: "3", verdictText: "slot 3 holds a 3 → skip" },
          ],
        },
        {
          title: "i = 1: 1 fits",
          body:
            "x = 1 needs only one slot, so it goes at index 1. Now i = 2 is the next empty slot.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 1, "·", 3, "·"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 3: "found", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(2)", state: "active" },
                { name: "place(1)", state: "waiting" },
                { name: "place(0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 3 would need index 5",
          body:
            "Try x = 3: partner j = 2 + 3 = 5, outside the 5 slots (indices 0-4). Skip.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 1, "·", 3, "·"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active" },
            },
            { kind: "calc", label: "partner index", left: "2", op: "+", right: "3", result: "5", verdict: "too-big", verdictText: "5 ≥ length 5" },
          ],
        },
        {
          title: "i = 2: 2 fits at index 4",
          body:
            "x = 2: partner j = 2 + 2 = 4, empty - place both. The array is now full of valid numbers.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 1, 2, 3, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              connectors: [
                { from: 0, to: 3, label: "3", tone: "mint" },
                { from: 2, to: 4, label: "2", tone: "amber" },
              ],
            },
            { kind: "calc", label: "partner index", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "slot 4 is free" },
          ],
        },
        {
          title: "First success → [3,1,2,3,2]",
          body:
            "i = 3 and i = 4 are already filled, so the next call is place(5): i == length → True. Every frame returns True up the chain.\n\nBecause we always tried the largest number first, this first success is the lexicographically largest answer.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(5)", args: "i == length", state: "done" },
                { name: "place(4)", state: "returning" },
                { name: "place(3)", state: "returning" },
                { name: "place(2)", state: "returning" },
                { name: "place(1)", state: "returning" },
                { name: "place(0)", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "[3, 1, 2, 3, 2]", sub: "first complete sequence = lexicographically largest" },
          ],
        },
      ],
    },
  ],
};
