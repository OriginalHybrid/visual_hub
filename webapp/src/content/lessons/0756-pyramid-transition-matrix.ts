import type { Lesson } from "../../lib/types";

export const pyramidTransitionMatrix: Lesson = {
  question: 756,
  statement:
    "Given the bottom row of a pyramid and a list of allowed triples, return `true` if a pyramid topped by a single block can be built. A triple `XYZ` means the blocks `X` and `Y` side by side may support a `Z` above them; every level shrinks by one block.",
  example: {
    input: 'bottom = "BCD", allowed = ["BCG","CDE","GEA"]',
    output: "true",
    explanation: "B and C become G, C and D become E; then G and E become A - one block left.",
  },
  tags: ["Hash Table", "String", "Backtracking", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every legal choice at every position, with nothing remembered.",
      time: "exponential",
      space: "O(b²)",
      pseudocode: [
        "rules = {pair: [tops]} from allowed",
        "def can_build(row):",
        "    if len(row) == 1: return True",
        "    options = [rules.get(row[i:i+2], []) for each i]",
        "    for nxt in product(*options):",
        "        if can_build(nxt): return True",
        "    return False",
        "return can_build(bottom)",
      ],
      code: `from itertools import product

def pyramid_transition(bottom, allowed):
    rules = {}
    for s in allowed:
        rules.setdefault(s[:2], []).append(s[2])

    def can_build(row):
        if len(row) == 1:
            return True
        options = [rules.get(row[i:i + 2], []) for i in range(len(row) - 1)]
        for nxt in product(*options):
            if can_build("".join(nxt)):
                return True
        return False

    return can_build(bottom)`,
      steps: [
        {
          title: "Turn allowed into a lookup",
          body:
            "The list `allowed` is consulted constantly: for two adjacent blocks we need every block that may sit on them. Index it by the bottom pair: `BC → [G]`, `CD → [E]`, `GE → [A]`.\n\nEvery approach below starts from this same `rules` map.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "array", label: "bottom", chars: true, values: ["B", "C", "D"] },
            {
              kind: "hash",
              label: "rules",
              entries: [
                { key: "BC", value: "G" },
                { key: "CD", value: "E" },
                { key: "GE", value: "A" },
              ],
            },
          ],
        },
        {
          title: "First pair: B + C",
          body:
            "Build the next row left to right. At position 0 the pair is `BC`, and `rules['BC'] = [G]` - the only legal block above it is `G`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "bottom",
              chars: true,
              values: ["B", "C", "D"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "hash",
              label: "rules",
              entries: [
                { key: "BC", value: "G", state: "found" },
                { key: "CD", value: "E", state: "muted" },
                { key: "GE", value: "A", state: "muted" },
              ],
            },
            { kind: "calc", left: "B", op: "+", right: "C", result: "G", verdict: "match", verdictText: "rule BC → G" },
          ],
        },
        {
          title: "Second pair: C + D",
          body:
            "Position 1 pairs `CD`, and `rules['CD'] = [E]`. Every position now has exactly one option, so the next row is forced.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "bottom",
              chars: true,
              values: ["B", "C", "D"],
              states: { 1: "compare", 2: "active" },
            },
            {
              kind: "hash",
              label: "rules",
              entries: [
                { key: "BC", value: "G", state: "muted" },
                { key: "CD", value: "E", state: "found" },
                { key: "GE", value: "A", state: "muted" },
              ],
            },
            { kind: "calc", left: "C", op: "+", right: "D", result: "E", verdict: "match", verdictText: "rule CD → E" },
          ],
        },
        {
          title: 'Next row is "GE" - recurse',
          body:
            "Collecting the choices per position gives one next row: `G` then `E`, i.e. `\"GE\"`. Now the same question repeats one level up: can `\"GE\"` become a single block?\n\nNothing is remembered, so if the same row appeared through another branch, all of its work would be redone.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "level 1 (bottom)",
              chars: true,
              values: ["B", "C", "D"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "array", label: "level 2", chars: true, values: ["G", "E"], states: { 0: "active", 1: "active" } },
            { kind: "vars", items: [{ name: "options", value: "[G] × [E]" }] },
          ],
        },
        {
          title: "G + E → A",
          body: "The only pair at level 2 is `GE`, and `rules['GE'] = [A]`, so the row above is `\"A\"`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "level 2",
              chars: true,
              values: ["G", "E"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "hash",
              label: "rules",
              entries: [
                { key: "BC", value: "G", state: "muted" },
                { key: "CD", value: "E", state: "muted" },
                { key: "GE", value: "A", state: "found" },
              ],
            },
            { kind: "calc", left: "G", op: "+", right: "E", result: "A", verdict: "match", verdictText: "rule GE → A" },
          ],
        },
        {
          title: 'Row "A" has length 1 → true',
          body:
            "`len(row) == 1` is the base case: a one-block row is already a finished pyramid. The recursion returns `True` all the way up and the answer is `true`.\n\nThe plain recursion explores the full tree; on a branching bottom that tree explodes.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "array", label: "level 3", chars: true, values: ["A"], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "true", sub: "BCD → GE → A" },
          ],
        },
      ],
    },
    {
      id: "level-dp",
      name: "DP over levels",
      tagline: "Keep the set of every row reachable at the current level - duplicates collapse.",
      time: "O(b · 7^b)",
      space: "O(7^b)",
      pseudocode: [
        "rules = {pair: [tops]} from allowed",
        "rows = {bottom}",
        "repeat len(bottom) - 1 times:",
        "    nxt = set()",
        "    for row in rows:",
        "        options = [rules.get(row[i:i+2], []) for each i]",
        "        for combo in product(*options):",
        "            nxt.add(combo)",
        "    if nxt is empty: return False",
        "    rows = nxt",
        "return True",
      ],
      code: `from itertools import product

def pyramid_transition(bottom, allowed):
    rules = {}
    for s in allowed:
        rules.setdefault(s[:2], []).append(s[2])

    rows = {bottom}
    for _ in range(len(bottom) - 1):
        nxt = set()
        for row in rows:
            options = [rules.get(row[i:i + 2], []) for i in range(len(row) - 1)]
            for combo in product(*options):
                nxt.add("".join(combo))
        if not nxt:
            return False
        rows = nxt
    return True`,
      steps: [
        {
          title: "Keep a set of rows per level",
          body:
            "Same rules, but turn the recursion around: start with the set `{BCD}` and replace it with the set of every row one level up, until the rows have length 1 or the set becomes empty.\n\nDuplicates collapse inside the set - that is the whole win over plain recursion.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "bottom", chars: true, values: ["B", "C", "D"] },
            {
              kind: "hash",
              label: "rules",
              entries: [
                { key: "BC", value: "G" },
                { key: "CD", value: "E" },
                { key: "GE", value: "A" },
              ],
            },
            { kind: "hash", label: "rows", entries: [{ key: "BCD", value: "len 3", state: "active" }] },
          ],
        },
        {
          title: "B + C → G",
          body: "For the only row `BCD`, position 0 offers `rules['BC'] = [G]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["B", "C", "D"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "hash",
              label: "rules",
              entries: [
                { key: "BC", value: "G", state: "found" },
                { key: "CD", value: "E", state: "muted" },
                { key: "GE", value: "A", state: "muted" },
              ],
            },
            { kind: "calc", left: "B", op: "+", right: "C", result: "G", verdict: "match", verdictText: "rule BC → G" },
          ],
        },
        {
          title: "C + D → E",
          body: "Position 1 offers `rules['CD'] = [E]`. The per-position option lists are `[G]` and `[E]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["B", "C", "D"],
              states: { 1: "compare", 2: "active" },
            },
            {
              kind: "hash",
              label: "rules",
              entries: [
                { key: "BC", value: "G", state: "muted" },
                { key: "CD", value: "E", state: "found" },
                { key: "GE", value: "A", state: "muted" },
              ],
            },
            { kind: "calc", left: "C", op: "+", right: "D", result: "E", verdict: "match", verdictText: "rule CD → E" },
          ],
        },
        {
          title: 'Every combo → nxt = {"GE"}',
          body:
            "The product of `[G] × [E]` is the single row `\"GE\"`, so `nxt = {\"GE\"}` and `rows` becomes that set.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "level 2", chars: true, values: ["G", "E"], states: { 0: "active", 1: "active" } },
            { kind: "hash", label: "rows", entries: [{ key: "GE", value: "len 2", state: "new" }] },
          ],
        },
        {
          title: "G + E → A",
          body: "Second round: the only row is `GE`, whose pair maps to `A`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["G", "E"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "hash",
              label: "rules",
              entries: [
                { key: "BC", value: "G", state: "muted" },
                { key: "CD", value: "E", state: "muted" },
                { key: "GE", value: "A", state: "found" },
              ],
            },
            { kind: "calc", left: "G", op: "+", right: "E", result: "A", verdict: "match", verdictText: "rule GE → A" },
          ],
        },
        {
          title: "Row of length 1 → true",
          body:
            "`rows = {\"A\"}` after the second round, and the loop has run `len(bottom) - 1 = 2` times, so it ends and we return `True`.\n\nIf some level had produced an empty set, `return False` would fire immediately - an impossibility dies at once, not at the top.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "rows", entries: [{ key: "A", value: "len 1", state: "found" }] },
            { kind: "array", label: "level 3", chars: true, values: ["A"], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "true", sub: "O(b · 7^b) worst case" },
          ],
        },
      ],
    },
    {
      id: "memo-dfs",
      name: "DFS + memo",
      tagline: "Same search, but a row that has been fully explored once answers instantly the next time.",
      time: "O(b · 7^b)",
      space: "O(7^b)",
      pseudocode: [
        "rules = {pair: [tops]} from allowed",
        "failed = set()              # rows already explored",
        "def can_build(row):",
        "    if len(row) == 1: return True",
        "    if row in failed: return False",
        "    failed.add(row)",
        "    return build(row, 0, \"\")",
        "def build(row, i, cur):",
        "    if i == len(row) - 1: return can_build(cur)",
        "    for top in rules.get(row[i:i+2], []):",
        "        if build(row, i+1, cur+top): return True",
        "    return False",
        "return can_build(bottom)",
      ],
      code: `def pyramid_transition(bottom, allowed):
    rules = {}
    for s in allowed:
        rules.setdefault(s[:2], []).append(s[2])
    failed = set()

    def build(row, i, cur):
        if i == len(row) - 1:
            return can_build(cur)
        for top in rules.get(row[i:i + 2], []):
            if build(row, i + 1, cur + top):
                return True
        return False

    def can_build(row):
        if len(row) == 1:
            return True
        if row in failed:
            return False
        failed.add(row)
        return build(row, 0, "")

    return can_build(bottom)`,
      steps: [
        {
          title: "Check the memo before exploring",
          body:
            "Every row that gets fully explored is dropped into `failed`. Before doing any work on a row, `can_build` checks the set: a hit returns `False` immediately.\n\nHere `failed` is empty, so `BCD` is explored - and added to the set first, so a row reached again while still being explored cannot loop forever.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "array", label: "bottom", chars: true, values: ["B", "C", "D"] },
            { kind: "hash", label: "failed", entries: [], emptyHint: "nothing failed yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can_build", args: 'row="BCD"', state: "active" }],
            },
          ],
        },
        {
          title: "i = 0: B + C → G, recurse",
          body:
            "`build` fills the next row position by position. At `i = 0` the pair is `BC`, its only top is `G`, so `cur = \"G\"` and the call moves to `i = 1`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["B", "C", "D"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "B", op: "+", right: "C", result: "G", verdict: "match", verdictText: "cur = \"G\"" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: 'i=0 · cur="G"', state: "active" },
                { name: "can_build", args: 'row="BCD"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "i = 1: C + D → E, row is done",
          body:
            "`CD` gives `E`, so `cur = \"GE\"`. Now `i == len(row) - 1`, meaning the whole next row is assembled - `build` hands it back to `can_build(\"GE\")`.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["B", "C", "D"],
              states: { 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "C", op: "+", right: "D", result: "E", verdict: "match", verdictText: 'cur = "GE"' },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: 'i=1 · cur="GE"', state: "active" },
                { name: "can_build", args: 'row="BCD"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "can_build(GE): remember it",
          body:
            "`GE` is not in `failed`, so it is added before exploring. If this branch later fails, that entry makes every future visit to `GE` free.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "failed",
              entries: [
                { key: "BCD", value: "✗" },
                { key: "GE", value: "✗", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_build", args: 'row="GE"', state: "active" },
                { name: "can_build", args: 'row="BCD"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "G + E → A, recurse once more",
          body: "The only pair at this level is `GE`, giving `A` - a row of length 1 - so `can_build(\"A\")` is called.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["G", "E"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "G", op: "+", right: "E", result: "A", verdict: "match", verdictText: "cur = \"A\"" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: 'i=0 · cur="A"', state: "active" },
                { name: "can_build", args: 'row="GE"', state: "waiting" },
                { name: "can_build", args: 'row="BCD"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'can_build("A") → base case',
          body:
            "A row of length 1 is a finished pyramid, so this returns `True` without touching the memo. The `True` unwinds through `GE` and `BCD` - the search stops at the first success.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            { kind: "array", label: "row", chars: true, values: ["A"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_build", args: 'row="A"', state: "returning" },
                { name: "can_build", args: 'row="GE"', state: "returning" },
                { name: "can_build", args: 'row="BCD"', state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Memoized answer: true",
          body:
            "Had `A` been impossible, `GE` would return `False` and stay in `failed` - a second path reaching `GE` would answer in O(1). Rows are strings over 7 letters, so at most `7^b` of them ever need real work.\n\nHere the pyramid exists, so the answer is `true`.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "failed (would hold)",
              entries: [
                { key: "BCD", value: "✗" },
                { key: "GE", value: "✗" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(b · 7^b) worst case" },
          ],
        },
      ],
    },
  ],
};
