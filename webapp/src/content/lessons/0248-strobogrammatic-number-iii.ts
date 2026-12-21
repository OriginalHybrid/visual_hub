import type { Lesson } from "../../lib/types";

export const strobogrammaticNumberIII: Lesson = {
  question: 248,
  statement:
    "Given two strings `low` and `high` that represent integers, count the strobogrammatic numbers in the inclusive range `[low, high]`. The bounds can be up to 15 digits long, so they arrive as strings.",
  example: {
    input: 'low = "50", high = "100"',
    output: "3",
    explanation: "69, 88 and 96 rotate into themselves; 11 is below low and 101 is above high.",
  },
  tags: ["Math", "String", "Recursion"],
  approaches: [
    {
      id: "scan-the-range",
      name: "Scan the range",
      tagline: "Convert the bounds to integers and rotation-check every number in between.",
      time: "O((high − low) · n)",
      space: "O(1) extra",
      pseudocode: [
        "lookup = {'0':'0', '1':'1', '6':'9', '8':'8', '9':'6'}",
        "count = 0",
        "for num in range(int(low), int(high) + 1):",
        "    s = str(num)",
        "    left, right = 0, len(s) - 1",
        "    while left <= right:",
        "        if s[right] not in lookup or s[left] != lookup[s[right]]:",
        "            break",
        "        left += 1",
        "        right -= 1",
        "    if left > right:",
        "        count += 1",
        "return count",
      ],
      code: `def strobogrammatic_in_range(low, high):
    lookup = {"0": "0", "1": "1", "6": "9", "8": "8", "9": "6"}
    count = 0
    for num in range(int(low), int(high) + 1):
        s = str(num)
        left, right = 0, len(s) - 1
        while left <= right:
            if s[right] not in lookup or s[left] != lookup[s[right]]:
                break
            left += 1
            right -= 1
        if left > right:
            count += 1
    return count`,
      steps: [
        {
          title: "51 numbers between 50 and 100",
          body:
            "The literal solution: turn both bounds into integers and test every number in between with the rotation check.\n\n`100 − 50 = 50`, plus one because both ends are included - 51 candidates.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "candidates",
              left: "100",
              op: "−",
              right: "50",
              result: "50",
              verdictText: "inclusive → 51 numbers",
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "50" },
                { name: "high", value: "100" },
              ],
            },
          ],
        },
        {
          title: "Check 50: mirror of '0' is '0'",
          body:
            "For `s = \"50\"`, `right` points at `'0'` and the lookup says `'0'` rotates to `'0'`. That mirror is what the left digit must equal.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "0"],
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
                { name: "s[left]", value: "'5'" },
                { name: "mirror of '0'", value: "'0'" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "5 ≠ 0 → 50 rejected",
          body:
            "The comparison fails, the loop breaks, and `left` is still ≤ `right` - so `count` is not incremented.\n\nOnly numbers whose every pair matches get counted.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "0"],
              states: { 0: "muted", 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "50" },
                { name: "counted?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Check 69: mirror of '9' is '6'",
          body:
            "Next number: `69`. `right` points at `'9'`, which rotates to `'6'` - and the left digit is exactly `'6'`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["6", "9"],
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
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[left]", value: "'6'" },
                { name: "mirror of '9'", value: "'6'" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "69 survives → count = 1",
          body: "Both pointers crossed, so `69` is strobogrammatic and the counter goes from 0 to 1.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["6", "9"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "88 and 96 pass, 100 fails",
          body:
            "`88` and `96` also rotate into themselves (`'8'→'8'`, `'6'→'9'`), while `100` fails at once: `'1'` versus the mirror of `'0'`, which is `'0'`.\n\nFinal count: `69`, `88`, `96` - three numbers.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "range",
              values: ["50", "69", "88", "96", "100"],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The answer is 3. The method is correct, but the loop runs `high − low + 1` times - with `high = 10¹⁵` that is a quadrillion rotation checks.",
          pseudoLine: 13,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Why this is not enough",
            text: "The range can be astronomically wide, while the answer only counts numbers that are strobogrammatic - a tiny fraction. Generate those instead of scanning.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "69 · 88 · 96",
            },
          ],
        },
      ],
    },
    {
      id: "generate-and-filter",
      name: "Generate by length, then filter",
      tagline: "Build only strobogrammatic strings of the boundary lengths and keep those inside the range.",
      time: "O(n · 5^(n/2))",
      space: "O(n) stack + generated strings",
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
        "count = 0",
        "for length in range(len(low), len(high) + 1):",
        "    for s in build(length, length):",
        "        if int(low) <= int(s) <= int(high):",
        "            count += 1",
        "return count",
      ],
      code: `def strobogrammatic_in_range(low, high):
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

    count = 0
    for length in range(len(low), len(high) + 1):
        for s in build(length, length):
            if int(low) <= int(s) <= int(high):
                count += 1
    return count`,
      steps: [
        {
          title: "Only 16 candidates",
          body:
            "Instead of scanning 51 integers, generate strobogrammatic strings directly. Only lengths `len(low) = 2` and `len(high) = 3` can land in the range.\n\nLength 2 has 4 strings and length 3 has 12 - 16 candidates, every one already strobogrammatic.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              label: "candidates",
              left: "4",
              op: "+",
              right: "12",
              result: "16",
              verdictText: "length 2 + length 3",
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: '"50"' },
                { name: "high", value: '"100"' },
              ],
            },
          ],
        },
        {
          title: "Length 2: four strings",
          body:
            "`build(2, 2)` wraps the empty seed with every pair, skipping the leading zero: `11`, `69`, `88`, `96`.\n\nAll four are valid 2-digit strobogrammatic numbers - the range now decides which survive.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "build(2)",
              values: ["11", "69", "88", "96"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "2" },
                { name: "inner", value: '""' },
              ],
            },
          ],
        },
        {
          title: "11 is below 50",
          body:
            "Compare numerically: `11 < 50`, so this candidate is outside the range and the counter stays at 0.\n\nNote the code converts with `int(s)` - string order and number order agree here only because the lengths match, so converting is the safe habit.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              label: "11 vs low",
              left: "11",
              op: "−",
              right: "50",
              result: "−39",
              verdict: "too-small",
              verdictText: "11 < 50 → skip",
            },
            {
              kind: "array",
              label: "build(2)",
              values: ["11", "69", "88", "96"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "69 is inside → count 1",
          body: "`69` is at least 50 and at most 100, so it is the first kept candidate: `count = 1`.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              label: "69 vs low",
              left: "69",
              op: "−",
              right: "50",
              result: "19",
              verdictText: "≥ 0, and 69 ≤ 100 → keep",
            },
            {
              kind: "array",
              label: "build(2)",
              values: ["11", "69", "88", "96"],
              states: { 0: "out", 1: "found", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "88 and 96 → count 3",
          body:
            "Both are inside as well, so the counter reaches 3. All four length-2 strings are classified now: 1 skipped, 3 kept.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "build(2)",
              values: ["11", "69", "88", "96"],
              states: { 0: "out", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Length 3: all 12 are above 100",
          body:
            "`build(3, 3)` produces the 12 three-digit strings - and the smallest is `101`, already greater than `high = \"100\"`. Every one is rejected.\n\nTotal stays 3.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "build(3)",
              values: ["101", "609", "808", "906", "111", "619", "818", "916", "181", "689", "888", "986"],
              states: {
                0: "out",
                1: "out",
                2: "out",
                3: "out",
                4: "out",
                5: "out",
                6: "out",
                7: "out",
                8: "out",
                9: "out",
                10: "out",
                11: "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "generated", value: "12" },
                { name: "kept", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The answer is the number of generated strings that landed in the range: `69`, `88`, `96`.\n\n16 strings built and compared instead of 51 numbers rotated - and the gap widens quickly as the bounds grow.",
          pseudoLine: 16,
          codeLine: 22,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "69 · 88 · 96",
            },
          ],
        },
      ],
    },
    {
      id: "count-with-prefixes",
      name: "Count with prefixes",
      tagline: "Count how many strobogrammatic numbers are ≤ each bound by comparing digits outside in - no string is built.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "pairs = [(0,0), (1,1), (6,9), (8,8), (9,6)]",
        "inner(L): length-L completions, zeros allowed",
        "full(L): length-L numbers, no leading zero",
        "count_until(bound, allow_zero):",
        "    if len(bound) <= 1: return count of '018' digits <= bound",
        "    count = 0",
        "    for a, b in pairs:",
        "        if a == 0 and not allow_zero: skip",
        "        if a < bound[0]: count += inner(len(bound) - 2)",
        "        elif a == bound[0]:",
        "            mid = bound[1:-1]",
        "            if b <= bound[-1]: count += count_until(mid, True)",
        "            else: count += count_until(mid, True) - is_stro(mid)",
        "    if not allow_zero: count += every shorter length",
        "    return count",
        "return count_until(high, False) - count_until(low, False) + is_stro(low)",
      ],
      code: `def strobogrammatic_in_range(low, high):
    pairs = [("0", "0"), ("1", "1"), ("6", "9"), ("8", "8"), ("9", "6")]
    mirror = dict(pairs)

    def inner(L):                       # leading zeros allowed
        return 1 if L == 0 else 3 if L == 1 else 5 * inner(L - 2)

    def full(L):                        # no leading zero
        return 3 if L == 1 else 4 * inner(L - 2)

    def is_stro(s):
        return all(mirror.get(s[-1 - i]) == s[i] for i in range((len(s) + 1) // 2))

    def count_until(bound, allow_zero):
        if len(bound) <= 1:
            return 1 if not bound else sum(1 for d in "018" if d <= bound)
        count = 0
        for a, b in pairs:
            if a == "0" and not allow_zero:
                continue
            if a < bound[0]:
                count += inner(len(bound) - 2)
            elif a == bound[0]:
                mid = bound[1:-1]
                if b <= bound[-1]:
                    count += count_until(mid, True)
                else:
                    count += count_until(mid, True) - is_stro(mid)
        if not allow_zero:
            count += sum(full(L) for L in range(1, len(bound)))
        return count

    return max(count_until(high, False) - count_until(low, False) + is_stro(low), 0)`,
      steps: [
        {
          title: "Count ≤ each bound, then subtract",
          body:
            "Define `C(x)` as the number of strobogrammatic numbers ≤ x. The answer is `C(high) − C(low) + [low is strobogrammatic]`.\n\nWhy add low back? `C(low)` already includes low, and the range is inclusive - so low must be re-added exactly when it qualifies.",
          pseudoLine: 16,
          codeLine: 33,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "C(100)", value: "?" },
                { name: "C(50)", value: "?" },
                { name: "50 strobo?", value: "?" },
                { name: "answer", value: "C(100) − C(50) + [50]" },
              ],
            },
          ],
        },
        {
          title: "C(100): first digit ties",
          body:
            "`count_until(\"100\")` compares the pairs against the bound's first digit `'1'`. Pair `1↔1` ties, so the comparison moves inside: `mid = \"0\"`, and the bound's last digit is `'0'`.\n\nThe new frame is pushed and the outer call waits.",
          pseudoLine: 10,
          codeLine: 23,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count_until", args: 'bound="100" · allow_zero=False', state: "active" }],
            },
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
              kind: "vars",
              items: [
                { name: "bound[0]", value: "'1'" },
                { name: "mid", value: '"0"' },
                { name: "bound[-1]", value: "'0'" },
              ],
            },
          ],
        },
        {
          title: "Tie-breaker: 1 > 0 at the back",
          body:
            "With the first digit equal, the back digit decides: the candidate would end in `b = '1'`, but the bound ends in `'0'` - the inside must be strictly smaller to compensate.\n\n`count_until(\"0\", True)` counts `\"0\"` itself (1), so subtract it when the middle is strobogrammatic: `1 − 1 = 0`. Pair `1↔1` contributes nothing.",
          pseudoLine: 13,
          codeLine: 28,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_until", args: 'bound="0" · allow_zero=True', state: "active" },
                { name: "count_until", args: 'bound="100"', state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "inside count",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdictText: 'mid "0" is strobogrammatic → exclude the tie',
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: "'1'" },
                { name: "bound[-1]", value: "'0'" },
                { name: "b ≤ bound[-1]?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pairs 6, 8, 9 are too big",
          body:
            "Every remaining pair starts with a digit greater than `'1'` - neither `<` nor `==` fires, so they add nothing at this level.\n\nThe length-3 part so far: `count = 0`.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "pairs (digit → rotated)",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9", state: "muted" },
                { key: "8", value: "8", state: "muted" },
                { key: "9", value: "6", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bound[0]", value: "'1'" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add shorter lengths: 3 + 4 = 7",
          body:
            "The bound has 3 digits, so every 1- and 2-digit strobogrammatic number is automatically ≤ 100: `full(1) = 3` and `full(2) = 4`.\n\n`C(100) = 0 + 7 = 7`.",
          pseudoLine: 14,
          codeLine: 30,
          visual: [
            {
              kind: "calc",
              label: "C(100)",
              left: "3",
              op: "+",
              right: "4",
              result: "7",
              verdictText: "full(1) + full(2)",
            },
            {
              kind: "hash",
              label: "shorter lengths",
              entries: [
                { key: "1-digit", value: "0, 1, 8" },
                { key: "2-digit", value: "11, 69, 88, 96" },
              ],
            },
          ],
        },
        {
          title: "C(50): pair 1↔1 is smaller",
          body:
            "For bound `\"50\"` the first digit is `'5'`. Pair `1↔1` has `a = '1' < '5'`, so any inside is allowed - even with leading zeros, because the outer digit is already nonzero.\n\n`inner(0) = 1`: the only inside is the empty string, giving `11`.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count_until", args: 'bound="50" · allow_zero=False', state: "active" }],
            },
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
              kind: "vars",
              items: [
                { name: "a", value: "'1'" },
                { name: "bound[0]", value: "'5'" },
                { name: "a < bound[0]", value: "yes" },
                { name: "inner(0)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Nothing else fits: C(50) = 4",
          body:
            "`6↔9`, `8↔8`, `9↔6` all start above `'5'`, so they add nothing. Shorter lengths add `full(1) = 3`, giving `C(50) = 1 + 3 = 4`.\n\nSanity check: `0`, `1`, `8`, `11` are the four strobogrammatic numbers ≤ 50.",
          pseudoLine: 14,
          codeLine: 30,
          visual: [
            {
              kind: "calc",
              label: "C(50)",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdictText: "the 11 branch + shorter lengths",
            },
            {
              kind: "array",
              label: "strobogrammatic ≤ 50",
              values: ["0", "1", "8", "11"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Is 50 itself strobogrammatic?",
          body:
            "`is_stro(\"50\")` compares `'5'` with the mirror of `'0'`, which is `'0'` - not equal, so the add-back term is 0.",
          pseudoLine: 16,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "0"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "mirror",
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
                { name: "mirror('0')", value: "'0'" },
                { name: "s[0]", value: "'5'" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "7 − 4 + 0 = 3",
          body:
            "`C(100) − C(50) + 0 = 7 − 4 = 3`. The three numbers are `69`, `88` and `96`.\n\nNo candidate string of the range was ever built - only digit comparisons and a few small counts.",
          pseudoLine: 16,
          codeLine: 33,
          visual: [
            {
              kind: "calc",
              left: "7",
              op: "−",
              right: "4",
              result: "3",
              verdict: "match",
              verdictText: "+ 0 → answer 3",
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "69 · 88 · 96",
            },
          ],
        },
      ],
    },
  ],
};
