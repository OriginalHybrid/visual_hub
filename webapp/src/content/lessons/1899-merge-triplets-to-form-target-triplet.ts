import type { Lesson } from "../../lib/types";

export const mergeTripletsToFormTargetTriplet: Lesson = {
  question: 1899,
  statement:
    "You are given a 2D list `triplets` and a `target` triplet `[x, y, z]`. You may merge any two triplets into their coordinate-wise maximum, any number of times. Return `true` if `target` can become one of the triplets, otherwise `false`.",
  example: {
    input: "triplets = [[2,5,3],[1,8,4],[1,7,5]], target = [2,7,5]",
    output: "true",
    explanation:
      "Merge [2,5,3] and [1,7,5]: max(2,1)=2, max(5,7)=7, max(3,5)=5 - exactly [2,7,5].",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "subsets",
      name: "Try every subset",
      tagline: "Enumerate take or skip for each triplet, merging as you go, and compare every result with target.",
      time: "O(2ⁿ)",
      space: "O(n) recursion",
      pseudocode: [
        "def dfs(i, merged):",
        "    if i == len(triplets):",
        "        return merged == target",
        "    taken = max(merged, triplets[i])    # coordinate-wise",
        "    return dfs(i + 1, taken) or dfs(i + 1, merged)",
      ],
      code: `def merge_triplets(triplets, target):
    def dfs(i, merged):
        if i == len(triplets):
            return merged == target
        taken = [max(merged[k], triplets[i][k]) for k in range(3)]
        return dfs(i + 1, taken) or dfs(i + 1, merged)
    return dfs(0, [0, 0, 0])`,
      steps: [
        {
          title: "Start with nothing merged",
          body:
            "Any final triplet is the coordinate-wise max of some subset of `triplets`, so the most literal solution is to try every subset.\n\nFor 3 triplets that is `2³ = 8` subsets: at each triplet we either take it (merge it in) or skip it.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              caption: "rows are triplets 0, 1, 2",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "[2, 7, 5]" },
                { name: "merged", value: "[0, 0, 0]" },
                { name: "subsets", value: "2³ = 8" },
              ],
            },
          ],
        },
        {
          title: "Take triplet 0: [0,0,0] → [2,5,3]",
          body:
            "Merging means taking the max of each coordinate: `max(0,2) = 2`, `max(0,5) = 5`, `max(0,3) = 3`, so `merged = [2,5,3]`.\n\nNow the recursion moves to `i = 1` with this merged value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "taking row 0",
            },
            {
              kind: "vars",
              label: "merged",
              items: [
                { name: "merged[0]", value: "max(0, 2) = 2", state: "new" },
                { name: "merged[1]", value: "max(0, 5) = 5", state: "new" },
                { name: "merged[2]", value: "max(0, 3) = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Take triplet 1 too",
          body:
            "The next branch also takes row 1: `max(2,1) = 2`, `max(5,8) = 8`, `max(3,4) = 4`, giving `merged = [2,8,4]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
              caption: "taking row 1 on top of row 0",
            },
            {
              kind: "vars",
              label: "merged",
              items: [
                { name: "merged[0]", value: "max(2, 1) = 2" },
                { name: "merged[1]", value: "max(5, 8) = 8", state: "active" },
                { name: "merged[2]", value: "max(3, 4) = 4" },
              ],
            },
          ],
        },
        {
          title: "8 is already past 7",
          body:
            "Compare the merged value with the target, coordinate by coordinate: `2 == 2`, but `8 > 7`.\n\nA max can never shrink, so every leaf below this branch keeps `8` in coordinate 1 and fails `merged == target`. The subtree is explored and thrown away.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Overshooting is permanent",
            text: "Once a coordinate passes target[k], no future merge can bring it back down - max only grows. That observation becomes the whole next approach.",
          },
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "compare", "1,1": "out", "1,2": "compare" },
              caption: "row 1 pushes coordinate 1 to 8 - target only allows 7",
            },
            {
              kind: "calc",
              label: "coordinate 1",
              left: "8",
              op: ">",
              right: "7",
              result: "True",
              verdict: "too-big",
              verdictText: "8 > target[1] = 7",
            },
            {
              kind: "vars",
              items: [
                { name: "merged", value: "[2, 8, 4]" },
                { name: "target", value: "[2, 7, 5]" },
                { name: "result", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Backtrack and skip triplet 1",
          body:
            "The taken branch failed, so `or` moves to the second call: `dfs(i + 1, merged)` - skip row 1 and keep `merged = [2,5,3]`.\n\nThis is the entire subset tree being walked: take a row, explore, undo, skip it, explore.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "muted", "1,1": "muted", "1,2": "muted" },
              caption: "row 1 is skipped - merged stays [2, 5, 3]",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "merged", value: "[2, 5, 3]" },
              ],
            },
          ],
        },
        {
          title: "Take triplet 2",
          body:
            "Now the branch takes row 2: `max(2,1) = 2`, `max(5,7) = 7`, `max(3,5) = 5` - the merged value becomes exactly `[2,7,5]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "active", "2,1": "active", "2,2": "active" },
              caption: "taking row 2 on top of row 0",
            },
            {
              kind: "vars",
              label: "merged",
              items: [
                { name: "merged[0]", value: "max(2, 1) = 2" },
                { name: "merged[1]", value: "max(5, 7) = 7", state: "found" },
                { name: "merged[2]", value: "max(3, 5) = 5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Leaf reached: [2,7,5] == target",
          body:
            "With `i = 3 == len(triplets)` the recursion stops and compares `merged == target`: `[2,7,5] == [2,7,5]` is `True`, so the whole call chain unwinds returning `True`.\n\nCorrect, but the worst case visits `2ⁿ` leaves - for 20 triplets that is over a million.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "found", "2,1": "found", "2,2": "found" },
              caption: "the working subset is rows 0 and 2",
            },
            { kind: "answer", label: "return", value: "True", sub: "merged [2, 7, 5] equals target" },
          ],
        },
      ],
    },
    {
      id: "pruned-dfs",
      name: "Backtracking with pruning",
      tagline: "Never merge a triplet that overshoots target - that branch is doomed the moment it starts.",
      time: "O(2ⁿ) worst case",
      space: "O(n) recursion",
      pseudocode: [
        "def dfs(i, merged):",
        "    if merged == target:",
        "        return True",
        "    if i == len(triplets):",
        "        return False",
        "    if triplets[i] fits under target:      # all 3 coordinates",
        "        if dfs(i + 1, max(merged, triplets[i])):",
        "            return True",
        "    return dfs(i + 1, merged)              # skip it",
      ],
      code: `def merge_triplets(triplets, target):
    def dfs(i, merged):
        if merged == target:
            return True
        if i == len(triplets):
            return False
        t = triplets[i]
        if all(t[k] <= target[k] for k in range(3)):
            if dfs(i + 1, [max(merged[k], t[k]) for k in range(3)]):
                return True
        return dfs(i + 1, merged)
    return dfs(0, [0, 0, 0])`,
      steps: [
        {
          title: "Same search, one extra check",
          body:
            "We keep the take/skip recursion but add a guard: only take `triplets[i]` if every coordinate fits under `target`.\n\n`merged == target` also returns early - once the merged value equals the target, taking more fitting triplets can only keep it equal.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              caption: "rows are triplets 0, 1, 2",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "[2, 7, 5]" },
                { name: "merged", value: "[0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "Row 0 fits",
          body:
            "Check all three coordinates of `[2,5,3]` against `[2,7,5]`: `2 ≤ 2`, `5 ≤ 7`, `3 ≤ 5`. Every comparison is true, so this triplet is safe to merge.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row 0 vs target [2, 7, 5]",
            },
            {
              kind: "vars",
              label: "fits?",
              items: [
                { name: "2 ≤ 2", value: "True", state: "found" },
                { name: "5 ≤ 7", value: "True", state: "found" },
                { name: "3 ≤ 5", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Merge row 0 → [2,5,3]",
          body:
            "The guard passed, so recurse with the merged value: `[max(0,2), max(0,5), max(0,3)] = [2,5,3]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
              caption: "row 0 consumed",
            },
            { kind: "vars", label: "merged", items: [{ name: "merged", value: "[2, 5, 3]", state: "new" }] },
          ],
        },
        {
          title: "Row 1 does not fit",
          body:
            "Next triplet `[1,8,4]`: `1 ≤ 2` and `4 ≤ 5`, but `8 ≤ 7` is false.\n\nThe guard fails as soon as one coordinate fails - here coordinate 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "compare", "1,1": "out", "1,2": "compare" },
              caption: "row 1 vs target [2, 7, 5]",
            },
            {
              kind: "calc",
              left: "8",
              op: "≤",
              right: "7",
              result: "False",
              verdict: "too-big",
              verdictText: "coordinate 1 overshoots target",
            },
          ],
        },
        {
          title: "Prune: skip row 1 without exploring",
          body:
            "Because the guard failed, the take-branch is never entered - the entire subtree we walked in the previous approach is cut at its root.\n\nThe code falls through to `dfs(i + 1, merged)`: skip row 1, keep `[2,5,3]`.",
          pseudoLine: 9,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why pruning is safe",
            text: "Merging [1,8,4] can only make coordinate 1 at least 8, and max never decreases. No subset containing this triplet can ever equal target.",
          },
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "muted", "1,1": "muted", "1,2": "muted" },
              caption: "row 1 skipped",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "merged", value: "[2, 5, 3]" },
              ],
            },
          ],
        },
        {
          title: "Row 2 fits",
          body:
            "Every coordinate of `[1,7,5]` is within `[2,7,5]` - equality counts as fitting. Merge it:\n\n`max(2,1) = 2`, `max(5,7) = 7`, `max(3,5) = 5` → `[2,7,5]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "active", "2,1": "active", "2,2": "active" },
              caption: "row 2 vs target [2, 7, 5]",
            },
            {
              kind: "vars",
              label: "fits?",
              items: [
                { name: "1 ≤ 2", value: "True", state: "found" },
                { name: "7 ≤ 7", value: "True", state: "found" },
                { name: "5 ≤ 5", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "merged == target → True",
          body:
            "The recursive call starts with `merged = [2,7,5]`, and the very first line now returns `True`.\n\nSame answer as the subset search, but the hopeless branch was never entered.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "found", "2,1": "found", "2,2": "found" },
              caption: "rows 0 and 2 merged to [2, 7, 5]",
            },
            { kind: "answer", label: "return", value: "True", sub: "merged reached target" },
          ],
        },
      ],
    },
    {
      id: "filter-max",
      name: "Filter + one pass max",
      tagline: "Every triplet that fits can be merged for free - merge them all at once and compare at the end.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "merged = [0, 0, 0]",
        "for t in triplets:",
        "    if all(t[k] <= target[k] for k in range(3)):",
        "        merged = max(merged, t)    # coordinate-wise",
        "return merged == target",
      ],
      code: `def merge_triplets(triplets, target):
    merged = [0, 0, 0]
    for t in triplets:
        if all(t[k] <= target[k] for k in range(3)):
            merged = [max(merged[k], t[k]) for k in range(3)]
    return merged == target`,
      steps: [
        {
          title: "One running merged value",
          body:
            "Instead of a search tree, keep a single `merged` triplet and sweep the list once.\n\nThe rule from the pruned search becomes the whole algorithm: a triplet that fits is always safe to merge, a triplet that overshoots is always useless.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              caption: "one pass over the rows",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "[2, 7, 5]" },
                { name: "merged", value: "[0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "Row 0 fits",
          body:
            "Check `[2,5,3]` against the target: all three coordinates are within bounds, so this triplet may join the merge.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row 0 vs target [2, 7, 5]",
            },
            {
              kind: "vars",
              label: "fits?",
              items: [
                { name: "2 ≤ 2", value: "True", state: "found" },
                { name: "5 ≤ 7", value: "True", state: "found" },
                { name: "3 ≤ 5", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "merged becomes [2,5,3]",
          body:
            "Merge row 0 into the running value: `[max(0,2), max(0,5), max(0,3)] = [2,5,3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
              caption: "row 0 merged",
            },
            { kind: "vars", label: "merged", items: [{ name: "merged", value: "[2, 5, 3]", state: "new" }] },
          ],
        },
        {
          title: "Row 1 rejected: 8 > 7",
          body:
            "`[1,8,4]` fails the fit test on coordinate 1: `8 > 7`. Skip it - the running value stays `[2,5,3]`.\n\nNo decision to make here: overshooting triplets can never help, no matter what else is chosen.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "compare", "1,1": "out", "1,2": "compare" },
              caption: "row 1 overshoots coordinate 1",
            },
            {
              kind: "calc",
              left: "8",
              op: "≤",
              right: "7",
              result: "False",
              verdict: "too-big",
              verdictText: "reject row 1",
            },
          ],
        },
        {
          title: "Row 2 fits",
          body:
            "The last triplet `[1,7,5]` is within the target on every coordinate - it touches the target exactly on coordinates 1 and 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "active", "2,1": "active", "2,2": "active" },
              caption: "row 2 vs target [2, 7, 5]",
            },
            {
              kind: "vars",
              label: "fits?",
              items: [
                { name: "1 ≤ 2", value: "True", state: "found" },
                { name: "7 ≤ 7", value: "True", state: "found" },
                { name: "5 ≤ 5", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "merged becomes [2,7,5]",
          body:
            "Merge row 2: `max(2,1) = 2`, `max(5,7) = 7`, `max(3,5) = 5`.\n\nThe running value is now exactly the target.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "visited", "2,1": "visited", "2,2": "visited" },
              caption: "all rows processed",
            },
            {
              kind: "vars",
              label: "merged",
              items: [
                { name: "merged[0]", value: "max(2, 1) = 2" },
                { name: "merged[1]", value: "max(5, 7) = 7", state: "found" },
                { name: "merged[2]", value: "max(3, 5) = 5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Final check: merged == target",
          body:
            "Compare the running value with the target: `2 == 2`, `7 == 7`, `5 == 5` → return `True`.\n\nWhy is one pass enough? Merging every fitting triplet can only move each coordinate closer to `target[k]`, never past it. A coordinate reaches `target[k]` exactly when some fitting triplet has that value - so `merged == target` is exactly the question 'did each coordinate get a witness?'.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "No backtracking needed",
            text: "The subset search asked 'which fitting triplets should I pick?'. Since picking more never hurts, the answer is simply 'all of them' - and the max of all of them is the best any subset could do.",
          },
          visual: [
            {
              kind: "matrix",
              label: "triplets",
              rows: [
                [2, 5, 3],
                [1, 8, 4],
                [1, 7, 5],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "found", "2,1": "found", "2,2": "found" },
              caption: "rows 0 and 2 contributed every coordinate",
            },
            { kind: "answer", label: "return", value: "True", sub: "merged [2, 7, 5] equals target" },
          ],
        },
      ],
    },
  ],
};
