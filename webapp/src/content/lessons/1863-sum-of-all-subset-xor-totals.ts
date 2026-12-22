import type { Lesson } from "../../lib/types";

export const sumOfAllSubsetXORTotals: Lesson = {
  question: 1863,
  statement:
    "The XOR total of an array is the bitwise XOR of all its elements, or `0` if the array is empty. Given `nums`, return the sum of the XOR totals of every subset of `nums` - subsets that pick the same values from different indices count separately.",
  example: {
    input: "nums = [1, 3]",
    output: "6",
    explanation: "Subsets: [] → 0, [1] → 1, [3] → 3, [1,3] → 2. Their totals sum to 6.",
  },
  tags: ["Array", "Math", "Bit Manipulation", "Recursion"],
  approaches: [
    {
      id: "dfs-subsets",
      name: "DFS over subsets",
      tagline: "Every subset is a sequence of skip/take choices. Walk the decision tree and add up the XOR at each leaf.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "dfs(i, current):",
        "    if i == len(nums):",
        "        return current",
        "    return dfs(i + 1, current) + dfs(i + 1, current ^ nums[i])",
        "return dfs(0, 0)",
      ],
      code: `def subset_xor_sum(nums):
    def dfs(i, current):
        if i == len(nums):
            return current
        return dfs(i + 1, current) + dfs(i + 1, current ^ nums[i])
    return dfs(0, 0)`,
      steps: [
        {
          title: "dfs(0, 0): not a leaf yet",
          body:
            "`i = 0` means we are deciding about `nums[0] = 1`, and `current = 0` is the XOR of the elements chosen so far (none).\n\nSince `i = 0` differs from `len(nums) = 2`, the base case does not fire - the call splits into a skip branch and a take branch.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "deciding about nums[0]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "i=0 · current=0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "len(nums)", value: "2" },
                { name: "leaf?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Skip 1: dfs(1, 0)",
          body:
            "The first recursive call leaves `nums[0]` out. `current` stays 0 because skipping adds nothing to the XOR.\n\nCell 0 is marked as excluded for this branch.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "i=1 · current=0", state: "active" },
                { name: "dfs(0, 0)", args: "waiting for the skip result", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Skip 3 → leaf returns 0",
          body:
            "At `i = 1` we skip `nums[1] = 3` as well, calling `dfs(2, 0)`. Now `i = 2` equals `len(nums)`, so the base case fires and returns `current = 0`.\n\nThis leaf is the empty subset `[]`, whose XOR total is 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3],
              states: { 0: "out", 1: "out" },
              caption: "subset so far: []",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0)", args: "i=2 · leaf → returns 0", state: "returning" },
                { name: "dfs(1, 0)", args: "i=1 · current=0", state: "active" },
                { name: "dfs(0, 0)", args: "i=0 · current=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take 3: 0 ^ 3 = 3",
          body:
            "Back at `i = 1`, the second call includes `nums[1] = 3`. Compute the new XOR first: `0 ^ 3 = 3`.\n\n`dfs(2, 3)` is again a leaf, so it returns 3 - the XOR total of the subset `[3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "^", right: "3", result: "3" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3],
              states: { 0: "out", 1: "found" },
              caption: "subset so far: [3]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 3)", args: "i=2 · leaf → returns 3", state: "returning" },
                { name: "dfs(1, 0)", args: "i=1 · current=0", state: "active" },
                { name: "dfs(0, 0)", args: "i=0 · current=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 0) = 0 + 3 = 3",
          body:
            "The two leaves under `dfs(1, 0)` returned 0 and 3, and the parent adds them: `0 + 3 = 3`.\n\nThat is exactly the sum of XOR totals of all subsets of `[3]`: `[] → 0` and `[3] → 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "returns 0 + 3 = 3", state: "returning" },
                { name: "dfs(0, 0)", args: "waiting for the skip result", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take 1: 0 ^ 1 = 1",
          body:
            "Now the root's take branch: include `nums[0] = 1`, so the XOR becomes `0 ^ 1 = 1` and we call `dfs(1, 1)`.\n\nWe are now exploring subsets that contain 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
              caption: "subset so far: [1]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "i=1 · current=1", state: "active" },
                { name: "dfs(0, 0)", args: "waiting for the take result", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Skip 3 → leaf returns 1",
          body:
            "At `i = 1` with `current = 1`, skipping 3 calls `dfs(2, 1)` - a leaf, returning 1.\n\nThis is the subset `[1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3],
              states: { 0: "found", 1: "out" },
              caption: "subset so far: [1]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", args: "leaf → returns 1", state: "returning" },
                { name: "dfs(1, 1)", args: "i=1 · current=1", state: "active" },
                { name: "dfs(0, 0)", args: "i=0 · current=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take 3: 1 ^ 3 = 2",
          body:
            "Including 3 flips the XOR: `1 ^ 3 = 2` (binary `01 ^ 11 = 10`). `dfs(2, 2)` is a leaf and returns 2.\n\nThis is the subset `[1, 3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "^", right: "3", result: "2" },
            {
              kind: "array",
              label: "nums",
              values: [1, 3],
              states: { 0: "found", 1: "found" },
              caption: "subset so far: [1, 3]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "leaf → returns 2", state: "returning" },
                { name: "dfs(1, 1)", args: "i=1 · current=1", state: "active" },
                { name: "dfs(0, 0)", args: "i=0 · current=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 1) = 1 + 2 = 3",
          body:
            "The leaves 1 and 2 add up to 3 - the XOR-total sum over all subsets of `[3]` when 1 is already in the prefix.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "returns 1 + 2 = 3", state: "returning" },
                { name: "dfs(0, 0)", args: "waiting for the take result", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: 3 + 3 = 6",
          body:
            "Finally `dfs(0, 0)` adds the skip result and the take result: `3 + 3 = 6`.\n\nAll 2² = 4 subsets were visited exactly once - this is the answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match" },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "0 + 1 + 3 + 2 over the four subsets",
            },
          ],
        },
      ],
    },
    {
      id: "xor-list",
      name: "Grow the XOR list",
      tagline: "Keep one XOR total per subset built so far; each new number doubles the list by XOR-ing itself into every entry.",
      time: "O(2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "xors = [0]",
        "for num in nums:",
        "    xors += [x ^ num for x in xors]",
        "return sum(xors)",
      ],
      code: `def subset_xor_sum(nums):
    xors = [0]
    for num in nums:
        xors += [x ^ num for x in xors]
    return sum(xors)`,
      steps: [
        {
          title: "xors = [0]",
          body:
            "Keep one XOR total per subset built so far. Before choosing anything there is exactly one subset - the empty one - with XOR 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "xors",
              values: [0],
              states: { 0: "active" },
              indexLabels: ["[]"],
              caption: "[] → 0",
            },
          ],
        },
        {
          title: "num = 1: XOR it into 0",
          body:
            "For the new number 1, every existing subset gains a twin that includes 1. Its XOR is the old total XORed with 1: `0 ^ 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            {
              kind: "array",
              label: "xors",
              values: [0],
              states: { 0: "active" },
              indexLabels: ["[]"],
              caption: "the one existing total",
            },
          ],
        },
        {
          title: "Append: xors = [0, 1]",
          body:
            "The new totals are appended to the old ones, so `xors` doubles: `[0, 1]`.\n\nThey correspond to `[] → 0` and `[1] → 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "xors",
              values: [0, 1],
              states: { 1: "found" },
              indexLabels: ["[]", "[1]"],
            },
          ],
        },
        {
          title: "num = 3: XOR it into every total",
          body:
            "Now 3 joins the family. Each of the two existing totals produces a twin: `0 ^ 3 = 3` and `1 ^ 3 = 2`.\n\nThe old entries are not replaced - the twins are copied alongside them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "0", op: "^", right: "3", result: "3" },
            { kind: "calc", left: "1", op: "^", right: "3", result: "2" },
            {
              kind: "array",
              label: "xors (old)",
              values: [0, 1],
              states: { 0: "active", 1: "compare" },
              indexLabels: ["[]", "[1]"],
            },
          ],
        },
        {
          title: "Append: xors = [0, 1, 3, 2]",
          body:
            "After the second round there is one entry per subset of `[1, 3]` - four of them.\n\n`[] → 0`, `[1] → 1`, `[3] → 3`, `[1,3] → 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "xors",
              values: [0, 1, 3, 2],
              states: { 2: "found", 3: "found" },
              indexLabels: ["[]", "[1]", "[3]", "[1,3]"],
              caption: "new values are the twins created by num = 3",
            },
          ],
        },
        {
          title: "Sum: 0 + 1 + 3 + 2 = 6",
          body:
            "The final line adds every XOR total: `0 + 1 + 3 + 2 = 6`.\n\nThere are 2ⁿ totals, so this approach is exponential - the next one avoids building them at all.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "xors",
              values: [0, 1, 3, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return sum(xors)", value: "6", sub: "0 + 1 + 3 + 2" },
          ],
        },
      ],
    },
    {
      id: "bit-contribution",
      name: "Bit contribution",
      tagline: "Each bit that appears anywhere is set in exactly half of the 2ⁿ subsets - so OR the numbers and shift left n-1.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "combined = 0",
        "for num in nums:",
        "    combined |= num",
        "return combined << (len(nums) - 1)",
      ],
      code: `def subset_xor_sum(nums):
    combined = 0
    for num in nums:
        combined |= num
    return combined << (len(nums) - 1)`,
      steps: [
        {
          title: "Fold with OR: combined = 0",
          body:
            "OR keeps a bit if it appears in any number. Starting from 0, fold every number in with `combined |= num`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "vars", items: [{ name: "combined", value: "0" }] }],
        },
        {
          title: "0 | 1 = 1",
          body:
            "First number: `0 | 1 = 1`. In binary `000 | 001 = 001`, so bit 0 is now marked as present.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "0", op: "|", right: "1", result: "1" },
            {
              kind: "array",
              label: "1 in binary",
              chars: true,
              values: ["0", "1"],
              indexLabels: [1, 0],
              states: { 1: "found" },
              caption: "bit 0 is set",
            },
          ],
        },
        {
          title: "1 | 3 = 3",
          body:
            "Second number: `1 | 3 = 3`, i.e. `01 | 11 = 11`. Now both bit 0 and bit 1 are set in `combined`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "01", op: "|", right: "11", result: "11" },
            {
              kind: "array",
              label: "combined = 3",
              chars: true,
              values: ["1", "1"],
              indexLabels: [1, 0],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Every set bit lives in half the subsets",
          body:
            "There are `2ⁿ = 4` subsets. Take bit 0: 1 has it, 3 does not - among the remaining choices exactly half of the subsets include it an odd number of times.\n\nSo each set bit appears in `2ⁿ⁻¹ = 2` subsets. Check against the four XOR totals: bit 0 is set in 1 and 3, bit 1 in 3 and 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "all subset XORs",
              values: [0, 1, 3, 2],
              indexLabels: ["[]", "[1]", "[3]", "[1,3]"],
              states: { 1: "active", 2: "found", 3: "compare" },
              caption: "bit 0: 1, 3 · bit 1: 3, 2",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "subsets", value: "2² = 4" },
                { name: "subsets per bit", value: "2¹ = 2" },
              ],
            },
          ],
        },
        {
          title: "Add each bit's contribution",
          body:
            "Bit 0 is worth 1 and appears in 2 subsets → `1 · 2 = 2`. Bit 1 is worth 2 and appears in 2 subsets → `2 · 2 = 4`.\n\nTotal: `2 + 4 = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              label: "contributions",
              items: [
                { name: "bit 0", value: "1 · 2 = 2" },
                { name: "bit 1", value: "2 · 2 = 4" },
                { name: "total", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Shift: 3 << 1 = 6",
          body:
            "Multiplying by `2ⁿ⁻¹` is just a left shift. `3 = 11₂` shifted by 1 becomes `110₂ = 6`.\n\nSanity check with the second example: `5 | 1 | 6 = 7` and `7 << 2 = 28`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: "<<", right: "1", result: "6", verdict: "match" },
            {
              kind: "array",
              label: "3 shifted left by 1",
              chars: true,
              values: ["1", "1", "0"],
              indexLabels: [2, 1, 0],
              states: { 0: "found" },
              caption: "11 → 110",
            },
            { kind: "answer", label: "return", value: "6", sub: "combined << (n - 1) = 3 << 1" },
          ],
        },
      ],
    },
  ],
};
