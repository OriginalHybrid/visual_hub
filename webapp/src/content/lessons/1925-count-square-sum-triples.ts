import type { Lesson } from "../../lib/types";

export const countSquareSumTriples: Lesson = {
  question: 1925,
  statement:
    "A square triple is a triple `(a, b, c)` of integers with `a² + b² = c²`. Given an integer `n`, return how many square triples satisfy `1 <= a, b, c <= n` - order matters, so `(3, 4, 5)` and `(4, 3, 5)` are two.",
  example: {
    input: "n = 5",
    output: "2",
    explanation: "The square triples are (3, 4, 5) and (4, 3, 5).",
  },
  tags: ["Math", "Enumeration"],
  approaches: [
    {
      id: "triple-loops",
      name: "Triple loops",
      tagline: "Check every (a, b, c) triple and count the ones that satisfy a² + b² = c².",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for a in 1..n:",
        "    for b in 1..n:",
        "        for c in 1..n:",
        "            if a*a + b*b == c*c:",
        "                count += 1",
        "return count",
      ],
      code: `def count_triples(n):
    count = 0
    for a in range(1, n + 1):
        for b in range(1, n + 1):
            for c in range(1, n + 1):
                if a * a + b * b == c * c:
                    count += 1
    return count`,
      steps: [
        {
          title: "Three loops over 1..5",
          body:
            "Every value of `a`, `b` and `c` runs from 1 to `n`, so there are `n³` triples to check - `5³ = 125` for the example.\n\n`count` starts at 0 and will grow every time a triple satisfies `a² + b² = c²`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "loop state",
              items: [
                { name: "n", value: "5" },
                { name: "a", value: "1" },
                { name: "b", value: "1" },
                { name: "c", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add the first pair: 1 + 1",
          body:
            "The check inside the loops needs `a² + b²` first. With `a = 1` and `b = 1` that is `1 + 1 = 2`.\n\nNothing is decided yet - the sum is just computed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "1" },
                { name: "count", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Compare with c² = 1 → no",
          body:
            "`2 == 1` is False, so `c` advances to 2, 3, 4, 5. The candidate `c²` values are 4, 9, 16 and 25 - none equals 2.\n\nWhen the `c` loop runs out, `b` becomes 2: the sum `1 + 4 = 5` is no square in range either. The scan grinds forward pair by pair.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "1" },
                { name: "c", value: "1" },
                { name: "count", value: "0" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "First hit: a = 3, b = 4",
          body:
            "No pair with `a = 1` or `a = 2` sums to a perfect square, so the loops keep marching. At `a = 3, b = 4` compute `9 + 16 = 25`.\n\n25 is `5²`, and 5 is still inside `1..n`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "3" },
                { name: "b", value: "4" },
                { name: "count", value: "0" },
              ],
            },
            { kind: "calc", left: "9", op: "+", right: "16", result: "25" },
          ],
        },
        {
          title: "c = 5 matches → count = 1",
          body:
            "When `c` reaches 5, `c² = 25` equals the sum, so `count += 1`.\n\nThe triple `(3, 4, 5)` is counted.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "3" },
                { name: "b", value: "4" },
                { name: "c", value: "5" },
                { name: "count", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "25",
              op: "==",
              right: "25",
              result: "True",
              verdict: "match",
              verdictText: "(3, 4, 5) counts",
            },
          ],
        },
        {
          title: "Mirror hit: count = 2",
          body:
            "Later `a = 4, b = 3` gives `16 + 9 = 25` again - the same three numbers in another order. The problem counts ordered triples, so `(4, 3, 5)` is a second one.\n\nEvery remaining pair misses, so `count` stays 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "4" },
                { name: "b", value: "3" },
                { name: "c", value: "5" },
                { name: "count", value: "2", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "16",
              op: "+",
              right: "9",
              result: "25",
              verdict: "match",
              verdictText: "= 5² → count again",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "All 125 triples were checked and exactly two of them were square triples.\n\nThe work grows with `n³`: for `n = 250` that is already more than 15 million checks.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "125 triples checked for n = 5" }],
        },
      ],
    },
    {
      id: "square-set",
      name: "Square set",
      tagline: "Store every i² once, then a pair is valid exactly when its sum is in the set.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "squares = set of i*i for i in 1..n",
        "count = 0",
        "for a in 1..n:",
        "    for b in 1..n:",
        "        if a*a + b*b in squares:",
        "            count += 1",
        "return count",
      ],
      code: `def count_triples(n):
    squares = {i * i for i in range(1, n + 1)}
    count = 0
    for a in range(1, n + 1):
        for b in range(1, n + 1):
            if a * a + b * b in squares:
                count += 1
    return count`,
      steps: [
        {
          title: "Precompute the squares",
          body:
            "Instead of running a `c` loop, build a set of every square `i²` for `i` in `1..n`. Membership tests are O(1) on average.\n\nNow “does some `c` satisfy `a² + b² = c²`?” becomes “is `a² + b²` in this set?”.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "squares",
              entries: [
                { key: "1", value: "1²" },
                { key: "4", value: "2²" },
                { key: "9", value: "3²" },
                { key: "16", value: "4²" },
                { key: "25", value: "5²" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "a = 1, b = 1: 1 + 1 = 2",
          body: "The double loop starts at `(1, 1)`. Compute the sum first.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "1" },
                { name: "count", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Look up 2 → miss",
          body:
            "2 is not in the set - it is not a perfect square - so this pair contributes nothing.\n\nOne lookup replaced the whole inner loop over `c`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "squares",
              entries: [
                { key: "1", value: "1²", state: "muted" },
                { key: "4", value: "2²", state: "muted" },
                { key: "9", value: "3²", state: "muted" },
                { key: "16", value: "4²", state: "muted" },
                { key: "25", value: "5²", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "sum", value: "2" },
                { name: "in squares", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "First hit: 9 + 16 = 25",
          body: "Skipping the misses, the first pair whose sum is a square is `(3, 4)`: `9 + 16 = 25`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "3" },
                { name: "b", value: "4" },
                { name: "count", value: "0" },
              ],
            },
            { kind: "calc", left: "9", op: "+", right: "16", result: "25" },
          ],
        },
        {
          title: "25 is 5² → count = 1",
          body:
            "The set contains 25, so a valid `c = 5` exists and `count += 1`. The matching row lights up.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "squares",
              entries: [
                { key: "1", value: "1²" },
                { key: "4", value: "2²" },
                { key: "9", value: "3²" },
                { key: "16", value: "4²" },
                { key: "25", value: "5²", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
            {
              kind: "calc",
              left: "25",
              op: "==",
              right: "5²",
              result: "True",
              verdict: "match",
              verdictText: "c = 5 exists",
            },
          ],
        },
        {
          title: "Mirror pair → count = 2",
          body:
            "`(4, 3)` sums to the same 25, so it hits the same row and counts again - ordered triples.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "squares",
              entries: [
                { key: "1", value: "1²" },
                { key: "4", value: "2²" },
                { key: "9", value: "3²" },
                { key: "16", value: "4²" },
                { key: "25", value: "5²", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "4" },
                { name: "b", value: "3" },
                { name: "count", value: "2", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "16",
              op: "+",
              right: "9",
              result: "25",
              verdict: "match",
              verdictText: "still 5²",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Two nested loops instead of three - `n²` sums, each checked with one set lookup.\n\nThe price is O(n) memory for the set.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers per hypotenuse",
      tagline: "Fix c, then squeeze a and b inward from 1 and c-1 - two-sum on squares.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for c in 1..n:",
        "    a, b = 1, c - 1",
        "    while a < b:",
        "        total = a*a + b*b",
        "        if total == c*c:",
        "            count += 2",
        "            a += 1",
        "            b -= 1",
        "        elif total < c*c:",
        "            a += 1",
        "        else:",
        "            b -= 1",
        "return count",
      ],
      code: `def count_triples(n):
    count = 0
    for c in range(1, n + 1):
        a, b = 1, c - 1
        while a < b:
            total = a * a + b * b
            if total == c * c:
                count += 2
                a += 1
                b -= 1
            elif total < c * c:
                a += 1
            else:
                b -= 1
    return count`,
      steps: [
        {
          title: "Fix c = 5, squeeze a and b",
          body:
            "For a fixed `c`, any matching pair has `a < b < c`. Start `a = 1` and `b = c - 1 = 4`, then move them inward.\n\nThe sum `a² + b²` grows when `a` grows and shrinks when `b` shrinks - exactly the monotonicity two pointers need. The target is `c² = 25`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "c", value: "5" },
                { name: "a", value: "1" },
                { name: "b", value: "4" },
                { name: "count", value: "0" },
              ],
            },
            { kind: "calc", label: "target", left: "5", op: "×", right: "5", result: "25" },
          ],
        },
        {
          title: "Add the ends: 1 + 16 = 17",
          body: "`a² = 1` and `b² = 16`. Compute the sum before deciding anything.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "4" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "16", result: "17" },
          ],
        },
        {
          title: "17 < 25 → a = 2",
          body:
            "The sum is too small. With `b` already at its maximum, no smaller `b` can help `a = 1` - the only way to grow the sum is to increase `a`.\n\nSo `a` becomes 2 and `b` stays.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "4" },
              ],
            },
            {
              kind: "calc",
              left: "17",
              op: "<",
              right: "25",
              result: "True",
              verdict: "too-small",
              verdictText: "grow: a += 1",
            },
          ],
        },
        {
          title: "Next sum: 4 + 16 = 20",
          body: "New pair, new sum: `4 + 16 = 20`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "4" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "16", result: "20" },
          ],
        },
        {
          title: "20 < 25 → a = 3",
          body: "Still too small, so `a` moves once more. Now `a = 3, b = 4`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "3" },
                { name: "b", value: "4" },
              ],
            },
            {
              kind: "calc",
              left: "20",
              op: "<",
              right: "25",
              result: "True",
              verdict: "too-small",
              verdictText: "grow: a += 1",
            },
          ],
        },
        {
          title: "Hit: 9 + 16 = 25",
          body: "`9 + 16 = 25` equals `c²` exactly.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "3" },
                { name: "b", value: "4" },
              ],
            },
            { kind: "calc", left: "9", op: "+", right: "16", result: "25" },
          ],
        },
        {
          title: "Match → count += 2",
          body:
            "One unordered pair `{3, 4}` produces two ordered triples: `(3, 4, 5)` and `(4, 3, 5)`. That is why the count grows by 2.\n\nThen both pointers move: `a = 4, b = 3`. Now `a < b` is False, so the inner loop ends.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "new" },
                { name: "a", value: "4" },
                { name: "b", value: "3" },
              ],
            },
            {
              kind: "calc",
              left: "25",
              op: "==",
              right: "25",
              result: "True",
              verdict: "match",
              verdictText: "count += 2 (both orders)",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "`c = 1..4` found no pair; `c = 5` found `{3, 4}`. Total: 2.\n\nEach `c` costs at most `c` pointer moves, so the total is O(n²) time with O(1) extra memory.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
  ],
};
