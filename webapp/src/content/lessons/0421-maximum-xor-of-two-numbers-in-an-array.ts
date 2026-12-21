import type { Lesson } from "../../lib/types";

export const maximumXOR: Lesson = {
  question: 421,
  statement:
    "Given an integer array `nums`, return the maximum value of `nums[i] XOR nums[j]` over all pairs with `0 <= i <= j < n`.",
  example: {
    input: "nums = [3, 10, 5, 25, 2, 8]",
    output: "28",
    explanation: "5 XOR 25 = 00101 XOR 11001 = 11100 = 28, and no other pair beats it.",
  },
  tags: ["Array", "Bit Manipulation", "Trie", "Hash Table"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "XOR every pair and keep the largest value seen.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        best = max(best, nums[i] ^ nums[j])",
        "return best",
      ],
      code: `def find_maximum_xor(nums):
    best = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            best = max(best, nums[i] ^ nums[j])
    return best`,
      steps: [
        {
          title: "15 pairs, best = 0",
          body:
            "XOR answers one question per bit: *are these two bits different?* The pair with the most differing bits wins.\n\nWith 6 numbers there are 6·5/2 = **15** unordered pairs. `best` starts at 0 and the two loops walk every pair.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 10, 5, 25, 2, 8],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "pairs", value: "6·5/2 = 15" },
              ],
            },
          ],
        },
        {
          title: "3 XOR 10 = 9",
          body:
            "The first pair is `nums[0] = 3` and `nums[1] = 10`. In binary `3 = 00011` and `10 = 01010`.\n\nDiffering bits give `01001 = 9`, so `best` rises from 0 to 9.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 10, 5, 25, 2, 8],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "3 ^ 10", tone: "amber" }],
            },
            { kind: "calc", label: "00011 XOR 01010", left: "3", op: "^", right: "10", result: "9" },
            { kind: "vars", items: [{ name: "best", value: "max(0, 9) = 9", state: "found" }] },
          ],
        },
        {
          title: "3 XOR 5 = 6 → no improvement",
          body:
            "Next pair: `3 = 00011`, `5 = 00101` → `00110 = 6`.\n\n6 is smaller than the current `best = 9`, so the max keeps 9. Every pair is checked - only improvements change `best`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 10, 5, 25, 2, 8],
              states: { 0: "active", 2: "compare", 1: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "3 ^ 5", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "00011 XOR 00101",
              left: "3",
              op: "^",
              right: "5",
              result: "6",
              verdict: "too-small",
              verdictText: "6 < best 9 → keep 9",
            },
            { kind: "vars", items: [{ name: "best", value: "9" }] },
          ],
        },
        {
          title: "3 XOR 25 = 26",
          body:
            "`3 = 00011`, `25 = 11001` → `11010 = 26`.\n\nThat beats 9, so `best` becomes 26. The high bit of 25 already pays off.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 10, 5, 25, 2, 8],
              states: { 0: "active", 3: "compare", 1: "visited", 2: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "3 ^ 25", tone: "amber" }],
            },
            { kind: "calc", label: "00011 XOR 11001", left: "3", op: "^", right: "25", result: "26" },
            { kind: "vars", items: [{ name: "best", value: "max(9, 26) = 26", state: "found" }] },
          ],
        },
        {
          title: "5 XOR 25 = 28 - the winner",
          body:
            "Fast-forwarding through the scan: `5 = 00101` and `25 = 11001` differ in every bit except bit 0 → `11100 = 28`.\n\nNo pair can beat this here, so `best` ends at 28.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 10, 5, 25, 2, 8],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "5 ^ 25", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "00101 XOR 11001",
              left: "5",
              op: "^",
              right: "25",
              result: "28",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "max(26, 28) = 28", state: "found" }] },
          ],
        },
        {
          title: "Return best = 28",
          body:
            "All 15 pairs have been checked and the maximum was 28.\n\nThis is correct but expensive: each extra number adds n more pairs, so the work grows quadratically.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why n² hurts",
            text: "For n = 200,000 there are about 20 billion pairs. The bit tricks in the next approaches replace the pair scan with one pass per bit.",
          },
          visual: [
            { kind: "array", label: "nums", values: [3, 10, 5, 25, 2, 8], states: { 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "28", sub: "5 XOR 25" },
          ],
        },
      ],
    },
    {
      id: "prefix-set",
      name: "Prefix set",
      tagline: "Build the answer bit by bit: keep a bit only if two prefixes could produce it.",
      time: "O(n log r)",
      space: "O(n)",
      pseudocode: [
        "answer = 0",
        "for bit from highest down to 0:",
        "    answer <<= 1",
        "    prefixes = { n >> bit for n in nums }",
        "    candidate = answer | 1",
        "    if some p has (candidate ^ p) in prefixes:",
        "        answer = candidate",
        "return answer",
      ],
      code: `def find_maximum_xor(nums):
    answer = 0
    for bit in range(max(nums).bit_length() - 1, -1, -1):
        answer <<= 1
        prefixes = {n >> bit for n in nums}
        candidate = answer | 1
        if any(candidate ^ p in prefixes for p in prefixes):
            answer = candidate
    return answer`,
      steps: [
        {
          title: "Bit 4: shift and collect prefixes",
          body:
            "`max(nums) = 25 = 11001` has **5 bits**, so the answer is built from bit 4 down to bit 0. `answer` holds the best prefix found so far.\n\nMake room for the new bit (`answer <<= 1`, still 0), keep only the top bits of every number (`n >> 4`), and try `candidate = answer | 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "nums in 5 bits (bit 4 → bit 0)",
              rows: [
                [0, 0, 0, 1, 1],
                [0, 1, 0, 1, 0],
                [0, 0, 1, 0, 1],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 1, 0],
                [0, 1, 0, 0, 0],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active", "3,0": "active", "4,0": "active", "5,0": "active" },
              caption: "row i = nums[i]",
            },
            {
              kind: "hash",
              label: "prefixes = { n >> 4 }",
              entries: [
                { key: "0", value: "3, 10, 5, 2, 8" },
                { key: "1", value: "25" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "answer", value: "0" },
                { name: "candidate", value: "0 | 1 = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Bit 4: 1 ^ 0 = 1 is a prefix → keep",
          body:
            "A candidate bit is possible when two prefixes XOR to it: if `candidate ^ p` is also in the set, then p and that partner differ exactly in the candidate bits.\n\n`1 ^ 0 = 1`, and 1 is in the set (from 25) → the answer can start with 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "prefixes = { n >> 4 }",
              entries: [
                { key: "0", value: "3, 10, 5, 2, 8", state: "new" },
                { key: "1", value: "25", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "candidate ^ p",
              left: "1",
              op: "^",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "1 is in prefixes → bit can be 1",
            },
            { kind: "vars", items: [{ name: "answer", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Bit 3: 3 ^ 0 = 3 is a prefix → keep",
          body:
            "Shift: `answer = 2`. The 3-bit prefixes `n >> 3` are 0, 1 and 3, and `candidate = 3`.\n\n`3 ^ 0 = 3` is in the set → the answer becomes `11` (3).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "prefixes = { n >> 3 }",
              entries: [
                { key: "0", value: "3, 5, 2", state: "new" },
                { key: "1", value: "10, 8" },
                { key: "3", value: "25", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "candidate ^ p",
              left: "3",
              op: "^",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "3 is in prefixes → bit can be 1",
            },
            { kind: "vars", items: [{ name: "answer", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Bit 2: 7 ^ 1 = 6 is a prefix → keep",
          body:
            "Shift: `answer = 6` (`110`). The 2-bit prefixes are `{0, 1, 2, 6}` and `candidate = 7`.\n\n`7 ^ 1 = 6` is present (both come from numbers starting with 110 and 001) → answer becomes `111` (7).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "prefixes = { n >> 2 }",
              entries: [
                { key: "0", value: "3, 2" },
                { key: "1", value: "5", state: "new" },
                { key: "2", value: "10, 8" },
                { key: "6", value: "25", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "candidate ^ p",
              left: "7",
              op: "^",
              right: "1",
              result: "6",
              verdict: "match",
              verdictText: "6 is in prefixes → bit can be 1",
            },
            { kind: "vars", items: [{ name: "answer", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Bit 1: candidate 15 has no partner",
          body:
            "Shift: `answer = 14` (`1110`), candidate `1111 = 15`. The 1-bit prefixes are `{1, 2, 4, 5, 12}`.\n\nCheck every candidate partner `15 ^ p`: 14, 13, 11, 10, 3 - none of them is in the set. The bit cannot be 1, so `answer` stays 14.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "prefixes = { n >> 1 }",
              entries: [
                { key: "1", value: "3, 2" },
                { key: "2", value: "5" },
                { key: "4", value: "8" },
                { key: "5", value: "10" },
                { key: "12", value: "25" },
              ],
            },
            {
              kind: "hash",
              label: "partners 15 ^ p - any present?",
              entries: [
                { key: "15 ^ 1", value: "14 · miss", state: "muted" },
                { key: "15 ^ 2", value: "13 · miss", state: "muted" },
                { key: "15 ^ 4", value: "11 · miss", state: "muted" },
                { key: "15 ^ 5", value: "10 · miss", state: "muted" },
                { key: "15 ^ 12", value: "3 · miss", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "answer", value: "14 (bit 1 rejected)" }] },
          ],
        },
        {
          title: "Bit 0: candidate 29 has no partner",
          body:
            "Shift: `answer = 28` (`11100`), candidate `11101 = 29`. Now the prefixes are the numbers themselves.\n\nPartners `29 ^ n` are 30, 23, 24, 4, 31, 21 - none present. The last bit stays 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefixes = nums",
              values: [3, 10, 5, 25, 2, 8],
              caption: "1-bit prefixes are just the numbers",
            },
            {
              kind: "hash",
              label: "partners 29 ^ n - any present?",
              entries: [
                { key: "29 ^ 3", value: "30 · miss", state: "muted" },
                { key: "29 ^ 10", value: "23 · miss", state: "muted" },
                { key: "29 ^ 5", value: "24 · miss", state: "muted" },
                { key: "29 ^ 25", value: "4 · miss", state: "muted" },
                { key: "29 ^ 2", value: "31 · miss", state: "muted" },
                { key: "29 ^ 8", value: "21 · miss", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "answer", value: "28 (bit 0 rejected)" }] },
          ],
        },
        {
          title: "Return 28",
          body:
            "Every bit was decided greedily from the top, and a bit is only kept when two prefixes prove a pair can produce it - so 28 is exactly achievable, by 5 and 25.\n\nEach of the log r bits costs one set build of n numbers: O(n log r) time.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why greedy is safe",
            text: "A higher bit outweighs every lower bit combined. If a prefix can be extended at all, keeping it is always better than dropping it.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 10, 5, 25, 2, 8],
              states: { 2: "found", 3: "found" },
              connectors: [{ from: 2, to: 3, label: "5 ^ 25", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "28", sub: "O(n log r) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "binary-trie",
      name: "Binary trie",
      tagline: "Store the bits of every number in a trie; walk each number preferring the opposite bit.",
      time: "O(n log r)",
      space: "O(n log r)",
      pseudocode: [
        "bits = bit length of max(nums)",
        "root = empty node",
        "for num in nums:                        # insert every number",
        "    node = root",
        "    for b from bits-1 down to 0:",
        "        node = child of node for bit b (create it)",
        "best = 0",
        "for num in nums:                        # query every number",
        "    node, cur = root, 0",
        "    for b from bits-1 down to 0:",
        "        bit = bit b of num; want = 1 - bit",
        "        if node has child want:",
        "            cur = cur | (1 << b)",
        "            node = child want",
        "        else:",
        "            node = child bit",
        "    best = max(best, cur)",
        "return best",
      ],
      code: `def find_maximum_xor(nums):
    bits = max(nums).bit_length()
    root = {}
    for num in nums:
        node = root
        for b in range(bits - 1, -1, -1):
            node = node.setdefault((num >> b) & 1, {})
    best = 0
    for num in nums:
        node, cur = root, 0
        for b in range(bits - 1, -1, -1):
            bit = (num >> b) & 1
            if (1 - bit) in node:
                cur |= 1 << b
                node = node[1 - bit]
            else:
                node = node[bit]
        best = max(best, cur)
    return best`,
      steps: [
        {
          title: "Everything is a 5-bit path",
          body:
            "`25 = 11001` is the largest number, so 5 bits is enough (`bits = max(nums).bit_length()`).\n\nRead the table row by row: each number is a path of 5 bits. The trie will share the first bits that numbers have in common.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "nums in 5 bits (bit 4 → bit 0)",
              rows: [
                [0, 0, 0, 1, 1],
                [0, 1, 0, 1, 0],
                [0, 0, 1, 0, 1],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 1, 0],
                [0, 1, 0, 0, 0],
              ],
              caption: "row i = nums[i]",
            },
            { kind: "vars", items: [{ name: "bits", value: "5" }, { name: "root", value: "empty node" }] },
          ],
        },
        {
          title: "Insert: shared prefixes become one node",
          body:
            "Inserting `25 = 11001` creates the path root → 1 → 11 → 110 → 1100 → 11001. Then `5 = 00101` branches off at the root (first bit 0) and shares nothing with 25.\n\nOnly some nodes are drawn - the branch for 25 plus the start of the 5/3/2 branch.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "nums in 5 bits",
              rows: [
                [0, 0, 0, 1, 1],
                [0, 1, 0, 1, 0],
                [0, 0, 1, 0, 1],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 1, 0],
                [0, 1, 0, 0, 0],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "3,0": "visited",
                "4,0": "visited",
                "5,0": "visited",
              },
              caption: "all six numbers inserted",
            },
            {
              kind: "hash",
              label: "trie nodes (prefix → child bits)",
              entries: [
                { key: "root", value: "0, 1" },
                { key: "0", value: "0, 1" },
                { key: "00", value: "0, 1" },
                { key: "001", value: "0" },
                { key: "1", value: "1" },
                { key: "11", value: "0" },
                { key: "110", value: "0" },
                { key: "1100", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Query 5 = 00101 from the root",
          body:
            "For each number we walk down the trie and at every bit prefer the **opposite** child - that makes the XOR bit 1. If the opposite child is missing, we settle for the same bit (XOR bit 0).\n\nStart: `node = root`, `cur = 0`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "nums in 5 bits",
              rows: [
                [0, 0, 0, 1, 1],
                [0, 1, 0, 1, 0],
                [0, 0, 1, 0, 1],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 1, 0],
                [0, 1, 0, 0, 0],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active", "2,3": "active", "2,4": "active" },
              caption: "query row: 5 = 00101",
            },
            {
              kind: "hash",
              label: "trie · branch for 25",
              entries: [
                { key: "root", value: "0, 1", state: "active" },
                { key: "1", value: "1" },
                { key: "11", value: "0" },
                { key: "110", value: "0" },
                { key: "1100", value: "1" },
                { key: "11001", value: "leaf" },
              ],
            },
            { kind: "vars", items: [{ name: "num", value: "5" }, { name: "cur", value: "0" }] },
          ],
        },
        {
          title: "Bit 4: 5 has 0, want 1 → exists",
          body:
            "Bit 4 of 5 is 0, so the ideal partner starts with 1 - and the root has a child 1 (the 25 branch).\n\nXOR bit becomes 1: `cur = cur | (1 << 4) = 10000`. Follow child 1.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "trie · branch for 25",
              entries: [
                { key: "root", value: "0, 1", state: "active" },
                { key: "1", value: "1", state: "found" },
                { key: "11", value: "0" },
                { key: "110", value: "0" },
                { key: "1100", value: "1" },
                { key: "11001", value: "leaf" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit 4 of 5", value: "0" },
                { name: "want", value: "1 - 0 = 1" },
                { name: "child 1?", value: "yes", state: "found" },
                { name: "cur", value: "10000", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Bit 3: want 1 → exists again",
          body:
            "Bit 3 of 5 is 0, so we want 1. The node `1` has child 1 (25 continues 11...).\n\n`cur = 10000 | (1 << 3) = 11000`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "trie · branch for 25",
              entries: [
                { key: "root", value: "0, 1" },
                { key: "1", value: "1", state: "active" },
                { key: "11", value: "0", state: "found" },
                { key: "110", value: "0" },
                { key: "1100", value: "1" },
                { key: "11001", value: "leaf" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit 3 of 5", value: "0" },
                { name: "want", value: "1 - 0 = 1" },
                { name: "child 1?", value: "yes", state: "found" },
                { name: "cur", value: "11000", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Bit 2: 5 has 1, want 0 → exists",
          body:
            "This time bit 2 of 5 is 1, so the opposite is 0. The node `11` has child 0 (25 is 110...).\n\n`cur = 11000 | (1 << 2) = 11100`. Three bits won so far.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "trie · branch for 25",
              entries: [
                { key: "root", value: "0, 1" },
                { key: "1", value: "1" },
                { key: "11", value: "0", state: "active" },
                { key: "110", value: "0", state: "found" },
                { key: "1100", value: "1" },
                { key: "11001", value: "leaf" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit 2 of 5", value: "1" },
                { name: "want", value: "1 - 1 = 0" },
                { name: "child 0?", value: "yes", state: "found" },
                { name: "cur", value: "11100", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Bit 1: want 1 → missing, follow 0",
          body:
            "Bit 1 of 5 is 0, so we want 1 - but node `110` only has child 0. We follow the same bit instead.\n\nXOR bit is 0, so `cur` stays `11100`.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "trie · branch for 25",
              entries: [
                { key: "root", value: "0, 1" },
                { key: "1", value: "1" },
                { key: "11", value: "0" },
                { key: "110", value: "0", state: "active" },
                { key: "1100", value: "1", state: "found" },
                { key: "11001", value: "leaf" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit 1 of 5", value: "0" },
                { name: "want", value: "1 - 0 = 1" },
                { name: "child 1?", value: "no", state: "muted" },
                { name: "cur", value: "11100 (unchanged)" },
              ],
            },
          ],
        },
        {
          title: "Bit 0: want 0 → missing, follow 1",
          body:
            "Bit 0 of 5 is 1, so we want 0 - node `1100` only has child 1. Follow bit 1; the XOR bit stays 0.\n\nFinal `cur = 11100 = 28`, which is exactly `5 ^ 25`.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "trie · branch for 25",
              entries: [
                { key: "root", value: "0, 1" },
                { key: "1", value: "1" },
                { key: "11", value: "0" },
                { key: "110", value: "0" },
                { key: "1100", value: "1", state: "active" },
                { key: "11001", value: "leaf", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bit 0 of 5", value: "1" },
                { name: "want", value: "1 - 1 = 0" },
                { name: "child 0?", value: "no", state: "muted" },
                { name: "cur", value: "11100 = 28", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best = max(0, 28) = 28",
          body:
            "The query is repeated for every number; 5 returned 28, and no query can return more.\n\nInsertion and query each touch at most `bits` nodes per number: O(n log r) time.",
          pseudoLine: 17,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why prefer the opposite bit?",
            text: "The current bit dominates every bit below it. Taking the opposite child whenever possible is exactly the greedy choice that maximizes XOR.",
          },
          visual: [
            { kind: "array", label: "nums", values: [3, 10, 5, 25, 2, 8], states: { 2: "found", 3: "found" }, connectors: [{ from: 2, to: 3, label: "5 ^ 25", tone: "mint" }] },
            { kind: "answer", label: "return", value: "28", sub: "O(n log r) time · O(n log r) space" },
          ],
        },
      ],
    },
  ],
};
