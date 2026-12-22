import type { Lesson } from "../../lib/types";

export const numbersWithSameConsecutiveDifferences: Lesson = {
  question: 967,
  statement:
    "Given two integers `n` and `k`, return every integer of length `n` whose adjacent digits all differ by exactly `k` (in absolute value). For `n = 1` every digit `0-9` qualifies; for longer numbers the leading digit cannot be `0`.",
  example: {
    input: "n = 3, k = 7",
    output: "[181,292,707,818,929]",
    explanation: "181: |1 − 8| = 7 and |8 − 1| = 7. The same holds for 292, 707, 818 and 929 - no other 3-digit number qualifies.",
  },
  tags: ["Breadth-First Search", "Backtracking", "Math"],
  approaches: [
    {
      id: "check-every-number",
      name: "Check every n-digit number",
      tagline: "Enumerate the whole range and keep the numbers whose adjacent digits all differ by k.",
      time: "O(n · 10ⁿ)",
      space: "O(2ⁿ) output",
      pseudocode: [
        "if n == 1: return 0..9",
        "for num in 10^(n-1) .. 10^n - 1:",
        "    for each adjacent digit pair:",
        "        if |d[i] - d[i-1]| != k: reject num",
        "    if still ok: keep num",
        "return kept",
      ],
      code: `def nums_same_consec_diff(n, k):
    if n == 1:
        return list(range(10))
    res = []
    for num in range(10 ** (n - 1), 10 ** n):
        digits = str(num)
        ok = True
        for i in range(1, n):
            if abs(int(digits[i]) - int(digits[i - 1])) != k:
                ok = False
                break
        if ok:
            res.append(num)
    return res`,
      steps: [
        {
          title: "n = 3 → 900 candidates",
          body:
            "The range `10^(n-1) .. 10^n - 1` is exactly the set of n-digit numbers - no leading zero can ever appear. For `n = 3` that is `100 .. 999`.\n\nThe `n == 1` case is special: a single digit has no neighbour to compare, so all ten digits `0-9` qualify.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "candidates",
              left: "10³",
              op: "−",
              right: "10²",
              result: "900",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "7" },
                { name: "range", value: "100..999" },
              ],
            },
          ],
        },
        {
          title: "100: |1 − 0| = 1 → reject",
          body:
            "Take `num = 100`, digits `1 0 0`. The first pair is `i = 1`: compare `digits[1] = 0` with `digits[0] = 1`.\n\n`|0 − 1| = 1`, and `1 ≠ 7 = k`, so `ok = False` and the inner loop breaks immediately.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits of 100",
              chars: true,
              values: ["1", "0", "0"],
              states: { 0: "compare", 1: "active", 2: "muted" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "|d[i] − d[i-1]|",
              left: "|0 − 1|",
              op: "=",
              right: "1",
              result: "1",
              verdictText: "1 ≠ k = 7 → reject",
            },
          ],
        },
        {
          title: "181: both gaps are 7 → keep",
          body:
            "Digits `1 8 1`. First pair: `|8 − 1| = 7`. Second pair: `|1 − 8| = 7`.\n\nBoth equal `k`, so `ok` stays `True` and `181` is appended.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits of 181",
              chars: true,
              values: ["1", "8", "1"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "|8 − 1|", op: "=", right: "7", result: "7", verdict: "match", verdictText: "= k → ok" },
            { kind: "calc", left: "|1 − 8|", op: "=", right: "7", result: "7", verdict: "match", verdictText: "= k → ok" },
          ],
        },
        {
          title: "182: |8 − 2| = 6 → reject",
          body:
            "Digits `1 8 2`. The first pair passes (`|8 − 1| = 7`), but the second is `|2 − 8| = 6`.\n\n`6 ≠ 7`, so this number is dropped even though it started well.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits of 182",
              chars: true,
              values: ["1", "8", "2"],
              states: { 0: "muted", 1: "compare", 2: "active" },
              pointers: [
                { name: "i-1", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "|2 − 8|", op: "=", right: "6", result: "6", verdictText: "6 ≠ 7 → reject" },
          ],
        },
        {
          title: "707: a zero in the middle is fine",
          body:
            "Digits `7 0 7`: `|0 − 7| = 7` and `|7 − 0| = 7`, so `707` is kept.\n\nOnly the **first** digit may not be zero - `070` is not in the range because it is just 70, a 2-digit number.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits of 707",
              chars: true,
              values: ["7", "0", "7"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "|0 − 7|", op: "=", right: "7", result: "7", verdict: "match", verdictText: "= k → ok" },
            { kind: "calc", left: "|7 − 0|", op: "=", right: "7", result: "7", verdict: "match", verdictText: "= k → ok" },
          ],
        },
        {
          title: "Five survivors out of 900",
          body:
            "The only 3-digit numbers with gaps of 7 are `181, 292, 707, 818, 929` - each is a digit, then digit ± 7, then back.\n\nCorrect, but 900 numbers were built and checked to find 5. The next approach only ever builds valid ones.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [181, 292, 707, 818, 929],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[181, 292, 707, 818, 929]",
              sub: "O(n · 10ⁿ) time",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS by digit levels",
      tagline: "Grow every prefix one digit at a time: the next digit is always last ± k, when it is 0-9.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "if n == 1: return 0..9",
        "curr = [1..9]                    # first digit",
        "repeat n-1 times:",
        "    nxt = []",
        "    for x in curr:",
        "        d = x % 10               # last digit",
        "        for y in {d+k, d-k}:",
        "            if 0 <= y <= 9: nxt.append(x*10 + y)",
        "    curr = nxt",
        "return curr",
      ],
      code: `def nums_same_consec_diff(n, k):
    if n == 1:
        return list(range(10))
    curr = list(range(1, 10))
    for _ in range(n - 1):
        nxt = []
        for x in curr:
            d = x % 10
            for y in {d + k, d - k}:
                if 0 <= y <= 9:
                    nxt.append(x * 10 + y)
        curr = nxt
    return curr`,
      steps: [
        {
          title: "Seed the first digit: 1..9",
          body:
            "Build numbers left to right. After one digit, every prefix is just a digit - and for `n > 1` the first one cannot be 0.\n\nSo `curr = [1, 2, 3, 4, 5, 6, 7, 8, 9]` is level 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "curr (level 1)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "active", 8: "active" },
              caption: "no leading zero",
            },
            { kind: "vars", items: [{ name: "levels to add", value: "n − 1 = 2" }] },
          ],
        },
        {
          title: "x = 1: 1 + 7 = 8 ✓, 1 − 7 = −6 ✗",
          body:
            "For each prefix take its last digit `d = x % 10 = 1` and try the only two possible next digits: `d + k` and `d - k`.\n\n`1 + 7 = 8` is a digit, `1 - 7 = -6` is not - so exactly one child: `18`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "d + k", left: "1", op: "+", right: "7", result: "8", verdict: "match", verdictText: "8 is a digit → keep" },
            { kind: "calc", label: "d − k", left: "1", op: "−", right: "7", result: "−6", verdict: "too-small", verdictText: "< 0 → drop" },
            { kind: "array", label: "nxt", values: [18], states: { 0: "found" } },
          ],
        },
        {
          title: "x = 7: 7 + 7 = 14 ✗, 7 − 7 = 0 ✓",
          body:
            "`d = 7`: the plus branch overflows to 14, but the minus branch lands on `0` - a valid digit.\n\nSo `70` joins `nxt`. The `{d+k, d-k}` set is also why `k = 0` never produces a duplicate child.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "muted", 6: "active" },
              pointers: [{ name: "x", index: 6 }],
            },
            { kind: "calc", label: "d + k", left: "7", op: "+", right: "7", result: "14", verdict: "too-big", verdictText: "> 9 → drop" },
            { kind: "calc", label: "d − k", left: "7", op: "−", right: "7", result: "0", verdict: "match", verdictText: "0 is a digit → keep" },
            { kind: "array", label: "nxt", values: [18, 70] },
          ],
        },
        {
          title: "Level 2 complete: five prefixes",
          body:
            "Every start digit is extended once: `1 → 18`, `2 → 29`, `7 → 70`, `8 → 81`, `9 → 92`. Digits 3-6 produce nothing because both `d ± 7` fall outside 0-9.\n\nLevel 2 has 5 entries - the frontier replaces `curr`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "curr (level 2)",
              values: [18, 29, 70, 81, 92],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "hash", label: "start → prefix", entries: [
              { key: "1", value: "18" },
              { key: "2", value: "29" },
              { key: "3-6", value: "dead", state: "muted" },
              { key: "7", value: "70" },
              { key: "8", value: "81" },
              { key: "9", value: "92" },
            ] },
          ],
        },
        {
          title: "x = 18: 8 + 7 = 15 ✗, 8 − 7 = 1 ✓",
          body:
            "Extend `18`: `d = 8`. `8 + 7 = 15` is too big, `8 - 7 = 1` is fine → `181`.\n\nNotice we never check the earlier digits again: they were valid when built, and appending one digit only creates one new pair.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: [18, 29, 70, 81, 92],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "d + k", left: "8", op: "+", right: "7", result: "15", verdict: "too-big", verdictText: "> 9 → drop" },
            { kind: "calc", label: "d − k", left: "8", op: "−", right: "7", result: "1", verdict: "match", verdictText: "1 is a digit → keep" },
            { kind: "array", label: "nxt", values: [181] },
          ],
        },
        {
          title: "x = 70: 0 + 7 = 7 ✓, 0 − 7 = −7 ✗",
          body:
            "Extend `70`: `d = 0`. The plus branch gives `7`, the minus branch gives `-7` → only `707`.\n\nA last digit of 0 works fine - it is only the **first** digit that may not be zero.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "curr",
              values: [18, 29, 70, 81, 92],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "d + k", left: "0", op: "+", right: "7", result: "7", verdict: "match", verdictText: "7 is a digit → keep" },
            { kind: "calc", label: "d − k", left: "0", op: "−", right: "7", result: "−7", verdict: "too-small", verdictText: "< 0 → drop" },
            { kind: "array", label: "nxt", values: [181, 707] },
          ],
        },
        {
          title: "Level 3 is the answer",
          body:
            "One more pass extends `29 → 292`, `81 → 818`, `92 → 929`, and the final frontier is exactly the five numbers.\n\nNo candidate was ever rejected - every number built is valid by construction, so the work is proportional to the output size, not to `10ⁿ`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "curr (level 3)",
              values: [181, 292, 707, 818, 929],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[181, 292, 707, 818, 929]",
              sub: "O(n · 2ⁿ) time · O(2ⁿ) space",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-backtracking",
      name: "DFS backtracking",
      tagline: "Same digit-by-digit growth as a recursion: extend, recurse, undo, try the other branch.",
      time: "O(n · 2ⁿ)",
      space: "O(n) stack (+ output)",
      pseudocode: [
        "res = []",
        "dfs(num, depth):",
        "    if depth == n: res.append(num); return",
        "    d = num % 10",
        "    for nd in {d+k, d-k}:",
        "        if 0 <= nd <= 9: dfs(num*10 + nd, depth+1)",
        "for first in 0..9 if n == 1 else 1..9:",
        "    dfs(first, 1)",
        "return res",
      ],
      code: `def nums_same_consec_diff(n, k):
    res = []
    def dfs(num, depth):
        if depth == n:
            res.append(num)
            return
        d = num % 10
        for nd in {d + k, d - k}:
            if 0 <= nd <= 9:
                dfs(num * 10 + nd, depth + 1)
    start = range(10) if n == 1 else range(1, 10)
    for first in start:
        dfs(first, 1)
    return res`,
      steps: [
        {
          title: "Call dfs(1, 1)",
          body:
            "The outer loop picks the first digit and hands it to `dfs(num, depth)`. Here `num = 1`, `depth = 1`.\n\nThe stack has one frame; `depth == n` is false (1 ≠ 3), so the function will extend the number.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "num=1, depth=1", state: "active" }] },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "res", value: "[]" }] },
          ],
        },
        {
          title: "d = 1 → candidates 8 and −6",
          body:
            "Inside the frame: `d = num % 10 = 1`, then the loop visits `{d + k, d - k}`.\n\nThat is `8` and `-6` - computed first, filtered after.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "num=1, depth=1", state: "active" }] },
            { kind: "calc", label: "d + k", left: "1", op: "+", right: "7", result: "8" },
            { kind: "calc", label: "d − k", left: "1", op: "−", right: "7", result: "−6" },
          ],
        },
        {
          title: "8 is valid → push dfs(18, 2)",
          body:
            "`0 <= 8 <= 9`, so the recursive call `dfs(1 * 10 + 8, 2) = dfs(18, 2)` starts. `-6` fails the range test and is skipped.\n\nThe parent frame waits below the new one.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "num=18, depth=2", state: "active" },
                { name: "dfs", args: "num=1, depth=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "num so far", values: [1, 8], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "dfs(18, 2): d = 8 → 15 ✗, 1 ✓",
          body:
            "In the new frame `d = 8`: `8 + 7 = 15` is too big, `8 - 7 = 1` is a digit.\n\nSo the only child is `181`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "num=18, depth=2", state: "active" },
                { name: "dfs", args: "num=1, depth=1", state: "waiting" },
              ],
            },
            { kind: "calc", label: "d + k", left: "8", op: "+", right: "7", result: "15", verdict: "too-big", verdictText: "> 9 → skip" },
            { kind: "calc", label: "d − k", left: "8", op: "−", right: "7", result: "1", verdict: "match", verdictText: "0-9 → recurse" },
          ],
        },
        {
          title: "Push dfs(181, 3)",
          body:
            "The third frame starts with `num = 181`, `depth = 3`. Two frames now wait below it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "num=181, depth=3", state: "active" },
                { name: "dfs", args: "num=18, depth=2", state: "waiting" },
                { name: "dfs", args: "num=1, depth=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "num so far", values: [1, 8, 1], states: { 0: "visited", 1: "visited", 2: "active" } },
          ],
        },
        {
          title: "depth == n → record 181",
          body:
            "`depth = 3 = n`, so the base case runs: append `181` to `res` and return immediately - no digit is added.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "num=181, depth=3", state: "returning" },
                { name: "dfs", args: "num=18, depth=2", state: "waiting" },
                { name: "dfs", args: "num=1, depth=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "res", values: [181], states: { 0: "found" } },
          ],
        },
        {
          title: "Unwind → next start 2",
          body:
            "The `dfs(181, 3)` frame pops. `dfs(18, 2)` has no other child, it pops too, and `dfs(1, 1)` is finished. The outer loop moves on to `first = 2`.\n\nThis undo-and-try-sibling is the backtracking part; nothing is stored between levels.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "num=2, depth=1", state: "active" }] },
            { kind: "array", label: "res", values: [181], states: { 0: "found" } },
          ],
        },
        {
          title: "Start 7: 7 − 7 = 0 → dfs(70, 2)",
          body:
            "Start 2 already produced `292`. Now `d = 7`: `7 + 7 = 14` is out of range, `7 - 7 = 0` is valid → `dfs(70, 2)`.\n\nAll of this is the same code running again on a different prefix.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "num=70, depth=2", state: "active" },
                { name: "dfs", args: "num=7, depth=1", state: "waiting" },
              ],
            },
            { kind: "calc", label: "d + k", left: "7", op: "+", right: "7", result: "14", verdict: "too-big", verdictText: "> 9 → skip" },
            { kind: "calc", label: "d − k", left: "7", op: "−", right: "7", result: "0", verdict: "match", verdictText: "0-9 → recurse" },
            { kind: "array", label: "res", values: [181, 292], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "0 + 7 = 7 → record 707",
          body:
            "Inside `dfs(70, 2)`: `d = 0`, so the child is `707`. The `dfs(707, 3)` frame hits the base case and appends it.\n\nSame five numbers as BFS - only the traversal order differs.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "num=707, depth=3", state: "returning" },
                { name: "dfs", args: "num=70, depth=2", state: "waiting" },
                { name: "dfs", args: "num=7, depth=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "res", values: [181, 292, 707], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Return all five numbers",
          body:
            "Starts 8 and 9 add `818` and `929`, and the recursion ends. Because the starts are tried in increasing order, `res` comes out sorted.\n\nThe stack is only `n` frames deep - the memory win over BFS, at the cost of recursion overhead.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [181, 292, 707, 818, 929],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[181, 292, 707, 818, 929]",
              sub: "O(n · 2ⁿ) time · O(n) stack",
            },
          ],
        },
      ],
    },
  ],
};
