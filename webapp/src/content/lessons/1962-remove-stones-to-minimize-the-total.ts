import type { Lesson } from "../../lib/types";

export const removeStonesToMinimizeTheTotal: Lesson = {
  question: 1962,
  statement:
    "You are given an integer array `piles`, where `piles[i]` is the number of stones in the i-th pile, and an integer `k`. Apply this operation exactly `k` times: choose any pile and remove `floor(piles[i] / 2)` stones from it (the same pile may be chosen again). Return the minimum possible total number of stones left.",
  example: {
    input: "piles = [5, 4, 9], k = 2",
    output: "12",
    explanation:
      "Halve 9: 9 − 4 = 5, so piles = [5, 4, 5]. Then halve a 5: 5 − 2 = 3, so piles = [3, 4, 5]. Total 3 + 4 + 5 = 12.",
  },
  tags: ["Array", "Greedy", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "sorted-insert",
      name: "Sorted list + insert",
      tagline: "Keep the piles sorted, pop the largest, and insert the halved value back in place.",
      time: "O(n log n + k·n)",
      space: "O(n)",
      pseudocode: [
        "piles.sort()                    # ascending: biggest at the end",
        "for _ in range(k):",
        "    biggest = piles.pop()       # take the largest",
        "    insort(piles, biggest - biggest // 2)",
        "return sum(piles)",
      ],
      code: `from bisect import insort

def min_stone_sum(piles, k):
    piles.sort()
    for _ in range(k):
        biggest = piles.pop()
        insort(piles, biggest - biggest // 2)
    return sum(piles)`,
      steps: [
        {
          title: "Sorted: [4, 5, 9]",
          body:
            "Ascending order puts the biggest pile at the end, where `pop()` is O(1).\n\nThe pile we must shrink is always the current maximum - so it is always the last cell.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "piles",
              values: [4, 5, 9],
              states: { 2: "active" },
              pointers: [{ name: "largest", index: 2 }],
              caption: "ascending - the end holds the maximum",
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "Round 1: pop 9",
          body:
            "`piles.pop()` removes and returns `9`, leaving `[4, 5]`.\n\n`biggest` now holds the pile we are about to shrink.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "piles",
              values: [4, 5],
              states: { 0: "muted", 1: "muted" },
              caption: "the 9 has been taken out",
            },
            { kind: "vars", items: [{ name: "biggest", value: "9", state: "active" }] },
          ],
        },
        {
          title: "Remove floor(9 / 2) = 4",
          body:
            "The operation removes half the stones, rounded down: `9 // 2 = 4`.\n\nCompute it first - 4 stones are about to disappear from this pile.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "bars", label: "piles (9 set aside)", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            { kind: "calc", label: "stones removed", left: "9", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "9 − 4 = 5 → insert 5",
          body:
            "`biggest - biggest // 2` is `9 - 4 = 5`, and `insort` drops `5` into its sorted slot: `[4, 5, 5]`.\n\nThe list is ordered again and we removed exactly 4 stones.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "4", result: "5" },
            {
              kind: "bars",
              label: "piles",
              values: [4, 5, 5],
              states: { 2: "found" },
              caption: "insort placed the new 5 at index 2",
            },
          ],
        },
        {
          title: "Round 2: pop 5",
          body:
            "The largest pile is now `5` at the end: pop it, leaving `[4, 5]`, and set `biggest = 5`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "bars", label: "piles", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            { kind: "vars", items: [{ name: "biggest", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Remove floor(5 / 2) = 2",
          body: "Same computation on the new maximum: `5 // 2 = 2` stones will be removed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "bars", label: "piles (5 set aside)", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            { kind: "calc", label: "stones removed", left: "5", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "5 − 2 = 3 → insert 3",
          body:
            "`5 - 2 = 3`; `insort` puts it at index 0: `[3, 4, 5]`.\n\nAfter k = 2 rounds every operation has been used.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "2", result: "3" },
            { kind: "bars", label: "piles", values: [3, 4, 5], states: { 0: "found" } },
          ],
        },
        {
          title: "Sum → 12",
          body:
            "`sum([3, 4, 5]) = 12`.\n\nCorrect - but every `insort` may shift up to n elements, so k rounds cost `O(k·n)` on top of the initial sort.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "final piles",
              values: [3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "12", sub: "O(n log n + k·n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "scan-max",
      name: "Scan for the maximum",
      tagline: "No sorted list: walk the piles each round, remember the biggest index, halve it.",
      time: "O(k·n)",
      space: "O(1)",
      pseudocode: [
        "for _ in range(k):",
        "    i = 0                      # index of the biggest pile",
        "    for j in range(1, len(piles)):",
        "        if piles[j] > piles[i]:",
        "            i = j",
        "    piles[i] -= piles[i] // 2",
        "return sum(piles)",
      ],
      code: `def min_stone_sum(piles, k):
    for _ in range(k):
        i = 0
        for j in range(1, len(piles)):
            if piles[j] > piles[i]:
                i = j
        piles[i] -= piles[i] // 2
    return sum(piles)`,
      steps: [
        {
          title: "Round 1: start with i = 0",
          body:
            "Index 0 is the candidate maximum. Now compare it against every other pile, one `j` at a time, and move `i` whenever a bigger pile appears.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "piles",
              values: [5, 4, 9],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "4 > 5? No",
          body:
            "Compare `piles[1] = 4` with `piles[i] = 5`: `4 > 5` is false, so `i` stays at 0.\n\nThe 4 cannot be the biggest while 5 is in the running.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "piles",
              values: [5, 4, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: ">", right: "5", result: "False", verdict: "too-small", verdictText: "keep i = 0" },
          ],
        },
        {
          title: "9 > 5? Yes → i = 2",
          body:
            "Next `j = 2`: `9 > 5` is true, so the candidate moves to index 2.\n\nAfter the scan, `i` points at the largest pile - 9.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "piles",
              values: [5, 4, 9],
              states: { 0: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "9", op: ">", right: "5", result: "True", verdict: "match", verdictText: "i becomes 2" },
          ],
        },
        {
          title: "Remove floor(9 / 2) = 4",
          body: "The winner is `piles[2] = 9`. Compute what the operation removes: `9 // 2 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "bars", label: "piles", values: [5, 4, 9], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", label: "stones removed", left: "9", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "9 − 4 = 5",
          body: "Subtract the removed stones: `9 - 4 = 5`, so piles become `[5, 4, 5]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "4", result: "5" },
            { kind: "bars", label: "piles", values: [5, 4, 5], states: { 2: "found" } },
          ],
        },
        {
          title: "Round 2: scan again",
          body:
            "Reset `i = 0` and compare: `4 > 5` is false, and `5 > 5` is also false - the comparison is strict, so a tie keeps the earlier index. `i` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "piles",
              values: [5, 4, 5],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "5", op: ">", right: "5", result: "False", verdict: "too-small", verdictText: "tie → keep i = 0" },
          ],
        },
        {
          title: "Remove floor(5 / 2) = 2",
          body: "The pile at index 0 has 5 stones; the operation removes `5 // 2 = 2` of them.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "bars", label: "piles", values: [5, 4, 5], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", label: "stones removed", left: "5", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "5 − 2 = 3",
          body: "`5 - 2 = 3`, so the piles are `[3, 4, 5]` and all k operations are done.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "2", result: "3" },
            { kind: "bars", label: "piles", values: [3, 4, 5], states: { 0: "found" } },
          ],
        },
        {
          title: "Sum → 12",
          body:
            "`3 + 4 + 5 = 12`.\n\nEach round scans all n piles, so the cost is `O(k·n)` - the scan is the bottleneck the heap will remove.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "final piles", values: [3, 4, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "12", sub: "O(k·n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap",
      tagline: "Negate the piles into a min-heap - the root is always the largest pile, in O(log n).",
      time: "O(n + k log n)",
      space: "O(n)",
      pseudocode: [
        "heap = [-x for x in piles]     # negate: Python has a min-heap",
        "heapq.heapify(heap)",
        "for _ in range(k):",
        "    largest = -heapq.heappop(heap)",
        "    remaining = largest - largest // 2",
        "    heapq.heappush(heap, -remaining)",
        "return -sum(heap)",
      ],
      code: `import heapq

def min_stone_sum(piles, k):
    heap = [-x for x in piles]
    heapq.heapify(heap)
    for _ in range(k):
        largest = -heapq.heappop(heap)
        remaining = largest - largest // 2
        heapq.heappush(heap, -remaining)
    return -sum(heap)`,
      steps: [
        {
          title: "Negate to flip the heap",
          body:
            "Python only ships a **min**-heap. Negate every pile and the smallest value is the negative of the largest pile.\n\n`[5, 4, 9]` becomes `[-5, -4, -9]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "bars", label: "piles", values: [5, 4, 9] },
            {
              kind: "array",
              label: "heap (negated)",
              values: [-5, -4, -9],
              caption: "a min-heap of these is a max-heap of the piles",
            },
          ],
        },
        {
          title: "Heapify: root −9 = largest 9",
          body:
            "`heapq.heapify` arranges the negatives so the root is the smallest: `-9`. Flipped back, that is the largest pile, `9`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [-9, -4, -5],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
              caption: "-9 at the root",
            },
            { kind: "vars", items: [{ name: "root", value: "−9" }, { name: "largest pile", value: "9", state: "active" }] },
          ],
        },
        {
          title: "Round 1: pop the root",
          body:
            "`heappop` removes `-9` and re-heapifies the rest to `[-5, -4]`. Negating gives `largest = 9`.\n\nThe pop costs `log n`, not a full scan.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "heap", values: [-5, -4], pointers: [{ name: "root", index: 0 }] },
            { kind: "vars", items: [{ name: "largest", value: "9", state: "active" }] },
          ],
        },
        {
          title: "Remove floor(9 / 2) = 4",
          body: "The operation removes `9 // 2 = 4` stones - computed before the pile changes.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "piles (9 set aside)", values: [5, 4], states: { 0: "muted", 1: "muted" } },
            { kind: "calc", label: "stones removed", left: "9", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "9 − 4 = 5 → push −5",
          body:
            "`remaining = 9 - 4 = 5`. Push it back as `-5`: the heap becomes `[-5, -4, -5]`, i.e. piles `[5, 4, 5]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "4", result: "5" },
            { kind: "array", label: "heap", values: [-5, -4, -5], states: { 2: "active" } },
            { kind: "bars", label: "piles", values: [5, 4, 5], states: { 2: "found" } },
          ],
        },
        {
          title: "Round 2: pop → 5",
          body: "Pop the root `-5`: `largest = 5` and the heap shrinks to `[-5, -4]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "heap", values: [-5, -4], pointers: [{ name: "root", index: 0 }] },
            { kind: "vars", items: [{ name: "largest", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Remove floor(5 / 2) = 2",
          body: "`5 // 2 = 2` stones are removed from this pile.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "piles (5 set aside)", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            { kind: "calc", label: "stones removed", left: "5", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "5 − 2 = 3 → push −3",
          body:
            "`remaining = 5 - 2 = 3`; push `-3` → heap `[-5, -4, -3]`, piles `[5, 4, 3]`.\n\nAfter k rounds the heap holds exactly the final piles.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "2", result: "3" },
            { kind: "array", label: "heap", values: [-5, -4, -3] },
            { kind: "bars", label: "piles", values: [5, 4, 3] },
          ],
        },
        {
          title: "Sum → 12",
          body:
            "`-sum([-5, -4, -3]) = 12`.\n\nEach operation is `O(log n)` instead of `O(n)`: `O(n + k log n)` overall - the optimal approach.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why always the largest?",
            text: "The stones removed from a pile of size x are floor(x/2), which never decreases as x grows. Halving the largest pile removes the most, and an exchange argument shows no other choice can beat it.",
          },
          visual: [
            { kind: "bars", label: "final piles", values: [5, 4, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "12", sub: "O(n + k log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
