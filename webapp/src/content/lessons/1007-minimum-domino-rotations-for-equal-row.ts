import type { Lesson } from "../../lib/types";

export const minimumDominoRotations: Lesson = {
  question: 1007,
  statement:
    "In a row of dominoes, `tops[i]` and `bottoms[i]` are the two halves of domino `i`. Rotating a domino swaps its halves. Return the minimum number of rotations so that all values in `tops` are equal, or all values in `bottoms` are equal - or `-1` if it is impossible.",
  example: {
    input: "tops = [2,1,2,4,2,2], bottoms = [5,2,6,2,3,2]",
    output: "2",
    explanation: "Rotate dominoes 1 and 3: (1,2) → (2,1) and (4,2) → (2,4), so tops becomes [2,2,2,2,2,2].",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "all-values",
      name: "All values, all rows",
      tagline: "Try every face value and both goal rows, counting the flips each one needs.",
      time: "O(n · v)",
      space: "O(1)",
      pseudocode: [
        "best = n + 1",
        "for x in set(tops) | set(bottoms):",
        "    for goal in (tops, bottoms):",
        "        rotations = 0",
        "        for i in range(n):",
        "            if goal[i] == x: continue",
        "            if x is on the other face: rotations += 1",
        "            else: rotations = n + 1; break",
        "        best = min(best, rotations)",
        "return -1 if best > n else best",
      ],
      code: `def min_domino_rotations(tops, bottoms):
    n = len(tops)
    best = n + 1
    for x in set(tops) | set(bottoms):
        for goal in (tops, bottoms):
            rotations = 0
            for i in range(n):
                if goal[i] == x:
                    continue
                if tops[i] == x or bottoms[i] == x:
                    rotations += 1
                else:
                    rotations = n + 1
                    break
            best = min(best, rotations)
    return -1 if best > n else best`,
      steps: [
        {
          title: "Every value is a candidate",
          body:
            "The final common value must be one of the face values, so try every `x` in `tops` or `bottoms` - here {1, 2, 3, 4, 5, 6}.\n\nFor each `x`, try both goals: make all of `tops` equal to x, then all of `bottoms`. `best` starts at n + 1 = 7, which means impossible.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              caption: "column i = domino i · row 0 = tops · row 1 = bottoms",
            },
            {
              kind: "vars",
              items: [
                { name: "x values", value: "{1, 2, 3, 4, 5, 6}" },
                { name: "best", value: "7" },
              ],
            },
          ],
        },
        {
          title: "x = 1 dies at domino 0",
          body:
            "Goal tops, x = 1: `tops[0] = 2` is not 1 and `bottoms[0] = 5` is not 1 either - no rotation can put a 1 on domino 0.\n\nSo `rotations = n + 1 = 7` and the scan breaks. The same happens for any x missing from any domino.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: { "0,0": "active", "1,0": "compare" },
              caption: "domino 0 = (2, 5)",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "1 on domino 0", value: "False", state: "muted" },
                { name: "rotations", value: "7 · impossible", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 2: flip domino 1",
          body:
            "Now x = 2 with goal tops. At i = 1: `tops[1] = 1` is not 2, but `bottoms[1] = 2` is - one rotation fixes this domino, so `rotations = 1`.\n\nDominoes 0 and 2 already show 2 on top, costing nothing.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: { "0,0": "found", "0,1": "active", "0,2": "found", "1,1": "compare" },
              caption: "mint = already 2 on top · amber = the half we flip",
            },
            {
              kind: "vars",
              items: [
                { name: "tops[1]", value: "1 ≠ 2" },
                { name: "bottoms[1]", value: "2 = 2 → flip" },
                { name: "rotations", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Flip domino 3 too",
          body:
            "i = 3: `tops[3] = 4` is not 2, but `bottoms[3] = 2` - rotate again.\n\n`rotations = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "active",
                "0,4": "found",
                "0,5": "found",
                "1,3": "compare",
              },
              caption: "every top can become a 2 after two flips",
            },
          ],
        },
        {
          title: "Goal tops done: best = 2",
          body:
            "The tops goal finished with 2 rotations. `min(7, 2) = 2`, so `best` drops to 2.\n\nBut the bottoms goal for x = 2 has not been tried yet.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "7", result: "True", verdictText: "so best becomes 2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Goal bottoms needs 3",
          body:
            "Making every bottom equal to 2 costs 3 rotations - dominoes 0, 2 and 4 have no 2 on the bottom.\n\n`min(2, 3) = 2` - best does not change.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: { "1,0": "active", "1,2": "active", "1,4": "active", "1,1": "found", "1,3": "found", "1,5": "found" },
              caption: "blue bottoms must flip for the bottoms goal, green ones are already 2",
            },
            { kind: "calc", left: "3", op: "<", right: "2", result: "False", verdictText: "best stays 2" },
          ],
        },
        {
          title: "The other values are blocked",
          body:
            "Every remaining candidate fails at some domino: 1, 3, 4 and 6 are missing from domino 0, and 5 from domino 1.\n\nNo candidate beats 2 rotations, so `best` is final.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "x",
              entries: [
                { key: "2", value: "works · 2 rotations", state: "found" },
                { key: "1", value: "blocked at domino 0", state: "muted" },
                { key: "3", value: "blocked at domino 0", state: "muted" },
                { key: "4", value: "blocked at domino 0", state: "muted" },
                { key: "5", value: "blocked at domino 1", state: "muted" },
                { key: "6", value: "blocked at domino 0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "`best = 2` is at most n, so return it: two rotations make every top a 2.\n\nTrying every value costs O(n · v), where v is the number of distinct face values - correct, but wasteful.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "rotate dominoes 1 and 3" }],
        },
      ],
    },
    {
      id: "two-candidates",
      name: "Two candidates",
      tagline: "The winner must be on domino 0, so only tops[0] and bottoms[0] deserve a try.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = n + 1",
        "for x in {tops[0], bottoms[0]}:",
        "    if every domino has x on a face:",
        "        rot_top = n - count of x in tops",
        "        rot_bottom = n - count of x in bottoms",
        "        best = min(best, rot_top, rot_bottom)",
        "return -1 if best > n else best",
      ],
      code: `def min_domino_rotations(tops, bottoms):
    n = len(tops)
    best = n + 1
    for x in {tops[0], bottoms[0]}:
        if all(x in (t, b) for t, b in zip(tops, bottoms)):
            rot_top = n - tops.count(x)
            rot_bottom = n - bottoms.count(x)
            best = min(best, rot_top, rot_bottom)
    return -1 if best > n else best`,
      steps: [
        {
          title: "Only two values can win",
          body:
            "Whatever the final row is, domino 0 must show that value on one of its halves - a rotation only swaps (2, 5). So only `tops[0] = 2` or `bottoms[0] = 5` can be the winner.\n\nThat cuts {1, 2, 3, 4, 5, 6} down to two candidates.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: { "0,0": "active", "1,0": "active" },
              caption: "domino 0 offers exactly 2 and 5",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "2", value: "tops[0]" },
                { key: "5", value: "bottoms[0]" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "x = 2: every domino has it",
          body:
            "`all(x in (t, b) ...)` checks the whole row at once: every domino contains a 2, so this goal is reachable.\n\nIf any domino were missing x, the candidate would be skipped entirely.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: {
                "0,0": "found",
                "0,2": "found",
                "0,4": "found",
                "0,5": "found",
                "1,1": "found",
                "1,3": "found",
                "1,5": "found",
              },
              caption: "a 2 on at least one face of every domino",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "all(...)", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count 2s in tops",
          body:
            "To make every top a 2, rotate exactly the dominoes whose top is not 2: `n - tops.count(2) = 6 - 4 = 2`.\n\nThe four 2s on top stay, the other two flip.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tops",
              rows: [[2, 1, 2, 4, 2, 2]],
              states: { "0,0": "found", "0,2": "found", "0,4": "found", "0,5": "found" },
              caption: "four 2s already on top",
            },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2" },
          ],
        },
        {
          title: "Count 2s in bottoms",
          body:
            "For the bottoms goal: `6 - bottoms.count(2) = 6 - 3 = 3`.\n\nMore expensive - the bottom row has only three 2s.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "bottoms",
              rows: [[5, 2, 6, 2, 3, 2]],
              states: { "0,1": "found", "0,3": "found", "0,5": "found" },
              caption: "three 2s already on the bottom",
            },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3" },
          ],
        },
        {
          title: "best = min(7, 2, 3)",
          body:
            "Take the smallest: `min(7, 2, 3) = 2`.\n\nThe first candidate already needed only 2 rotations.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdictText: "2 is the smallest" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "x = 5 fails at domino 1",
          body:
            "Second candidate: `bottoms[0] = 5`.\n\nDomino 1 is (1, 2) - no 5 on either face - so `all(...)` is False and 5 is skipped. best stays 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: { "0,0": "active", "1,0": "active", "0,1": "compare", "1,1": "compare" },
              caption: "domino 1 = (1, 2) has no 5",
            },
            { kind: "vars", items: [{ name: "all(...)", value: "False", state: "muted" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Two candidates are enough: any solution must agree with domino 0. Return `best = 2`.\n\nO(n) time and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "dominoes 1 and 3 rotated" }],
        },
      ],
    },
    {
      id: "intersection",
      name: "Intersection + count",
      tagline: "Fold every domino's two faces into one set: the survivor is the only value that can fill a row.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "common = {tops[0], bottoms[0]}",
        "for t, b in zip(tops, bottoms):",
        "    common = common & {t, b}",
        "    if not common: return -1",
        "x = common.pop()",
        "n = len(tops)",
        "rot_top = n - tops.count(x)",
        "rot_bottom = n - bottoms.count(x)",
        "return min(rot_top, rot_bottom)",
      ],
      code: `def min_domino_rotations(tops, bottoms):
    common = {tops[0], bottoms[0]}
    for t, b in zip(tops, bottoms):
        common &= {t, b}
        if not common:
            return -1
    x = common.pop()
    n = len(tops)
    rot_top = n - tops.count(x)
    rot_bottom = n - bottoms.count(x)
    return min(rot_top, rot_bottom)`,
      steps: [
        {
          title: "Start with domino 0: {2, 5}",
          body:
            "`common` holds the values still possible after every domino seen so far. Domino 0 offers 2 and 5, so it starts as {2, 5}.\n\nEvery domino must be able to show a value from this set.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "common",
              entries: [
                { key: "2", value: "possible" },
                { key: "5", value: "possible" },
              ],
            },
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: { "0,0": "active", "1,0": "active" },
            },
          ],
        },
        {
          title: "Domino 1 drops 5",
          body:
            "Domino 1 is (1, 2): `common = {2, 5} & {1, 2} = {2}`.\n\n5 disappears because domino 1 has no 5 - no rotation could ever make it a 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "common",
              entries: [
                { key: "2", value: "kept", state: "found" },
                { key: "5", value: "dropped", state: "muted" },
              ],
            },
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: { "0,1": "active", "1,1": "compare" },
              caption: "domino 1 = (1, 2) contains 2 but not 5",
            },
          ],
        },
        {
          title: "The rest keep 2",
          body:
            "Dominoes 2..5 are (2, 6), (4, 2), (2, 3), (2, 2) - each one contains 2, so intersecting changes nothing: `common` stays {2} and is never empty, so the early `return -1` never fires.\n\nAfter the loop exactly one value is left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "common", entries: [{ key: "2", value: "survives every domino", state: "found" }] },
            {
              kind: "matrix",
              label: "dominoes",
              rows: [
                [2, 1, 2, 4, 2, 2],
                [5, 2, 6, 2, 3, 2],
              ],
              states: {
                "0,0": "found",
                "0,2": "found",
                "0,4": "found",
                "0,5": "found",
                "1,1": "found",
                "1,3": "found",
                "1,5": "found",
              },
            },
          ],
        },
        {
          title: "x = common.pop() = 2",
          body:
            "The only surviving value is 2 - the single value that can fill a whole row.\n\nNow count how many rotations each goal needs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "2", state: "found" }] },
            { kind: "hash", label: "common", entries: [], emptyHint: "popped 2" },
          ],
        },
        {
          title: "Tops: 6 − 4 = 2 rotations",
          body:
            "Four dominoes already show 2 on top, so `n - tops.count(2) = 6 - 4 = 2` must be rotated.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "tops",
              rows: [[2, 1, 2, 4, 2, 2]],
              states: { "0,0": "found", "0,2": "found", "0,4": "found", "0,5": "found" },
            },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2" },
          ],
        },
        {
          title: "Bottoms: 6 − 3 = 3 rotations",
          body: "Only three bottoms are 2: `6 - 3 = 3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "bottoms",
              rows: [[5, 2, 6, 2, 3, 2]],
              states: { "0,1": "found", "0,3": "found", "0,5": "found" },
            },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3" },
          ],
        },
        {
          title: "min(2, 3) = 2 → return",
          body:
            "The smaller count wins: `min(2, 3) = 2`.\n\nOne pass to intersect plus two counts - O(n) time, O(1) space, and no nested scan over values.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdictText: "min = 2" },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
