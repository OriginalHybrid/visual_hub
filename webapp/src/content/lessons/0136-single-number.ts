import type { Lesson } from "../../lib/types";

export const singleNumber: Lesson = {
  question: 136,
  statement:
    "Given a non-empty array of integers `nums`, every element appears twice except for one. Find that single one. The optimal solution runs in linear time and uses constant extra space.",
  example: {
    input: "nums = [4, 1, 2, 1, 2]",
    output: "4",
    explanation: "1 and 2 each appear twice, so only 4 is left alone.",
  },
  tags: ["Array", "Bit Manipulation", "Hash Table"],
  approaches: [
    {
      id: "count",
      name: "Count occurrences",
      tagline: "Tally how often each value appears, then return the value whose count is 1.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "for x in nums:",
        "    counts[x] = counts.get(x, 0) + 1",
        "for x, c in counts.items():",
        "    if c == 1:",
        "        return x",
      ],
      code: `def single_number(nums):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    for x, c in counts.items():
        if c == 1:
            return x`,
      steps: [
        {
          title: "x = 4 → counts[4] = 1",
          body:
            "The map starts empty. `counts.get(4, 0)` finds nothing and falls back to the default 0, then the code adds 1.\n\nThis is the first sighting of 4, so its count becomes 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "4", value: "1", state: "new" }] },
            { kind: "calc", label: "counts.get(4, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 1 → counts[1] = 1",
          body:
            "1 is not in the map either, so the same default is used: `0 + 1 = 1`.\n\nA new row is added; the row for 4 stays untouched.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "4", value: "1" }, { key: "1", value: "1", state: "new" }],
            },
            { kind: "calc", label: "counts.get(1, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 2 → counts[2] = 1",
          body:
            "Third value, third fresh row: `counts.get(2, 0) + 1 = 0 + 1 = 1`.\n\nAfter one pass over the array, every distinct value sits in the map exactly once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "counts.get(2, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 1 again → counts[1] = 2",
          body:
            "Now the lookup succeeds: `counts.get(1, 0)` returns the stored 1, so the new count is `1 + 1 = 2`.\n\nThe row for 1 is overwritten - the duplicate is recorded.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1" },
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "calc", label: "counts.get(1, 0) + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "x = 2 again → counts[2] = 2",
          body:
            "The last element is the second 2: `counts.get(2, 0) + 1 = 1 + 1 = 2`.\n\nNow every pair has been counted twice and 4 is still at 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1" },
                { key: "1", value: "2" },
                { key: "2", value: "2", state: "active" },
              ],
            },
            { kind: "calc", label: "counts.get(2, 0) + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Scan the map: 4 has count 1",
          body:
            "The second loop tests each entry with `c == 1`. For 4 the test is true - it is the only value that never found a partner - so the function returns 4.\n\nEntries 1 and 2 have count 2 and are skipped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1", state: "found" },
                { key: "1", value: "2", state: "muted" },
                { key: "2", value: "2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "c == 1", value: "yes for 4", state: "found" }] },
            { kind: "answer", label: "return", value: "4", sub: "the only value with count 1" },
          ],
        },
      ],
    },
    {
      id: "set-math",
      name: "Set + arithmetic",
      tagline: "Double the sum of the distinct values - every pair is counted twice, so the gap to the real sum is the single number.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "distinct = set(nums)",
        "doubled = 2 * sum(distinct)",
        "return doubled - sum(nums)",
      ],
      code: `def single_number(nums):
    distinct = set(nums)
    doubled = 2 * sum(distinct)
    return doubled - sum(nums)`,
      steps: [
        {
          title: "Collapse the duplicates into a set",
          body:
            "`set(nums)` keeps one copy of each value: {4, 1, 2}. The 1s and the 2s collapse into a single entry each, while 4 was already alone.\n\nThe plan: if every value were counted twice, the total would be `2 × (4 + 1 + 2)`. The real array counts the pairs twice but 4 only once - the difference is exactly 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              connectors: [
                { from: 1, to: 3, label: "1", tone: "muted" },
                { from: 2, to: 4, label: "2", tone: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "distinct",
              entries: [
                { key: "4", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Sum the set: 4 + 1 + 2",
          body:
            "Add the distinct values - each appears once in this sum, no matter how often it appeared in the array.\n\n`4 + 1 + 2 = 7`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "distinct",
              entries: [
                { key: "4", value: "✓", state: "active" },
                { key: "1", value: "✓", state: "active" },
                { key: "2", value: "✓", state: "active" },
              ],
            },
            { kind: "calc", label: "sum(distinct)", left: "4 + 1", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: "Double it: 2 × 7 = 14",
          body:
            "`2 * sum(distinct)` pretends every value appeared twice. That gives 14 - which is 4 more than the true total, because 4 was counted twice here but only once in the array.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "7", result: "14", verdictText: "each distinct value counted twice" },
            { kind: "vars", items: [{ name: "doubled", value: "14", state: "new" }] },
          ],
        },
        {
          title: "Sum the real array: 4+1+2+1+2",
          body:
            "The actual total counts 1 and 2 twice but 4 only once: `4 + 1 + 2 + 1 + 2 = 10`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "calc", label: "sum(nums)", left: "4 + 1 + 2 + 1", op: "+", right: "2", result: "10" },
          ],
        },
        {
          title: "Subtract: 14 − 10 = 4",
          body:
            "The paired values cancel exactly, so what is left of the pretend sum is one extra copy of the lonely value: `14 - 10 = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "14", op: "−", right: "10", result: "4", verdict: "match", verdictText: "the single number" },
            {
              kind: "vars",
              items: [
                { name: "doubled", value: "14" },
                { name: "sum(nums)", value: "10" },
                { name: "gap", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "One line of arithmetic replaces the whole map. It is O(n) time, but the set still costs O(n) extra space - the XOR approach does it with none.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "4", sub: "2·(4+1+2) − (4+1+2+1+2)" },
          ],
        },
      ],
    },
    {
      id: "xor",
      name: "XOR fold",
      tagline: "a ^ a = 0 and a ^ 0 = a - pairs erase themselves, so whatever survives the fold is the answer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: ["acc = 0", "for x in nums:", "    acc ^= x", "return acc"],
      code: `def single_number(nums):
    acc = 0
    for x in nums:
        acc ^= x
    return acc`,
      steps: [
        {
          title: "Two identities power this",
          body:
            "XOR is bitwise addition without carries: equal bits give 0, different bits give 1. Two consequences follow.\n\n`a ^ a = 0` - a value cancels itself. `a ^ 0 = a` - 0 changes nothing. So a list of pairs plus one loner folds down to the loner.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              connectors: [
                { from: 1, to: 3, label: "1 ^ 1", tone: "muted" },
                { from: 2, to: 4, label: "2 ^ 2", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "acc", value: "0 (0000)" }] },
          ],
        },
        {
          title: "x = 4: 0 ^ 4 = 4",
          body:
            "Fold in the first value. The accumulator is 0 and `0 ^ x = x`, so 4 passes through unchanged.\n\nIn bits: `0000 ^ 0100 = 0100`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "acc", value: "4 (0100)", state: "new" }] },
            { kind: "calc", label: "binary XOR", left: "0000", op: "^", right: "0100", result: "0100", verdictText: "0 ^ 4 = 4" },
          ],
        },
        {
          title: "x = 1: 4 ^ 1 = 5",
          body:
            "`0100 ^ 0001 = 0101` - the lowest bit flips on, giving 5.\n\nNothing cancels yet; the accumulator simply remembers both values.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "acc", value: "5 (0101)", state: "new" },
                { name: "x", value: "1 (0001)" },
              ],
            },
            { kind: "calc", label: "binary XOR", left: "0100", op: "^", right: "0001", result: "0101", verdictText: "4 ^ 1 = 5" },
          ],
        },
        {
          title: "x = 2: 5 ^ 2 = 7",
          body:
            "`0101 ^ 0010 = 0111`. Three values are now mixed in, and a bit is set whenever an odd number of them had it set.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "acc", value: "7 (0111)", state: "new" },
                { name: "x", value: "2 (0010)" },
              ],
            },
            { kind: "calc", label: "binary XOR", left: "0101", op: "^", right: "0010", result: "0111", verdictText: "5 ^ 2 = 7" },
          ],
        },
        {
          title: "x = 1: 7 ^ 1 = 6",
          body:
            "The second 1 arrives: `0111 ^ 0001 = 0110`. Its bit was already set from the first 1, so XOR switches it off - the pair cancels.\n\nThis is `a ^ a = 0` in action.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
              connectors: [{ from: 1, to: 3, label: "cancel", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "acc", value: "6 (0110)", state: "new" },
                { name: "x", value: "1 (0001)" },
              ],
            },
            { kind: "calc", label: "binary XOR", left: "0111", op: "^", right: "0001", result: "0110", verdictText: "7 ^ 1 = 6" },
          ],
        },
        {
          title: "x = 2: 6 ^ 2 = 4",
          body:
            "The second 2 cancels the same way: `0110 ^ 0010 = 0100`.\n\nBoth pairs are gone - only 4's bit is still set.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
              connectors: [{ from: 2, to: 4, label: "cancel", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "acc", value: "4 (0100)", state: "found" },
                { name: "x", value: "2 (0010)" },
              ],
            },
            { kind: "calc", label: "binary XOR", left: "0110", op: "^", right: "0010", result: "0100", verdictText: "6 ^ 2 = 4" },
          ],
        },
        {
          title: "Return acc = 4",
          body:
            "Every duplicated value cancelled itself, so the accumulator holds exactly the single number. One pass, one integer of memory - O(n) time, O(1) space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 1, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "4", sub: "4 ^ 1 ^ 2 ^ 1 ^ 2 = 4" },
          ],
        },
      ],
    },
  ],
};
