import type { Lesson } from "../../lib/types";

export const singleNumberIII: Lesson = {
  question: 260,
  statement:
    "Given an integer array `nums`, exactly two elements appear only once and every other element appears exactly twice. Return the two elements that appear only once - in any order.",
  example: {
    input: "nums = [1, 2, 1, 3, 2, 5]",
    output: "[3, 5]",
    explanation: "1 and 2 each appear twice; 3 and 5 appear once. [5, 3] is accepted too.",
  },
  tags: ["Array", "Bit Manipulation"],
  approaches: [
    {
      id: "count-occurrences",
      name: "Count occurrences",
      tagline: "Tally every value in a map, then collect the two whose count is 1.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "for x in nums:",
        "    counts[x] = counts.get(x, 0) + 1",
        "result = []",
        "for x, c in counts.items():",
        "    if c == 1:",
        "        result.append(x)",
        "return result",
      ],
      code: `def single_number(nums):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    result = []
    for x, c in counts.items():
        if c == 1:
            result.append(x)
    return result`,
      steps: [
        {
          title: "x = 1 → counts[1] = 1",
          body:
            "The map starts empty. `counts.get(1, 0)` misses and falls back to 0, then the code adds 1.\n\nFirst sighting of 1, so its count is 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "calc", label: "counts.get(1, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 2 → counts[2] = 1",
          body:
            "2 is new as well: `0 + 1 = 1`. A second row appears; the row for 1 is untouched.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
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
            "Now the lookup hits: `counts.get(1, 0)` returns the stored 1, so the new count is `1 + 1 = 2`.\n\nThe row for 1 is overwritten - the duplicate is recorded.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "calc", label: "counts.get(1, 0) + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "x = 3 → counts[3] = 1",
          body:
            "3 is seen for the first time: `0 + 1 = 1`. A third distinct value joins the map.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "counts.get(3, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 2 again → counts[2] = 2",
          body:
            "The second 2 turns its count into `1 + 1 = 2`.\n\nNow every value that appears twice has count 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "calc", label: "counts.get(2, 0) + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "x = 5 → counts[5] = 1",
          body:
            "The last element is new: `0 + 1 = 1`.\n\nAfter one pass the map is `{1: 2, 2: 2, 3: 1, 5: 1}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "x", index: 5 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
                { key: "5", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "counts.get(5, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Scan the map: 3 and 5 have count 1",
          body:
            "The second loop tests each entry with `c == 1`. Rows 3 and 5 pass - those are the two values that never found a partner - and both are appended to `result`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "muted" },
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "1", state: "found" },
                { key: "5", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "c == 1", value: "yes for 3 and 5", state: "found" }] },
          ],
        },
        {
          title: "Return [3, 5]",
          body:
            "The result list holds the two singles in the order they were inserted: `[3, 5]`.\n\nOne pass to count, one pass over the map - O(n) time, but the map costs O(n) extra space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[3, 5]", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "sort-scan",
      name: "Sort + scan pairs",
      tagline: "Sort so duplicates become neighbours, then walk skipping matched pairs.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "result = []",
        "i = 0",
        "while i < n:",
        "    if i + 1 < n and nums[i] == nums[i + 1]:",
        "        i += 2",
        "    else:",
        "        result.append(nums[i])",
        "        i += 1",
        "return result",
      ],
      code: `def single_number(nums):
    nums.sort()
    result = []
    i = 0
    while i < len(nums):
        if i + 1 < len(nums) and nums[i] == nums[i + 1]:
            i += 2
        else:
            result.append(nums[i])
            i += 1
    return result`,
      steps: [
        {
          title: "Sort so duplicates sit together",
          body:
            "After sorting, `[1, 1, 2, 2, 3, 5]`, every duplicate is directly next to its partner. Walk with an index `i`: if `nums[i] == nums[i + 1]` both are a pair - jump over them; otherwise `nums[i]` is a lonely value.\n\nNo map is needed, only the sorted array itself.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 1, 2, 2, 3, 5], pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Compare nums[0] and nums[1]",
          body:
            "Look at the two cells before deciding: `nums[0] = 1` and `nums[1] = 1`.\n\nThey are equal - this is a pair, not an answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 5],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "equal", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "1" },
                { name: "nums[i+1]", value: "1" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Equal → jump two: i = 2",
          body: "Both copies are consumed at once: `i += 2` moves to 2 and nothing is appended.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Compare nums[2] and nums[3]",
          body:
            "`2` and `2` are equal again - the same test, the same outcome: skip both and move `i` to 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "equal", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "2" },
                { name: "nums[i+1]", value: "2" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Jump again: i = 4",
          body: "`i += 2` → 4. The first four cells are two complete pairs, both discarded.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Compare nums[4] and nums[5]",
          body:
            "`3` and `5` differ - no pair here. The comparison is shown first; the decision follows in the else branch.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 5],
              states: { 4: "compare", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 4, to: 5, label: "3 ≠ 5", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "3" },
                { name: "nums[i+1]", value: "5" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Not equal → append 3",
          body: "`3` has no partner, so it is one of the answers: `result = [3]`, and `i` moves to 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 5],
              states: { 4: "found", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[3]", state: "new" }] },
          ],
        },
        {
          title: "i = 5: no partner to compare",
          body:
            "`i + 1 = 6` is not `< 6`, so the range check fails before the values are even compared. The else branch handles the last element.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 5],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i + 1", value: "6" },
                { name: "6 < 6?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Append 5, i = 6",
          body: "`result` becomes `[3, 5]` and `i` reaches the end, so the while loop stops.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 5],
              states: { 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[3, 5]", state: "found" }] },
          ],
        },
        {
          title: "Return [3, 5]",
          body:
            "Sorting costs O(n log n) and the scan is linear - no hash map, just O(1) extra space for `i` and the result.\n\nThe XOR approach removes the sort and gets down to O(n).",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "[3, 5]", sub: "O(n log n) time · O(1) extra space" }],
        },
      ],
    },
    {
      id: "xor-diff-bit",
      name: "XOR + differing bit",
      tagline: "XOR everything to get a ^ b, then split the array by one bit where the two answers differ.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "xor_all = 0",
        "for x in nums:",
        "    xor_all ^= x",
        "diff = xor_all & -xor_all",
        "a = b = 0",
        "for x in nums:",
        "    if x & diff:",
        "        a ^= x",
        "    else:",
        "        b ^= x",
        "return [a, b]",
      ],
      code: `def single_number(nums):
    xor_all = 0
    for x in nums:
        xor_all ^= x
    diff = xor_all & -xor_all
    a = b = 0
    for x in nums:
        if x & diff:
            a ^= x
        else:
            b ^= x
    return [a, b]`,
      steps: [
        {
          title: "XOR everything together",
          body:
            "XOR is bitwise addition without carries: a value XORed with itself is 0, and 0 changes nothing. Every duplicate pair therefore vanishes, leaving `xor_all = a ^ b`.\n\nStart the accumulator at 0 and fold in every number.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              connectors: [
                { from: 0, to: 2, label: "1 ^ 1", tone: "muted" },
                { from: 1, to: 4, label: "2 ^ 2", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "xor_all", value: "0" }] },
          ],
        },
        {
          title: "Pairs cancel: 3 ^ 5 = 6",
          body:
            "The two 1s erase each other and so do the two 2s. What remains is `3 ^ 5`: in binary `011 ^ 101 = 110`, which is 6.\n\n`xor_all = 6` - it is the XOR of the two answers, not either one of them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "found" },
              connectors: [
                { from: 0, to: 2, label: "cancel", tone: "muted" },
                { from: 1, to: 4, label: "cancel", tone: "muted" },
              ],
            },
            { kind: "calc", label: "3 ^ 5", left: "011", op: "^", right: "101", result: "110", verdictText: "110 = 6" },
            {
              kind: "array",
              label: "xor_all = 6 in binary",
              values: [1, 1, 0],
              indexLabels: [4, 2, 1],
              caption: "the label under each cell is its place value",
            },
            { kind: "vars", items: [{ name: "xor_all", value: "6 (110)", state: "new" }] },
          ],
        },
        {
          title: "diff = 6 & -6 = 2",
          body:
            "`x & -x` keeps only the **lowest set bit** of x: 6 = 110 has its lowest 1 in the 2s place, so `diff = 010 = 2`.\n\nBecause this bit is set in `xor_all`, 3 and 5 must differ on it - one has it, the other does not.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "6", op: "&", right: "-6", result: "2", verdictText: "keep the lowest set bit" },
            {
              kind: "array",
              label: "xor_all = 6 in binary",
              values: [1, 1, 0],
              indexLabels: [4, 2, 1],
              states: { 1: "found" },
              caption: "only the 2s bit survives",
            },
          ],
        },
        {
          title: "One bit splits the two singles",
          body:
            "3 = 011 has the 2s bit; 5 = 101 does not. So the test `x & diff` sends 3 to group a and 5 to group b.\n\nEvery duplicate value has identical bits, so both copies always land in the same group and cancel there. Each group is left with exactly one single.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 3: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "3", value: "011" },
                { name: "5", value: "101" },
                { name: "diff", value: "010", state: "active" },
                { name: "a", value: "0" },
                { name: "b", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: 001 & 010 = 000",
          body:
            "AND the number with the diff bit. 1 = 001 does not have the 2s bit, so the result is 000 - it belongs to the b group.\n\nThen fold it in: `b = 0 ^ 1 = 1`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "x & diff", left: "001", op: "&", right: "010", result: "000", verdictText: "0 → b group" },
            { kind: "calc", label: "b = b ^ x", left: "0", op: "^", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "a", value: "0" }, { name: "b", value: "1", state: "new" }] },
          ],
        },
        {
          title: "x = 2: 010 & 010 = 010",
          body:
            "2 = 010 does have the bit, so the result 010 is non-zero - it belongs to the a group.\n\nFold: `a = 0 ^ 2 = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "x & diff", left: "010", op: "&", right: "010", result: "010", verdictText: "2 → a group" },
            { kind: "calc", label: "a = a ^ x", left: "0", op: "^", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "a", value: "2", state: "new" }, { name: "b", value: "1" }] },
          ],
        },
        {
          title: "x = 1 again: b cancels",
          body:
            "Same test: 001 & 010 = 000 → b group. But b already holds 1: `b = 1 ^ 1 = 0`.\n\nThe duplicate pair erased itself - exactly what XOR is for.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "x & diff", left: "001", op: "&", right: "010", result: "000", verdictText: "0 → b group" },
            { kind: "calc", label: "b = b ^ x", left: "1", op: "^", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "a", value: "2" }, { name: "b", value: "0", state: "new" }] },
          ],
        },
        {
          title: "x = 3: 011 & 010 = 010",
          body:
            "3 = 011 has the 2s bit, so it joins a: `a = 2 ^ 3 = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", label: "x & diff", left: "011", op: "&", right: "010", result: "010", verdictText: "2 → a group" },
            { kind: "calc", label: "a = a ^ x", left: "2", op: "^", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "a", value: "1", state: "new" }, { name: "b", value: "0" }] },
          ],
        },
        {
          title: "x = 2 again: a = 1 ^ 2 = 3",
          body:
            "The second 2 has the bit, so it lands in a and cancels the earlier 2. What is left in the group is exactly the single number: `a = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", label: "x & diff", left: "010", op: "&", right: "010", result: "010", verdictText: "2 → a group" },
            { kind: "calc", label: "a = a ^ x", left: "1", op: "^", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "a", value: "3", state: "found" }, { name: "b", value: "0" }] },
          ],
        },
        {
          title: "x = 5: 101 & 010 = 000",
          body:
            "5 = 101 does not have the 2s bit → b group: `b = 0 ^ 5 = 5`.\n\nAll elements processed: `a = 3` and `b = 5`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 3, 2, 5],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "x", index: 5 }],
            },
            { kind: "calc", label: "x & diff", left: "101", op: "&", right: "010", result: "000", verdictText: "0 → b group" },
            { kind: "calc", label: "b = b ^ x", left: "0", op: "^", right: "5", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "3", state: "found" },
                { name: "b", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [3, 5]",
          body:
            "Two linear passes and a handful of integers: O(n) time, O(1) space. The two numbers come out in whatever order the groups collected them - [5, 3] is equally valid.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[3, 5]", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
