import type { Lesson } from "../../lib/types";

export const strobogrammaticNumberII: Lesson = {
  question: 247,
  statement:
    "A strobogrammatic number looks the same after a 180° rotation - every digit must rotate into a digit: `0↔0`, `1↔1`, `6↔9`, `8↔8`, `9↔6`. Given `n`, return every strobogrammatic number with exactly `n` digits, without leading zeros.",
  example: {
    input: "n = 2",
    output: '["11","69","88","96"]',
    explanation: '"00" is a valid rotation but not a 2-digit number, so it is excluded.',
  },
  tags: ["Math", "String", "Recursion"],
  approaches: [
    {
      id: "check-every-number",
      name: "Check every number",
      tagline: "Enumerate all n-digit numbers and keep the ones a 180° rotation leaves unchanged.",
      time: "O(10ⁿ · n)",
      space: "O(1) extra",
      pseudocode: [
        "lookup = {'0':'0', '1':'1', '6':'9', '8':'8', '9':'6'}",
        "result = []",
        "start = 0 if n == 1 else 10 ** (n - 1)",
        "for num in range(start, 10 ** n):",
        "    s = str(num)",
        "    left, right = 0, len(s) - 1",
        "    while left <= right:",
        "        if s[right] not in lookup or s[left] != lookup[s[right]]:",
        "            break",
        "        left += 1",
        "        right -= 1",
        "    if left > right:",
        "        result.append(s)",
        "return result",
      ],
      code: `def find_strobogrammatic(n):
    lookup = {"0": "0", "1": "1", "6": "9", "8": "8", "9": "6"}
    result = []
    start = 0 if n == 1 else 10 ** (n - 1)
    for num in range(start, 10 ** n):
        s = str(num)
        left, right = 0, len(s) - 1
        while left <= right:
            if s[right] not in lookup or s[left] != lookup[s[right]]:
                break
            left += 1
            right -= 1
        if left > right:
            result.append(s)
    return result`,
      steps: [
        {
          title: "90 candidates for n = 2",
          body:
            "The most literal solution: every 2-digit number is a candidate, from `start = 10` up to `99`.\n\nThat is `100 − 10 = 90` numbers, each one rotated and compared with itself.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "candidates",
              left: "100",
              op: "−",
              right: "10",
              result: "90",
              verdictText: "every 2-digit number",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "range", value: "10..99" },
              ],
            },
          ],
        },
        {
          title: "Check 10: mirror of '0' is '0'",
          body:
            "Two pointers close in from both ends. For `s = \"10\"`, `right` points at `'0'`, and the lookup table says `'0'` rotates to `'0'`.\n\nThat mirror is the digit the left side must equal.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "0", state: "active" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[left]", value: "'1'" },
                { name: "mirror of '0'", value: "'0'" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "1 ≠ 0 → 10 rejected",
          body:
            "`s[left] = '1'` does not equal the mirror `'0'`, so the loop breaks. `left` (0) is still ≤ `right` (1), and the survival test `left > right` fails - `10` is dropped.\n\nOnly numbers that survive every pair are kept.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0"],
              states: { 0: "muted", 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "10" },
                { name: "kept", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Check 11: mirror of '1' is '1'",
          body:
            "Next candidate: `11`. `right` points at `'1'`, which rotates to `'1'`, and the left digit is `'1'` too.\n\nBoth pointers step past each other, so the while loop ends normally.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "active" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[left]", value: "'1'" },
                { name: "mirror of '1'", value: "'1'" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "left > right → keep 11",
          body:
            "`left = 1 > right = 0` means every pair matched - that is the success condition, so `11` is appended.\n\nThe same test will keep `69`, `88` and `96`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "hash",
              label: "result",
              entries: [{ key: "11", value: "kept", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "0" },
                { name: "left > right?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "69 and 96: mirrors swap",
          body:
            "`69` is kept because `'9'` rotates to `'6'`, matching the left digit; `96` passes the same way with the roles swapped. `88` is trivially symmetric.\n\nFour survivors: `11`, `69`, `88`, `96`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["6", "9"],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 0, to: 1, label: "6 ↔ 9", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "11", value: "kept" },
                { key: "69", value: "kept", state: "new" },
                { key: "88", value: "kept", state: "new" },
                { key: "96", value: "kept", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the 4 survivors",
          body:
            "90 numbers checked, 4 kept. Correct - but the cost grows like `10ⁿ`: for `n = 8` that is 90 million candidates, each rotated character by character.\n\nWe can do far better by only ever building valid numbers.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "11", value: "kept", state: "found" },
                { key: "69", value: "kept", state: "found" },
                { key: "88", value: "kept", state: "found" },
                { key: "96", value: "kept", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '["11","69","88","96"]',
              sub: "4 kept out of 90 candidates",
            },
          ],
        },
      ],
    },
    {
      id: "inside-out-recursion",
      name: "Inside-out recursion",
      tagline: "A strobogrammatic number is a mirrored pair wrapped around a smaller one - build it from the middle.",
      time: "O(n · 5^(n/2))",
      space: "O(n) stack + output",
      pseudocode: [
        "pairs = [('0','0'), ('1','1'), ('6','9'), ('8','8'), ('9','6')]",
        "def build(length, total):",
        "    if length == 0: return ['']",
        "    if length == 1: return ['0', '1', '8']",
        "    result = []",
        "    for inner in build(length - 2, total):",
        "        for a, b in pairs:",
        "            if length == total and a == '0': continue",
        "            result.append(a + inner + b)",
        "    return result",
        "return build(n, n)",
      ],
      code: `def find_strobogrammatic(n):
    pairs = [("0", "0"), ("1", "1"), ("6", "9"), ("8", "8"), ("9", "6")]

    def build(length, total):
        if length == 0:
            return [""]
        if length == 1:
            return ["0", "1", "8"]
        result = []
        for inner in build(length - 2, total):
            for a, b in pairs:
                if length == total and a == "0":
                    continue
                result.append(a + inner + b)
        return result

    return build(n, n)`,
      steps: [
        {
          title: "Start build(2, 2)",
          body:
            "Key observation: a strobogrammatic number is one mirrored digit pair wrapped around a smaller strobogrammatic number.\n\n`build(length, total)` returns all such strings of a given length. We ask for length 2 - the first frame goes on the call stack.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "length=2 · total=2", state: "active" }],
            },
          ],
        },
        {
          title: "Recurse: build(0, 2)",
          body:
            "Length 2 is neither base case, so the first move is to get the inside: `build(length - 2, total)`. The parent frame waits for it to return.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "length=0 · total=2", state: "active" },
                { name: "build", args: "length=2 · total=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Base case returns [""]',
          body:
            "`length == 0` returns a list holding the empty string - the seed with nothing inside. Back in `build(2, 2)`, `inner` is `\"\"`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: 'length=0 · return [""]', state: "done" },
                { name: "build", args: 'length=2 · inner=""', state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "inner", value: '""' }] },
          ],
        },
        {
          title: "Pair 0↔0 skipped",
          body:
            "Each of the five pairs wraps the inner string. First pair `0↔0`: since `length == total` (2 == 2) this is the outermost layer, and a number cannot start with 0.\n\nThe condition is checked before appending, so `\"00\"` is never created.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "pairs (digit → rotated)",
              entries: [
                { key: "0", value: "0", state: "active" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "length == total", value: "2 == 2 → yes" },
                { name: "a", value: "0" },
                { name: "allowed?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Pair 1↔1 → "11"',
          body:
            "Pair `1↔1` is allowed, so `a + inner + b = \"1\" + \"\" + \"1\" = \"11\"` is appended to the result.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "pairs (digit → rotated)",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "active" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["11"],
              states: { 0: "found" },
              caption: '"1" + "" + "1"',
            },
          ],
        },
        {
          title: "The rest of the layer",
          body:
            "`6↔9` gives `69`, `8↔8` gives `88`, `9↔6` gives `96` - the inner is empty, so each result is just the pair.\n\nFor `n = 4` the inside would already hold 5 strings (including `\"00\"`), and every pair would wrap all of them. Only the outermost layer forbids the zero.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "pairs (digit → rotated)",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["11", "69", "88", "96"],
              states: { 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return 4 numbers",
          body:
            "`build(2, 2)` returns 4 strings. At the outermost layer 5 pairs are considered and the zero pair is dropped, so for even `n` the output has exactly `4 · 5^(n/2 − 1)` numbers.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "length=2 · return 4 strings", state: "done" }],
            },
            {
              kind: "answer",
              label: "return",
              value: '["11","69","88","96"]',
              sub: "n = 2 · 4 · 5⁰ numbers",
            },
          ],
        },
      ],
    },
    {
      id: "outside-in-dfs",
      name: "Outside-in DFS",
      tagline: "Fill both ends at once: choose a pair, put one digit at the front and its mirror at the back.",
      time: "O(n · 5^(n/2))",
      space: "O(n) stack + output",
      pseudocode: [
        "pairs = [('0','0'), ('1','1'), ('6','9'), ('8','8'), ('9','6')]",
        "result = []",
        "def dfs(left, right, prefix, suffix):",
        "    if left > right:",
        "        result.append(prefix + suffix)",
        "        return",
        "    if left == right:",
        "        for d in ('0', '1', '8'):",
        "            dfs(left + 1, right - 1, prefix + d, suffix)",
        "        return",
        "    for a, b in pairs:",
        "        if left == 0 and a == '0': continue",
        "        dfs(left + 1, right - 1, prefix + a, b + suffix)",
        "dfs(0, n - 1, '', '')",
        "return result",
      ],
      code: `def find_strobogrammatic(n):
    pairs = [("0", "0"), ("1", "1"), ("6", "9"), ("8", "8"), ("9", "6")]
    result = []

    def dfs(left, right, prefix, suffix):
        if left > right:
            result.append(prefix + suffix)
            return
        if left == right:
            for d in ("0", "1", "8"):
                dfs(left + 1, right - 1, prefix + d, suffix)
            return
        for a, b in pairs:
            if left == 0 and a == "0":
                continue
            dfs(left + 1, right - 1, prefix + a, b + suffix)

    dfs(0, n - 1, "", "")
    return result`,
      steps: [
        {
          title: "Start dfs(0, 1, '', '')",
          body:
            "Fill the number from both ends at once: `prefix` collects digits from the front, `suffix` from the back, and `left`/`right` mark the still-empty window.\n\nOne mirrored pair fills both ends in a single call.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'left=0 · right=1 · prefix="" · suffix=""', state: "active" },
              ],
            },
            {
              kind: "array",
              label: "slots",
              values: ["_", "_"],
              states: { 0: "muted", 1: "muted" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Try pair 0↔0",
          body:
            "`left = 0 < right = 1`, so two slots remain: the pair's first digit goes to the front, its rotated partner to the back.\n\nThe candidate is `0` in front and `0` behind.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "pairs (digit → rotated)",
              entries: [
                { key: "0", value: "0", state: "active" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["0", "0"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0" },
                { name: "b", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Leading zero → skip",
          body:
            "The check `left == 0 and a == '0'` fires: a number cannot start with 0. This branch is never taken, so `\"00\"` is never built.\n\nThe condition is evaluated before the recursive call - compare first, then decide.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["0", "0"],
              states: { 0: "out", 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "left == 0", value: "yes" },
                { name: "a == '0'", value: "yes" },
                { name: "skip?", value: "yes", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pair 1↔1 → dfs(1, 0, '1', '1')",
          body:
            "Next pair `1↔1`: the front digit becomes `1`, the back digit becomes `1`, and both slots are filled. The window shrinks to `left = 1`, `right = 0`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'left=1 · right=0 · prefix="1" · suffix="1"', state: "active" },
                { name: "dfs", args: 'left=0 · right=1 · prefix="" · suffix=""', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "number so far",
              chars: true,
              values: ["1", "1"],
              states: { 0: "active", 1: "active" },
            },
          ],
        },
        {
          title: 'left > right → record "11"',
          body:
            "The inner call has nothing left to fill (`1 > 0`), so it joins its two halves: `prefix + suffix` = `\"1\" + \"1\"` = `\"11\"` and appends it.\n\nFor odd `n` this is different: when `left == right` a single middle digit remains, and only `0`, `1`, `8` are their own mirrors.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "left=1 · right=0 → append", state: "returning" },
                { name: "dfs", args: "left=0 · right=1", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["11"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Next pairs: 69, 88, 96",
          body:
            "The outer call continues its loop: `6↔9` gives `\"69\"`, `8↔8` gives `\"88\"`, `9↔6` gives `\"96\"`.\n\nEach pair fills both ends, and the inner call immediately records the finished number.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "pairs (digit → rotated)",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["11", "69", "88", "96"],
              states: { 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return the 4 numbers",
          body:
            "Every branch that reaches `left > right` is a complete strobogrammatic number, so the result needs no filtering at the end.\n\nSame 5-way branching as inside-out - just a different traversal order.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["11","69","88","96"]',
              sub: "O(n · 5^(n/2))",
            },
          ],
        },
      ],
    },
  ],
};
