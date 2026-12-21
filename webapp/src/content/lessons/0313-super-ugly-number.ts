import type { Lesson } from "../../lib/types";

export const superUglyNumber: Lesson = {
  question: 313,
  statement:
    "A super ugly number is a positive integer whose prime factors all belong to the given array `primes`. Given `n` and `primes`, return the `n`-th super ugly number - 1 is always the first one.",
  example: {
    input: "n = 12, primes = [2, 7, 13, 19]",
    output: "32",
    explanation: "The first twelve super ugly numbers are 1, 2, 4, 7, 8, 13, 14, 16, 19, 26, 28, 32.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "scan-and-check",
      name: "Scan and check",
      tagline:
        "Test every integer in order: divide out each allowed prime - if only 1 remains, it is super ugly.",
      time: "O(m · k)",
      space: "O(1)",
      pseudocode: [
        "is_super_ugly(x):",
        "    for p in primes:",
        "        while x % p == 0:",
        "            x //= p",
        "    return x == 1",
        "count, num = 0, 0",
        "while count < n:",
        "    num += 1",
        "    if is_super_ugly(num):",
        "        count += 1",
        "return num",
      ],
      code: `def nth_super_ugly(n, primes):
    def is_super_ugly(x):
        for p in primes:
            while x % p == 0:
                x //= p
        return x == 1

    count, num = 0, 0
    while count < n:
        num += 1
        if is_super_ugly(num):
            count += 1
    return num`,
      steps: [
        {
          title: "Scan integers from 1",
          body:
            "A number is super ugly when every prime factor is in `primes`. The most literal plan: test `1, 2, 3, ...` in order, count the hits, and stop when the counter reaches `n`.\n\nThe test is destructive: divide out each allowed prime while it divides evenly. If exactly 1 is left at the end, nothing forbidden was hiding inside.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "primes", values: [2, 7, 13, 19] },
            {
              kind: "array",
              label: "super ugly numbers",
              values: ["1", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              caption: "twelve slots to fill",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "12" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "num = 1: nothing to divide",
          body:
            "1 has no prime factors at all, so every `x % p` is non-zero and `x` stays 1. The check `x == 1` is true - 1 counts as super ugly.\n\n`count` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "super ugly numbers",
              values: ["1", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "x", value: "1" },
                { name: "x == 1", value: "true → hit" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "num = 2: 2 ÷ 2 = 1",
          body:
            "`x = 2` and the first prime divides it: `2 % 2 == 0`, so `x = 2 // 2 = 1`. No other prime divides 1, and the check passes.\n\nSecond hit: `count = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "super ugly numbers",
              values: ["1", "2", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "strip the 2", left: "2", op: "÷", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "num = 3: no prime divides it",
          body:
            "`3 % 2 = 1`, `3 % 7 = 3`, `3 % 13 = 3`, `3 % 19 = 3` - the while loop never runs, so `x` stays 3. And `3 == 1` is false.\n\n3 is not super ugly (its factor 3 is not allowed) and `count` stays 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "primes",
              values: [2, 7, 13, 19],
              states: { 0: "compare" },
              caption: "none of them divides 3",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "3" },
                { name: "x", value: "3" },
                { name: "x == 1", value: "false → reject" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "4, 7, 8 all strip to 1",
          body:
            "`4 → 2 → 1` (two divisions by 2), `7 → 1` (one by 7), `8 → 4 → 2 → 1` (three by 2). Each leaves exactly 1.\n\nThree hits in a row - between them 5 and 6 fail - so `count = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "super ugly numbers",
              values: ["1", "2", "4", "7", "8", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "stripping",
              entries: [
                { key: "4", value: "4 → 2 → 1 ✓", state: "new" },
                { key: "7", value: "7 → 1 ✓", state: "new" },
                { key: "8", value: "8 → 4 → 2 → 1 ✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "13, 14, 16 → count 8",
          body:
            "12 strips to 3 and 15 keeps a 3 and a 5 - both rejected. Then `13 → 1`, `14 → 7 → 1`, `16 → 8 → 4 → 2 → 1`: three more hits.\n\n`count = 8`, four slots left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "around 12..16",
              entries: [
                { key: "12", value: "12 → 6 → 3 ✗", state: "muted" },
                { key: "13", value: "13 → 1 ✓", state: "new" },
                { key: "14", value: "14 → 7 → 1 ✓", state: "new" },
                { key: "15", value: "15 ✗ (3 and 5 left)", state: "muted" },
                { key: "16", value: "16 → 8 → 4 → 2 → 1 ✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "8", state: "found" }] },
          ],
        },
        {
          title: "19, 26, 28 → count 11",
          body:
            "`19 → 1`, `26 → 13 → 1`, `28 → 14 → 7 → 1`. Three more hits in a row.\n\nOnly one slot is still empty.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "super ugly numbers",
              values: ["1", "2", "4", "7", "8", "13", "14", "16", "19", "26", "28", "·"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
              },
            },
            {
              kind: "hash",
              label: "stripping",
              entries: [
                { key: "19", value: "19 → 1 ✓", state: "new" },
                { key: "26", value: "26 → 13 → 1 ✓", state: "new" },
                { key: "28", value: "28 → 14 → 7 → 1 ✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "11", state: "found" }] },
          ],
        },
        {
          title: "num = 32: the 12th hit",
          body:
            "`32 → 16 → 8 → 4 → 2 → 1` - five divisions by 2. `count` becomes 12, equal to `n`, so the loop stops and 32 is returned.\n\nThe scan visited every integer up to the answer and tested each one against all k primes - fine for tiny inputs, hopeless when the answer is huge.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "super ugly numbers",
              values: [1, 2, 4, 7, 8, 13, 14, 16, 19, 26, 28, 32],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
              },
            },
            {
              kind: "hash",
              label: "32 = 2⁵",
              entries: [{ key: "32", value: "32 → 16 → 8 → 4 → 2 → 1 ✓", state: "found" }],
            },
            { kind: "answer", label: "return", value: "32", sub: "the 12th super ugly number" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap with seen set",
      tagline:
        "Pop the smallest super ugly number and push its children u·p for every prime; a set kills duplicates.",
      time: "O(n · k · log(n·k))",
      space: "O(n · k)",
      pseudocode: [
        "heap, seen = [1], {1}",
        "for _ in range(n):",
        "    u = heappop(heap)",
        "    for p in primes:",
        "        nxt = u * p",
        "        if nxt not in seen:",
        "            seen.add(nxt)",
        "            heappush(heap, nxt)",
        "return u",
      ],
      code: `import heapq

def nth_super_ugly(n, primes):
    heap, seen = [1], {1}
    u = 1
    for _ in range(n):
        u = heapq.heappop(heap)
        for p in primes:
            nxt = u * p
            if nxt not in seen:
                seen.add(nxt)
                heapq.heappush(heap, nxt)
    return u`,
      steps: [
        {
          title: "A frontier heap",
          body:
            "Every super ugly number is built from smaller ones: if `u` is super ugly, so is `u * p` for every prime `p`. A min-heap keeps the frontier of generated-but-not-emitted numbers, and a `seen` set stops duplicates.\n\nPop `n` times - the n-th pop is the answer.",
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
                { name: "n", value: "12" },
                { name: "pops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 → push 2, 7, 13, 19",
          body:
            "The first pop is 1. Its children are `1×2 = 2`, `1×7 = 7`, `1×13 = 13`, `1×19 = 19` - none was seen before, so all four enter the heap.\n\nAfter one pop the heap is `[2, 7, 13, 19]`; the smallest is 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "children of 1",
              entries: [
                { key: "1×2", value: "2 → push", state: "new" },
                { key: "1×7", value: "7 → push", state: "new" },
                { key: "1×13", value: "13 → push", state: "new" },
                { key: "1×19", value: "19 → push", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [2, 7, 13, 19],
              pointers: [{ name: "pop", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pops", value: "1" },
                { name: "u", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 → push 4, 14, 26, 38",
          body:
            "The 2nd pop is 2. `2×2 = 4`, `2×7 = 14`, `2×13 = 26`, `2×19 = 38` - all new.\n\nHeap: `[4, 7, 13, 14, 19, 26, 38]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "children of 2",
              entries: [
                { key: "2×2", value: "4 → push", state: "new" },
                { key: "2×7", value: "14 → push", state: "new" },
                { key: "2×13", value: "26 → push", state: "new" },
                { key: "2×19", value: "38 → push", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [4, 7, 13, 14, 19, 26, 38],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "vars", items: [{ name: "pops", value: "2" }] },
          ],
        },
        {
          title: "Pop 4 → push 8, 28, 52, 76",
          body:
            "The 3rd pop is 4. `4×2 = 8`, `4×7 = 28`, `4×13 = 52`, `4×19 = 76`.\n\nHeap: `[7, 8, 13, 14, 19, 26, 28, 38, 52, 76]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "children of 4",
              entries: [
                { key: "4×2", value: "8 → push", state: "new" },
                { key: "4×7", value: "28 → push", state: "new" },
                { key: "4×13", value: "52 → push", state: "new" },
                { key: "4×19", value: "76 → push", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [7, 8, 13, 14, 19, 26, 28, 38, 52, 76],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "vars", items: [{ name: "pops", value: "3" }] },
          ],
        },
        {
          title: "Pop 7: 7 × 2 = 14 already seen",
          body:
            "The 4th pop is 7. Compute `7×2 = 14` - but 14 is already in `seen`, pushed earlier as `2×7`. So it is skipped.\n\nOnly `7×7 = 49`, `7×13 = 91` and `7×19 = 133` are pushed. The set is what keeps the heap duplicate-free.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "check before pushing",
              left: "7 × 2",
              op: "=",
              right: "14",
              result: "14",
              verdict: "match",
              verdictText: "already in seen → skip",
            },
            { kind: "hash", label: "seen (excerpt)", entries: [{ key: "14", value: "already present", state: "found" }] },
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [8, 13, 14, 19, 26, 28, 38, 49, 52, 76, 91, 133],
              pointers: [{ name: "pop", index: 0 }],
            },
            { kind: "vars", items: [{ name: "pops", value: "4" }, { name: "u", value: "7" }] },
          ],
        },
        {
          title: "Pops 5 to 11: 8, 13, 14, 16, 19, 26, 28",
          body:
            "Each pop emits the smallest frontier number and pushes its unseen children. Along the way 14, 26, 28 and others appear twice and are dropped by the set.\n\nAfter 11 pops the smallest remaining number is 32 - nearly there.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heap (smallest 8)",
              values: [32, 38, 49, 52, 56, 76, 91, 98],
              pointers: [{ name: "pop", index: 0 }],
              caption: "smallest 8 of the 24 numbers queued",
            },
            { kind: "vars", items: [{ name: "pops", value: "11" }, { name: "u", value: "28" }] },
          ],
        },
        {
          title: "12th pop = 32 → answer",
          body:
            "The loop runs exactly `n = 12` times, and the 12th pop is 32. Its children are pushed but never popped.\n\nEach pop does k pushes with heap work O(log(n·k)), so the total is O(n·k·log(n·k)).",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "heap right after",
              values: [38, 49, 52, 56, 64, 76, 91, 98],
              pointers: [{ name: "next", index: 0, tone: "muted" }],
              caption: "smallest 8 - 32's children 64, 224, 416, 608 joined",
            },
            { kind: "vars", items: [{ name: "u", value: "32", state: "found" }] },
            { kind: "answer", label: "return", value: "32", sub: "12th pop · O(n·k·log(n·k)) time" },
          ],
        },
      ],
    },
    {
      id: "multi-pointer",
      name: "Multi-pointer merge",
      tagline:
        "Merge the k streams p·ugly with one pointer per prime: take the smallest head and advance every pointer that matched.",
      time: "O(n · k)",
      space: "O(n + k)",
      pseudocode: [
        "ugly = [1]",
        "idx = [0] * len(primes)",
        "while len(ugly) < n:",
        "    cand = [p * ugly[i] for p, i in zip(primes, idx)]",
        "    nxt = min(cand)",
        "    ugly.append(nxt)",
        "    for k in range(len(primes)):",
        "        if cand[k] == nxt:",
        "            idx[k] += 1",
        "return ugly[-1]",
      ],
      code: `def nth_super_ugly(n, primes):
    ugly = [1]
    idx = [0] * len(primes)
    while len(ugly) < n:
        cand = [p * ugly[i] for p, i in zip(primes, idx)]
        nxt = min(cand)
        ugly.append(nxt)
        for k in range(len(primes)):
            if cand[k] == nxt:
                idx[k] += 1
    return ugly[-1]`,
      steps: [
        {
          title: "k sorted streams, k pointers",
          body:
            "The super ugly sequence is the merge of k sorted streams: `2·ugly`, `7·ugly`, `13·ugly`, `19·ugly`. Pointer `idx[j]` remembers the next `ugly` entry that prime `j` has not multiplied yet.\n\nEach round: read all k stream heads, take the smallest, write it, and advance every pointer whose head matched.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found" },
              pointers: [
                { name: "i2", index: 0 },
                { name: "i7", index: 0, tone: "mint" },
                { name: "i13", index: 0, tone: "muted" },
                { name: "i19", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i2", value: "0" },
                { name: "i7", value: "0" },
                { name: "i13", value: "0" },
                { name: "i19", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1: heads 2, 7, 13, 19",
          body:
            "Multiply each pointer's number by its prime: `2·ugly[0] = 2`, `7·ugly[0] = 7`, `13·ugly[0] = 13`, `19·ugly[0] = 19`.\n\nNothing is written yet - first look at all four heads.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "active" },
              pointers: [
                { name: "i2", index: 0 },
                { name: "i7", index: 0, tone: "mint" },
                { name: "i13", index: 0, tone: "muted" },
                { name: "i19", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c2", value: "2·1 = 2" },
                { name: "c7", value: "7·1 = 7" },
                { name: "c13", value: "13·1 = 13" },
                { name: "c19", value: "19·1 = 19" },
              ],
            },
          ],
        },
        {
          title: "Smallest is 2 → write it, advance i2",
          body:
            "`min(2, 7, 13, 19) = 2`, so `ugly[1] = 2`. The 2 came from the ×2 stream, so `i2` moves to 1.\n\nThe other pointers stay - their heads are still the best their streams offer.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "·", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 1: "found" },
              pointers: [
                { name: "i2", index: 1 },
                { name: "i7", index: 0, tone: "mint" },
                { name: "i13", index: 0, tone: "muted" },
                { name: "i19", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "choose the smallest head",
              left: "min",
              op: "of",
              right: "2, 7, 13, 19",
              result: "2",
              verdict: "match",
              verdictText: "2 == c2 → advance i2",
            },
          ],
        },
        {
          title: "Round 6: heads 14, 14, 26, 19",
          body:
            "Five rounds later `ugly = [1, 2, 4, 7, 8, 13]` and the pointers are `i2 = 3`, `i7 = 1`, `i13 = 1`, `i19 = 0`.\n\nHeads: `2·7 = 14`, `7·2 = 14`, `13·2 = 26`, `19·1 = 19` - two streams propose the same number.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "4", "7", "8", "13", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "i2", index: 3 },
                { name: "i7", index: 1, tone: "mint" },
                { name: "i13", index: 1, tone: "muted" },
                { name: "i19", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c2", value: "2·7 = 14" },
                { name: "c7", value: "7·2 = 14" },
                { name: "c13", value: "13·2 = 26" },
                { name: "c19", value: "19·1 = 19" },
              ],
            },
          ],
        },
        {
          title: "Tie: 14 = 14 → advance i2 and i7",
          body:
            "`min(14, 14, 26, 19) = 14`, so `ugly[6] = 14`. Both the ×2 stream and the ×7 stream proposed 14 - advance both pointers.\n\nIf only one advanced, 14 would be generated again next round.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "4", "7", "8", "13", "14", "·", "·", "·", "·", "·"],
              states: { 6: "found" },
              pointers: [
                { name: "i2", index: 4 },
                { name: "i7", index: 2, tone: "mint" },
                { name: "i13", index: 1, tone: "muted" },
                { name: "i19", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "min is 14 - who proposed it?",
              left: "14",
              op: "==",
              right: "c2 and c7",
              result: "true",
              verdict: "match",
              verdictText: "advance i2 and i7",
            },
          ],
        },
        {
          title: "Round 9: heads 26, 28, 26, 38",
          body:
            "After eight written numbers `ugly = [1, ..., 19]` and `idx = [5, 2, 1, 1]`.\n\nHeads: `2·13 = 26`, `7·4 = 28`, `13·2 = 26`, `19·2 = 38`. Again 26 appears twice - from the ×2 and ×13 streams.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "4", "7", "8", "13", "14", "16", "19", "·", "·", "·"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
              },
              pointers: [
                { name: "i2", index: 5 },
                { name: "i7", index: 2, tone: "mint" },
                { name: "i13", index: 1, tone: "muted" },
                { name: "i19", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c2", value: "2·13 = 26" },
                { name: "c7", value: "7·4 = 28" },
                { name: "c13", value: "13·2 = 26" },
                { name: "c19", value: "19·2 = 38" },
              ],
            },
          ],
        },
        {
          title: "Smallest 26 → write, advance i2 and i13",
          body:
            "`min(26, 28, 26, 38) = 26`, so `ugly[9] = 26`. Both matching streams move: `i2 = 6` and `i13 = 2`.\n\n28 stays queued for later.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "4", "7", "8", "13", "14", "16", "19", "26", "·", "·"],
              states: { 9: "found" },
              pointers: [
                { name: "i2", index: 6 },
                { name: "i7", index: 2, tone: "mint" },
                { name: "i13", index: 2, tone: "muted" },
                { name: "i19", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "min is 26 - who proposed it?",
              left: "26",
              op: "==",
              right: "c2 and c13",
              result: "true",
              verdict: "match",
              verdictText: "advance i2 and i13",
            },
          ],
        },
        {
          title: "Last round: heads 32, 56, 52, 38",
          body:
            "After ten written numbers `ugly = [1, ..., 28]` and `idx = [7, 3, 2, 1]`.\n\nHeads: `2·16 = 32`, `7·8 = 56`, `13·4 = 52`, `19·2 = 38`. One slot left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ugly",
              values: ["1", "2", "4", "7", "8", "13", "14", "16", "19", "26", "28", "·"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
              },
              pointers: [
                { name: "i2", index: 7 },
                { name: "i7", index: 3, tone: "mint" },
                { name: "i13", index: 2, tone: "muted" },
                { name: "i19", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c2", value: "2·16 = 32" },
                { name: "c7", value: "7·8 = 56" },
                { name: "c13", value: "13·4 = 52" },
                { name: "c19", value: "19·2 = 38" },
              ],
            },
          ],
        },
        {
          title: "Write 32 → length 12 → return",
          body:
            "`min(32, 56, 52, 38) = 32`, so `ugly` reaches length 12, equal to `n`. The loop stops and `ugly[-1] = 32` is returned.\n\nEach round reads k heads and advances k pointers: O(n·k) time, no heap needed.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ugly (final)",
              values: [1, 2, 4, 7, 8, 13, 14, 16, 19, 26, 28, 32],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
              },
              pointers: [
                { name: "i2", index: 8 },
                { name: "i7", index: 3, tone: "mint" },
                { name: "i13", index: 2, tone: "muted" },
                { name: "i19", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "choose the smallest head",
              left: "min",
              op: "of",
              right: "32, 56, 52, 38",
              result: "32",
              verdict: "match",
              verdictText: "32 == c2 → advance i2",
            },
            { kind: "answer", label: "return", value: "32", sub: "O(n·k) time · O(n+k) space" },
          ],
        },
      ],
    },
  ],
};
