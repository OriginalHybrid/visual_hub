import type { Lesson } from "../../lib/types";

export const concatenationOfArray: Lesson = {
  question: 1929,
  statement:
    "Given an integer array `nums` of length `n`, return an array `ans` of length `2n` where `ans[i] == nums[i]` and `ans[i + n] == nums[i]` for every `0 <= i < n`. In other words, `ans` is `nums` concatenated with itself.",
  example: {
    input: "nums = [1,2,1]",
    output: "[1,2,1,1,2,1]",
    explanation:
      "ans = [nums[0], nums[1], nums[2], nums[0], nums[1], nums[2]] = [1,2,1,1,2,1].",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "index-modulo",
      name: "Index modulo",
      tagline: "Fill 2n cells one at a time, wrapping the source index with i % n.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "ans = [0] * (2 * n)",
        "for i in range(2 * n):",
        "    ans[i] = nums[i % n]",
        "return ans",
      ],
      code: `def get_concatenation(nums):
    n = len(nums)
    ans = [0] * (2 * n)
    for i in range(2 * n):
        ans[i] = nums[i % n]
    return ans`,
      steps: [
        {
          title: "n = 3 → 6 answer slots",
          body:
            "`nums` holds three values, so the answer must hold two copies: `2 * n = 6` cells.\n\nThe formula for every cell is `ans[i] = nums[i % n]` - read `nums` at index `i`, wrapped back into range.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 1] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "2 * n", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Allocate six zero cells",
          body:
            "`ans = [0] * (2 * n)` creates the six slots we are about to overwrite one by one. They all start at 0 - nothing has been copied yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 1] },
            {
              kind: "array",
              label: "ans",
              values: [0, 0, 0, 0, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "six placeholders waiting to be filled",
            },
          ],
        },
        {
          title: "i = 0 copies nums[0]",
          body:
            "Compute the source index first: `0 % 3 = 0`, so we read `nums[0] = 1` and write it into `ans[0]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i % n", index: 0 }],
            },
            { kind: "calc", label: "source index", left: "0", op: "%", right: "3", result: "0" },
            {
              kind: "array",
              label: "ans",
              values: [1, 0, 0, 0, 0, 0],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
          ],
        },
        {
          title: "i = 1 copies nums[1]",
          body:
            "`1 % 3 = 1` → read `nums[1] = 2` → `ans[1] = 2`. The first two cells now match the first two values of `nums`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i % n", index: 1 }],
            },
            { kind: "calc", label: "source index", left: "1", op: "%", right: "3", result: "1" },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 0, 0, 0, 0],
              states: { 0: "found", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
          ],
        },
        {
          title: "i = 3 wraps back to 0",
          body:
            "`i = 2` completed the first copy. Now the modulo earns its keep: `3 % 3 = 0`, so the second half starts by re-reading `nums[0]`.\n\nThat wrap is exactly why the second half is a copy of the first.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "i % n", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "source index", left: "3", op: "%", right: "3", result: "0" },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 1, 1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "muted", 5: "muted" },
            },
          ],
        },
        {
          title: "i = 5 fills the last cell",
          body:
            "The final iteration: `5 % 3 = 2` → `nums[2] = 1` → `ans[5] = 1`. All six cells are now filled.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i % n", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "source index", left: "5", op: "%", right: "3", result: "2" },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 1, 1, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
            },
          ],
        },
        {
          title: "Return ans",
          body:
            "The loop ran `2n = 6` times and each cell was written exactly once. Building the answer takes O(n) time and O(n) space - the result is simply the input repeated.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 1, 1, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[1,2,1,1,2,1]", sub: "nums + nums, one cell at a time" },
          ],
        },
      ],
    },
    {
      id: "extend-copy",
      name: "Extend a copy",
      tagline: "Copy nums once, then append every element again. No index math needed.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: ["ans = list(nums)", "for x in nums:", "    ans.append(x)", "return ans"],
      code: `def get_concatenation(nums):
    ans = list(nums)
    for x in nums:
        ans.append(x)
    return ans`,
      steps: [
        {
          title: "Start from a copy",
          body:
            "`list(nums)` makes an independent copy with the same three values. From here on we grow `ans`, never `nums`.\n\nThat matters: appending to the list we are iterating over would never end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 1] },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "an independent copy",
            },
          ],
        },
        {
          title: "x = 1 → append 1",
          body:
            "The loop walks the original `nums`. The first value is 1, so `ans.append(1)` makes the list one longer.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
          ],
        },
        {
          title: "x = 2 → append 2",
          body:
            "Second value is 2 - append it. The tail of `ans` keeps growing while the loop's source stays fixed at three elements.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
          ],
        },
        {
          title: "x = 1 → append 1",
          body:
            "Last value is 1 again, so `ans` ends as `[1,2,1,1,2,1]` - the first copy followed by a second copy, in the original order.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 1, 1, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
            },
          ],
        },
        {
          title: "Return ans",
          body:
            "One pass over `nums`, one append per element: O(n) time and O(n) space for the result. The same idea is `ans.extend(nums)` in one call.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 1, 1, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[1,2,1,1,2,1]", sub: "copy + one appended copy" },
          ],
        },
      ],
    },
    {
      id: "slice-concat",
      name: "Slice concatenation",
      tagline: "Python's + on lists already returns both copies back to back - one expression.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: ["# + on lists joins them; it does not add numbers", "doubled = nums + nums", "return doubled"],
      code: `def get_concatenation(nums):
    doubled = nums + nums
    return doubled`,
      steps: [
        {
          title: "List + list, not numbers",
          body:
            "In Python, `+` on two lists returns a **new** list: the left list followed by the right list. `[1,2,1] + [1,2,1]` has six elements - it never adds the values.\n\nSo the whole problem is one concatenation.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 1] },
            {
              kind: "vars",
              items: [
                { name: "nums", value: "[1,2,1]" },
                { name: "nums + nums", value: "2 copies · 6 items", state: "active" },
              ],
            },
          ],
        },
        {
          title: "First operand: indices 0..2",
          body:
            "Read the left side of `+` first. It contributes `nums` exactly as it is: three cells.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "left copy",
              values: [1, 2, 1],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "the first operand",
            },
          ],
        },
        {
          title: "Second operand: the same cells again",
          body:
            "The right side contributes the same three values once more, placed immediately after the first copy. Nothing is deduplicated - duplicates are the point.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "doubled",
              values: [1, 2, 1, 1, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "active", 5: "active" },
              caption: "left copy (green) then right copy (blue)",
            },
          ],
        },
        {
          title: "Mirror check: ans[i + 3] == nums[i]",
          body:
            "The requirement from the statement holds by construction: position 3 repeats position 0, 4 repeats 1, 5 repeats 2.\n\nThe connectors show each pair.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "doubled",
              values: [1, 2, 1, 1, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 0, to: 3, label: "+3", tone: "mint" },
                { from: 1, to: 4, label: "+3", tone: "mint" },
                { from: 2, to: 5, label: "+3", tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Return doubled",
          body:
            "One expression, O(n) time and O(n) space. `nums * 2` is the same operation written differently - and unlike `nums.extend(nums)`, neither mutates the input.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "doubled",
              values: [1, 2, 1, 1, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[1,2,1,1,2,1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
