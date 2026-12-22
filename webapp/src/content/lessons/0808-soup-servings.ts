import type { Lesson } from "../../lib/types";

export const soupServings: Lesson = {
  question: 808,
  statement:
    "You have two soups, A and B, each starting with `n` ml. In one serving you pour exactly 100 ml, chosen uniformly among four options: (100, 0), (75, 25), (50, 50) or (25, 75) ml of A and B. You stop as soon as one soup runs out. Return the probability that A is emptied first plus half the probability that A and B are emptied at the same time.",
  example: {
    input: "n = 50",
    output: "0.62500",
    explanation:
      "50 ml is 2 servings of 25 ml. From (2, 2) the four branches give 1.0, 1.0, 0.5 and 0.0, so 0.25 × 2.5 = 0.625.",
  },
  tags: ["Math", "Dynamic Programming", "Probability and Statistics"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Follow every possible serving sequence and average the four outcomes at each step.",
      time: "O(4ⁿ)",
      space: "O(n) stack",
      pseudocode: [
        "units = ceil(n / 25)",
        "return serve(units, units)",
        "define serve(a, b):",
        "    if a <= 0 and b <= 0: return 0.5",
        "    if a <= 0: return 1.0",
        "    if b <= 0: return 0.0",
        "    return 0.25 * (serve(a - 4, b) +",
        "                   serve(a - 3, b - 1) +",
        "                   serve(a - 2, b - 2) +",
        "                   serve(a - 1, b - 3))",
      ],
      code: `def soup_servings(n):
    units = (n + 24) // 25
    return serve(units, units)

def serve(a, b):
    if a <= 0 and b <= 0:
        return 0.5
    if a <= 0:
        return 1.0
    if b <= 0:
        return 0.0
    return 0.25 * (serve(a - 4, b) +
                  serve(a - 3, b - 1) +
                  serve(a - 2, b - 2) +
                  serve(a - 1, b - 3))`,
      steps: [
        {
          title: "50 ml = 2 servings of 25",
          body:
            "Every serving size is a multiple of 25 ml, so measure the soups in 25 ml units: `(50 + 24) // 25 = 2`, i.e. ceil(50 / 25) = 2 units each.\n\nThe four possible servings become (4, 0), (3, 1), (2, 2) and (1, 3) units - always 4 units poured in total.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "units", left: "50", op: "÷", right: "25", result: "2" },
            {
              kind: "hash",
              label: "one serving in units",
              entries: [
                { key: "100 ml A, 0 ml B", value: "→ (4, 0)" },
                { key: "75 ml A, 25 ml B", value: "→ (3, 1)" },
                { key: "50 ml A, 50 ml B", value: "→ (2, 2)" },
                { key: "25 ml A, 75 ml B", value: "→ (1, 3)" },
              ],
            },
          ],
        },
        {
          title: "serve(2, 2): four futures",
          body:
            "Both soups still hold 2 units, so no base case applies yet. Each of the four servings is chosen with probability 1/4, and the answer is the average of the four recursive results.\n\nThe recursion tree has 4 branches per level - that is where the exponential cost comes from.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "serve(2, 2)", args: "a = 2, b = 2", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "branches", value: "4" },
                { name: "weight each", value: "0.25" },
              ],
            },
          ],
        },
        {
          title: "Branch 1: serve(−2, 2) → 1.0",
          body:
            "First branch: subtract 4 from A: 2 − 4 = −2, so the call is serve(−2, 2). A is now empty while B still has 2.\n\nThe first check needs both soups empty - false. The second check asks only about A - true, so it returns 1.0: A emptied first.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "a", left: "2", op: "−", right: "4", result: "−2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "serve(−2, 2)", args: "a ≤ 0 · b = 2", state: "returning" },
                { name: "serve(2, 2)", args: "waiting for branch 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "−2" },
                { name: "b", value: "2" },
                { name: "result", value: "1.0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Branch 2: serve(−1, 1) → 1.0",
          body:
            "Second branch: 2 − 3 = −1 for A and 2 − 1 = 1 for B, so the call is serve(−1, 1). A is empty again, B is not.\n\nSame reasoning as branch 1: return 1.0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "a", left: "2", op: "−", right: "3", result: "−1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "serve(−1, 1)", args: "a ≤ 0 · b = 1", state: "returning" },
                { name: "serve(2, 2)", args: "waiting for branch 2", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: "1" },
                { name: "result", value: "1.0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Branch 3: serve(0, 0) → 0.5",
          body:
            "Third branch: both soups drop by 2: 2 − 2 = 0. The call is serve(0, 0) - both empty at exactly the same moment.\n\nA tie gives half credit, because the answer counts half of the both-empty probability: return 0.5.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "a and b", left: "2", op: "−", right: "2", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "serve(0, 0)", args: "a ≤ 0 and b ≤ 0", state: "returning" },
                { name: "serve(2, 2)", args: "waiting for branch 3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "0.5", state: "found" }] },
          ],
        },
        {
          title: "Branch 4: serve(1, −1) → 0.0",
          body:
            "Fourth branch: 2 − 1 = 1 for A and 2 − 3 = −1 for B, so the call is serve(1, −1). Here B is the empty one while A still has 1.\n\nA is not empty, so the last check fires: B emptied first, return 0.0.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "b", left: "2", op: "−", right: "3", result: "−1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "serve(1, −1)", args: "b ≤ 0 · a = 1", state: "returning" },
                { name: "serve(2, 2)", args: "waiting for branch 4", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "0.0", state: "found" }] },
          ],
        },
        {
          title: "Add the branches: 2.5",
          body:
            "The four results are 1.0, 1.0, 0.5 and 0.0. Their sum is 2.5 - the unweighted total before dividing by 4.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              label: "branch results",
              items: [
                { name: "serve(−2, 2)", value: "1.0" },
                { name: "serve(−1, 1)", value: "1.0" },
                { name: "serve(0, 0)", value: "0.5" },
                { name: "serve(1, −1)", value: "0.0" },
                { name: "sum", value: "2.5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Weight by 1/4: 0.625",
          body:
            "Each branch happens with probability 0.25, so 0.25 × 2.5 = 0.625 is the probability for n = 50.\n\nThe recursion is correct but wasteful: it recomputes the same (a, b) states again and again.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "0.25",
              op: "×",
              right: "2.5",
              result: "0.625",
              verdict: "match",
              verdictText: "n = 50",
            },
            { kind: "answer", label: "return", value: "0.625", sub: "0.25 × (1.0 + 1.0 + 0.5 + 0.0)" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Same recurrence, but every (a, b) result is stored - a repeated state costs one lookup.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "units = ceil(n / 25)",
        "memo = {}",
        "define serve(a, b):",
        "    base cases: both empty → 0.5, A empty → 1.0, B empty → 0.0",
        "    if (a, b) in memo: return memo[(a, b)]",
        "    result = 0.25 * (serve(a - 4, b) +",
        "                     serve(a - 3, b - 1) +",
        "                     serve(a - 2, b - 2) +",
        "                     serve(a - 1, b - 3))",
        "    memo[(a, b)] = result",
        "    return result",
        "return serve(units, units)",
      ],
      code: `def soup_servings(n):
    units = (n + 24) // 25
    memo = {}

    def serve(a, b):
        if a <= 0 and b <= 0:
            return 0.5
        if a <= 0:
            return 1.0
        if b <= 0:
            return 0.0
        if (a, b) in memo:
            return memo[(a, b)]
        memo[(a, b)] = 0.25 * (serve(a - 4, b) +
                              serve(a - 3, b - 1) +
                              serve(a - 2, b - 2) +
                              serve(a - 1, b - 3))
        return memo[(a, b)]

    return serve(units, units)`,
      steps: [
        {
          title: "Same 2 units, plus a table",
          body:
            "The conversion is unchanged: n = 50 → 2 units of 25 ml.\n\nThe only new ingredient is `memo`, a dictionary that will remember the result of every (a, b) state.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "units", left: "50", op: "÷", right: "25", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "50" },
                { name: "units", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Create the memo table",
          body:
            "At the start nothing has been computed, so the table is empty. Every non-base state will be inserted after its value is known.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "hash", label: "memo", entries: [], emptyHint: "empty" }],
        },
        {
          title: "serve(2, 2): lookup first",
          body:
            "Before doing any work, ask the table: has (2, 2) been solved already? It has not, so this is a miss and the function must expand the recurrence.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "serve(2, 2)", args: "a = 2, b = 2", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no (2, 2) yet" },
            { kind: "vars", items: [{ name: "lookup", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "Miss → expand four calls",
          body:
            "On a miss the same four recursive calls are made: (2−4, 2), (2−3, 2−1), (2−2, 2−2) and (2−1, 2−3).\n\nTheir values will be averaged and the average stored under the key (2, 2).",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              label: "children of (2, 2)",
              items: [
                { name: "serve(a − 4, b)", value: "(−2, 2)" },
                { name: "serve(a − 3, b − 1)", value: "(−1, 1)" },
                { name: "serve(a − 2, b − 2)", value: "(0, 0)" },
                { name: "serve(a − 1, b − 3)", value: "(1, −1)" },
              ],
            },
          ],
        },
        {
          title: "Base cases return: 1.0, 1.0, 0.5, 0.0",
          body:
            "All four children are base cases, exactly as in the previous approach: A empty twice (1.0, 1.0), both empty (0.5), B empty (0.0).\n\nBase cases return immediately and are not stored - only states that need real work are worth caching.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              label: "children",
              items: [
                { name: "(−2, 2)", value: "1.0" },
                { name: "(−1, 1)", value: "1.0" },
                { name: "(0, 0)", value: "0.5" },
                { name: "(1, −1)", value: "0.0" },
              ],
            },
          ],
        },
        {
          title: "Weighted result: 0.625",
          body:
            "The average is 0.25 × (1.0 + 1.0 + 0.5 + 0.0) = 0.625. This is the value of state (2, 2).",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "0.25",
              op: "×",
              right: "2.5",
              result: "0.625",
              verdict: "match",
              verdictText: "result for (2, 2)",
            },
          ],
        },
        {
          title: "Store memo[(2, 2)] = 0.625",
          body:
            "Before returning, the result is written into the table. From now on any call to serve(2, 2) is answered instantly.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(2, 2)", value: "0.625", state: "new" }] },
          ],
        },
        {
          title: "Later requests are one lookup",
          body:
            "At n = 50 the tree is small and (2, 2) happens to be requested only once - but as n grows, the same (a, b) is reached from many different branches. Each repeat now costs one dictionary lookup instead of a whole subtree.\n\nThat changes the work from exponential in the number of levels to O(n²) distinct states.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(2, 2)", value: "0.625", state: "found" }] },
            { kind: "answer", label: "return", value: "0.625", sub: "each state computed once" },
          ],
        },
      ],
    },
    {
      id: "memo-plus-shortcut",
      name: "Memo + 4800 shortcut",
      tagline: "For n ≥ 4800 the answer is within 1e-5 of 1.0 - return it without any recursion.",
      time: "O(1) for n ≥ 4800, O(n²) below",
      space: "O(n²) below 4800",
      pseudocode: [
        "if n >= 4800: return 1.0",
        "units = ceil(n / 25)",
        "memo = {}",
        "define serve(a, b):",
        "    base cases as before",
        "    if (a, b) in memo: return memo[(a, b)]",
        "    result = 0.25 * (serve(a - 4, b) +",
        "                     serve(a - 3, b - 1) +",
        "                     serve(a - 2, b - 2) +",
        "                     serve(a - 1, b - 3))",
        "    memo[(a, b)] = result",
        "    return result",
        "return serve(units, units)",
      ],
      code: `def soup_servings(n):
    if n >= 4800:
        return 1.0
    units = (n + 24) // 25
    memo = {}

    def serve(a, b):
        if a <= 0 and b <= 0:
            return 0.5
        if a <= 0:
            return 1.0
        if b <= 0:
            return 0.0
        if (a, b) in memo:
            return memo[(a, b)]
        memo[(a, b)] = 0.25 * (serve(a - 4, b) +
                              serve(a - 3, b - 1) +
                              serve(a - 2, b - 2) +
                              serve(a - 1, b - 3))
        return memo[(a, b)]

    return serve(units, units)`,
      steps: [
        {
          title: "n = 50: shortcut check",
          body:
            "First question: is n at least 4800? Compute 50 ≥ 4800 - it is false, so this input falls through to the exact calculation.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              left: "50",
              op: "≥",
              right: "4800",
              result: "False",
              verdict: "too-small",
              verdictText: "no shortcut - keep the exact dp",
            },
          ],
        },
        {
          title: "Exact dp for n = 50",
          body:
            "2 units each, memoized: the same recurrence as the previous approach gives 0.625.\n\nBelow 4800 the shortcut never fires, so small inputs stay exact.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "units", value: "2" },
                { name: "dp(2, 2)", value: "0.625", state: "found" },
              ],
            },
          ],
        },
        {
          title: "n = 5000: units would be 200",
          body:
            "A soup of 5000 ml is 200 units of 25 ml. The exact recursion would explore roughly 200 × 200 states - all to compute a number that is almost exactly 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "units", left: "5000", op: "÷", right: "25", result: "200" },
            {
              kind: "vars",
              items: [
                { name: "states", value: "≈ 200² = 40,000" },
                { name: "answer", value: "≈ 1.0" },
              ],
            },
          ],
        },
        {
          title: "5000 ≥ 4800 → shortcut",
          body:
            "This time the check is true. The comparison alone decides the input - no units, no memo, no recursion.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              left: "5000",
              op: "≥",
              right: "4800",
              result: "True",
              verdict: "match",
              verdictText: "shortcut applies",
            },
          ],
        },
        {
          title: "Return 1.0 immediately",
          body:
            "Why is 1.0 safe? Every serving empties at least 25 ml of A, so A always runs down quickly; the chance that B is the first to empty (or that the two tie) shrinks geometrically as the soups grow. At 192 units each the leftover probability is below 1e-5, the error the judge tolerates.\n\nSo for n ≥ 4800 the function returns 1.0 on the spot.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "n = 5000",
              items: [
                { name: "units", value: "200 ≥ 192" },
                { name: "error", value: "< 1e-5" },
                { name: "return", value: "1.0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The example still returns 0.625",
          body:
            "For the canonical input n = 50 the shortcut does not apply, so the exact dp answer stands: 0.625.\n\nThat is the whole approach: exact below the threshold, O(1) above it.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "memo (n = 50)",
              entries: [{ key: "(2, 2)", value: "0.625" }],
            },
            { kind: "answer", label: "return", value: "0.625", sub: "n = 50 · n ≥ 4800 returns 1.0" },
          ],
        },
      ],
    },
  ],
};
