import type { Lesson } from "../../lib/types";

export const optimalDivision: Lesson = {
  question: 553,
  statement:
    "Given an array `nums` of positive integers, build the expression `nums[0]/nums[1]/.../nums[n-1]` and insert parentheses anywhere to maximize its value. Return the maximizing expression as a string, without redundant parentheses.",
  example: {
    input: "nums = [1000, 100, 10, 2]",
    output: '"1000/(100/10/2)"',
    explanation: "1000/(100/10/2) = 1000·10·2/100 = 200, larger than every other parenthesization.",
  },
  tags: ["Array", "Math", "Dynamic Programming"],
  approaches: [
    {
      id: "all-shapes",
      name: "Try every parenthesization",
      tagline: "Recursively split the array at every point, evaluate every shape exactly, keep the largest.",
      time: "O(Catalan(n−1) · n)",
      space: "O(n)",
      pseudocode: [
        "shapes(i, j):                      # every parenthesization of nums[i:j]",
        "    if j - i == 1:",
        "        yield str(nums[i]), value(nums[i])",
        "    for k in i+1 .. j-1:            # split point",
        "        for left in shapes(i, k):",
        "            for right in shapes(k, j):",
        '                if right contains "/": wrap it in ( )',
        '                yield left + "/" + right, value(left) / value(right)',
        "best = shape with the largest value",
        "return best.expression",
      ],
      code: `from fractions import Fraction

def optimal_division(nums):
    def shapes(i, j):
        if j - i == 1:
            yield str(nums[i]), Fraction(nums[i])
            return
        for k in range(i + 1, j):
            for left, lv in shapes(i, k):
                for right, rv in shapes(k, j):
                    if "/" in right:
                        right = f"({right})"
                    yield f"{left}/{right}", lv / rv
    expr, _ = max(shapes(0, len(nums)), key=lambda pair: pair[1])
    return expr`,
      steps: [
        {
          title: "5 ways to parenthesize",
          body:
            "Every expression is a binary tree over `1000/100/10/2`: pick a split point `k`, parenthesize the left part and the right part, then divide them.\n\nWith 4 numbers the number of shapes is the Catalan number `C(3) = 5`. The recursion below evaluates all of them exactly - as fractions, so nothing is lost to rounding.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1000, 100, 10, 2] },
            {
              kind: "vars",
              items: [
                { name: "numbers", value: "4" },
                { name: "shapes", value: "5 = C(3)" },
              ],
            },
          ],
        },
        {
          title: "Shape 1: 1000/100/10/2",
          body:
            "Split after 1, then after 2, then after 3 - the plain left-to-right chain `((1000/100)/10)/2`.\n\nEvaluate inside out: `1000/100 = 10`, `10/10 = 1`, `1/2 = 0.5`. Equivalently `1000/(100·10·2) = 0.5` - the smallest shape. Best so far: 0.5.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1000, 100, 10, 2],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "1000", op: "/", right: "100", result: "10" },
            { kind: "calc", left: "10", op: "/", right: "10", result: "1" },
            { kind: "calc", left: "1", op: "/", right: "2", result: "0.5" },
            { kind: "vars", items: [{ name: "best", value: "0.5" }] },
          ],
        },
        {
          title: "Shape 2: 1000/(100/10)/2",
          body:
            "Split after 1000, but parenthesize the rest first: `100/10 = 10`, so `1000/10 = 100`, then `100/2 = 50`.\n\nDividing by 10 instead of multiplying by it made the value 100× bigger. New best: 50.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1000, 100, 10, 2],
              states: { 0: "visited", 1: "active", 2: "active", 3: "visited" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "100", op: "/", right: "10", result: "10" },
            { kind: "calc", left: "1000", op: "/", right: "10", result: "100" },
            { kind: "calc", left: "100", op: "/", right: "2", result: "50" },
            { kind: "vars", items: [{ name: "best", value: "50", state: "found" }] },
          ],
        },
        {
          title: "Shape 3: 1000/100/(10/2)",
          body:
            "Split in the middle - both halves are divisions: `1000/100 = 10` and `10/2 = 5`, then `10/5 = 2`.\n\nThe denominator 5 is larger than before, so the value shrinks. Best stays 50.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1000, 100, 10, 2],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              connectors: [
                { from: 0, to: 1, label: "1000/100", tone: "amber" },
                { from: 2, to: 3, label: "10/2", tone: "mint" },
              ],
            },
            { kind: "calc", left: "1000", op: "/", right: "100", result: "10" },
            { kind: "calc", left: "10", op: "/", right: "2", result: "5" },
            { kind: "calc", left: "10", op: "/", right: "5", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "50" }] },
          ],
        },
        {
          title: "Shape 4: 1000/(100/(10/2))",
          body:
            "Split after 1000 and again after 100: `10/2 = 5`, `100/5 = 20`, `1000/20 = 50`.\n\nIt ties the best but does not beat it - dividing by 20 is worse than dividing by 10.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1000, 100, 10, 2],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "10", op: "/", right: "2", result: "5" },
            { kind: "calc", left: "100", op: "/", right: "5", result: "20" },
            { kind: "calc", left: "1000", op: "/", right: "20", result: "50" },
            { kind: "vars", items: [{ name: "best", value: "50" }] },
          ],
        },
        {
          title: "Shape 5: 1000/(100/10/2)",
          body:
            "Nest everything after the first number: `100/10 = 10`, `10/2 = 5`, and `1000/5 = 200`.\n\nDividing by the smallest denominator (5) gives the largest value. New best: 200.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1000, 100, 10, 2],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "100", op: "/", right: "10", result: "10" },
            { kind: "calc", left: "10", op: "/", right: "2", result: "5" },
            { kind: "calc", left: "1000", op: "/", right: "5", result: "200", verdict: "match", verdictText: "the maximum" },
            { kind: "vars", items: [{ name: "best", value: "200", state: "found" }] },
          ],
        },
        {
          title: "Best = 200 → drop redundant parentheses",
          body:
            "The five values are 0.5, 50, 2, 50 and 200: the winner is `1000/((100/10)/2)`.\n\nBut `(100/10)/2` and `100/10/2` are the same expression - division is left-associative - so the inner pair is redundant and the required output is `1000/(100/10/2)`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "shapes → value",
              entries: [
                { key: "1000/100/10/2", value: "0.5" },
                { key: "1000/(100/10)/2", value: "50" },
                { key: "1000/100/(10/2)", value: "2" },
                { key: "1000/(100/(10/2))", value: "50" },
                { key: "1000/(100/10/2)", value: "200", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"1000/(100/10/2)"', sub: "value 200" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP (max and min)",
      tagline: "For every subarray keep the largest and smallest value it can produce, then combine intervals at every split.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "dp = {}              # (i, j) -> (max val, max expr, min val, min expr)",
        "for i in 0..n-1:",
        "    dp[(i, i+1)] = (nums[i], str(nums[i])) twice",
        "for length in 2..n:",
        "    for i in 0..n-length:",
        "        j = i + length",
        "        for k in i+1 .. j-1:",
        "            left, right = dp[(i, k)], dp[(k, j)]",
        "            max candidate = left.max / right.min",
        "            min candidate = left.min / right.max",
        "        dp[(i, j)] = best of the candidates",
        "return dp[(0, n)].max_expr",
      ],
      code: `def optimal_division(nums):
    def wrap(e):
        return f"({e})" if "/" in e else e

    dp = {}   # (i, j) -> (max_val, max_expr, min_val, min_expr)
    for i, x in enumerate(nums):
        dp[(i, i + 1)] = (x, str(x), x, str(x))
    for length in range(2, len(nums) + 1):
        for i in range(len(nums) - length + 1):
            j = i + length
            hi, lo = (float("-inf"), ""), (float("inf"), "")
            for k in range(i + 1, j):
                lhi_v, lhi_e, llo_v, llo_e = dp[(i, k)]
                rhi_v, rhi_e, rlo_v, rlo_e = dp[(k, j)]
                hi = max(hi, (lhi_v / rlo_v, f"{lhi_e}/{wrap(rlo_e)}"))
                lo = min(lo, (llo_v / rhi_v, f"{llo_e}/{wrap(rhi_e)}"))
            dp[(i, j)] = hi + lo
    return dp[(0, len(nums))][1]`,
      steps: [
        {
          title: "Intervals of length 1",
          body:
            "`dp[(i, j)]` summarizes every parenthesization of `nums[i:j]` with just two extremes: the largest and the smallest value, each with the expression that reaches it.\n\nWhy both? A bigger interval may **divide** by this one - to maximize `A / B` you want `A` big and `B` small, so both extremes get used. A single number is its own max and min.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp (max / min)",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "·", "1000", "", "", ""],
                ["1", "", "·", "100", "", ""],
                ["2", "", "", "·", "10", ""],
                ["3", "", "", "", "·", "2"],
              ],
              states: { "1,2": "active", "2,3": "active", "3,4": "active", "4,5": "active" },
              caption: "diagonal first: every one-number interval",
            },
            { kind: "vars", items: [{ name: "pairs", value: "max and min" }] },
          ],
        },
        {
          title: "Length 2: 10, 10 and 5",
          body:
            "Each two-number interval has exactly one split, so max = min = the plain division: `1000/100 = 10`, `100/10 = 10`, `10/2 = 5`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp (max / min)",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "·", "1000", "10", "", ""],
                ["1", "", "·", "100", "10", ""],
                ["2", "", "", "·", "10", "5"],
                ["3", "", "", "", "·", "2"],
              ],
              states: { "1,3": "active", "2,4": "active", "3,5": "active" },
            },
            { kind: "calc", left: "1000", op: "/", right: "100", result: "10" },
            { kind: "calc", left: "100", op: "/", right: "10", result: "10" },
            { kind: "calc", left: "10", op: "/", right: "2", result: "5" },
          ],
        },
        {
          title: "nums[0:3]: two splits",
          body:
            "For `[0,3)` (1000, 100, 10) try both split points. `k = 1`: `1000 / (100/10) = 1000/10 = 100`. `k = 2`: `(1000/100) / 10 = 10/10 = 1`.\n\nSo the interval keeps max = 100 (`1000/(100/10)`) and min = 1 (`1000/100/10`).",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp (max / min)",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "·", "1000", "10", "100 / 1", ""],
                ["1", "", "·", "100", "10", ""],
                ["2", "", "", "·", "10", "5"],
                ["3", "", "", "", "·", "2"],
              ],
              states: { "1,4": "active", "1,2": "compare", "2,4": "compare", "1,3": "compare", "3,4": "compare" },
            },
            { kind: "calc", left: "1000", op: "/", right: "10", result: "100", verdict: "match", verdictText: "new max" },
            { kind: "calc", left: "10", op: "/", right: "10", result: "1", verdict: "too-small", verdictText: "also kept: the min" },
          ],
        },
        {
          title: "nums[1:4]: 20 over 5",
          body:
            "For `[1,4)` (100, 10, 2): `k = 2` gives `100 / (10/2) = 100/5 = 20`; `k = 3` gives `(100/10) / 2 = 10/2 = 5`.\n\nmax = 20 (`100/(10/2)`), min = 5 (`100/10/2`).",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp (max / min)",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "·", "1000", "10", "100 / 1", ""],
                ["1", "", "·", "100", "10", ""],
                ["2", "", "", "·", "10", "20 / 5"],
                ["3", "", "", "", "·", "2"],
              ],
              states: { "2,5": "active", "2,3": "compare", "3,5": "compare", "2,4": "compare", "4,5": "compare" },
            },
            { kind: "calc", left: "100", op: "/", right: "5", result: "20", verdict: "match", verdictText: "new max" },
            { kind: "calc", left: "10", op: "/", right: "2", result: "5", verdict: "too-small", verdictText: "new min" },
          ],
        },
        {
          title: "nums[0:4]: divide by the smallest",
          body:
            "Three splits, and for the max we divide `left.max` by `right.min`: `k = 1` → `1000/5 = 200`; `k = 2` → `10/5 = 2`; `k = 3` → `100/2 = 50`.\n\nThe winner is `k = 1`: `1000/(100/10/2) = 200`. (For the min we divide by `right.max`: `1000/20 = 50`, `10/5 = 2`, `1/2 = 0.5`.)",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp (max / min)",
              rows: [
                ["i \\ j", "0", "1", "2", "3", "4"],
                ["0", "·", "1000", "10", "100 / 1", "200 / 0.5"],
                ["1", "", "·", "100", "10", ""],
                ["2", "", "", "·", "10", "20 / 5"],
                ["3", "", "", "", "·", "2"],
              ],
              states: { "1,5": "active", "1,2": "compare", "2,5": "compare", "1,3": "compare", "3,5": "compare", "1,4": "compare", "4,5": "compare" },
            },
            { kind: "calc", left: "1000", op: "/", right: "5", result: "200", verdict: "match", verdictText: "overall max" },
            { kind: "calc", left: "10", op: "/", right: "5", result: "2" },
            { kind: "calc", left: "100", op: "/", right: "2", result: "50" },
          ],
        },
        {
          title: "Return 1000/(100/10/2)",
          body:
            "The top interval's max expression is the answer: `1000/(100/10/2)`, value 200. Filling the triangular table took O(n³) time (O(n²) intervals, O(n) splits each) and O(n²) space.\n\nThe last approach shows that most of that table is overkill for this problem.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: '"1000/(100/10/2)"', sub: "max value 200" }],
        },
      ],
    },
    {
      id: "observation",
      name: "Only the second number must stay divided",
      tagline: "1000 is always multiplied and 100 is always divided, so flip everything else into the numerator.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "# only 100 must stay in a denominator",
        "if len(nums) == 1: return str(nums[0])",
        'if len(nums) == 2: return nums[0] + "/" + nums[1]',
        'rest = "/".join(nums[1:])',
        'return nums[0] + "/(" + rest + ")"',
      ],
      code: `def optimal_division(nums):
    if len(nums) == 1:
        return str(nums[0])
    if len(nums) == 2:
        return f"{nums[0]}/{nums[1]}"
    rest = "/".join(map(str, nums[1:]))
    return f"{nums[0]}/({rest})"`,
      steps: [
        {
          title: "Every number is × or ÷",
          body:
            "Any parenthesization is a binary tree of divisions, so its value is `1000^e0 · 100^e1 · 10^e2 · 2^e3` with each exponent +1 (numerator) or −1 (denominator).\n\n`1000` is the leftmost leaf, so it is always multiplied. `100` sits right after it: the lowest node joining them divides a subtree containing 1000 by one containing 100, so `100` is always divided. The other two can be either.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1000, 100, 10, 2],
              states: { 0: "found", 1: "compare" },
            },
            {
              kind: "hash",
              label: "exponent",
              entries: [
                { key: "1000", value: "× always", state: "found" },
                { key: "100", value: "÷ always", state: "found" },
                { key: "10", value: "× or ÷" },
                { key: "2", value: "× or ÷" },
              ],
            },
          ],
        },
        {
          title: "Plain chain: 0.5",
          body:
            "Left to right, division is left-associative: `1000/100/10/2 = ((1000/100)/10)/2 = 1000/(100·10·2)`. Both flippable numbers ended up in the denominator.\n\n`100·10 = 1000`, `1000·2 = 2000`, `1000/2000 = 0.5` - the worst case.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1000, 100, 10, 2],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "100", op: "·", right: "10", result: "1000" },
            { kind: "calc", left: "1000", op: "·", right: "2", result: "2000" },
            { kind: "calc", left: "1000", op: "/", right: "2000", result: "0.5" },
          ],
        },
        {
          title: "Flip 10: 1000/(100/10) = 100",
          body:
            "Put `100/10` inside a denominator: dividing by 10 multiplies by 10. `100/10 = 10`, then `1000/10 = 100`.\n\nOne number moved and the value jumped from 0.5 to 100.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1000, 100, 10, 2],
              states: { 0: "visited", 1: "active", 2: "active", 3: "muted" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "100", op: "/", right: "10", result: "10" },
            { kind: "calc", left: "1000", op: "/", right: "10", result: "100" },
          ],
        },
        {
          title: "Flip 2 too: 1000/5 = 200",
          body:
            "Add 2 to the same denominator: `100/10/2 = 10/2 = 5`, and `1000/5 = 200`.\n\nEvery number after 100 is now multiplied: `1000·10·2/100 = 200`. Since each exponent is at most +1 except 100's −1, this is the theoretical maximum.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1000, 100, 10, 2],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "100", op: "/", right: "10", result: "10" },
            { kind: "calc", left: "10", op: "/", right: "2", result: "5" },
            { kind: "calc", left: "1000", op: "/", right: "5", result: "200", verdict: "match", verdictText: "the maximum" },
          ],
        },
        {
          title: "Format: 1000/(100/10/2)",
          body:
            'The code never evaluates anything - it formats. `n = 4 > 2`, so it joins `nums[1:]` with slashes into `rest = "100/10/2"` and returns `nums[0] + "/(" + rest + ")"`.\n\nExactly one pair of parentheses, exactly where it flips the numbers.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nums[0]", value: "1000" },
                { name: "rest", value: '"100/10/2"' },
                { name: "result", value: '"1000/(100/10/2)"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Edge cases: n = 1 and n = 2",
          body:
            "One number: nothing to divide, return `str(nums[0])`. Two numbers: no parenthesis can change `a/b`, so return `a/b` plainly.\n\nFrom three numbers on, the one-line pattern always applies.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "input → output",
              entries: [
                { key: "[1000]", value: '"1000"' },
                { key: "[1000, 100]", value: '"1000/100"' },
                { key: "[1000, 100, 10, 2]", value: '"1000/(100/10/2)"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the expression",
          body:
            "One pass over the numbers to format them gives `1000/(100/10/2)` - O(n) time and O(n) for the result string. The exponent argument proves no other shape can beat 200.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: '"1000/(100/10/2)"', sub: "= 200 · O(n)" }],
        },
      ],
    },
  ],
};
