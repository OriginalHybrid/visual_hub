import type { Lesson } from "../../lib/types";

export const uglyNumberII: Lesson = {
  question: 264,
  statement:
    "An ugly number is a positive integer whose prime factors are limited to `2`, `3` and `5`. Given an integer `n`, return the `n`-th ugly number - the sequence starts `1, 2, 3, 4, 5, 6, 8, 9, 10, 12, ...` and 1 counts as ugly.",
  example: {
    input: "n = 10",
    output: "12",
    explanation: "The first ten ugly numbers are 1, 2, 3, 4, 5, 6, 8, 9, 10, 12.",
  },
  tags: ["Hash Table", "Math", "Dynamic Programming", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "scan-and-check",
      name: "Scan and check",
      tagline: "Test every integer in order: strip its 2s, 3s and 5s - if 1 remains, it is ugly.",
      time: "O(m log m)",
      space: "O(1)",
      pseudocode: [
        "is_ugly(x):",
        "    for p in (2, 3, 5):",
        "        while x % p == 0:",
        "            x //= p",
        "    return x == 1",
        "count, num = 0, 0",
        "while count < n:",
        "    num += 1",
        "    if is_ugly(num):",
        "        count += 1",
        "return num",
      ],
      code: `def nth_ugly_number(n):
    def is_ugly(x):
        for p in (2, 3, 5):
            while x % p == 0:
                x //= p
        return x == 1

    count, num = 0, 0
    while count < n:
        num += 1
        if is_ugly(num):
            count += 1
    return num`,
      steps: [
        {
          title: "Scan integers until n winners",
          body:
            "The definition gives a direct test: divide a number by 2, 3 and 5 as long as possible. If exactly 1 is left, every prime factor was one of those three - it is ugly.\n\nSo walk `num = 1, 2, 3, ...`, keep a `count` of ugly hits, and stop when `count == n`. For `n = 10` the answer is the 10th hit.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "1 survives the stripping",
          body:
            "`num = 1`: nothing divides it - `1 % 2`, `1 % 3` and `1 % 5` are all non-zero - so `x` stays 1 and `x == 1` is true.\n\n1 counts as ugly: `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "x == 1", value: "true → ugly" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "2 to 6 all strip to 1",
          body:
            "`2 → 1`, `3 → 1`, `4 → 2 → 1`, `5 → 1`, `6 → 3 → 1` - each one leaves exactly 1 after its 2s, 3s and 5s are removed.\n\nFive more hits: `count = 6`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "hash",
              label: "x after stripping",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "7 has no 2, 3 or 5 factor",
          body:
            "`7 % 2 = 1`, `7 % 3 = 1`, `7 % 5 = 1` - no division happens, so `x` stays 7 and `7 != 1`.\n\n7 is not ugly: `count` stays 6.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Wasted work",
            text: "Every miss still paid the full stripping cost. Most integers below the answer are rejected like this.",
          },
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "7" },
                { name: "x == 1", value: "false → reject" },
                { name: "count", value: "6" },
              ],
            },
          ],
        },
        {
          title: "8, 9, 10 strip to 1",
          body:
            "`8 → 4 → 2 → 1`, `9 → 3 → 1`, `10 → 5 → 1`. Three more hits bring `count` to 9.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "out",
                7: "found",
                8: "found",
                9: "found",
              },
            },
            {
              kind: "hash",
              label: "x after stripping",
              entries: [
                { key: "8", value: "1" },
                { key: "9", value: "1" },
                { key: "10", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "9", state: "found" }] },
          ],
        },
        {
          title: "11 is prime → reject",
          body:
            "11 is not divisible by 2, 3 or 5 either, so `x` stays 11 and the test fails. `count` stays 9.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 6: "out", 10: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "11" },
                { name: "x == 1", value: "false → reject" },
                { name: "count", value: "9" },
              ],
            },
          ],
        },
        {
          title: "12 → 6 → 3 → 1: the 10th",
          body:
            "`12 ÷ 2 = 6`, `6 ÷ 2 = 3`, `3 ÷ 3 = 1` - ugly. `count` becomes 10, which equals `n`, so the loop stops and 12 is returned.\n\nCost: the scan visits every integer up to the answer `m`, and each check is O(log m) - that is O(m log m), far worse than generating only the ugly numbers.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              states: { 6: "out", 10: "out", 11: "found" },
            },
            {
              kind: "hash",
              label: "stripping 12",
              entries: [
                { key: "12 ÷ 2", value: "6" },
                { key: "6 ÷ 2", value: "3" },
                { key: "3 ÷ 3", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "12", sub: "the 10th ugly number" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap with seen set",
      tagline: "Pop the smallest ugly number and push its ×2, ×3, ×5 children; a set kills duplicates.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "heap, seen = [1], {1}",
        "for _ in range(n):",
        "    u = heappop(heap)",
        "    for f in (2, 3, 5):",
        "        nxt = u * f",
        "        if nxt not in seen:",
        "            seen.add(nxt)",
        "            heappush(heap, nxt)",
        "return u",
      ],
      code: `import heapq

def nth_ugly_number(n):
    heap, seen = [1], {1}
    u = 1
    for _ in range(n):
        u = heapq.heappop(heap)
        for f in (2, 3, 5):
            nxt = u * f
            if nxt not in seen:
                seen.add(nxt)
                heapq.heappush(heap, nxt)
    return u`,
      steps: [
        {
          title: "The frontier of ugly numbers",
          body:
            "Every ugly number is `1 × 2^a × 3^b × 5^c`, so any ugly number `u` spawns three more: `2u`, `3u`, `5u`. A min-heap holds the frontier of generated-but-not-yet-emitted numbers; popping `n` times yields the sequence in order.\n\nA `seen` set stops the same number from entering twice - 6 is both `2 × 3` and `3 × 2`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [1],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "popped", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 → push 2, 3, 5",
          body:
            "The first pop is 1. Its children `1×2 = 2`, `1×3 = 3`, `1×5 = 5` are all new, so all three go in.\n\nAfter one pop the heap is `[2, 3, 5]` - the smallest is 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "children of 1",
              entries: [
                { key: "2", value: "new → push", state: "new" },
                { key: "3", value: "new → push", state: "new" },
                { key: "5", value: "new → push", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [2, 3, 5],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "1" }, { name: "u", value: "1" }] },
          ],
        },
        {
          title: "Pop 2 → push 4, 6, 10",
          body:
            "The 2nd pop is 2. Its children are `4`, `6` and `10`; none was seen before, so the heap grows to `[3, 4, 5, 6, 10]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "children of 2",
              entries: [
                { key: "4", value: "new → push", state: "new" },
                { key: "6", value: "new → push", state: "new" },
                { key: "10", value: "new → push", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [3, 4, 5, 6, 10],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "2" }] },
          ],
        },
        {
          title: "Pop 3 → 6 is already there",
          body:
            "The 3rd pop is 3. `3×2 = 6` was already pushed by 2, so the dedupe check skips it - only 9 and 15 are new.\n\nHeap: `[4, 5, 6, 9, 10, 15]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "seen (excerpt)",
              entries: [{ key: "6", value: "already present → skip", state: "found" }],
            },
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [4, 5, 6, 9, 10, 15],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "3" }] },
          ],
        },
        {
          title: "Pop 4 → push 8, 12, 20",
          body:
            "The 4th pop is 4 and all three children are new. Heap: `[5, 6, 8, 9, 10, 12, 15, 20]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [5, 6, 8, 9, 10, 12, 15, 20],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "4" }] },
          ],
        },
        {
          title: "Four more pops: 5, 6, 8, 9",
          body:
            "Each pop emits one number and pushes up to three. Along the way 10 and 15 show up twice and are skipped by `seen`.\n\nAfter the 8th pop the heap is `[10, 12, 15, 16, 18, 20, 24, 25, 27, 30, 40, 45]` - two pops left.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [10, 12, 15, 16, 18, 20, 24, 25, 27, 30, 40, 45],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "8" }] },
          ],
        },
        {
          title: "9th pop = 10",
          body:
            "Pop 10: `20` and `30` are already present, only `50` is new. Heap: `[12, 15, 16, 18, 20, 24, 25, 27, 30, 40, 45, 50]`.\n\nOne more pop to go.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [12, 15, 16, 18, 20, 24, 25, 27, 30, 40, 45, 50],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "9" }] },
          ],
        },
        {
          title: "10th pop = 12 → answer",
          body:
            "The 10th pop is 12 - the 10th smallest ugly number. Its children are pushed but never popped, because the loop has run `n` times.\n\n`return u` gives 12. Each of the n pops costs O(log n) heap work, so the total is O(n log n).",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "heap after the last push",
              values: [15, 16, 18, 20, 24, 25, 27, 30, 36, 40, 45, 50, 60],
              pointers: [{ name: "next", index: 0, tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "popped", value: "10", state: "found" }, { name: "u", value: "12", state: "found" }] },
            { kind: "answer", label: "return", value: "12", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "three-pointers",
      name: "Three pointers",
      tagline: "Merge the streams 2·ugly, 3·ugly, 5·ugly: take the smallest head and advance every pointer that matched.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "ugly = [1] * n",
        "i2 = i3 = i5 = 0",
        "for i in 1..n-1:",
        "    c2, c3, c5 = ugly[i2] * 2, ugly[i3] * 3, ugly[i5] * 5",
        "    nxt = min(c2, c3, c5)",
        "    ugly[i] = nxt",
        "    if nxt == c2: i2 += 1",
        "    if nxt == c3: i3 += 1",
        "    if nxt == c5: i5 += 1",
        "return ugly[n - 1]",
      ],
      code: `def nth_ugly_number(n):
    ugly = [1] * n
    i2 = i3 = i5 = 0
    for i in range(1, n):
        c2, c3, c5 = ugly[i2] * 2, ugly[i3] * 3, ugly[i5] * 5
        nxt = min(c2, c3, c5)
        ugly[i] = nxt
        if nxt == c2:
            i2 += 1
        if nxt == c3:
            i3 += 1
        if nxt == c5:
            i5 += 1
    return ugly[n - 1]`,
      steps: [
        {
          title: "Three streams, three pointers",
          body:
            "The ugly sequence is the merge of three sorted streams: `2×ugly`, `3×ugly`, `5×ugly`. `i2` points at the next ugly number not yet doubled, `i3` the next not yet tripled, `i5` the next not yet quintupled.\n\nThe next ugly number is always the smallest of the three stream heads.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found" },
              pointers: [
                { name: "i2", index: 0 },
                { name: "i3", index: 0, tone: "mint" },
                { name: "i5", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i2", value: "0" },
                { name: "i3", value: "0" },
                { name: "i5", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1: candidates 2, 3, 5",
          body:
            "Multiply each pointer's value by its factor: `c2 = 1×2 = 2`, `c3 = 1×3 = 3`, `c5 = 1×5 = 5`.\n\nNothing is written yet - first look at all three candidates.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "active" },
              pointers: [
                { name: "i2", index: 0 },
                { name: "i3", index: 0, tone: "mint" },
                { name: "i5", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c2", value: "2" },
                { name: "c3", value: "3" },
                { name: "c5", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Write 2 · advance i2",
          body:
            "`min(2, 3, 5) = 2`, so `ugly[1] = 2`. Since 2 came from the ×2 stream (`nxt == c2`), `i2` moves to 1.\n\nThe other pointers stay - 3 and 5 are still the best their streams offer.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i2", index: 1 },
                { name: "i3", index: 0, tone: "mint" },
                { name: "i5", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "choose the smallest",
              left: "min",
              op: "of",
              right: "2, 3, 5",
              result: "2",
              verdict: "match",
              verdictText: "2 == c2 → advance i2",
            },
          ],
        },
        {
          title: "Round 2: candidates 4, 3, 5",
          body:
            "`i2 = 1` now, so `c2 = ugly[1]×2 = 4`; `c3 = ugly[0]×3 = 3`; `c5 = ugly[0]×5 = 5`.\n\nThe smallest is 3 - the ×3 stream catches up.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i2", index: 1 },
                { name: "i3", index: 0, tone: "mint" },
                { name: "i5", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c2", value: "4" },
                { name: "c3", value: "3" },
                { name: "c5", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Write 3 · advance i3",
          body:
            "`min(4, 3, 5) = 3`, so `ugly[2] = 3`, and `i3` moves to 1 because 3 came from `c3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "3", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "i2", index: 1 },
                { name: "i3", index: 1, tone: "mint" },
                { name: "i5", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "choose the smallest",
              left: "min",
              op: "of",
              right: "4, 3, 5",
              result: "3",
              verdict: "match",
              verdictText: "3 == c3 → advance i3",
            },
          ],
        },
        {
          title: "Round 5: candidates 6, 6, 10",
          body:
            "Rounds 3 and 4 already wrote 4 and 5. Now `i2 = 2` (`ugly[2] = 3`), `i3 = 1` (`ugly[1] = 2`), `i5 = 1` (`ugly[1] = 2`).\n\n`c2 = 3×2 = 6`, `c3 = 2×3 = 6`, `c5 = 2×5 = 10` - two streams propose the same number.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "3", "4", "5", "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [
                { name: "i2", index: 2 },
                { name: "i3", index: 1, tone: "mint" },
                { name: "i5", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c2", value: "6" },
                { name: "c3", value: "6" },
                { name: "c5", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Write 6 · advance i2",
          body:
            "`min(6, 6, 10) = 6`, so `ugly[5] = 6`. 6 equals `c2`, so `i2` advances to 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "3", "4", "5", "6", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "i2", index: 3 },
                { name: "i3", index: 1, tone: "mint" },
                { name: "i5", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "choose the smallest",
              left: "min",
              op: "of",
              right: "6, 6, 10",
              result: "6",
              verdict: "match",
              verdictText: "6 == c2 → advance i2",
            },
          ],
        },
        {
          title: "Advance i3 as well",
          body:
            "The next `if` checks `nxt == c3` - and 6 equals `c3` too, so `i3` advances to 2.\n\nSkipping this advance would generate 6 again on the next round. Advancing every matching pointer is what keeps the sequence duplicate-free.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "3", "4", "5", "6", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "i2", index: 3 },
                { name: "i3", index: 2, tone: "mint" },
                { name: "i5", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "second check",
              left: "6",
              op: "==",
              right: "c3",
              result: "true",
              verdict: "match",
              verdictText: "advance i3 too",
            },
          ],
        },
        {
          title: "Final round: candidates 12, 12, 15",
          body:
            "After round 8 (`ugly[8] = 10`) the pointers are `i2 = 5`, `i3 = 3`, `i5 = 2`.\n\n`c2 = 6×2 = 12`, `c3 = 4×3 = 12`, `c5 = 3×5 = 15`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "3", "4", "5", "6", "8", "9", "10", "·"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              pointers: [
                { name: "i2", index: 5 },
                { name: "i3", index: 3, tone: "mint" },
                { name: "i5", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c2", value: "12" },
                { name: "c3", value: "12" },
                { name: "c5", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Write 12 → return it",
          body:
            "`min(12, 12, 15) = 12` fills `ugly[9]`, both `i2` and `i3` advance, and the loop is done - `i` reached `n - 1`.\n\n`return ugly[n - 1]` gives 12. Every ugly number was generated exactly once, so the work is O(n).",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "3", "4", "5", "6", "8", "9", "10", "12"],
              states: { 9: "found" },
              pointers: [
                { name: "i2", index: 6 },
                { name: "i3", index: 4, tone: "mint" },
                { name: "i5", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "choose the smallest",
              left: "min",
              op: "of",
              right: "12, 12, 15",
              result: "12",
              verdict: "match",
              verdictText: "ugly[9] = 12",
            },
            { kind: "answer", label: "return", value: "12", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
