import type { Lesson } from "../../lib/types";

export const minimizeDeviationInArray: Lesson = {
  question: 1675,
  statement:
    "You are given an array `nums` of `n` positive integers. You may repeatedly apply two operations to any element: if it is even, divide it by 2; if it is odd, multiply it by 2. The deviation of the array is `max(nums) - min(nums)`. Return the minimum possible deviation after any number of operations.",
  example: {
    input: "nums = [1,2,3,4]",
    output: "1",
    explanation: "1 → 2 and 4 → 2 gives [2,2,3,2], deviation 3 − 2 = 1.",
  },
  tags: ["Array", "Greedy", "Heap"],
  approaches: [
    {
      id: "brute-force-lows",
      name: "Brute force over lower bounds",
      tagline: "Try every reachable value as the lower bound and pick the best per element.",
      time: "O(V²), V = reachable values",
      space: "O(V)",
      pseudocode: [
        "chains = reachable values per element",
        "best = infinity",
        "for low in every reachable value:",
        "    picks = smallest value >= low from each chain",
        "    if every chain has one:",
        "        best = min(best, max(picks) - low)",
        "return best",
      ],
      code: `def minimum_deviation(nums):
    chains = []
    for x in nums:
        base, cap = x, x if x % 2 == 0 else 2 * x
        while base % 2 == 0:
            base //= 2
        chain = [base]
        while chain[-1] * 2 <= cap:
            chain.append(chain[-1] * 2)
        chains.append(chain)
    best = float("inf")
    for low in {v for c in chains for v in c}:
        picks = [next((v for v in c if v >= low), None) for c in chains]
        if None not in picks:
            best = min(best, max(picks) - low)
    return best`,
      steps: [
        {
          title: "Every element has a small reachable set",
          body:
            "Halving an even number walks down to its odd core; from the core the only new value is one doubling, which lands back inside the same chain. So an element can be exactly the values `core · 2^k` from the core up to `x` (even) or `2x` (odd) - nothing else.\n\nFor [1,2,3,4] the sets are [1,2], [1,2], [3,6] and [1,2,4].",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
            },
            {
              kind: "hash",
              label: "reachable values",
              entries: [
                { key: "nums[0] = 1", value: "[1, 2]" },
                { key: "nums[1] = 2", value: "[1, 2]" },
                { key: "nums[2] = 3", value: "[3, 6]" },
                { key: "nums[3] = 4", value: "[1, 2, 4]" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "low = 1: picks [1, 1, 3, 1]",
          body:
            "For a fixed lower bound, each element takes its smallest reachable value ≥ low. With low = 1 that is 1, 1, 3 and 1, so the maximum is 3 and the deviation is 3 − 1 = 2.\n\nbest becomes 2.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "picks",
              entries: [
                { key: "nums[0] = 1", value: "1", state: "active" },
                { key: "nums[1] = 2", value: "1", state: "active" },
                { key: "nums[2] = 3", value: "3", state: "active" },
                { key: "nums[3] = 4", value: "1", state: "active" },
              ],
            },
            { kind: "calc", label: "deviation", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "low = 2: picks [2, 2, 3, 2]",
          body:
            "Now elements 0, 1 and 3 pick 2, while element 2 still picks 3. Maximum 3, deviation 3 − 2 = 1.\n\nbest = 1. No lower bound can beat that here, but we keep checking to see why.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "picks",
              entries: [
                { key: "nums[0] = 1", value: "2", state: "active" },
                { key: "nums[1] = 2", value: "2", state: "active" },
                { key: "nums[2] = 3", value: "3", state: "active" },
                { key: "nums[3] = 4", value: "2", state: "active" },
              ],
            },
            { kind: "calc", label: "deviation", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "low = 3: element 0 has nothing",
          body:
            "The set for element 0 is [1, 2] - nothing is ≥ 3, so this lower bound is impossible and the candidate is skipped.\n\nA single missing pick (None) invalidates the whole lower bound.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "picks",
              entries: [
                { key: "nums[0] = 1", value: "None", state: "muted" },
                { key: "nums[1] = 2", value: "None", state: "muted" },
                { key: "nums[2] = 3", value: "3", state: "active" },
                { key: "nums[3] = 4", value: "4", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "3" },
                { name: "valid", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "low = 4 and 6: also impossible",
          body:
            "low = 4 fails at element 0, whose set tops out at 2. low = 6 only works for element 2 - everyone else stops earlier.\n\nbest stays 1.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "remaining lows",
              entries: [
                { key: "low = 4", value: "fails at nums[0]", state: "muted" },
                { key: "low = 6", value: "fails at nums[0]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "The minimum is 1, reached at low = 2 with picks [2, 2, 3, 2] - deviation 3 − 2 = 1.\n\nThe brute force tries every reachable value as a lower bound and rescans every set: O(V²) for V total reachable values.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "picks [2,2,3,2] → 3 − 2" }],
        },
      ],
    },
    {
      id: "linear-scan-greedy",
      name: "Greedy with linear max scan",
      tagline: "Normalize, then always shrink the current maximum - found by a linear scan.",
      time: "O(n² log max)",
      space: "O(n)",
      pseudocode: [
        "arr = odd numbers doubled",
        "smallest = min(arr), best = infinity",
        "repeat:",
        "    largest = max(arr)",
        "    best = min(best, largest - smallest)",
        "    if largest is odd: stop",
        "    replace largest by largest // 2",
        "    smallest = min(smallest, largest // 2)",
        "return best",
      ],
      code: `def minimum_deviation(nums):
    arr = [2 * x if x % 2 else x for x in nums]
    smallest = min(arr)
    best = float("inf")
    while True:
        largest = max(arr)
        best = min(best, largest - smallest)
        if largest % 2:
            break
        i = arr.index(largest)
        arr[i] //= 2
        smallest = min(smallest, arr[i])
    return best`,
      steps: [
        {
          title: "Normalize, then only reduce",
          body:
            "Odd numbers are doubled first, so every element starts at its largest useful value: [1,2,3,4] becomes [2,2,6,4]. From now on only halving can happen, and the maximum only shrinks.\n\n`smallest` tracks the minimum ever seen: 2 here.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 6, 4],
              states: { 2: "active" },
              caption: "1 → 2 and 3 → 6; evens unchanged",
            },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "2" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "largest = 6 → best = 6 − 2 = 4",
          body:
            "Find the maximum (6) and record the current deviation: 6 − 2 = 4.\n\nThis is a valid candidate answer - maybe 6 stays the final maximum.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 6, 4],
              states: { 2: "active" },
              pointers: [{ name: "max", index: 2 }],
            },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "6 is even → halve it to 3",
          body:
            "The maximum is even, so halve it: 6 → 3. The array becomes [2,2,3,4] and `smallest` = min(2, 3) = 2.\n\nReducing the largest is the only move that can shrink the deviation.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 2: "compare" },
              pointers: [{ name: "halved", index: 2 }],
            },
          ],
        },
        {
          title: "largest = 4 → best = 4 − 2 = 2",
          body: "The new maximum is 4: deviation 4 − 2 = 2, better than 4 → best = 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 3: "active" },
              pointers: [{ name: "max", index: 3 }],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "4 is even → halve it to 2",
          body: "Halve it: 4 → 2. The array is [2,2,3,2] and smallest stays 2.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 2],
              states: { 3: "compare" },
              pointers: [{ name: "halved", index: 3 }],
            },
          ],
        },
        {
          title: "largest = 3 → best = 1, then stop",
          body:
            "The maximum 3 gives deviation 3 − 2 = 1 → best = 1. But 3 is odd: it cannot be halved, so nothing can shrink the maximum anymore - stop.\n\nA linear scan for the max costs O(n) each time, and there are O(n log max) halvings: O(n² log max) overall.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 2],
              states: { 2: "active" },
              pointers: [{ name: "max", index: 2 }],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "can't do better while 3 is the max" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return best = 1",
          body: "The final array [2,2,3,2] has deviation 1 - the same answer the heap approach will confirm.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "[2,2,3,2] → 3 − 2" }],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap",
      tagline: "Same greedy, but a heap hands you the maximum in O(log n).",
      time: "O(n log n log max)",
      space: "O(n)",
      pseudocode: [
        "arr = normalized values (odd × 2)",
        "heap = max-heap of arr, smallest = min(arr)",
        "best = infinity",
        "while heap is not empty:",
        "    largest = pop the maximum",
        "    best = min(best, largest - smallest)",
        "    if largest is odd: stop",
        "    push largest // 2",
        "    smallest = min(smallest, largest // 2)",
        "return best",
      ],
      code: `import heapq

def minimum_deviation(nums):
    arr = [2 * x if x % 2 else x for x in nums]
    heap = [-v for v in arr]
    heapq.heapify(heap)
    smallest = min(arr)
    best = float("inf")
    while heap:
        largest = -heapq.heappop(heap)
        best = min(best, largest - smallest)
        if largest % 2:
            break
        largest //= 2
        smallest = min(smallest, largest)
        heapq.heappush(heap, -largest)
    return best`,
      steps: [
        {
          title: "Normalize and build a max-heap",
          body:
            "Same normalization - odd ×2, evens unchanged - but now store negatives in a heap so the maximum always sits on top. `smallest` starts at min(arr) = 2.\n\nHeap contents: [6, 4, 2, 2].",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "heap values (max first)",
              values: [6, 4, 2, 2],
              states: { 0: "active" },
              pointers: [{ name: "max", index: 0 }],
              caption: "shown sorted; the heap guarantees the front is the maximum",
            },
            { kind: "vars", items: [{ name: "smallest", value: "2" }, { name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Pop 6 → best = 6 − 2 = 4",
          body: "The heap pops the maximum, 6. Record the deviation 6 − 2 = 4 as a candidate.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap values (max first)",
              values: [4, 2, 2],
              pointers: [{ name: "popped", index: 0 }],
            },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "6 is even → push 3",
          body:
            "6 is even, so halve it to 3 and push it back. `smallest` = min(2, 3) = 2.\n\nHeap contents: [4, 3, 2, 2].",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "heap values (max first)",
              values: [4, 3, 2, 2],
              states: { 1: "compare" },
            },
          ],
        },
        {
          title: "Pop 4 → best = 4 − 2 = 2",
          body: "Now the maximum is 4: deviation 4 − 2 = 2, better than 4 → best = 2.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "heap values (max first)",
              values: [3, 2, 2],
              pointers: [{ name: "popped", index: 0 }],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "4 is even → push 2",
          body: "Halve 4 to 2 and push it back. Smallest is still 2; heap contents: [3, 2, 2, 2].",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "heap values (max first)",
              values: [3, 2, 2, 2],
              states: { 1: "compare" },
            },
          ],
        },
        {
          title: "Pop 3 → best = 1, then stop",
          body:
            "The maximum 3 gives deviation 3 − 2 = 1 → best = 1. It is odd, so it cannot be halved: the heap empties and the loop stops.\n\nEach value is halved at most log(max) times and every heap operation is O(log n): O(n log n log max) overall.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "heap values (max first)",
              values: [2, 2, 2],
              pointers: [{ name: "popped", index: 0 }],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "3 is odd → stop" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return best = 1",
          body: "The final configuration [2,2,3,2] has deviation 1, and the heap never had to rescan the array.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n log n log max) time · O(n) space" }],
        },
      ],
    },
  ],
};
