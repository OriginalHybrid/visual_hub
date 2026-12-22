import type { Lesson } from "../../lib/types";

export const minimumNumbersOfFunctionCallsToMakeTargetArray: Lesson = {
  question: 1558,
  statement:
    "You start with an array `arr` of the same length as `nums`, filled with zeros. One call of `modify` either increments a single element by 1 or doubles **every** element. Return the minimum number of calls needed to turn `arr` into `nums`.",
  example: {
    input: "nums = [1, 5]",
    output: "5",
    explanation:
      "Increment the 5 (1 call), double everything twice (2 calls), then increment both elements (2 calls): 1 + 2 + 2 = 5.",
  },
  tags: ["Array", "Bit Manipulation", "Greedy"],
  approaches: [
    {
      id: "reverse-simulation",
      name: "Work backwards",
      tagline: "Undo the calls: odd values must have been incremented, then everything halves.",
      time: "O(n log max(nums))",
      space: "O(1)",
      pseudocode: [
        "calls = 0",
        "while any value is positive:",
        "    for every odd value: undo one increment (calls += 1)",
        "    if any value is still positive:",
        "        undo one doubling: halve every value (calls += 1)",
        "return calls",
      ],
      code: `def min_operations(nums):
    calls = 0
    while any(nums):
        for i, x in enumerate(nums):
            if x % 2:
                nums[i] -= 1
                calls += 1
        if any(nums):
            for i in range(len(nums)):
                nums[i] //= 2
            calls += 1
    return calls`,
      steps: [
        {
          title: "Undo instead of build",
          body:
            "Building `[1, 5]` from zeros means choosing increments and doublings - but undoing it is deterministic. Start from the target and apply the inverse operations until every value is 0.\n\nAn odd value can only be the result of an increment, so it must be decremented. When every value is even, one doubling can be undone by halving **all** of them in a single call. `calls` counts these undone operations.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (working array)",
              values: [1, 5],
              caption: "the target, which we peel apart",
            },
            { kind: "vars", items: [{ name: "calls", value: "0" }] },
          ],
        },
        {
          title: "1 is odd → undo an increment",
          body:
            "Scan the values: `1 % 2 = 1`, so 1 is odd. The last operation that touched it was an increment, so undo exactly that: `1 − 1 = 0`. One call is spent.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 5],
              states: { 0: "muted" },
              pointers: [{ name: "i", index: 0 }],
              caption: "cell 0 is back to 0",
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "calls", value: "1" }] },
          ],
        },
        {
          title: "5 is odd too",
          body:
            "The next value is 5: `5 % 2 = 1`, also odd. Undo its increment as well: `5 − 1 = 4`.\n\nNow the array is `[0, 4]` - every value is even.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 4],
              states: { 0: "muted", 1: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "calls", value: "2" }] },
          ],
        },
        {
          title: "All even → undo a doubling",
          body:
            "With no odd value left, the last operation could not have been an increment - it must have been a doubling of the whole array. Undo it by halving each value: `4 ÷ 2 = 2`.\n\nThis is the key asymmetry: increments are per element, but a doubling is shared, so one call halves everything.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why halving is forced",
            text: "If every value is even and not all zero, the last call must have doubled all of them. Undoing it is always safe, never a guess.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2],
              states: { 0: "muted", 1: "muted" },
            },
            { kind: "calc", left: "4", op: "÷", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "calls", value: "3" }] },
          ],
        },
        {
          title: "Halve again",
          body:
            "`[0, 2]` is still all even and not all zero, so undo another doubling: `2 ÷ 2 = 1`, giving `[0, 1]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [0, 1], states: { 0: "muted", 1: "muted" } },
            { kind: "calc", left: "2", op: "÷", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "calls", value: "4" }] },
          ],
        },
        {
          title: "1 is odd again",
          body:
            "Now `1 % 2 = 1` again: undo the last increment, `1 − 1 = 0`. The array is all zeros, so the `while` loop will stop.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [0, 0], states: { 0: "muted", 1: "muted" } },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "calls", value: "5" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "`while` stops because no value is positive. We undid 3 increments (one per 1 bit) and 2 doublings (one per bit level above the lowest), for 5 calls total.\n\nThat split is exactly what the next approach counts directly.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nums", values: [0, 0], states: { 0: "muted", 1: "muted" } },
            { kind: "answer", label: "return", value: "5", sub: "3 increments + 2 doublings" },
          ],
        },
      ],
    },
    {
      id: "bit-columns",
      name: "Bit columns",
      tagline: "Read the binary columns from the lowest bit up: every 1 is an increment, every step up is a shared doubling.",
      time: "O(n log max(nums))",
      space: "O(1)",
      pseudocode: [
        "calls = 0",
        "while any value is positive:",
        "    calls += number of values whose lowest bit is 1",
        "    shift every value right by one bit",
        "    if any value is still positive:",
        "        calls += 1        # the doubling shared by all",
        "return calls",
      ],
      code: `def min_operations(nums):
    calls = 0
    while any(nums):
        calls += sum(x & 1 for x in nums)
        for i in range(len(nums)):
            nums[i] >>= 1
        if any(nums):
            calls += 1
    return calls`,
      steps: [
        {
          title: "Same process, one bit at a time",
          body:
            "Halving is a right shift, and counting odd values is counting the lowest bit. So instead of mutating values we can read them in binary: `1 = 001`, `5 = 101`.\n\nEach `1` in the lowest column is an increment; each shift to the next column is one doubling shared by every element.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 5] },
            {
              kind: "vars",
              items: [
                { name: "1", value: "0b001" },
                { name: "5", value: "0b101" },
                { name: "calls", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Lowest column: 1 + 1 ones",
          body:
            "The low bit of 1 is 1 and the low bit of 5 is 1, so this column needs `1 + 1 = 2` increments. `calls` becomes 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "two 1-bits → two increments",
            },
            { kind: "vars", items: [{ name: "calls", value: "2" }] },
          ],
        },
        {
          title: "Shift every value right",
          body:
            "Drop the column we just paid for: `[1, 5] >> 1 = [0, 2]` - `001` becomes `000` and `101` becomes `010`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [0, 2] },
            {
              kind: "vars",
              items: [
                { name: "0", value: "0b000" },
                { name: "2", value: "0b010" },
              ],
            },
          ],
        },
        {
          title: "Still positive → pay one doubling",
          body:
            "Something is still above zero, so at least one doubling happened above this column: `calls = 2 + 1 = 3`.\n\nThat single call covers every element - which is why the total is not the sum of per-number costs.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [0, 2] },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "calls", value: "3" }] },
          ],
        },
        {
          title: "Next column: no ones",
          body:
            "`2 = 010` has a 0 in its lowest bit, so this column adds 0 increments. Shift: `[0, 2] >> 1 = [0, 1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [0, 1] },
            {
              kind: "vars",
              items: [
                { name: "ones in column", value: "0" },
                { name: "calls", value: "3" },
              ],
            },
          ],
        },
        {
          title: "One more doubling",
          body:
            "`[0, 1]` is still positive, so pay the doubling for the next level: `calls = 3 + 1 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [0, 1] },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "calls", value: "4" }] },
          ],
        },
        {
          title: "Last column: one 1",
          body:
            "`1 = 1` contributes one increment: `calls = 5`. Shifting gives `[0, 0]`, nothing is positive, so no doubling is paid after it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [0, 0], states: { 1: "active" } },
            { kind: "vars", items: [{ name: "calls", value: "5" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "Every column has been counted and every shared doubling paid: the answer is 5, matching the simulation.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "2 + 0 + 1 increments + 2 doublings" }],
        },
      ],
    },
    {
      id: "popcount-plus-levels",
      name: "Popcount + bit levels",
      tagline: "Every 1 bit costs one increment; the doublings are just the height of the tallest number.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "increments = 0",
        "max_bits = 0",
        "for each x in nums:",
        "    increments += number of 1 bits in x",
        "    max_bits = max(max_bits, bit length of x)",
        "doublings = max(0, max_bits - 1)",
        "return increments + doublings",
      ],
      code: `def min_operations(nums):
    increments = 0
    max_bits = 0
    for x in nums:
        increments += x.bit_count()
        max_bits = max(max_bits, x.bit_length())
    doublings = max(0, max_bits - 1)
    return increments + doublings`,
      steps: [
        {
          title: "Split the cost in two",
          body:
            "Every `1` bit in a number had to be written by an increment, so the increments are exactly `bit_count` summed over all values.\n\nEvery doubling shifts **all** numbers one bit left at once, so doublings are shared - only the tallest number decides how many are needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 5] },
            {
              kind: "vars",
              items: [
                { name: "increments", value: "0" },
                { name: "max_bits", value: "0" },
              ],
            },
          ],
        },
        {
          title: "1 has one 1-bit",
          body:
            "`1 = 1` in binary - a single set bit, so one increment. `increments = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "1", value: "0b1" },
                { name: "increments", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "5 has two 1-bits",
          body:
            "`5 = 101` has two set bits, so two more increments: `increments = 1 + 2 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "5", value: "0b101" },
                { name: "increments", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "The tallest number is 5",
          body:
            "`5 = 101` needs 3 bits, so `max_bits = 3`. Numbers with fewer bits finish earlier - they just ride along on the same shifts.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "bit length 1", value: "1" },
                { name: "bit length 5", value: "3" },
                { name: "max_bits", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Doublings = levels above the bottom",
          body:
            "A 3-bit number is built from level 0 up to level 2 - two shifts. Nothing is doubled before the bottom level, hence `max_bits − 1`: `3 − 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "shared doublings" },
            { kind: "vars", items: [{ name: "doublings", value: "2" }] },
          ],
        },
        {
          title: "Add both costs → 5",
          body:
            "`increments + doublings = 3 + 2 = 5` - the same answer as the simulation, but in a single pass.\n\nSanity check: `[2, 2]` gives 2 ones + 1 doubling = 3, matching LeetCode's second example.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5", verdict: "match", verdictText: "total calls" },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
