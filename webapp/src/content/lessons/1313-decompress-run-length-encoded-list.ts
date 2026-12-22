import type { Lesson } from "../../lib/types";

export const decompressRLElist: Lesson = {
  question: 1313,
  statement:
    "We are given a list `nums` of integers representing a list compressed with run-length encoding. Consider each adjacent pair `[freq, val] = [nums[2i], nums[2i+1]]`: for each pair there are `freq` elements with value `val` concatenated into a sublist. Concatenate all the sublists from left to right and return the decompressed list.",
  example: {
    input: "nums = [1, 2, 3, 4]",
    output: "[2, 4, 4, 4]",
    explanation:
      "The pair [1, 2] gives one copy of 2; the pair [3, 4] gives three copies of 4. [2] + [4, 4, 4] = [2, 4, 4, 4].",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "nested-loops",
      name: "Nested loops",
      tagline: "Read each pair and append its copies one at a time.",
      time: "O(n + F)",
      space: "O(F)",
      pseudocode: [
        "result = []",
        "for i in range(0, len(nums), 2):",
        "    freq, val = nums[i], nums[i + 1]",
        "    for _ in range(freq):",
        "        result.append(val)",
        "return result",
      ],
      code: `def decompress_rle(nums):
    result = []
    for i in range(0, len(nums), 2):
        freq, val = nums[i], nums[i + 1]
        for _ in range(freq):
            result.append(val)
    return result`,
      steps: [
        {
          title: "Pair up the numbers",
          body:
            "`nums` is read in pairs: the even index holds a **frequency**, the next index holds the **value** to repeat. `i` jumps by 2, so it always lands on a frequency.\n\nFor `[1, 2, 3, 4]` the pairs are `(1, 2)` and `(3, 4)` - that is F = 1 + 3 = 4 copies in total.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "freq, val", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "First pair: freq = 1, val = 2",
          body:
            "Read both cells of the current pair: `freq = nums[0] = 1` and `val = nums[1] = 2`.\n\nThat means: append the value 2 exactly once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "freq", value: "1" },
                { name: "val", value: "2" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Append 2 once",
          body:
            "The inner loop runs `freq = 1` time and appends `val = 2`, so `result` becomes `[2]`.\n\nIf `freq` had been 5, this same line would have run five times.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "result",
              values: [2],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Next pair: i = 2",
          body:
            "`i` advances by 2, and the first pair is fully consumed.\n\nThe cells at indexes 2 and 3 hold `(3, 4)`: repeat the value 4 three times.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "freq, val", tone: "amber" }],
            },
            {
              kind: "array",
              label: "result",
              values: [2],
              states: { 0: "visited" },
            },
          ],
        },
        {
          title: "Second pair: freq = 3, val = 4",
          body:
            "`freq = nums[2] = 3` and `val = nums[3] = 4`. The inner loop will now run three times, appending a 4 on each pass.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "freq", value: "3" },
                { name: "val", value: "4" },
                { name: "result", value: "[2]" },
              ],
            },
          ],
        },
        {
          title: "Append 4 (1 of 3)",
          body:
            "First copy: `result` grows to `[2, 4]`. Two iterations of the inner loop remain.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              values: [2, 4],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "vars", items: [{ name: "copies left", value: "2" }] },
          ],
        },
        {
          title: "Append 4 (2 of 3)",
          body:
            "Second copy: `result` becomes `[2, 4, 4]`. One iteration remains.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              values: [2, 4, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "vars", items: [{ name: "copies left", value: "1" }] },
          ],
        },
        {
          title: "Append 4 (3 of 3)",
          body:
            "Third copy: `result` is `[2, 4, 4, 4]` and the inner loop is done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              values: [2, 4, 4, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            { kind: "vars", items: [{ name: "copies left", value: "0" }] },
          ],
        },
        {
          title: "Return the result",
          body:
            "All pairs are consumed, so return `[2, 4, 4, 4]`.\n\nEvery appended element was touched once, so the work is proportional to the output size F.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "array",
              label: "result",
              values: [2, 4, 4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 4, 4, 4]", sub: "1 copy of 2, then 3 copies of 4" },
          ],
        },
      ],
    },
    {
      id: "extend-blocks",
      name: "Extend with repeated blocks",
      tagline: "Build each pair's block with [val] * freq, then splice it in with extend.",
      time: "O(n + F)",
      space: "O(F)",
      pseudocode: [
        "result = []",
        "for i in range(0, len(nums), 2):",
        "    freq, val = nums[i], nums[i + 1]",
        "    block = [val] * freq",
        "    result.extend(block)",
        "return result",
      ],
      code: `def decompress_rle(nums):
    result = []
    for i in range(0, len(nums), 2):
        freq, val = nums[i], nums[i + 1]
        block = [val] * freq
        result.extend(block)
    return result`,
      steps: [
        {
          title: "Build a block, then splice",
          body:
            "Instead of appending one copy at a time, build the whole block for a pair with `[val] * freq`, then `extend` the result with it.\n\n`extend` copies every element of the block in a single call - same output, fewer Python-level iterations.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pair 0 → block [2]",
          body:
            "`freq = 1`, `val = 2`, so `[val] * freq = [2] * 1 = [2]`.\n\nThe block is a temporary list holding the copies for this pair only.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "block",
              values: [2],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "freq", value: "1" }, { name: "val", value: "2" }] },
          ],
        },
        {
          title: "Extend result with [2]",
          body:
            "`result.extend([2])` appends the whole block at once: `result = [2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "block",
              values: [2],
              states: { 0: "muted" },
            },
            {
              kind: "array",
              label: "result",
              values: [2],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Pair 1 → block [4, 4, 4]",
          body:
            "`freq = 3`, `val = 4`, so `[4] * 3 = [4, 4, 4]`. One list operation creates all three copies.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "block",
              values: [4, 4, 4],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "freq", value: "3" }, { name: "val", value: "4" }] },
          ],
        },
        {
          title: "Extend: [2] + [4, 4, 4]",
          body:
            "`result.extend([4, 4, 4])` grows `result` to `[2, 4, 4, 4]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 4, 4, 4],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "Return `[2, 4, 4, 4]`.\n\nThe whole idea also fits in one comprehension: `[nums[i+1] for i in range(0, len(nums), 2) for _ in range(nums[i])]` - a block of copies for every pair, glued together.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 4, 4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 4, 4, 4]", sub: "block by block" },
          ],
        },
      ],
    },
    {
      id: "preallocate",
      name: "Preallocate and fill",
      tagline: "Count the copies first, allocate exactly once, then overwrite slices.",
      time: "O(n + F)",
      space: "O(F)",
      pseudocode: [
        "total = sum(nums[0::2])",
        "result = [0] * total",
        "pos = 0",
        "for i in range(0, len(nums), 2):",
        "    freq, val = nums[i], nums[i + 1]",
        "    result[pos:pos + freq] = [val] * freq",
        "    pos += freq",
        "return result",
      ],
      code: `def decompress_rle(nums):
    total = sum(nums[0::2])
    result = [0] * total
    pos = 0
    for i in range(0, len(nums), 2):
        freq, val = nums[i], nums[i + 1]
        result[pos:pos + freq] = [val] * freq
        pos += freq
    return result`,
      steps: [
        {
          title: "Count the copies first",
          body:
            "Every frequency sits at an even index: `nums[0::2]` is `[1, 3]`, summing to 4.\n\nKnowing the final size up front means `result` can be allocated once, exactly big enough - no resizing while appending.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "muted", 2: "active", 3: "muted" },
              pointers: [{ name: "freq", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "match",
              verdictText: "four slots needed",
            },
          ],
        },
        {
          title: "Allocate four slots",
          body:
            "`[0] * 4` creates `[0, 0, 0, 0]`. Every slot is a placeholder that a pair will overwrite later.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "pos = 0",
          body:
            "`pos` is the write cursor: the next copy goes to `result[pos]`. It starts at index 0, the first free slot.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0],
              pointers: [{ name: "pos", index: 0 }],
            },
          ],
        },
        {
          title: "Pair 0: write [0:1] = [2]",
          body:
            "Pair `(1, 2)` needs one slot: `result[0:1] = [2]` overwrites index 0 with 2.\n\nThe slice length equals `freq`, so the list never changes size.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "result",
              values: [2, 0, 0, 0],
              states: { 0: "found" },
              pointers: [{ name: "pos", index: 0 }],
            },
          ],
        },
        {
          title: "Advance pos: 0 + 1 = 1",
          body:
            "After writing one copy, move the cursor by `freq`: `pos = 0 + 1 = 1`.\n\nIndex 0 is finished and will never be touched again.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 0, 0, 0],
              states: { 0: "visited" },
              pointers: [{ name: "pos", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Pair 1: write [1:4] = [4, 4, 4]",
          body:
            "Pair `(3, 4)` needs three slots: `result[1:4] = [4, 4, 4]` fills indexes 1, 2 and 3 at once.\n\n`result` is now `[2, 4, 4, 4]` - exactly the size we allocated.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              values: [2, 4, 4, 4],
              states: { 0: "visited", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "pos", index: 1 }],
            },
          ],
        },
        {
          title: "Advance pos: 1 + 3 = 4",
          body:
            "`pos = 1 + 3 = 4`, which equals `total`: there is no free slot left.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 4, 4, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "4" },
                { name: "total", value: "4" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "Return the result",
          body:
            "Return `[2, 4, 4, 4]`.\n\nOne allocation and one slice write per pair - the fastest of the three in practice, still O(F) where F is the output size.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 4, 4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 4, 4, 4]", sub: "allocated once, filled by slices" },
          ],
        },
      ],
    },
  ],
};
