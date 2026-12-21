import type { Lesson } from "../../lib/types";

export const singleNumberII: Lesson = {
  question: 137,
  statement:
    "Given an integer array `nums` where every element appears exactly three times except for one element that appears exactly once, return that single one. The real challenge is the follow-up: do it with constant extra space.",
  example: {
    input: "nums = [2, 2, 3, 2]",
    output: "3",
    explanation: "2 appears three times; 3 appears once.",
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
          title: "x = 2 → counts[2] = 1",
          body:
            "The map starts empty. `counts.get(2, 0)` finds nothing and falls back to 0, then the code adds 1.\n\nFirst sighting of 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "2", value: "1", state: "new" }] },
            { kind: "calc", label: "counts.get(2, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 2 again → counts[2] = 2",
          body:
            "The second 2 finds the stored count 1: `1 + 1 = 2`.\n\nThe row is overwritten - a duplicate has been recorded.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "2", value: "2", state: "active" }] },
            { kind: "calc", label: "counts.get(2, 0) + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "x = 3 → counts[3] = 1",
          body: "3 is new, so the default 0 is used: `0 + 1 = 1`. A second row appears.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "2", value: "2" }, { key: "3", value: "1", state: "new" }],
            },
            { kind: "calc", label: "counts.get(3, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 2 → counts[2] = 3",
          body:
            "The third 2 bumps its count from 2 to 3: `2 + 1 = 3`.\n\nEvery copy of 2 has now been seen.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "2", value: "3", state: "active" }, { key: "3", value: "1" }],
            },
            { kind: "calc", label: "counts.get(2, 0) + 1", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Check 2: count 3 ≠ 1 → skip",
          body:
            "The second loop starts with the first entry. For 2 the count is 3, so `c == 1` is false and nothing is returned.\n\nKeep scanning.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "2", value: "3", state: "active" }, { key: "3", value: "1", state: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "3" },
                { name: "c == 1", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Check 3: count 1 → return 3",
          body:
            "Next entry: 3 has count 1, so `c == 1` is true and the function returns 3.\n\nIt is the only value that did not appear exactly three times.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "2", value: "3", state: "muted" }, { key: "3", value: "1", state: "found" }],
            },
            { kind: "vars", items: [{ name: "c == 1", value: "yes for 3", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "the only value with count 1" },
          ],
        },
      ],
    },
    {
      id: "set-math",
      name: "Set + arithmetic",
      tagline: "Triple the sum of the distinct values; the gap to the real sum is two copies of the single number.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "distinct = set(nums)",
        "tripled = 3 * sum(distinct)",
        "return (tripled - sum(nums)) // 2",
      ],
      code: `def single_number(nums):
    distinct = set(nums)
    tripled = 3 * sum(distinct)
    return (tripled - sum(nums)) // 2`,
      steps: [
        {
          title: "Why tripling works",
          body:
            "`set(nums)` keeps one copy of each value: {2, 3}.\n\nIf every value appeared three times, the total would be `3 × (2 + 3)`. In reality 3 appears once instead of three times, so the true total is short by `2 × 3` - exactly two copies of the single number. That is why the difference is halved at the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited" },
              connectors: [{ from: 0, to: 3, label: "2 appears 3×", tone: "muted" }],
            },
            {
              kind: "hash",
              label: "distinct",
              entries: [
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Sum the set: 2 + 3 = 5",
          body: "Each distinct value is added once, however often it appeared in the array.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "distinct",
              entries: [
                { key: "2", value: "✓", state: "active" },
                { key: "3", value: "✓", state: "active" },
              ],
            },
            { kind: "calc", label: "sum(distinct)", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "Triple it: 3 × 5 = 15",
          body:
            "`3 * sum(distinct)` pretends all values appeared three times - a total of 15.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "5", result: "15", verdictText: "each distinct value counted three times" },
            { kind: "vars", items: [{ name: "tripled", value: "15", state: "new" }] },
          ],
        },
        {
          title: "Sum the real array: 2+2+3+2",
          body: "The actual total is `2 + 2 + 3 + 2 = 9` - smaller than the pretend 15, because 3 was counted once instead of three times.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", label: "sum(nums)", left: "2 + 2 + 3", op: "+", right: "2", result: "9" },
          ],
        },
        {
          title: "Subtract: 15 − 9 = 6",
          body:
            "The three copies of 2 cancel exactly. What remains is two copies of 3: `15 - 9 = 6`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "15", op: "−", right: "9", result: "6", verdictText: "= 2 × the single number" },
            {
              kind: "vars",
              items: [
                { name: "tripled", value: "15" },
                { name: "sum(nums)", value: "9" },
                { name: "gap", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Halve it: 6 // 2 = 3",
          body:
            "The gap is always exactly two copies of the answer, so integer division finishes the job: `6 // 2 = 3`.\n\nO(n) time, but the set costs O(n) space - the bit approaches avoid that.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "6", op: "//", right: "2", result: "3", verdict: "match", verdictText: "the single number" },
            { kind: "answer", label: "return", value: "3", sub: "(3·(2+3) − (2+2+3+2)) // 2" },
          ],
        },
      ],
    },
    {
      id: "bit-count",
      name: "Count each bit mod 3",
      tagline: "For every bit position, count how many numbers have it set. The count mod 3 is the bit of the answer.",
      time: "O(32n) = O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for bit in range(32):",
        "    count = sum((x >> bit) & 1 for x in nums)",
        "    result |= (count % 3) << bit",
        "return result",
      ],
      code: `def single_number(nums):
    result = 0
    for bit in range(32):
        count = sum((x >> bit) & 1 for x in nums)
        result |= (count % 3) << bit
    return result`,
      steps: [
        {
          title: "Look at one bit position at a time",
          body:
            "Every number that appears three times sets a given bit exactly three times - a multiple of 3. The single number sets it once more.\n\nSo for each bit: count the 1s across all numbers, take the count mod 3, and that is the bit of the answer. We trace only the low 2 bits of [2, 2, 3, 2].",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              caption: "small label under each cell = its binary form",
            },
            { kind: "vars", items: [{ name: "result", value: "0" }, { name: "bit", value: "1 (2s place)" }] },
          ],
        },
        {
          title: "bit 1: count the 1s → 4",
          body:
            "Bit 1 is the 2s place. In binary 2 = 10 and 3 = 11, so **every** number has it set: `1 + 1 + 1 + 1 = 4`.\n\nFour is `3 + 1` - one full triple plus one leftover.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "hash", label: "bit counts", entries: [{ key: "bit 1", value: "4", state: "active" }] },
            { kind: "vars", items: [{ name: "count", value: "1 + 1 + 1 + 1 = 4", state: "new" }] },
          ],
        },
        {
          title: "4 % 3 = 1 → keep bit 1",
          body:
            "The triple disappears; the remainder 1 belongs to the single number. `4 % 3 = 1`, so bit 1 of the answer is 1.\n\n`result |= 1 << 1` sets it: result becomes 10₂ = 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "%", right: "3", result: "1", verdictText: "1 leftover → answer bit 1 = 1" },
            { kind: "calc", label: "set the bit", left: "1", op: "<<", right: "1", result: "2", verdictText: "result = 10₂" },
            { kind: "vars", items: [{ name: "result", value: "10 (2)", state: "found" }] },
          ],
        },
        {
          title: "bit 0: count the 1s → 1",
          body:
            "Bit 0 is the 1s place. Only 3 = 11 has it set, so the count is 1.\n\nOne is already less than 3 - no triple to remove.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted" },
            },
            {
              kind: "hash",
              label: "bit counts",
              entries: [{ key: "bit 1", value: "4", state: "muted" }, { key: "bit 0", value: "1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "1 % 3 = 1 → keep bit 0",
          body:
            "`1 % 3 = 1`, so bit 0 of the answer is 1 as well. `result |= 1 << 0` turns 10₂ into 11₂.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "3", result: "1", verdictText: "answer bit 0 = 1" },
            { kind: "calc", label: "set the bit", left: "10", op: "|", right: "1", result: "11", verdictText: "result = 11₂" },
            { kind: "vars", items: [{ name: "result", value: "11 (3)", state: "found" }] },
          ],
        },
        {
          title: "Assemble the answer: 11₂ = 3",
          body:
            "Bit 1 contributes 2 and bit 0 contributes 1: `2 | 1 = 3`.\n\nEvery bit was counted once per number, so the time is O(32n) = O(n) and only one integer is stored - O(1) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result bits",
              chars: true,
              values: ["1", "1"],
              indexLabels: ["bit 1", "bit 0"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "2", op: "|", right: "1", result: "3", verdict: "match", verdictText: "11₂ = 3" },
            { kind: "answer", label: "return", value: "3", sub: "O(32n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "ones-twos",
      name: "ones / twos state machine",
      tagline: "Two bitmasks act as a mod-3 counter per bit: seen once, seen twice, then back to zero.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "ones, twos = 0, 0",
        "for x in nums:",
        "    ones = (ones ^ x) & ~twos",
        "    twos = (twos ^ x) & ~ones",
        "return ones",
      ],
      code: `def single_number(nums):
    ones, twos = 0, 0
    for x in nums:
        ones = (ones ^ x) & ~twos
        twos = (twos ^ x) & ~ones
    return ones`,
      steps: [
        {
          title: "Two masks remember mod 3",
          body:
            "Each bit needs a counter mod 3. Instead of 32 counters, keep two bitmasks: `ones` marks bits seen 1 time (mod 3), `twos` marks bits seen 2 times. Seen 3 times → both become 0 and the count wraps.\n\nWe trace 2-bit numbers: ones/twos start at 00.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Python's ~ is sign-extending",
            text: "~0 is -1, not 11. Because it is AND-ed right after with a small non-negative mask, the low bits behave exactly like the 2-bit masks shown here.",
          },
          visual: [
            {
              kind: "hash",
              label: "state per bit",
              entries: [
                { key: "seen 0×", value: "ones 0 · twos 0" },
                { key: "seen 1×", value: "ones 1 · twos 0" },
                { key: "seen 2×", value: "ones 0 · twos 1" },
                { key: "seen 3×", value: "wraps to 0 · 0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "ones", value: "00" }, { name: "twos", value: "00" }] },
          ],
        },
        {
          title: "x = 2: ones = (00 ^ 10) & ~00",
          body:
            "x = 2 is 10 in binary. Compute the XOR part first: `00 ^ 10 = 10`.\n\nThen mask out anything already counted twice: `~twos = ~00 = 11`, and `10 & 11 = 10`. So ones becomes 10.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "x", value: "10 (2)" }, { name: "twos", value: "00" }] },
            { kind: "calc", left: "00", op: "^", right: "10", result: "10" },
            { kind: "calc", left: "10", op: "&", right: "11", result: "10", verdictText: "~twos = 11" },
          ],
        },
        {
          title: "x = 2: twos = (00 ^ 10) & ~10",
          body:
            "Line 5 uses the **fresh** ones = 10: `00 ^ 10 = 10`, `~ones = ~10 = 01`, and `10 & 01 = 00`.\n\nAfter the first 2: ones = 10, twos = 00 - seen once.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "ones", value: "10", state: "active" }, { name: "twos", value: "00" }] },
            { kind: "calc", left: "00", op: "^", right: "10", result: "10" },
            { kind: "calc", left: "10", op: "&", right: "01", result: "00", verdictText: "~ones = 01" },
          ],
        },
        {
          title: "x = 2 again: ones = (10 ^ 10) & ~00",
          body:
            "`10 ^ 10 = 00` - the XOR erases the bit (`a ^ a = 0`). Then `~twos = 11`, so `00 & 11 = 00`.\n\nones drops back to 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "vars", items: [{ name: "ones", value: "10" }, { name: "twos", value: "00" }] },
            { kind: "calc", left: "10", op: "^", right: "10", result: "00" },
            { kind: "calc", left: "00", op: "&", right: "11", result: "00", verdictText: "~twos = 11" },
          ],
        },
        {
          title: "x = 2 again: twos = (00 ^ 10) & ~00",
          body:
            "`00 ^ 10 = 10`, `~ones = ~00 = 11`, `10 & 11 = 10`.\n\nAfter the second 2: ones = 00, twos = 10 - seen twice.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "vars", items: [{ name: "ones", value: "00", state: "active" }, { name: "twos", value: "10" }] },
            { kind: "calc", left: "00", op: "^", right: "10", result: "10" },
            { kind: "calc", left: "10", op: "&", right: "11", result: "10", verdictText: "~ones = 11" },
          ],
        },
        {
          title: "x = 3: ones = (00 ^ 11) & ~10",
          body:
            "Now x = 3 = 11. `00 ^ 11 = 11`, and `~twos = ~10 = 01` because twos still remembers the 2s at bit 1. `11 & 01 = 01`.\n\nones = 01: only bit 0 survives.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "vars", items: [{ name: "x", value: "11 (3)" }, { name: "twos", value: "10" }] },
            { kind: "calc", left: "00", op: "^", right: "11", result: "11" },
            { kind: "calc", left: "11", op: "&", right: "01", result: "01", verdictText: "~twos = 01" },
          ],
        },
        {
          title: "x = 3: twos = (10 ^ 11) & ~01",
          body:
            "`10 ^ 11 = 01`, `~ones = ~01 = 10`, `01 & 10 = 00`.\n\nAfter the 3: ones = 01, twos = 00.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "vars", items: [{ name: "ones", value: "01", state: "active" }, { name: "twos", value: "10" }] },
            { kind: "calc", left: "10", op: "^", right: "11", result: "01" },
            { kind: "calc", left: "01", op: "&", right: "10", result: "00", verdictText: "~ones = 10" },
          ],
        },
        {
          title: "x = 2: ones = (01 ^ 10) & ~00",
          body:
            "The third 2 arrives. `01 ^ 10 = 11`, `~twos = 11`, `11 & 11 = 11`.\n\nBit 1's counter had wrapped to 0 after three appearances, so this fourth one starts it at 1 again; bit 0 still carries the lone 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "vars", items: [{ name: "x", value: "10 (2)" }, { name: "twos", value: "00" }] },
            { kind: "calc", left: "01", op: "^", right: "10", result: "11" },
            { kind: "calc", left: "11", op: "&", right: "11", result: "11", verdictText: "~twos = 11" },
          ],
        },
        {
          title: "x = 2: twos = (00 ^ 10) & ~11",
          body:
            "`00 ^ 10 = 10`, `~ones = ~11 = 00`, `10 & 00 = 00`.\n\nAfter all four numbers: ones = 11, twos = 00.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "vars", items: [{ name: "ones", value: "11", state: "active" }, { name: "twos", value: "00" }] },
            { kind: "calc", left: "00", op: "^", right: "10", result: "10" },
            { kind: "calc", left: "10", op: "&", right: "00", result: "00", verdictText: "~ones = 00" },
          ],
        },
        {
          title: "Return ones = 11₂ = 3",
          body:
            "Every bit that appeared three times went around the 3-state cycle and back to 0. What is left in ones is the number seen exactly once: `11₂ = 3`.\n\nOne pass, two integers - O(n) time, O(1) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 2],
              indexLabels: ["10", "10", "11", "10"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "ones", value: "11 (3)", state: "found" }, { name: "twos", value: "00" }] },
            { kind: "answer", label: "return", value: "3", sub: "the only bit pattern with no triple" },
          ],
        },
      ],
    },
  ],
};
