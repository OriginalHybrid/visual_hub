import type { Lesson } from "../../lib/types";

export const splittingAStringIntoDescendingConsecutiveValues: Lesson = {
  question: 1849,
  statement:
    "Given a string `s` of digits, return `true` if you can split it into two or more non-empty substrings whose numeric values are in descending consecutive order - each value exactly one less than the previous. Leading zeros are allowed.",
  example: {
    input: 's = "050043"',
    output: "true",
    explanation: '"05" | "004" | "3" → 5, 4, 3.',
  },
  tags: ["String", "Backtracking"],
  approaches: [
    {
      id: "all-cut-patterns",
      name: "Every cut pattern",
      tagline: "Enumerate every way to cut the string, convert the parts, and check the chain.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "for mask in 1 .. 2^(n-1) - 1:",
        "    parts, start = [], 0",
        "    for i in 0 .. n-2: if bit i of mask: cut after i",
        "    parts.append(s[start:])",
        "    if len(parts) < 2: continue",
        "    nums = [int(p) for p in parts]",
        "    if nums[i] == nums[i+1] + 1 for all i: return True",
        "return False",
      ],
      code: `def split_string(s):
    n = len(s)
    for mask in range(1, 1 << (n - 1)):
        parts, start = [], 0
        for i in range(n - 1):
            if mask >> i & 1:
                parts.append(s[start:i + 1])
                start = i + 1
        parts.append(s[start:])
        if len(parts) < 2:
            continue
        nums = [int(p) for p in parts]
        if all(nums[i] == nums[i + 1] + 1 for i in range(len(nums) - 1)):
            return True
    return False`,
      steps: [
        {
          title: "Five gaps → 31 masks",
          body:
            "A split is just a choice of cut positions. `s` has 6 characters, so there are 5 gaps and 2⁵ = 32 cut patterns.\n\nMask 0 means no cuts at all - a single part - so the loop only runs masks 1 through 31.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              caption: "gaps sit between neighbouring characters",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "gaps", value: "5" },
                { name: "masks tried", value: "1..31" },
              ],
            },
          ],
        },
        {
          title: "Mask 1: cut after 0",
          body:
            "Bit 0 is set, so the first part is `s[0:1] = '0'`. The final `s[start:]` appends the rest.\n\nParts: `['0', '50043']`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: { 0: "active" },
              caption: "cut after index 0",
            },
            { kind: "array", label: "parts", values: ["0", "50043"] },
          ],
        },
        {
          title: "Values 0 and 50043",
          body:
            "Convert the parts to integers: `0` and `50043`. The comparison needs numbers, not digit strings - `'05'` and `'5'` are different strings but the same number.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 50043],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "nums[0]", value: "0" },
                { name: "nums[1]", value: "50043" },
              ],
            },
          ],
        },
        {
          title: "0 ≠ 50043 + 1 → reject",
          body:
            "The chain check asks `nums[i] == nums[i+1] + 1`: is `0` equal to `50043 + 1 = 50044`? No - mask 1 is thrown away.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 50043],
              states: { 0: "out", 1: "out" },
              connectors: [{ from: 0, to: 1, label: "needs +1", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "50043",
              op: "+",
              right: "1",
              result: "50044",
              verdict: "too-big",
              verdictText: "next would be 50044, but it is 0",
            },
          ],
        },
        {
          title: "Masks 2–17 fail too",
          body:
            "Take mask 2 as a second example: cut after index 1 gives `['05', '0043']` → `[5, 43]`, and `5 ≠ 43 + 1 = 44`.\n\nEvery mask up to 17 is rejected the same way, so the scan moves on.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: { 1: "active" },
              caption: "mask 2 = cut after index 1",
            },
            {
              kind: "array",
              label: "parts",
              values: ["05", "0043"],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "nums", value: "[5, 43]" },
                { name: "needed", value: "44" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Mask 18 = 10010₂",
          body:
            "Mask 18 in binary is `10010`: bits 1 and 4 are set. Cut after index 1 and after index 4.\n\nThat gives `s[0:2] = '05'`, `s[2:5] = '004'` and the tail `s[5:] = '3'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: { 1: "active", 4: "active" },
              caption: "cuts after index 1 and 4",
            },
            { kind: "array", label: "parts", values: ["05", "004", "3"] },
          ],
        },
        {
          title: "Values 5, 4, 3",
          body:
            "Convert each part: `'05' → 5`, `'004' → 4`, `'3' → 3`. Leading zeros vanish when the string becomes an int.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "part → int",
              entries: [
                { key: "05", value: "5" },
                { key: "004", value: "4" },
                { key: "3", value: "3" },
              ],
            },
            { kind: "array", label: "nums", values: [5, 4, 3] },
          ],
        },
        {
          title: "5 = 4+1, 4 = 3+1 → true",
          body:
            "Both pairs satisfy `nums[i] == nums[i+1] + 1`, so the first passing mask returns `True`.\n\nIn the worst case - no split exists - all 2^(n−1) − 1 masks are scanned. The next approach prunes those branches while building numbers.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 4, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1, label: "−1", tone: "mint" },
                { from: 1, to: 2, label: "−1", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "5 follows 4",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: '"05" | "004" | "3" → 5, 4, 3',
            },
          ],
        },
      ],
    },
    {
      id: "pruned-backtracking",
      name: "Backtracking with pruning",
      tagline:
        "Grow the next number digit by digit and stop as soon as it can no longer be prev − 1.",
      time: "O(n²)",
      space: "O(n) recursion",
      pseudocode: [
        "dfs(i, prev, count):",
        "    if i == len(s): return count >= 2",
        "    num = 0",
        "    for j from i to len(s)-1:",
        "        num = num * 10 + int(s[j])",
        "        if prev >= 0 and num >= prev: break",
        "        if (prev == -1 or num == prev-1) and dfs(j+1, num, count+1):",
        "            return True",
        "    return False",
        "return dfs(0, -1, 0)",
      ],
      code: `def split_string(s):
    def dfs(i, prev, count):
        if i == len(s):
            return count >= 2
        num = 0
        for j in range(i, len(s)):
            num = num * 10 + int(s[j])
            if prev >= 0 and num >= prev:
                break
            if (prev == -1 or num == prev - 1) and dfs(j + 1, num, count + 1):
                return True
        return False

    return dfs(0, -1, 0)`,
      steps: [
        {
          title: "First call: dfs(0, −1, 0)",
          body:
            "`i` is where the next part starts, `prev` is the previous number (−1 = none yet) and `count` is how many parts we have made.\n\nAt the top level any first number is allowed.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0 · prev=−1 · count=0", state: "active" }],
            },
          ],
        },
        {
          title: "First number 0 → recurse",
          body:
            "`j = 0` builds `num = 0`. Since `prev = −1` there is no constraint yet, so this is accepted and we recurse with `dfs(1, 0, 1)`.\n\nThe next part will have to be `0 - 1 = -1` - impossible, but the code only finds that out inside the call.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "−1" },
                { name: "num", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1 · prev=0 · count=1", state: "active" },
                { name: "dfs", args: "i=0 · prev=−1 · count=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next must be −1: 5 ≥ 0 → break",
          body:
            "Inside `dfs(1, 0, 1)` the first prefix is `5`. It is already `>= prev = 0`, and prefixes never shrink, so none can ever equal `prev - 1 = -1`.\n\n`break` abandons the whole loop and returns `False`.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why break is safe",
            text: "num never decreases as j moves right. Once num >= prev, every longer prefix is >= prev too - none can be exactly prev − 1.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "0" },
                { name: "needed", value: "−1", state: "muted" },
                { name: "built", value: "5", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1 · prev=0 · count=1", state: "active" },
                { name: "dfs", args: "i=0 · prev=−1 · count=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: try '05' = 5",
          body:
            "The branch failed, so the top-level loop continues: `j = 1` builds `num = 5`. `prev` is still −1, so accept it and recurse `dfs(2, 5, 1)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "−1" },
                { name: "num", value: "5", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=2 · prev=5 · count=1", state: "active" },
                { name: "dfs", args: "i=0 · prev=−1 · count=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From index 2: build 0, 0, 4",
          body:
            "Inside `dfs(2, 5, 1)` the prefixes are `0`, `00` and `004` → `0`, `0`, `4`.\n\nThe first two are not `5 - 1 = 4`, so only the third one can recurse.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              window: { from: 2, to: 4 },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "5" },
                { name: "needed", value: "4" },
                { name: "num", value: "0 → 0 → 4" },
              ],
            },
          ],
        },
        {
          title: "Only 4 = 5−1 → recurse",
          body:
            "Check `num == prev - 1`: `4 == 4`. Recurse with `dfs(5, 4, 2)` - the part `004` is locked in.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "004 equals 4",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=5 · prev=4 · count=2", state: "active" },
                { name: "dfs", args: "i=2 · prev=5 · count=1", state: "waiting" },
                { name: "dfs", args: "i=0 · prev=−1 · count=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(5, 4, 2): 3 = 4−1",
          body:
            "The last part is `3`: `num = 3 < prev = 4`, so no break, and `3 == 4 - 1` recurses `dfs(6, 3, 3)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "found",
              },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 follows 4",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=6 · prev=3 · count=3", state: "active" },
                { name: "dfs", args: "i=5 · prev=4 · count=2", state: "waiting" },
                { name: "dfs", args: "i=2 · prev=5 · count=1", state: "waiting" },
                { name: "dfs", args: "i=0 · prev=−1 · count=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "End of string, 3 parts → true",
          body:
            "`i = 6` equals `len(s)`, so the base case checks `count >= 2`: 3 parts is enough. Every waiting frame gets `True` back and the answer unwinds to the top.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "5", "0", "0", "4", "3"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
              },
              caption: "all digits consumed",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=6 · prev=3 · count=3", state: "returning" },
                { name: "dfs", args: "i=5 · prev=4 · count=2", state: "waiting" },
                { name: "dfs", args: "i=2 · prev=5 · count=1", state: "waiting" },
                { name: "dfs", args: "i=0 · prev=−1 · count=0", state: "waiting" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "05 | 004 | 3",
            },
          ],
        },
      ],
    },
  ],
};
