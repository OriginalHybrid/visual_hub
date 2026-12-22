import type { Lesson } from "../../lib/types";

export const maxChunksToMakeSorted: Lesson = {
  question: 769,
  statement:
    "You are given `arr`, a permutation of `[0, 1, ..., arr.length - 1]`. Split it into the maximum number of chunks, sort each chunk independently, and concatenate them - the result must be the fully sorted array. Return the largest number of chunks possible.",
  example: {
    input: "arr = [4, 3, 2, 1, 0]",
    output: "1",
    explanation:
      "A cut after index i is only valid when arr[0..i] holds exactly the values 0..i. Here that never happens before the last index, so the whole array stays one chunk. For [1, 0, 2, 3, 4] the answer would be 4.",
  },
  tags: ["Array", "Greedy", "Sorting", "Stack"],
  approaches: [
    {
      id: "sort-each-prefix",
      name: "Sort every prefix",
      tagline: "Cut after i only when arr[0..i] is exactly the set {0..i} - check by sorting the prefix.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "chunks = 0",
        "for i in 0..n-1:",
        "    prefix = sorted(arr[0..i])",
        "    if prefix == [0..i]:",
        "        chunks += 1",
        "return chunks",
      ],
      code: `def max_chunks_to_sorted(arr):
    chunks = 0
    for i in range(len(arr)):
        prefix = sorted(arr[:i + 1])
        if prefix == list(range(i + 1)):
            chunks += 1
    return chunks`,
      steps: [
        {
          title: "i = 0: sort the prefix [4]",
          body:
            "A cut after index `i` is legal exactly when the first `i + 1` cells are the values `0..i` in some order - sorting that chunk then fills positions `0..i` perfectly.\n\nThe first prefix is just `[4]`. Sorted it stays `[4]`, but position 0 needs 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
              caption: "prefix under test: arr[0..0]",
            },
            {
              kind: "vars",
              items: [
                { name: "sorted prefix", value: "[4]" },
                { name: "must equal", value: "[0]" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: [3, 4] vs [0, 1]",
          body:
            "Extend the prefix by one cell: `arr[0..1] = [4, 3]`. Sorted that is `[3, 4]`, while positions 0 and 1 need `[0, 1]`.\n\nStill no cut - a chunk holding 4 cannot sort into the front of the array.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
              caption: "prefix under test: arr[0..1]",
            },
            {
              kind: "vars",
              items: [
                { name: "sorted prefix", value: "[3, 4]" },
                { name: "must equal", value: "[0, 1]" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: [2, 3, 4] vs [0, 1, 2]",
          body:
            "Now the prefix is `[4, 3, 2]`. Sorted: `[2, 3, 4]`; required: `[0, 1, 2]`.\n\nThe smallest chunk value is 2, but position 0 must end up holding 0 - so 0 is still hiding later in the array and this cut would break it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
              caption: "prefix under test: arr[0..2]",
            },
            {
              kind: "vars",
              items: [
                { name: "sorted prefix", value: "[2, 3, 4]" },
                { name: "must equal", value: "[0, 1, 2]" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3: [1, 2, 3, 4] vs [0..3]",
          body:
            "The prefix is `[4, 3, 2, 1]`, sorted `[1, 2, 3, 4]`, while positions 0..3 need `[0, 1, 2, 3]`.\n\nOnly 0 is missing now - but it is still outside the prefix, so the sets differ.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
              caption: "prefix under test: arr[0..3]",
            },
            {
              kind: "vars",
              items: [
                { name: "sorted prefix", value: "[1, 2, 3, 4]" },
                { name: "must equal", value: "[0, 1, 2, 3]" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 4: the whole array finally matches",
          body:
            "The full prefix sorted is `[0, 1, 2, 3, 4]` - exactly the required `[0..4]`. Every value has found its home, so a cut here is valid (it is the last index, so it always is).\n\nFor a longer array, every earlier index where the sets match would already have been cut greedily.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 0, to: 4 },
              caption: "prefix under test: arr[0..4]",
            },
            {
              kind: "vars",
              items: [
                { name: "sorted prefix", value: "[0, 1, 2, 3, 4]" },
                { name: "must equal", value: "[0, 1, 2, 3, 4]" },
                { name: "match?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count the chunk",
          body:
            "The match increments `chunks` to 1. In general we cut at **every** index where the prefix is exactly `{0..i}`: such a cut can never hurt, because those values must occupy those positions in the sorted array anyway.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 0, to: 4 },
              caption: "one chunk: the only cut is at the end",
            },
            { kind: "vars", items: [{ name: "chunks", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "Nothing else is left to scan, so the answer is `1`.\n\nThis is correct but wasteful: for every index we re-sort the whole prefix, which is why it costs O(n² log n). The next approaches avoid the repeated sorting entirely.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "the whole array is one chunk" }],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Keep one entry per chunk, holding that chunk's maximum. A smaller number merges chunks until it fits.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for num in arr:",
        "    top = max(stack[-1], num) if stack else num",
        "    while stack and stack[-1] > num:",
        "        stack.pop()",
        "    stack.append(top)",
        "return len(stack)",
      ],
      code: `def max_chunks_to_sorted(arr):
    stack = []
    for num in arr:
        top = max(stack[-1], num) if stack else num
        while stack and stack[-1] > num:
            stack.pop()
        stack.append(top)
    return len(stack)`,
      steps: [
        {
          title: "Start a chunk with 4",
          body:
            "Think of the stack as the list of chunks decided so far - each entry is the **largest value** inside that chunk.\n\nThe stack is empty, so `4` opens the first chunk with ceiling `top = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "stack", label: "chunk ceilings", items: [{ value: "4", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "top", value: "4" }] },
          ],
        },
        {
          title: "Next is 3: compute the new ceiling",
          body:
            "Before touching the stack, compute `max(stack[-1], num) = max(4, 3) = 4`. That would be the ceiling if 3 merged into the chunk below it.\n\nNow compare: `4 > 3`, so the chunk on top cannot stay separate - its 4 would sit to the left of 3 but must sort after it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "stack", label: "chunk ceilings", items: [{ value: "4" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "max(4, 3)", value: "4" },
                { name: "4 > 3?", value: "yes → merge", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Merge: pop 4, push 4",
          body:
            "Pop the top chunk (ceiling 4) and merge 3 into the chunk below - which is now empty, so the merged chunk becomes the new top with ceiling `4`.\n\nThe stack `[4]` says: one chunk so far, and it reaches up to 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "stack", label: "chunk ceilings", items: [{ value: "4", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "chunks", value: "1", state: "found" }] },
          ],
        },
        {
          title: "num = 2: max(4, 2) = 4, merge again",
          body:
            "`max(4, 2) = 4`, and `4 > 2`, so 2 also merges into the same chunk: pop the 4, push the ceiling 4 back.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "stack", label: "chunk ceilings", items: [{ value: "4", state: "found" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "max(4, 2)", value: "4" },
                { name: "4 > 2?", value: "yes → merge", state: "active" },
              ],
            },
          ],
        },
        {
          title: "num = 1: max(4, 1) = 4, merge",
          body: "Same story: the ceiling stays 4 and `4 > 1`, so 1 joins the first chunk too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "stack", label: "chunk ceilings", items: [{ value: "4", state: "found" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "max(4, 1)", value: "4" },
                { name: "4 > 1?", value: "yes → merge", state: "active" },
              ],
            },
          ],
        },
        {
          title: "num = 0: the last merge",
          body:
            "`max(4, 0) = 4` and `4 > 0` - one final merge. The stack is still `[4]`: every element ended up in a single chunk, because 0 (which must sort first) was trapped behind 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "num", index: 4 }],
            },
            { kind: "stack", label: "chunk ceilings", items: [{ value: "4", state: "found" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "max(4, 0)", value: "4" },
                { name: "4 > 0?", value: "yes → merge", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Answer: one chunk",
          body:
            "Every merge removed one entry, so the number of chunks left is just `len(stack) = 1`.\n\nEach element is pushed once and popped at most once - O(n) total. Try `[1, 0, 2, 3, 4]`: only the first two merge, leaving 4 entries.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "chunk ceilings", items: [{ value: "4", state: "found" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "1", sub: "len(stack)" },
          ],
        },
      ],
    },
    {
      id: "prefix-max",
      name: "Prefix maximum",
      tagline: "The prefix {0..i} is complete exactly when its maximum equals i - then cut, in one pass.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "chunks = 0",
        "prefix_max = 0",
        "for i, v in enumerate(arr):",
        "    prefix_max = max(prefix_max, v)",
        "    if prefix_max == i:",
        "        chunks += 1",
        "return chunks",
      ],
      code: `def max_chunks_to_sorted(arr):
    chunks = 0
    prefix_max = 0
    for i, v in enumerate(arr):
        prefix_max = max(prefix_max, v)
        if prefix_max == i:
            chunks += 1
    return chunks`,
      steps: [
        {
          title: "i = 0: max(0, 4) = 4",
          body:
            "A prefix of length `i + 1` contains exactly the values `0..i` **if and only if** its maximum is `i` - all values are distinct, non-negative and at most `n - 1`, so a maximum of `i` forces the whole set `{0..i}`.\n\nTrack that running maximum. At `i = 0`, `max(0, 4) = 4`, and `4 ≠ 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "prefix_max", value: "max(0, 4) = 4", state: "active" },
                { name: "i", value: "0" },
                { name: "4 == 0?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: max(4, 3) = 4",
          body:
            "The running maximum only ever grows: `max(4, 3) = 4`. Since `4 ≠ 1`, the prefix `[4, 3]` is not `{0, 1}` - a cut here would be wrong.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "prefix_max", value: "max(4, 3) = 4", state: "active" },
                { name: "i", value: "1" },
                { name: "4 == 1?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: max(4, 2) = 4",
          body: "`max(4, 2) = 4` and `4 ≠ 2` - no cut. The maximum is stuck at 4 because 4 is still the largest thing seen.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "prefix_max", value: "max(4, 2) = 4", state: "active" },
                { name: "i", value: "2" },
                { name: "4 == 2?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3: max(4, 1) = 4",
          body: "`max(4, 1) = 4`, still not 3. Position 3 cannot be filled while 0 sits in the suffix.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "prefix_max", value: "max(4, 1) = 4", state: "active" },
                { name: "i", value: "3" },
                { name: "4 == 3?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 4: max(4, 0) = 4 == 4",
          body:
            "The final element is 0: `max(4, 0) = 4`. Now `prefix_max == i` for the first time - everything in `arr[0..4]` is exactly `{0..4}`, so the cut is safe.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "prefix_max", value: "max(4, 0) = 4", state: "active" },
                { name: "i", value: "4" },
                { name: "4 == 4?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cut here: chunks = 1",
          body:
            "Because the maximum equals the index, no value from the suffix is needed inside this prefix - so we can cut. `chunks` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 0, to: 4 },
              caption: "one chunk ends at index 4",
            },
            { kind: "vars", items: [{ name: "chunks", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return chunks = 1",
          body:
            "That was the only cut, so the answer is `1`.\n\nRun it on `[1, 0, 2, 3, 4]`: at `i = 1`, `max(1, 0) = 1 == 1` cuts, then 2, 3 and 4 each cut immediately - 4 chunks total. One pass, one counter: the optimal O(n) time with O(1) extra space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 3, 2, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
