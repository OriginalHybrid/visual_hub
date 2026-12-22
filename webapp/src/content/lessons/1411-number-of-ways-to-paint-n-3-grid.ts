import type { Lesson } from "../../lib/types";

export const numberOfWaysToPaintN3Grid: Lesson = {
  question: 1411,
  statement:
    "You have a grid of size `n × 3`. Paint every cell one of three colors (red, yellow, green) so that no two cells sharing an edge have the same color. Return the number of valid colorings, modulo 10⁹ + 7.",
  example: {
    input: "n = 2",
    output: "54",
    explanation:
      "Each of the 12 legal first rows extends to 5 or 4 second rows: 6 · 5 + 6 · 4 = 54.",
  },
  tags: ["Dynamic Programming", "Math"],
  approaches: [
    {
      id: "enumerate-rows-dp",
      name: "Enumerate rows + DP",
      tagline: "List every legal row, then chain compatible rows layer by layer.",
      time: "O(n · 12²)",
      space: "O(12)",
      pseudocode: [
        "rows = all (a, b, c) with a != b and b != c",
        "dp[row] = 1 for every row          # one-row grids",
        "repeat n - 1 times:",
        "    nxt = [0] * len(rows)",
        "    for each prev row:",
        "        for each row compatible with prev:",
        "            nxt[row] += dp[prev]",
        "    dp = nxt",
        "return sum(dp) % MOD",
      ],
      code: `def num_of_ways(n):
    MOD = 10**9 + 7
    rows = [(a, b, c) for a in range(3) for b in range(3) for c in range(3)
            if a != b and b != c]
    dp = [1] * len(rows)                    # one row, one way each
    for _ in range(n - 1):
        nxt = [0] * len(rows)
        for j, row in enumerate(rows):
            for i, prev in enumerate(rows):
                if all(prev[k] != row[k] for k in range(3)):
                    nxt[j] = (nxt[j] + dp[i]) % MOD
        dp = nxt
    return sum(dp) % MOD`,
      steps: [
        {
          title: "One row: 3 × 2 × 2 = 12",
          body:
            "Start with a single row of three cells. The leftmost cell can be any of 3 colors; every next cell only has to differ from its left neighbour, so 2 choices each.\n\nThat gives `3 · 2 · 2 = 12` legal rows - small enough to enumerate literally instead of reasoning further.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "legal first rows",
              left: "3 × 2",
              op: "×",
              right: "2",
              result: "12",
            },
            {
              kind: "array",
              label: "one legal row",
              chars: true,
              values: ["R", "Y", "R"],
              caption: "neighbours inside a row must differ",
            },
          ],
        },
        {
          title: "The 12 legal rows",
          body:
            "`rows` collects every triple `(a, b, c)` with `a != b` and `b != c` - exactly the 12 below.\n\nThe top six are two-color rows (first and third cell equal), the bottom six are three-color rows (all distinct). The next two approaches exploit that split.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "rows (12)",
              rows: [
                ["R", "Y", "R"],
                ["R", "G", "R"],
                ["Y", "R", "Y"],
                ["Y", "G", "Y"],
                ["G", "R", "G"],
                ["G", "Y", "G"],
                ["R", "Y", "G"],
                ["R", "G", "Y"],
                ["Y", "R", "G"],
                ["Y", "G", "R"],
                ["G", "R", "Y"],
                ["G", "Y", "R"],
              ],
              caption: "top 6: two-color (aba) · bottom 6: three-color (abc)",
            },
          ],
        },
        {
          title: "dp starts at one per row",
          body:
            "For `n = 1` every legal row is already a complete grid, so `dp` holds a 1 for each of the 12 rows.\n\n`sum(dp) = 12` - the known answer for a single row.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "dp, grouped",
              entries: [
                { key: "two-color rows", value: "6 × 1" },
                { key: "three-color rows", value: "6 × 1" },
              ],
            },
            { kind: "vars", items: [{ name: "sum(dp)", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Stack a second row",
          body:
            "For `n = 2` the loop runs once. A row placed below is legal only if every column differs from the cell directly above - vertical neighbours share an edge too.\n\nSo each candidate row is compared with the previous row column by column.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "stacking a second row",
              rows: [
                ["R", "Y", "R"],
                ["?", "?", "?"],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "each ? must differ from the cell above it",
            },
          ],
        },
        {
          title: "From R Y R: 5 rows fit",
          body:
            "Fix the previous row `R Y R`. Column 0 may not be R, column 1 may not be Y, column 2 may not be R - and the new row must itself have no equal neighbours.\n\nExactly 5 rows survive: 3 two-color and 2 three-color.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "compatible with R Y R",
              rows: [
                ["R", "Y", "R"],
                ["Y", "R", "Y"],
                ["Y", "G", "Y"],
                ["G", "R", "G"],
                ["Y", "R", "G"],
                ["G", "R", "Y"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted" },
              caption: "muted top row = previous · the 5 below are legal successors",
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdictText: "two-color + three-color successors",
            },
          ],
        },
        {
          title: "From R Y G: 4 rows fit",
          body:
            "Now the previous row is `R Y G`. Column 0 avoids R, column 1 avoids Y, column 2 avoids G.\n\nOnly 4 rows survive: 2 two-color and 2 three-color. The count depends only on the row's type - colors are interchangeable.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "compatible with R Y G",
              rows: [
                ["R", "Y", "G"],
                ["Y", "R", "Y"],
                ["Y", "G", "Y"],
                ["Y", "G", "R"],
                ["G", "R", "Y"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted" },
              caption: "muted top row = previous · 2 two-color + 2 three-color below",
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdictText: "two-color + three-color successors",
            },
          ],
        },
        {
          title: "Sum over the previous layer",
          body:
            "Every previous row carries `dp = 1`, so each contributes its number of continuations: the six two-color rows give `6 · 5 = 30`, the six three-color rows give `6 · 4 = 24`.\n\nThose totals are exactly the entries of the new layer, summed.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "×",
              right: "5",
              result: "30",
              verdictText: "grids ending in a two-color row",
            },
            {
              kind: "calc",
              left: "6",
              op: "×",
              right: "4",
              result: "24",
              verdictText: "grids ending in a three-color row",
            },
          ],
        },
        {
          title: "dp = nxt → 30 + 24 = 54",
          body:
            "The new layer replaces the old one, and its 54 grids are `30 + 24` - 30 ending in a two-color row and 24 ending in a three-color row.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "30", op: "+", right: "24", result: "54" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "sum(dp)", value: "54", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 54",
          body:
            "`sum(dp) % MOD = 54` - LeetCode's answer for `n = 2`.\n\nCost: 12 candidate rows × 12 previous rows = 144 checks per layer, so O(n · 12²) time and O(12) space. The next approach replaces those 144 checks with four multiplications.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "54",
              sub: "n = 2 · O(n · 12²) time · O(12) space",
            },
          ],
        },
      ],
    },
    {
      id: "pattern-dp",
      name: "Two row patterns",
      tagline: "All 12 rows collapse into two counters with a fixed 2×2 recurrence.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "aba = abc = 6          # two-color / three-color rows",
        "repeat n - 1 times:",
        "    new_aba = 3 * aba + 2 * abc",
        "    new_abc = 2 * aba + 2 * abc",
        "    aba, abc = new_aba % MOD, new_abc % MOD",
        "return (aba + abc) % MOD",
      ],
      code: `def num_of_ways(n):
    MOD = 10**9 + 7
    aba, abc = 6, 6          # two-color rows, three-color rows
    for _ in range(n - 1):
        aba, abc = (3 * aba + 2 * abc) % MOD, (2 * aba + 2 * abc) % MOD
    return (aba + abc) % MOD`,
      steps: [
        {
          title: "Two row types, 6 each",
          body:
            "Look again at the 12 legal rows. Every one is either two-color, `A B A` (first and third cell equal), or three-color, `A B C` (all distinct).\n\nTwo-color: 3 choices for A, then 2 for B → 6. Three-color: 3 · 2 · 1 → 6. Renaming colors maps any row of a type onto any other, so one counter per type is enough.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "two-color (aba)", chars: true, values: ["R", "Y", "R"] },
            { kind: "array", label: "three-color (abc)", chars: true, values: ["R", "Y", "G"] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "aba", value: "6", state: "new" },
                { key: "abc", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "How many rows may follow",
          body:
            "Sorted by type, the compatibility counts are: a two-color row is followed by 5 rows - 3 two-color and 2 three-color. A three-color row is followed by 4 - 2 of each.\n\nSo one layer is `new_aba = 3·aba + 2·abc` and `new_abc = 2·aba + 2·abc`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "successors by type",
              rows: [
                ["prev \\ next", "aba", "abc"],
                ["aba", "3", "2"],
                ["abc", "2", "2"],
              ],
              caption: "each cell counts legal rows of the next type",
            },
          ],
        },
        {
          title: "new_aba: 3 × 6 = 18",
          body:
            "Run one round for `n = 2`. The first term counts the two-color successors of the 6 two-color rows: `3 × 6 = 18`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "6",
              result: "18",
              verdictText: "aba successors of aba rows",
            },
            {
              kind: "vars",
              items: [
                { name: "aba", value: "6" },
                { name: "abc", value: "6" },
              ],
            },
          ],
        },
        {
          title: "new_aba: 2 × 6 = 12",
          body:
            "The second term counts the two-color successors of the 6 three-color rows: `2 × 6 = 12`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "6",
              result: "12",
              verdictText: "aba successors of abc rows",
            },
          ],
        },
        {
          title: "new_aba = 18 + 12 = 30",
          body: "Add both contributions: layer 2 has 30 two-color rows.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "18", op: "+", right: "12", result: "30" },
            { kind: "vars", items: [{ name: "new_aba", value: "30", state: "found" }] },
          ],
        },
        {
          title: "new_abc: 12 + 12",
          body:
            "Same for the three-color counter. Two-color rows contribute `2 × 6 = 12` and three-color rows another `2 × 6 = 12`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "6",
              result: "12",
              verdictText: "from aba rows",
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "6",
              result: "12",
              verdictText: "from abc rows",
            },
          ],
        },
        {
          title: "aba, abc = 30, 24",
          body:
            "`new_abc = 12 + 12 = 24`. One tuple assignment updates both counters at once: `aba, abc = 30, 24`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "12", op: "+", right: "12", result: "24" },
            {
              kind: "vars",
              items: [
                { name: "aba", value: "30", state: "found" },
                { name: "abc", value: "24", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 30 + 24 = 54",
          body:
            "The layer total is `aba + abc = 30 + 24 = 54` - the same 54 that approach 1 found, now with four multiplications instead of 144 comparisons.\n\nEach extra row repeats that constant work, so O(n) time and O(1) space.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "30", op: "+", right: "24", result: "54", verdict: "match" },
            {
              kind: "answer",
              label: "return",
              value: "54",
              sub: "n = 2 · O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "matrix-power",
      name: "Matrix exponentiation",
      tagline: "Read the recurrence as a matrix and square it to skip most layers.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "T = [[3, 2], [2, 2]]        # [aba, abc] · T = [aba', abc']",
        "R = [[1, 0], [0, 1]]        # identity",
        "K = n - 1",
        "while K:",
        "    if K & 1:",
        "        R = R · T",
        "    T = T · T",
        "    K >>= 1",
        "return sum([6·R[0][0] + 6·R[1][0], 6·R[0][1] + 6·R[1][1]])",
      ],
      code: `def num_of_ways(n):
    MOD = 10**9 + 7
    def mul(A, B):
        return [[(A[i][0] * B[0][j] + A[i][1] * B[1][j]) % MOD
                 for j in range(2)] for i in range(2)]
    R = [[1, 0], [0, 1]]
    T = [[3, 2], [2, 2]]
    K = n - 1
    while K:
        if K & 1:
            R = mul(R, T)
        T = mul(T, T)
        K >>= 1
    ways = [6 * R[0][0] + 6 * R[1][0], 6 * R[0][1] + 6 * R[1][1]]
    return sum(ways) % MOD`,
      steps: [
        {
          title: "Repeat the recurrence with a matrix",
          body:
            "One layer maps the pair `[aba, abc]` to `[aba, abc] · T` with `T = [[3, 2], [2, 2]]`: the first new entry is `aba·3 + abc·2`, the second `aba·2 + abc·2`.\n\nApplying that `n - 1` times is `[6, 6] · Tⁿ⁻¹`. A matrix power can be computed by repeated squaring, so only O(log n) layers are needed.",
          pseudoLine: 1,
          codeLine: 7,
          note: {
            kind: "notice",
            title: "Why trace n = 4",
            text:
              "n = 2 uses exponent 1 and never squares. With n = 4, K = 3 = 11₂, so both the multiply and the square branches run. The example n = 2 gives 54 (approach 2); n = 4 gives 1122.",
          },
          visual: [
            { kind: "matrix", label: "T", rows: [[3, 2], [2, 2]] },
            {
              kind: "vars",
              items: [
                { name: "aba", value: "6" },
                { name: "abc", value: "6" },
                { name: "n", value: "4" },
              ],
            },
          ],
        },
        {
          title: "K = n − 1 = 3",
          body:
            "We need `T³`. `K = 4 - 1 = 3 = 11₂`: the bits of K say which powers of T to multiply together. `R` accumulates the product and starts as the identity.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "K = 3 = 11₂, lowest bit first",
              values: [1, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2"],
              pointers: [{ name: "bit", index: 0 }],
            },
            { kind: "vars", items: [{ name: "K", value: "3" }] },
          ],
        },
        {
          title: "3 & 1 = 1 → bit set",
          body:
            "Read the lowest bit first: `3 & 1 = 1`. So `T¹` belongs to `T³` and the multiply branch runs.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "K = 3 = 11₂, lowest bit first",
              values: [1, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2"],
              states: { 0: "compare" },
              pointers: [{ name: "bit", index: 0 }],
            },
            { kind: "calc", left: "3", op: "&", right: "1", result: "1", verdict: "match", verdictText: "bit set → multiply" },
          ],
        },
        {
          title: "R = I · T = T",
          body:
            "Multiplying by the identity leaves `T` unchanged: entry (0,0) is `1·3 + 0·2 = 3`, and the other entries follow the same row-by-column rule.\n\n`R` now holds `T¹`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1·3", op: "+", right: "0·2", result: "3" },
            { kind: "matrix", label: "R", rows: [[3, 2], [2, 2]], caption: "R = T¹" },
          ],
        },
        {
          title: "Square: T² = [[13, 10], [10, 8]]",
          body:
            "Prepare the next power: `T = T·T`. Entry (0,0) is `3·3 + 2·2 = 13`; the rest follow: (0,1) = `3·2 + 2·2 = 10`, (1,0) = `2·3 + 2·2 = 10`, (1,1) = `2·2 + 2·2 = 8`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3·3", op: "+", right: "2·2", result: "13" },
            { kind: "matrix", label: "T", rows: [[13, 10], [10, 8]], caption: "now the T² power" },
          ],
        },
        {
          title: "Shift: 3 >> 1 = 1",
          body:
            "Drop the consumed bit: `K = 3 >> 1 = 1`. The bit that was at position 1 is now the lowest one.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "K = 3 = 11₂, lowest bit first",
              values: [1, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2"],
              states: { 0: "muted" },
              pointers: [{ name: "bit", index: 1 }],
            },
            { kind: "calc", left: "3", op: ">>", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "K", value: "1" }, { name: "R", value: "T¹" }] },
          ],
        },
        {
          title: "1 & 1 = 1 → multiply again",
          body: "The new lowest bit is 1, so `T²` also belongs to the product: `R = T¹ · T² = T³`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "K = 3 = 11₂, lowest bit first",
              values: [1, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2"],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "bit", index: 1 }],
            },
            { kind: "calc", left: "1", op: "&", right: "1", result: "1", verdict: "match", verdictText: "bit set → multiply" },
          ],
        },
        {
          title: "R = T · T² = T³",
          body:
            "Multiply: entry (0,0) is `3·13 + 2·10 = 59`, and the full product is `[[59, 46], [46, 36]]`.\n\n`R` now holds `T³`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "3·13", op: "+", right: "2·10", result: "59" },
            { kind: "matrix", label: "R", rows: [[59, 46], [46, 36]], caption: "R = T³" },
          ],
        },
        {
          title: "Square again: T⁴",
          body:
            "`T = T²·T²`: entry (0,0) is `13·13 + 10·10 = 269`, giving `[[269, 210], [210, 164]]`.\n\nThis square is wasted when K is already 1 - the loop squares before shifting, exactly as written.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "13·13", op: "+", right: "10·10", result: "269" },
            { kind: "matrix", label: "T", rows: [[269, 210], [210, 164]], caption: "now the T⁴ power" },
          ],
        },
        {
          title: "Shift: 1 >> 1 = 0 → stop",
          body: "`K = 1 >> 1 = 0`, so the while loop ends. Two bits processed, and `R` holds `T³`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "K = 3 = 11₂, lowest bit first",
              values: [1, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2"],
              states: { 0: "muted", 1: "muted" },
              pointers: [{ name: "bit", index: 1 }],
            },
            { kind: "calc", left: "1", op: ">>", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "K", value: "0" }] },
          ],
        },
        {
          title: "Answer vector: [6, 6] · T³",
          body:
            "Start from `[aba, abc] = [6, 6]` and multiply by `R = T³`: first entry `6·59 + 6·46 = 630`, second `6·46 + 6·36 = 492`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "6·59", op: "+", right: "6·46", result: "630" },
            { kind: "calc", left: "6·46", op: "+", right: "6·36", result: "492" },
          ],
        },
        {
          title: "Sum → 1122",
          body:
            "`sum([630, 492]) = 1122`, the known answer for `n = 4`.\n\nEach loop pass does a constant amount of 2×2 matrix work and halves K, so O(log n) time and O(1) space.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "630", op: "+", right: "492", result: "1122", verdict: "match" },
            {
              kind: "answer",
              label: "return",
              value: "1122",
              sub: "n = 4 · O(log n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
