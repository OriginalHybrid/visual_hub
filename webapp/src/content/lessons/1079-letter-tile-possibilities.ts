import type { Lesson } from "../../lib/types";

export const letterTilePossibilities: Lesson = {
  question: 1079,
  statement:
    "You have `n` tiles, each with one letter printed on it (letters may repeat). Return the number of distinct non-empty sequences of letters you can make by arranging any subset of the tiles. Two sequences count once if they spell the same string.",
  example: {
    input: 'tiles = "AAB"',
    output: "8",
    explanation: "A, B, AA, AB, BA, AAB, ABA, BAA - every other ordering repeats one of these.",
  },
  tags: ["Hash Table", "String", "Backtracking", "Counting"],
  approaches: [
    {
      id: "all-orders-set",
      name: "Every order, dedupe with a set",
      tagline: "Build all sequences tile by tile and let a set throw away the repeats.",
      time: "O(n · n!) worst case",
      space: "O(number of distinct sequences)",
      pseudocode: [
        "seen = set()",
        "def build(seq, remaining):",
        "    if seq:",
        "        seen.add(seq)",
        "    for i in range(len(remaining)):",
        "        build(seq + remaining[i], remaining[:i] + remaining[i+1:])",
        'build("", tiles)',
        "return len(seen)",
      ],
      code: `def num_tile_possibilities(tiles):
    seen = set()
    def build(seq, remaining):
        if seq:
            seen.add(seq)
        for i in range(len(remaining)):
            build(seq + remaining[i], remaining[:i] + remaining[i + 1:])
    build("", tiles)
    return len(seen)`,
      steps: [
        {
          title: "Start: empty sequence, all tiles free",
          body:
            "`build` receives the sequence built so far and the tiles not used yet. Any non-empty sequence is a valid answer, so the set collects every prefix.\n\nFirst call: `seq = \"\"`, `remaining = AAB` - three tiles to choose from.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "stack", label: "seq", items: [], topLabel: "last" },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "build('')", args: "remaining = AAB", state: "active" }] },
          ],
        },
        {
          title: "Take A → seq = \"A\"",
          body:
            "The loop picks index 0. The new sequence `\"A\"` is non-empty, so it is added to `seen`, and the call recurses with the remaining tiles `AB`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "remaining", chars: true, values: ["A", "B"], states: { 0: "active", 1: "muted" } },
            { kind: "stack", label: "seq", items: [{ value: "A", state: "active" }], topLabel: "last" },
            { kind: "hash", label: "seen", entries: [{ key: "A", value: "added", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build('A')", args: "remaining = AB", state: "active" },
                { name: "build('')", args: "remaining = AAB", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Again A → seq = \"AA\"",
          body:
            "Inside `build('A', 'AB')` the loop can pick either tile. Picking the A gives `\"AA\"` - new, so it is stored - and the remaining list shrinks to `B`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "remaining", chars: true, values: ["B"], states: { 0: "active" } },
            { kind: "stack", label: "seq", items: [{ value: "A" }, { value: "A", state: "active" }], topLabel: "last" },
            { kind: "hash", label: "seen", entries: [{ key: "A", value: "added" }, { key: "AA", value: "added", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build('AA')", args: "remaining = B", state: "active" },
                { name: "build('A')", args: "remaining = AB", state: "waiting" },
                { name: "build('')", args: "remaining = AAB", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Then B → seq = \"AAB\"",
          body:
            "Only B is left: `\"AAB\"` is added to the set and the recursion is called with an empty remaining list.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "seq", items: [{ value: "A" }, { value: "A" }, { value: "B", state: "active" }], topLabel: "last" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "A", value: "added" },
                { key: "AA", value: "added" },
                { key: "AAB", value: "added", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build('AAB')", args: "remaining = []", state: "active" },
                { name: "build('AA')", args: "remaining = B", state: "waiting" },
                { name: "build('A')", args: "remaining = AB", state: "waiting" },
                { name: "build('')", args: "remaining = AAB", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "No tiles left → return",
          body:
            "`build('AAB', [])` loops over an empty list, so it returns immediately. Control unwinds: `build('AA', 'B')` has also finished its only branch, and the frame below resumes at its next index.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build('AAB')", args: "remaining = [] · returned", state: "returning" },
                { name: "build('AA')", args: "loop finished", state: "waiting" },
                { name: "build('A')", args: "next i = 1", state: "waiting" },
                { name: "build('')", args: "remaining = AAB", state: "waiting" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "A", value: "added" }, { key: "AA", value: "added" }, { key: "AAB", value: "added" }] },
          ],
        },
        {
          title: "Try B at the second slot → \"AB\"",
          body:
            "Back in `build('A', 'AB')` the loop moves to `i = 1`, the B. `\"AB\"` is new: store it and recurse on the remaining `A`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "remaining", chars: true, values: ["A"], states: { 0: "active" } },
            { kind: "stack", label: "seq", items: [{ value: "A" }, { value: "B", state: "active" }], topLabel: "last" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "A", value: "added" },
                { key: "AA", value: "added" },
                { key: "AAB", value: "added" },
                { key: "AB", value: "added", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build('AB')", args: "remaining = A", state: "active" },
                { name: "build('A')", args: "remaining = AB", state: "waiting" },
                { name: "build('')", args: "remaining = AAB", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From AB, take A → \"ABA\"",
          body:
            "The last tile is A: `\"ABA\"` is stored, then the call returns because nothing remains. Every path from the first root-A is now explored.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "seq", items: [{ value: "A" }, { value: "B" }, { value: "A", state: "active" }], topLabel: "last" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "A", value: "added" },
                { key: "AA", value: "added" },
                { key: "AAB", value: "added" },
                { key: "AB", value: "added" },
                { key: "ABA", value: "added", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build('ABA')", args: "remaining = []", state: "active" },
                { name: "build('AB')", args: "remaining = A", state: "waiting" },
                { name: "build('A')", args: "remaining = AB", state: "waiting" },
                { name: "build('')", args: "remaining = AAB", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Second A at the root → only duplicates",
          body:
            "Everything unwinds to the root, whose loop reaches `i = 1` - the other A. Every sequence it can build starts with `A`, so `A`, `AA`, `AAB`, `AB`, `ABA` are all already in `seen`: the set does not grow at all.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "This is the waste",
            text: "Identical subtrees are explored once per copy of A. With many repeated letters the same work is repeated over and over.",
          },
          visual: [
            { kind: "array", label: "remaining", chars: true, values: ["A", "B"], states: { 0: "active", 1: "muted" } },
            {
              kind: "hash",
              label: "seen (unchanged)",
              entries: [
                { key: "A", value: "already there", state: "muted" },
                { key: "AA", value: "already there", state: "muted" },
                { key: "AAB", value: "already there", state: "muted" },
                { key: "AB", value: "already there", state: "muted" },
                { key: "ABA", value: "already there", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build('A')", args: "remaining = AB · i = 1", state: "active" },
                { name: "build('')", args: "remaining = AAB", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root i = 2: the B branch",
          body:
            "Finally the root picks B. This branch adds the three remaining strings: `B`, then `BA`, then `BAA`.\n\n`seen` now holds all 8 distinct sequences.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "seq", items: [{ value: "B" }, { value: "A" }, { value: "A", state: "active" }], topLabel: "last" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "A", value: "added" },
                { key: "AA", value: "added" },
                { key: "AAB", value: "added" },
                { key: "AB", value: "added" },
                { key: "ABA", value: "added" },
                { key: "B", value: "added", state: "new" },
                { key: "BA", value: "added", state: "new" },
                { key: "BAA", value: "added", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build('BAA')", args: "remaining = []", state: "returning" },
                { name: "build('BA')", args: "remaining = A", state: "waiting" },
                { name: "build('B')", args: "remaining = AA", state: "waiting" },
                { name: "build('')", args: "remaining = AAB", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "`len(seen) = 8`. Correct - but the set had to absorb every duplicate path. The next approaches prune duplicates before they are generated.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "8", sub: "distinct non-empty sequences of AAB" }],
        },
      ],
    },
    {
      id: "sort-skip-used",
      name: "Sort + skip used duplicates",
      tagline: "Sort so equal letters sit together, then only use a duplicate after its twin is already in the path.",
      time: "O(n · n!)",
      space: "O(n) for used, path and recursion",
      pseudocode: [
        "tiles = sorted(tiles)",
        "used = [False] * len(tiles)",
        "total = 0",
        "def backtrack():",
        "    for i in range(len(tiles)):",
        "        if used[i]: continue",
        "        if i > 0 and tiles[i] == tiles[i-1] and not used[i-1]: continue",
        "        used[i] = True",
        "        total += 1",
        "        backtrack()",
        "        used[i] = False",
        "backtrack()",
        "return total",
      ],
      code: `def num_tile_possibilities(tiles):
    tiles = sorted(tiles)
    used = [False] * len(tiles)
    total = 0
    def backtrack():
        nonlocal total
        for i in range(len(tiles)):
            if used[i]:
                continue
            if i > 0 and tiles[i] == tiles[i - 1] and not used[i - 1]:
                continue
            used[i] = True
            total += 1
            backtrack()
            used[i] = False
    backtrack()
    return total`,
      steps: [
        {
          title: "Sort first: A A B",
          body:
            "Sorting puts equal letters next to each other - that is what makes duplicates detectable by index. `used` records which tile indexes are already inside the current sequence.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"], states: { 0: "compare", 1: "compare" }, caption: "equal letters are adjacent" },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "False" },
                { key: "1", value: "False" },
                { key: "2", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Root: take index 0",
          body:
            "At the root nothing is used. `i = 0` is free and has no left neighbour, so no duplicate test applies: mark it and place A. `total` counts this one-letter sequence.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "True", state: "found" },
                { key: "1", value: "False", state: "muted" },
                { key: "2", value: "False", state: "muted" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "A", state: "active" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack()", args: "prefix = A", state: "active" }] },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "i = 1: the duplicate test",
          body:
            "`i = 0` is used → skip. At `i = 1`: `tiles[1] == tiles[0]` is `True`, but `used[0]` is `True` as well, so `not used[0]` is `False`. The skip condition is `False` → the second A is allowed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "True", state: "found" },
                { key: "1", value: "False", state: "active" },
                { key: "2", value: "False", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "tiles[1] == tiles[0]", value: "True" },
                { name: "used[0]", value: "True → do not skip", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Take the second A → AA",
          body:
            "Mark index 1, place it and count it: `total = 2`. The path is `AA`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "True", state: "found" },
                { key: "1", value: "True", state: "found" },
                { key: "2", value: "False", state: "muted" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "A" }, { value: "A", state: "active" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack()", args: "prefix = AA", state: "active" },
                { name: "backtrack()", args: "prefix = A", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Take B → AAB (leaf)",
          body:
            "At the third level only index 2 is free, so B goes in: `total = 3` and the path is full. There is nothing left to extend, so the call returns.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "True" },
                { key: "1", value: "True" },
                { key: "2", value: "True", state: "found" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "A" }, { value: "A" }, { value: "B", state: "active" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack()", args: "prefix = AAB", state: "returning" },
                { name: "backtrack()", args: "prefix = AA", state: "waiting" },
                { name: "backtrack()", args: "prefix = A", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Unwind, then take B from A",
          body:
            "B is undone, then the A at level 2 is undone and that loop ends. Back at prefix `A`, the loop moves to `i = 2` (B) and places it: path `AB`, `total = 4`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"], states: { 0: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "True" },
                { key: "1", value: "False", state: "muted" },
                { key: "2", value: "True", state: "found" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "A" }, { value: "B", state: "active" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack()", args: "prefix = AB", state: "active" },
                { name: "backtrack()", args: "prefix = A", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "Inside AB: duplicate test again",
          body:
            "`i = 0` is used → skip. At `i = 1` the letters are equal (`A == A`) but `used[0]` is `True`, so `not used[0]` is `False`: the rule does not fire and the last A is allowed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"], states: { 0: "visited", 1: "active", 2: "visited" }, pointers: [{ name: "i", index: 1 }] },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "True", state: "found" },
                { key: "1", value: "False", state: "active" },
                { key: "2", value: "True", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "tiles[1] == tiles[0]", value: "True" },
                { name: "used[0]", value: "True → do not skip", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Take it → ABA, total 5",
          body:
            "The last A completes `ABA` and `total = 5`. Then everything unwinds: indexes are freed and `used` becomes all `False` again.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "used (after unwind)",
              entries: [
                { key: "0", value: "False" },
                { key: "1", value: "False" },
                { key: "2", value: "False" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "A" }, { value: "B" }, { value: "A", state: "active" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack()", args: "prefix = ABA", state: "returning" },
                { name: "backtrack()", args: "prefix = AB", state: "waiting" },
                { name: "backtrack()", args: "prefix = A", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Root i = 1: pruned",
          body:
            "With everything undone, the root loop reaches `i = 1`: `tiles[1] == tiles[0]` is `True` and `used[0]` is `False`, so the skip condition fires. Any sequence starting with the second A was already built from the first A.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why the rule is safe",
            text: "When a duplicate is available but its twin is unused, the twin will be tried at this position later. Choosing this one now would only duplicate that entire subtree.",
          },
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"], states: { 0: "muted", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "False", state: "muted" },
                { key: "1", value: "False", state: "active" },
                { key: "2", value: "False", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "tiles[1] == tiles[0]", value: "True" },
                { name: "used[0]", value: "False → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Root i = 2: take B",
          body:
            "The only remaining start is B: mark index 2, place it, `total = 6`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "False", state: "muted" },
                { key: "1", value: "False", state: "muted" },
                { key: "2", value: "True", state: "found" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "B", state: "active" }], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack()", args: "prefix = B", state: "active" }] },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "Inside B: BA, then BAA",
          body:
            "`i = 0` is free → take A: `total = 7`, path `BA`. At the next level `i = 0` is used, and `i = 1` passes the duplicate test (its twin is used) → take the last A: `total = 8`, path `BAA`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "True", state: "found" },
                { key: "1", value: "True", state: "found" },
                { key: "2", value: "True", state: "found" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "B" }, { value: "A" }, { value: "A", state: "active" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack()", args: "prefix = BAA", state: "active" },
                { name: "backtrack()", args: "prefix = BA", state: "waiting" },
                { name: "backtrack()", args: "prefix = B", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "8" }] },
          ],
        },
        {
          title: "Return total = 8",
          body:
            "Every distinct sequence was counted exactly once: 8. The duplicate rule removed whole subtrees instead of storing their results and filtering afterwards.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "8", sub: "O(n · n!) time · O(n) space" }],
        },
      ],
    },
    {
      id: "count-dfs",
      name: "Count-based DFS",
      tagline: "Track how many copies of each letter remain and recurse over distinct letters only.",
      time: "O(answer · distinct letters)",
      space: "O(n) for counts and the recursion",
      pseudocode: [
        "counts = Counter(tiles)",
        "def dfs():",
        "    total = 0",
        "    for ch in counts:",
        "        if counts[ch] == 0: continue",
        "        counts[ch] -= 1",
        "        total += 1 + dfs()",
        "        counts[ch] += 1",
        "    return total",
        "return dfs()",
      ],
      code: `from collections import Counter
def num_tile_possibilities(tiles):
    counts = Counter(tiles)
    def dfs():
        total = 0
        for ch in counts:
            if counts[ch] == 0:
                continue
            counts[ch] -= 1
            total += 1 + dfs()
            counts[ch] += 1
        return total
    return dfs()`,
      steps: [
        {
          title: "Count the letters: A:2, B:1",
          body:
            "Instead of tracking positions, track how many copies of each letter remain. `AAB` becomes `{A: 2, B: 1}` - and every sequence is just a way of spending that supply.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "tiles", chars: true, values: ["A", "A", "B"] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "2", state: "new" },
                { key: "B", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "slots", value: "3" }] },
          ],
        },
        {
          title: "Root: A is available → take one",
          body:
            "`dfs` loops over the letters. `counts[A] = 2` is not 0, so A can be used: decrement it to 1, add 1 for the sequence `\"A\"`, and recurse.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "2 → 1", state: "active" },
                { key: "B", value: "1" },
              ],
            },
            { kind: "stack", label: "sequence", items: [{ value: "A", state: "active" }], topLabel: "last" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs()", args: "A:1 · B:1", state: "active" },
                { name: "dfs()", args: "A:2 · B:1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total (root)", value: "1 + dfs()" }] },
          ],
        },
        {
          title: "Again A → \"AA\"",
          body:
            "In the child, `counts[A] = 1` is still not 0 → take another: A becomes 0, add 1 for `\"AA\"`, recurse.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "1 → 0", state: "active" },
                { key: "B", value: "1" },
              ],
            },
            { kind: "stack", label: "sequence", items: [{ value: "A" }, { value: "A", state: "active" }], topLabel: "last" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs()", args: "A:0 · B:1", state: "active" },
                { name: "dfs()", args: "A:1 · B:1", state: "waiting" },
                { name: "dfs()", args: "A:2 · B:1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "A is exhausted → skip it",
          body:
            "At this level `counts[A] = 0`, so the `continue` fires before any recursion. This is exactly how duplicates are prevented - there is no second A left to place.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "0", state: "muted" },
                { key: "B", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "A" },
                { name: "count", value: "0 → continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "B is available → take it",
          body:
            "`counts[B] = 1` → decrement to 0, add 1 for `\"AAB\"`, recurse. No letters remain.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "0", state: "muted" },
                { key: "B", value: "1 → 0", state: "active" },
              ],
            },
            { kind: "stack", label: "sequence", items: [{ value: "A" }, { value: "A" }, { value: "B", state: "active" }], topLabel: "last" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs()", args: "A:0 · B:0", state: "active" },
                { name: "dfs()", args: "A:0 · B:1", state: "waiting" },
                { name: "dfs()", args: "A:1 · B:1", state: "waiting" },
                { name: "dfs()", args: "A:2 · B:1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Empty counts → return 0, then 1",
          body:
            "The innermost call finds every count at 0, so its loop contributes nothing and returns 0.\n\nUnwinding, the `A:0 B:1` frame restores B to 1 and returns the 1 it collected from the `AAB` branch.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts (after restore)",
              entries: [
                { key: "A", value: "0", state: "muted" },
                { key: "B", value: "1", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs()", args: "A:0 · B:1 · returns 1", state: "returning" },
                { name: "dfs()", args: "A:1 · B:1", state: "waiting" },
                { name: "dfs()", args: "A:2 · B:1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "1" }] },
          ],
        },
        {
          title: "Back at \"A\": take B instead",
          body:
            "The A branch is finished. `counts[A]` is restored to 1, and the loop moves on to B: decrement to 0, add 1 for `\"AB\"`, recurse with `A:1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "1", state: "active" },
                { key: "B", value: "1 → 0", state: "active" },
              ],
            },
            { kind: "stack", label: "sequence", items: [{ value: "A" }, { value: "B", state: "active" }], topLabel: "last" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs()", args: "A:1 · B:0", state: "active" },
                { name: "dfs()", args: "A:1 · B:1", state: "waiting" },
                { name: "dfs()", args: "A:2 · B:1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From AB: take A → \"ABA\"",
          body:
            "`counts[A] = 1` → take it, add 1 for `\"ABA\"`, recurse. The child has nothing left and returns 0, so this frame returns 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "1 → 0", state: "active" },
                { key: "B", value: "0", state: "muted" },
              ],
            },
            { kind: "stack", label: "sequence", items: [{ value: "A" }, { value: "B" }, { value: "A", state: "active" }], topLabel: "last" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs()", args: "A:0 · B:0", state: "active" },
                { name: "dfs()", args: "A:1 · B:0", state: "waiting" },
                { name: "dfs()", args: "A:1 · B:1", state: "waiting" },
                { name: "dfs()", args: "A:2 · B:1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "dfs() under AB", value: "1" }] },
          ],
        },
        {
          title: "Root: A branch gives 5, now B",
          body:
            "The first A subtree returned `2 + 2 = 4` extensions (`AA`, `AAB`, `AB`, `ABA`), so the root's A branch contributed `1 + 4 = 5`. The root restores A to 2 and takes B: add 1 for `\"B\"`, recurse with `A:2`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "2", state: "new" },
                { key: "B", value: "1 → 0", state: "active" },
              ],
            },
            { kind: "stack", label: "sequence", items: [{ value: "B", state: "active" }], topLabel: "last" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs()", args: "A:2 · B:0", state: "active" },
                { name: "dfs()", args: "A:2 · B:1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total so far", value: "5" }] },
          ],
        },
        {
          title: "Under B: take A → \"BA\"",
          body:
            "A still has 2 copies → take one (`2 → 1`), add 1 for `\"BA\"`, and recurse.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "2 → 1", state: "active" },
                { key: "B", value: "0", state: "muted" },
              ],
            },
            { kind: "stack", label: "sequence", items: [{ value: "B" }, { value: "A", state: "active" }], topLabel: "last" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs()", args: "A:1 · B:0", state: "active" },
                { name: "dfs()", args: "A:2 · B:0", state: "waiting" },
                { name: "dfs()", args: "A:2 · B:1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take the last A → \"BAA\"",
          body:
            "One A remains: take it (`1 → 0`), add 1 for `\"BAA\"`, and recurse - the child returns 0. Restoring counts, the B subtree returns 2 and the root returns `5 + 3 = 8`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "1 → 0", state: "active" },
                { key: "B", value: "0", state: "muted" },
              ],
            },
            { kind: "stack", label: "sequence", items: [{ value: "B" }, { value: "A" }, { value: "A", state: "active" }], topLabel: "last" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs()", args: "A:0 · B:0", state: "active" },
                { name: "dfs()", args: "A:1 · B:0", state: "waiting" },
                { name: "dfs()", args: "A:2 · B:0", state: "waiting" },
                { name: "dfs()", args: "A:2 · B:1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "Each distinct sequence is one path through the counts, and no path is repeated - 8 in total.\n\nThe loop only ever sees distinct letters, so the branching factor shrinks with duplicates instead of growing with tile copies.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "counts (final)",
              entries: [
                { key: "A", value: "2" },
                { key: "B", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "8", sub: "O(answer · distinct letters) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
