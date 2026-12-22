import type { Lesson } from "../../lib/types";

export const imageOverlap: Lesson = {
  question: 835,
  statement:
    "You are given two binary square matrices `img1` and `img2` of size `n x n`. You may translate one image over the other in any direction, then count the positions where both images have a 1. Return the largest overlap achievable over all translations.",
  example: {
    input: "img1 = [[1,1,0],[0,1,0],[0,1,0]], img2 = [[0,0,0],[0,1,1],[0,0,1]]",
    output: "3",
    explanation:
      "Move img2 one cell up and one cell left: its 1s at (1,1), (1,2), (2,2) land exactly on img1's 1s at (0,0), (0,1), (1,1).",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "every-shift",
      name: "Try every shift",
      tagline: "Slide img2 by every possible offset and count the 1-on-1 hits each time.",
      time: "O(n⁴)",
      space: "O(1)",
      pseudocode: [
        "n = len(img1)",
        "best = 0",
        "for dr in -(n-1) .. n-1:",
        "    for dc in -(n-1) .. n-1:",
        "        overlap = 0",
        "        for every cell (r, c) of img1:",
        "            if (r-dr, c-dc) is inside img2 and both cells are 1:",
        "                overlap += 1",
        "        best = max(best, overlap)",
        "return best",
      ],
      code: `def largest_overlap(img1, img2):
    n = len(img1)
    best = 0
    for dr in range(-(n - 1), n):
        for dc in range(-(n - 1), n):
            overlap = 0
            for r in range(n):
                for c in range(n):
                    if img1[r][c] and 0 <= r - dr < n and 0 <= c - dc < n:
                        if img2[r - dr][c - dc]:
                            overlap += 1
            best = max(best, overlap)
    return best`,
      steps: [
        {
          title: "Every shift is fair game",
          body:
            "For one shift the overlap is simply: how many 1s of `img1` land on a 1 of `img2` after moving `img2` by `(dr, dc)`. The most literal solution tries all of them.\n\nWith `n = 3` each shift ranges over `-2..2`, so there are 5 × 5 = **25 shifts**. `best` starts at 0 and the first shift is `(-2, -2)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "img1",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [0, 1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            {
              kind: "matrix",
              label: "img2",
              rows: [
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 1],
              ],
              states: { "1,1": "found", "1,2": "found", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "best", value: "0" },
                { name: "shift (dr, dc)", value: "(-2, -2)" },
              ],
            },
          ],
        },
        {
          title: "Shift (-2, -2): count the hits",
          body:
            "`img2` moves 2 cells up and 2 cells left. Most of its 1s fall off the grid - the only survivor is `img2[2][2]`, which lands on `img1[0][0]`: a 1 on a 1.\n\nCount first: **overlap = 1**.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "img1",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [0, 1, 0],
              ],
              states: { "0,0": "active", "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            {
              kind: "matrix",
              label: "img2",
              rows: [
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 1],
              ],
              states: { "1,1": "found", "1,2": "found", "2,2": "active" },
              caption: "(2,2) lands on img1 (0,0)",
            },
            { kind: "vars", items: [{ name: "overlap", value: "1" }] },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body:
            "The first shift scores 1, so `best` becomes 1. The shifts before `(-1, -1)` all score at most 1 - nothing to update yet.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "overlap", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Shift (-1, -1): three 1s line up",
          body:
            "Move `img2` one up and one left: `(1,1) → (0,0)`, `(1,2) → (0,1)` and `(2,2) → (1,1)`. All three land on 1s of `img1`.\n\nCount first: **overlap = 3**.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "img1",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [0, 1, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,1": "active", "2,1": "found" },
            },
            {
              kind: "matrix",
              label: "img2",
              rows: [
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 1],
              ],
              states: { "1,1": "active", "1,2": "active", "2,2": "active" },
              caption: "every 1 of img2 lands on a 1 of img1",
            },
            { kind: "vars", items: [{ name: "overlap", value: "3", state: "found" }] },
          ],
        },
        {
          title: "best = 3, and a later shift scores 2",
          body:
            "`max(1, 3) = 3`. Scanning on, shift `(0, -1)` lines up `img2[1][2]` with `img1[1][1]` and `img2[2][2]` with `img1[2][1]` - overlap 2, which does not beat 3. Every later shift scores at most 2.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "img1",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [0, 1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,1": "active", "2,1": "active" },
            },
            {
              kind: "matrix",
              label: "img2",
              rows: [
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 1],
              ],
              states: { "1,1": "found", "1,2": "active", "2,2": "active" },
              caption: "shift (0, -1) gives overlap 2",
            },
            {
              kind: "vars",
              items: [
                { name: "overlap", value: "2" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All 25 shifts were checked; the best was 3 at shift `(-1, -1)`.\n\nCost: 25 shifts × 9 cells = 225 comparisons here, and `(2n-1)² × n²` in general - O(n⁴). Most of that work compares 0s with 0s, which can never match.",
          pseudoLine: 10,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Where the time goes",
            text: "The nested shift loops already cost (2n-1)², and each shift rescans all n² cells. For n = 100 that is about 39,000 × 10,000 comparisons.",
          },
          visual: [
            {
              kind: "matrix",
              label: "img1",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [0, 1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "best shift (-1, -1)" },
          ],
        },
      ],
    },
    {
      id: "count-offsets",
      name: "Count offsets of 1-pairs",
      tagline: "Every pair of 1s votes for the shift that lines it up - the shift with the most votes wins.",
      time: "O(ones1 × ones2)",
      space: "O(distinct shifts)",
      pseudocode: [
        "ones1 = positions of the 1s in img1",
        "ones2 = positions of the 1s in img2",
        "counts = {}          # shift -> how many 1-pairs it lines up",
        "for (r1, c1) in ones1:",
        "    for (r2, c2) in ones2:",
        "        shift = (r1 - r2, c1 - c2)",
        "        counts[shift] += 1",
        "return max(counts.values())",
      ],
      code: `def largest_overlap(img1, img2):
    ones1 = [(r, c) for r in range(len(img1)) for c in range(len(img1)) if img1[r][c]]
    ones2 = [(r, c) for r in range(len(img2)) for c in range(len(img2)) if img2[r][c]]
    counts = {}
    for r1, c1 in ones1:
        for r2, c2 in ones2:
            shift = (r1 - r2, c1 - c2)
            counts[shift] = counts.get(shift, 0) + 1
    return max(counts.values(), default=0)`,
      steps: [
        {
          title: "List the 1s of img1",
          body:
            "A shift only matters where two 1s meet. For a 1 at `p1` in `img1` and a 1 at `p2` in `img2`, the shift that lines them up is exactly `p1 - p2`.\n\nSo first collect the positions: `img1` has four 1s.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "img1",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [0, 1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,1": "found", "2,1": "found" },
              caption: "ones1 = (0,0), (0,1), (1,1), (2,1)",
            },
            { kind: "vars", items: [{ name: "len(ones1)", value: "4" }] },
          ],
        },
        {
          title: "List the 1s of img2",
          body:
            "`img2` has three 1s. Every (1 of img1, 1 of img2) pair votes for one shift, so there are 4 × 3 = **12 pairs** to process.\n\nThe vote table `counts` starts empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "img2",
              rows: [
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 1],
              ],
              states: { "1,1": "found", "1,2": "found", "2,2": "found" },
              caption: "ones2 = (1,1), (1,2), (2,2)",
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "no votes yet" },
            { kind: "vars", items: [{ name: "pairs", value: "4 × 3 = 12" }] },
          ],
        },
        {
          title: "Pair 1: (0, 0) with (1, 1)",
          body:
            "Take the first 1 of each image. The shift that puts them on top of each other is `(0 - 1, 0 - 1)`.\n\nCompute it first: `(-1, -1)` - `img2` must move one up and one left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "img1",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [0, 1, 0],
              ],
              states: { "0,0": "active", "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            {
              kind: "matrix",
              label: "img2",
              rows: [
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 1],
              ],
              states: { "1,1": "active", "1,2": "found", "2,2": "found" },
            },
            { kind: "calc", left: "(0, 0)", op: "-", right: "(1, 1)", result: "(-1, -1)" },
          ],
        },
        {
          title: "First vote for (-1, -1)",
          body:
            "No entry existed, so `counts[(-1, -1)]` becomes 1. A shift's count is exactly the overlap it produces - each voting pair is one 1 landing on a 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "(-1, -1)", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "pairs done", value: "1 / 12" }] },
          ],
        },
        {
          title: "Pair 5 votes for (-1, -1) too",
          body:
            "Pairs 2-4 each vote for a different shift, all with count 1. Then `(0, 1)` with `(1, 2)` computes the same shift: `(0 - 1, 1 - 2) = (-1, -1)`.\n\nTwo 1-pairs now agree on this shift.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "img1",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [0, 1, 0],
              ],
              states: { "0,0": "found", "0,1": "active", "1,1": "found", "2,1": "found" },
            },
            {
              kind: "matrix",
              label: "img2",
              rows: [
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 1],
              ],
              states: { "1,1": "found", "1,2": "active", "2,2": "found" },
            },
            { kind: "calc", left: "(0, 1)", op: "-", right: "(1, 2)", result: "(-1, -1)" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "(-1, -1)", value: "1" },
                { key: "(-1, -2)", value: "1" },
                { key: "(-2, -2)", value: "1" },
                { key: "(-1, 0)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Increment: 1 + 1 = 2",
          body:
            "The entry already existed, so it grows from 1 to 2: `counts.get(shift, 0) + 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "(-1, -1)", value: "2", state: "active" },
                { key: "(-1, -2)", value: "1" },
                { key: "(-2, -2)", value: "1" },
                { key: "(-1, 0)", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs done", value: "5 / 12" }] },
          ],
        },
        {
          title: "Pair 9: (1, 1) with (2, 2)",
          body:
            "Another 1 of `img1` and 1 of `img2` whose difference is `(-1, -1)`: `(1 - 2, 1 - 2)`.\n\nThis is the third pair voting for the same shift.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "img1",
              rows: [
                [1, 1, 0],
                [0, 1, 0],
                [0, 1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,1": "active", "2,1": "found" },
            },
            {
              kind: "matrix",
              label: "img2",
              rows: [
                [0, 0, 0],
                [0, 1, 1],
                [0, 0, 1],
              ],
              states: { "1,1": "found", "1,2": "found", "2,2": "active" },
            },
            { kind: "calc", left: "(1, 1)", op: "-", right: "(2, 2)", result: "(-1, -1)" },
          ],
        },
        {
          title: "Count reaches 3 - the leader",
          body:
            "The entry becomes 3, the highest count in the table. No other shift gets past 2: the last three pairs only touch `(1, 0)`, `(1, -1)` and `(0, -1)`, and `(0, -1)` ends at 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "(-1, -1)", value: "3", state: "found" },
                { key: "(-1, -2)", value: "1" },
                { key: "(-2, -2)", value: "1" },
                { key: "(-1, 0)", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs done", value: "9 / 12" }] },
          ],
        },
        {
          title: "Return max = 3",
          body:
            "After all 12 pairs, `max(counts.values()) = 3` at shift `(-1, -1)` - move `img2` one up and one left and three 1s line up.\n\nCost: 12 pair visits instead of 225 cell comparisons; in general O(ones1 × ones2) time and O(distinct shifts) space. It only touches 1s, never the sea of 0s.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why this is the better approach",
            text: "Sparse images have few 1s, so there are far fewer pairs than shifts × cells. Dense images degrade to the same O(n⁴) worst case, but the constant is much smaller.",
          },
          visual: [
            {
              kind: "hash",
              label: "counts (final)",
              entries: [
                { key: "(-1, -1)", value: "3", state: "found" },
                { key: "(0, -1)", value: "2" },
                { key: "(-1, -2)", value: "1" },
                { key: "(-2, -2)", value: "1" },
                { key: "(-1, 0)", value: "1" },
                { key: "(-2, -1)", value: "1" },
                { key: "(0, 0)", value: "1" },
                { key: "(1, 0)", value: "1" },
                { key: "(1, -1)", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(ones1 × ones2) time" },
          ],
        },
      ],
    },
  ],
};
