import type { Lesson } from "../../lib/types";

export const seatReservationManager: Lesson = {
  question: 1845,
  statement:
    "Design a seat reservation system for `n` seats numbered `1` to `n`. `SeatManager(n)` starts with every seat available. `reserve()` returns the **smallest** available seat number and marks it reserved. `unreserve(seatNumber)` marks a reserved seat as available again.",
  example: {
    input:
      "n = 5; reserve(), reserve(), unreserve(2), reserve(), reserve(), reserve(), reserve(), unreserve(5)",
    output: "[null, 1, 2, null, 2, 3, 4, 5, null]",
    explanation:
      "reserve always hands out the smallest free seat; unreserve puts a seat back, so the next reserve can return it again.",
  },
  tags: ["Design", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Keep a taken flag per seat and walk from seat 1 until a free one appears.",
      time: "O(n) per reserve, O(1) per unreserve",
      space: "O(n)",
      pseudocode: [
        "init: taken = [False] * (n + 1)",
        "reserve():",
        "    for seat in 1..n:",
        "        if not taken[seat]: taken[seat] = True; return seat",
        "unreserve(s): taken[s] = False",
      ],
      code: `class SeatManager:
    def __init__(self, n):
        self.taken = [False] * (n + 1)

    def reserve(self):
        for seat in range(1, len(self.taken)):
            if not self.taken[seat]:
                self.taken[seat] = True
                return seat

    def unreserve(self, seatNumber):
        self.taken[seatNumber] = False`,
      steps: [
        {
          title: "Five seats, all free",
          body:
            "The simplest design stores one boolean per seat: `taken[s]` is `True` exactly when seat `s` is reserved. With `n = 5` that is a list of 6 entries (index 0 is unused padding, so seat numbers match indexes).\n\nEverything starts `False`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              caption: "taken[1..5] = False for all",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "reserved", value: "0" },
              ],
            },
          ],
        },
        {
          title: "reserve() → 1",
          body:
            "The loop starts at seat 1 and asks `not taken[1]`. Compute it first: `taken[1]` is `False`, so the condition is `True`.\n\nSeat 1 is marked taken and returned - the scan stops at the very first seat.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "scan", index: 0 }],
            },
            { kind: "calc", label: "seat 1 free?", left: "taken[1]", op: "=", right: "False", result: "True" },
            { kind: "vars", items: [{ name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "reserve() → 2",
          body:
            "Seat 1 is taken now, so the loop skips it and checks seat 2: `taken[2] = False` → take it.\n\nThe cost grows with the number of leading taken seats - that is the O(n) weakness.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "scan", index: 1 }],
            },
            { kind: "calc", label: "seat 2 free?", left: "taken[2]", op: "=", right: "False", result: "True" },
            { kind: "vars", items: [{ name: "return", value: "2", state: "found" }] },
          ],
        },
        {
          title: "unreserve(2): free again",
          body:
            "One assignment flips the flag back: `taken[2] = False`. No scan, no structure to repair - O(1).\n\nSeat 2 is available for the next reserve.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "freed", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "taken[2]", value: "False", state: "active" }] },
          ],
        },
        {
          title: "reserve() → 2 again",
          body:
            "Scan from the start: seat 1 is taken, seat 2 is free → return 2. Even though 3, 4 and 5 were never touched, the smallest free seat wins.\n\nThis is why the scan must always restart at 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "scan", index: 1 }],
            },
            { kind: "vars", items: [{ name: "return", value: "2", state: "found" }] },
          ],
        },
        {
          title: "reserve() → 3",
          body:
            "Seats 1 and 2 are taken, so the scan runs two steps further and returns 3.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "found" },
              pointers: [{ name: "scan", index: 2 }],
            },
            { kind: "vars", items: [{ name: "return", value: "3", state: "found" }] },
          ],
        },
        {
          title: "reserve() → 4, then 5",
          body:
            "Two more calls: the first scans past 1-3 and returns 4, the second scans past 1-4 and returns 5. Now every flag is `True`.\n\nIn the worst case each call walks all n seats - with many seats that is n steps per reservation.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              caption: "all taken - the next reserve would scan the whole array",
            },
            { kind: "vars", items: [{ name: "returns", value: "4, 5" }] },
          ],
        },
        {
          title: "unreserve(5)",
          body:
            "Flip seat 5 back to free. The method returns nothing - the effect is only visible in the flags.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "freed", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "return", value: "None" }] },
          ],
        },
        {
          title: "The full sequence",
          body:
            "Operations: reserve, reserve, unreserve(2), reserve, reserve, reserve, reserve, unreserve(5).\n\nCorrect, but every reserve starts its scan at seat 1 again. A min-heap of free seats will jump straight to the smallest one.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "returns",
              value: "[null, 1, 2, null, 2, 3, 4, 5, null]",
              sub: "O(n) per reserve · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "heap-of-all-seats",
      name: "Heap of all seats",
      tagline: "Put every seat in a min-heap: the smallest free seat is always the root.",
      time: "O(n) constructor · O(log n) per reserve and unreserve",
      space: "O(n)",
      pseudocode: [
        "init: free = [1, 2, ..., n]    # a sorted list is already a min-heap",
        "reserve(): return heappop(free)",
        "unreserve(s): heappush(free, s)",
      ],
      code: `import heapq

class SeatManager:
    def __init__(self, n):
        self.free = list(range(1, n + 1))   # sorted = valid min-heap

    def reserve(self):
        return heapq.heappop(self.free)

    def unreserve(self, seatNumber):
        heapq.heappush(self.free, seatNumber)`,
      steps: [
        {
          title: "Build the heap [1, 2, 3, 4, 5]",
          body:
            "A sorted list already satisfies the heap property (every parent is smaller than its children), so `range(1, n+1)` needs no `heapify`.\n\nThe root at index 0 is the smallest free seat - exactly what `reserve` must return.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
              caption: "heap array: only the root is guaranteed",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "reserve() → heappop = 1",
          body:
            "`heappop` removes the root 1, moves the last value 5 into the root, then sifts it down: 5 swaps with 2, then with 4.\n\nThe heap is `[2, 4, 3, 5]` and the returned seat is 1.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free after pop",
              values: [2, 4, 3, 5],
              states: { 0: "found" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "reserve() → 2",
          body:
            "Pop the root 2: the last value 5 becomes root and sifts down past 3 → `[3, 4, 5]`.\n\nOnly O(log n) values moved, no matter how many seats exist.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free after pop",
              values: [3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "return", value: "2", state: "found" }] },
          ],
        },
        {
          title: "unreserve(2): heappush 2",
          body:
            "Push 2 onto the heap: it is appended at the end and sifted up past 4 and 3, landing at the root.\n\nThe heap is `[2, 3, 5, 4]` - seat 2 is free again and is now the minimum.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "free after push",
              values: [2, 3, 5, 4],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "return", value: "None" }] },
          ],
        },
        {
          title: "reserve() → 2 again",
          body:
            "The recycled seat is the root, so the next reserve pops it immediately: return 2, heap `[3, 4, 5]`.\n\nThis is the same behavior as the linear scan, but in O(log n).",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free after pop",
              values: [3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "return", value: "2", state: "found" }] },
          ],
        },
        {
          title: "reserve() → 3",
          body:
            "Pop the root 3: last value 5 becomes root, sifts past 4 → `[4, 5]`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free after pop",
              values: [4, 5],
              states: { 0: "found" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "return", value: "3", state: "found" }] },
          ],
        },
        {
          title: "reserve() → 4, then 5",
          body:
            "Two pops on a shrinking heap: `[4, 5]` → `[5]` returns 4, then `[5]` → `[]` returns 5.\n\nThe heap is empty - every seat is reserved.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "free", values: [], caption: "empty after two pops" },
            { kind: "vars", items: [{ name: "returns", value: "4, 5" }] },
          ],
        },
        {
          title: "unreserve(5): push it back",
          body:
            "Pushing 5 into the empty heap gives `[5]`. The manager is ready for another reserve.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "free",
              values: [5],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "return", value: "None" }] },
          ],
        },
        {
          title: "The full sequence",
          body:
            "Same answers as the linear scan, but reserve and unreserve both cost O(log n).\n\nThe constructor still builds and stores all n seats - the next approach avoids that too.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "returns",
              value: "[null, 1, 2, null, 2, 3, 4, 5, null]",
              sub: "O(log n) per operation · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "lazy-pointer-heap",
      name: "Lazy pointer + heap",
      tagline: "Hand out fresh seats with a counter; only unreserved seats go in the heap.",
      time: "O(1) constructor · O(log n) per operation",
      space: "O(k), k = returned seats waiting in the heap",
      pseudocode: [
        "init: next_seat = 1, free = []    # heap of returned seats",
        "reserve():",
        "    if free and free[0] < next_seat:",
        "        return heappop(free)",
        "    seat = next_seat; next_seat += 1",
        "    return seat",
        "unreserve(s): heappush(free, s)",
      ],
      code: `import heapq

class SeatManager:
    def __init__(self, n):
        self.next_seat = 1
        self.free = []

    def reserve(self):
        if self.free and self.free[0] < self.next_seat:
            return heapq.heappop(self.free)
        seat = self.next_seat
        self.next_seat += 1
        return seat

    def unreserve(self, seatNumber):
        heapq.heappush(self.free, seatNumber)`,
      steps: [
        {
          title: "A counter and an empty heap",
          body:
            "Observation: seats are handed out in increasing order until something is returned. So keep `next_seat`, the smallest seat never handed out, and a min-heap `free` of only the seats that came back.\n\nInitially `next_seat = 1` and `free = []` - nothing to store for n seats.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "next_seat", index: 0 }],
              caption: "no seat has been handed out yet",
            },
            { kind: "array", label: "free (min-heap)", values: [] },
            { kind: "vars", items: [{ name: "next_seat", value: "1" }] },
          ],
        },
        {
          title: "reserve() → 1",
          body:
            "Compute the condition first: `free` is empty, so `free and ...` short-circuits to `False` without comparing anything.\n\nTake `seat = next_seat = 1`, increment `next_seat` to 2, return 1.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "next_seat", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "free", value: "[]" },
                { name: "condition", value: "False", state: "muted" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "reserve() → 2",
          body:
            "`free` is still empty, so the same branch runs: return `next_seat = 2` and move the counter to 3.\n\nNo heap operation at all - pure O(1).",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "next_seat", index: 2 }],
            },
            { kind: "vars", items: [{ name: "return", value: "2", state: "found" }] },
          ],
        },
        {
          title: "unreserve(2): free = [2]",
          body:
            "Seat 2 goes back into the pool: `heappush(free, 2)` → `free = [2]`.\n\nOnly returned seats ever enter this heap, which is why its size is the number of currently free-but-already-handed-out seats.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "returned", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "free (min-heap)", values: [2], states: { 0: "active" } },
          ],
        },
        {
          title: "Compare: free[0] = 2 < next_seat = 3?",
          body:
            "Now both sources have a candidate: the recycled seat 2 and the fresh seat 3. The heap value is smaller exactly when a returned seat should be reused first.\n\nCompute the comparison before deciding: `2 < 3` is `True`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: [2],
              states: { 0: "active" },
              pointers: [{ name: "free[0]", index: 0 }],
            },
            { kind: "calc", label: "free[0] < next_seat", left: "2", op: "<", right: "3", result: "True", verdict: "match", verdictText: "recycle 2 before handing out 3" },
          ],
        },
        {
          title: "reserve() → heappop = 2",
          body:
            "The condition held, so return the heap root: seat 2. `free` becomes empty again.\n\nIf the condition had been false, the code would instead take the fresh seat - that is the `if/else` in one line.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: [],
              caption: "popped 2",
            },
            { kind: "vars", items: [{ name: "return", value: "2", state: "found" }] },
          ],
        },
        {
          title: "reserve() → 3",
          body:
            "`free` is empty → hand out the fresh seat 3 and move `next_seat` to 4.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "found" },
              pointers: [{ name: "next_seat", index: 3 }],
            },
            { kind: "vars", items: [{ name: "return", value: "3", state: "found" }] },
          ],
        },
        {
          title: "reserve() → 4, then 5",
          body:
            "Two more fresh handouts: 4 (counter 4 → 5) and 5 (counter 5 → 6).\n\nWith no returns, reserve is just an increment - the heap is never touched.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "seats 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "returns", value: "4, 5" }, { name: "next_seat", value: "6" }] },
          ],
        },
        {
          title: "unreserve(5): free = [5]",
          body:
            "Seat 5 is pushed into the heap. A later reserve will see `5 < 6` and recycle it before handing out seat 6.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "array", label: "free (min-heap)", values: [5], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "next_seat", value: "6" }, { name: "return", value: "None" }] },
          ],
        },
        {
          title: "The full sequence",
          body:
            "Same answers, but now the constructor is O(1) and the heap only holds seats that were actually returned - space O(k) instead of O(n).\n\nThat makes this the best design here: O(log n) per operation, and often O(1).",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "returns",
              value: "[null, 1, 2, null, 2, 3, 4, 5, null]",
              sub: "O(log n) per operation · O(k) space",
            },
          ],
        },
      ],
    },
  ],
};
