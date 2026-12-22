import type { Lesson } from "../../lib/types";

export const rleIterator: Lesson = {
  question: 900,
  statement:
    "Design an iterator over a run-length encoded array: for every even index `i`, `encoding[i]` is a count and `encoding[i + 1]` is a value repeated that many times. `next(n)` exhausts the next `n` elements of the decoded sequence and returns the last element exhausted, or `-1` if the sequence runs out first.",
  example: {
    input: 'ops = ["RLEIterator","next","next","next","next"], args = [[[3,8,0,9,2,5]],[2],[1],[1],[2]]',
    output: "[null,8,8,5,-1]",
    explanation:
      "[3,8,0,9,2,5] decodes to [8,8,8,5,5]. The calls ask for 2 + 1 + 1 + 2 = 6 terms but only 5 exist, so the last call returns -1.",
  },
  tags: ["Array", "Design", "Iterator"],
  approaches: [
    {
      id: "expand-runs",
      name: "Expand the runs",
      tagline: "Decode the whole sequence into a list first - then next(n) is just a pointer move.",
      time: "O(total terms) setup, O(1) per next",
      space: "O(total terms)",
      pseudocode: [
        "seq = []",
        "for i in 0, 2, 4, ...:",
        "    seq += [encoded[i + 1]] * encoded[i]",
        "pos = 0",
        "next(n):",
        "    if pos + n > len(seq): return -1",
        "    pos += n",
        "    return seq[pos - 1]",
      ],
      code: `class RLEIterator:
    def __init__(self, encoded):
        self.seq = []
        for i in range(0, len(encoded), 2):
            self.seq += [encoded[i + 1]] * encoded[i]
        self.pos = 0

    def next(self, n):
        if self.pos + n > len(self.seq):
            self.pos = len(self.seq)
            return -1
        self.pos += n
        return self.seq[self.pos - 1]`,
      steps: [
        {
          title: "Decode [3,8,0,9,2,5]",
          body:
            "Read the array in pairs: `(3, 8)`, `(0, 9)`, `(2, 5)` - three 8s, zero 9s, two 5s. Written out, `seq = [8,8,8,5,5]`.\n\nA pointer `pos` marks the next term to hand out, so every `next(n)` becomes a simple pointer move.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted", 4: "active", 5: "active" },
              caption: "the zero-count run (0 nines) contributes nothing",
            },
            { kind: "array", label: "seq", values: [8, 8, 8, 5, 5], pointers: [{ name: "pos", index: 0 }] },
            { kind: "vars", items: [{ name: "pos", value: "0" }, { name: "len(seq)", value: "5" }] },
          ],
        },
        {
          title: "next(2): would 0 + 2 fit?",
          body:
            "Before touching anything, compute where the pointer would land: `pos + n = 0 + 2 = 2`. Compare it with the length: `2 > 5` is False, so both requested terms exist.\n\nThat single check is the whole overrun guard.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [8, 8, 8, 5, 5],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "pos", index: 0 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "0 + 2", op: ">", right: "5", result: "False" },
            { kind: "vars", items: [{ name: "pos", value: "0" }, { name: "n", value: "2" }] },
          ],
        },
        {
          title: "Advance pos to 2, return 8",
          body:
            "`pos += 2` makes the pointer 2, and the last term passed is `seq[pos - 1] = seq[1] = 8`.\n\nThe two consumed cells are marked done.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [8, 8, 8, 5, 5],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "pos", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "2", state: "new" },
                { name: "return", value: "8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next(1): 2 + 1 = 3 ≤ 5 → 8",
          body:
            "`pos + n = 2 + 1 = 3`, still inside the list (`3 > 5` is False). Advance to `pos = 3` and return `seq[2] = 8`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [8, 8, 8, 5, 5],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "calc", left: "2 + 1", op: ">", right: "5", result: "False" },
            {
              kind: "vars",
              items: [{ name: "pos", value: "3", state: "new" }, { name: "return", value: "8", state: "found" }],
            },
          ],
        },
        {
          title: "next(1): 3 + 1 = 4 ≤ 5 → 5",
          body:
            "`3 + 1 = 4` is still not past the end. `pos` becomes 4 and the last term passed is `seq[3] = 5`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [8, 8, 8, 5, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
              pointers: [{ name: "pos", index: 4 }],
            },
            { kind: "calc", left: "3 + 1", op: ">", right: "5", result: "False" },
            { kind: "vars", items: [{ name: "return", value: "5", state: "found" }] },
          ],
        },
        {
          title: "next(2): 4 + 2 = 6 > 5 → overrun",
          body:
            "The pointer would land on 6, past the end: `4 + 2 = 6` and `6 > 5` is True. Only one term is left, so the second requested term does not exist.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [8, 8, 8, 5, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "compare" },
              pointers: [{ name: "pos", index: 4 }],
            },
            {
              kind: "calc",
              left: "4 + 2",
              op: ">",
              right: "5",
              result: "True",
              verdict: "too-big",
              verdictText: "past the end of seq",
            },
            { kind: "vars", items: [{ name: "pos", value: "4" }, { name: "n", value: "2" }] },
          ],
        },
        {
          title: "Overrun → return -1",
          body:
            "The guard jumps `pos` to the end and returns `-1`.\n\nAnd here is the real problem with decoding: a count can be 10^9, so `seq` may hold billions of entries for an encoding of a few numbers.",
          pseudoLine: 6,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Why expanding is a dead end",
            text: "The encoding is tiny, but each count can be as large as 10^9. Materializing the sequence can need gigabytes of memory for input we could read in O(1) space.",
          },
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [8, 8, 8, 5, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
              caption: "exhausted",
            },
            {
              kind: "answer",
              label: "output",
              value: "[null,8,8,5,-1]",
              sub: "next returns 8, 8, 5, then -1",
            },
          ],
        },
      ],
    },
    {
      id: "queue-of-runs",
      name: "Queue of runs",
      tagline: "Keep one [count, value] pair per run in a deque and always eat from the front.",
      time: "O(1) amortized per next",
      space: "O(number of runs)",
      pseudocode: [
        "runs = deque of [count, value] pairs (zero counts skipped)",
        "next(n):",
        "    while runs:",
        "        count, value = runs[0]",
        "        if n < count:",
        "            runs[0][0] -= n",
        "            return value",
        "        n -= count",
        "        runs.popleft()",
        "        if n == 0: return value",
        "    return -1",
      ],
      code: `from collections import deque

class RLEIterator:
    def __init__(self, encoded):
        self.runs = deque()
        for i in range(0, len(encoded), 2):
            if encoded[i] > 0:
                self.runs.append([encoded[i], encoded[i + 1]])

    def next(self, n):
        while self.runs:
            count, value = self.runs[0]
            if n < count:
                self.runs[0][0] -= n
                return value
            n -= count
            self.runs.popleft()
            if n == 0:
                return value
        return -1`,
      steps: [
        {
          title: "A queue of runs",
          body:
            "Keep one `[count, value]` pair per non-empty run in a deque: `[[3,8],[2,5]]`. The 0-count 9-run is dropped - it could never be returned anyway.\n\nEvery `next(n)` eats from the front pair only.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted", 4: "active", 5: "active" },
            },
            {
              kind: "array",
              label: "runs (front first)",
              values: ["3×8", "2×5"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "vars", items: [{ name: "runs", value: "[[3,8],[2,5]]" }] },
          ],
        },
        {
          title: "next(2): 2 < 3 → keep the run",
          body:
            "Compare the request with the front count: `2 < 3` is True, so the 8-run survives. Subtract: the front becomes `[1,8]`, and the returned value is 8.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True" },
            {
              kind: "array",
              label: "runs (front first)",
              values: ["1×8", "2×5"],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "front", value: "[1,8]", state: "new" }, { name: "return", value: "8", state: "found" }],
            },
          ],
        },
        {
          title: "next(1): 1 < 1 is False → pop",
          body:
            "The front is `[1,8]` and `1 < 1` is False, so the whole run goes: `n -= 1` leaves 0, the pair is popped, and `n == 0` returns 8 immediately.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "1", result: "False" },
            { kind: "array", label: "runs (front first)", values: ["2×5"], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "vars",
              items: [{ name: "n", value: "0" }, { name: "return", value: "8", state: "found" }],
            },
          ],
        },
        {
          title: "next(1): 1 < 2 → 5",
          body:
            "The front is `[2,5]`: `1 < 2` is True, so it becomes `[1,5]` and the returned value is 5.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
            { kind: "array", label: "runs (front first)", values: ["1×5"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "return", value: "5", state: "found" }] },
          ],
        },
        {
          title: "next(2): 2 < 1 is False → pop",
          body:
            "`2 < 1` is False: `n` drops to 1 and the last pair is popped. Nothing is left in the deque, so the while loop is over.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "1", result: "False" },
            { kind: "array", label: "runs (front first)", values: [], caption: "empty - the run was popped" },
            { kind: "vars", items: [{ name: "n", value: "1", state: "new" }, { name: "runs", value: "[]" }] },
          ],
        },
        {
          title: "Queue empty → return -1",
          body:
            "The loop ends with `n = 1` still requested, so the second term never existed and the answer is `-1`.\n\nEach run is pushed once and popped once, but the deque still duplicates the encoding. The index walk does the same with two integers.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null,8,8,5,-1]",
              sub: "O(runs) space - still a copy of the input",
            },
          ],
        },
      ],
    },
    {
      id: "index-walk",
      name: "Index walk",
      tagline: "Walk the pairs in place: one index for the current run, one counter for what was used.",
      time: "O(1) amortized per next, O(len(A)) overall",
      space: "O(1) extra",
      pseudocode: [
        "i, used = 0, 0        # run index, consumed in the run",
        "next(n):",
        "    while i < len(A):",
        "        remaining = A[i] - used",
        "        if n > remaining:",
        "            n -= remaining",
        "            used, i = 0, i + 2",
        "        else:",
        "            used += n",
        "            return A[i + 1]",
        "    return -1",
      ],
      code: `class RLEIterator:
    def __init__(self, encoded):
        self.A = encoded
        self.i = 0        # index of the current count
        self.used = 0     # how much of that run is consumed

    def next(self, n):
        while self.i < len(self.A):
            remaining = self.A[self.i] - self.used
            if n > remaining:
                n -= remaining
                self.used = 0
                self.i += 2
            else:
                self.used += n
                return self.A[self.i + 1]
        return -1`,
      steps: [
        {
          title: "Two integers replace the sequence",
          body:
            "`i` points at the count of the current run and `used` counts how many copies of that run were already handed out. The next term is the `(used + 1)`-th copy of `A[i + 1]`.\n\nNo decoding, no queue - just these two numbers.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "used", value: "0" }] },
          ],
        },
        {
          title: "next(2): remaining = 3 − 0 = 3",
          body:
            "Compute what the current run still holds: `A[i] - used = 3 - 0 = 3`. Only now can we compare it with the request `n = 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "remaining", left: "3", op: "−", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "2 > 3 is False → consume and return",
          body:
            "The request fits (`2 > 3` is False), so take the else branch: `used = 0 + 2 = 2` and return `A[i + 1] = A[1] = 8`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "active", 1: "found" },
            },
            { kind: "calc", left: "2", op: ">", right: "3", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "used", value: "2", state: "new" },
                { name: "return", value: "8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next(1): remaining = 3 − 2 = 1",
          body: "Two of the three 8s are gone, so `3 - 2 = 1` remains in this run.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "remaining", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "n", value: "1" }, { name: "used", value: "2" }] },
          ],
        },
        {
          title: "1 > 1 is False → last 8 returned",
          body:
            "`1 > 1` is False, so `used = 2 + 1 = 3` and the call returns 8. The run is now fully consumed - the next call must move on.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "1", op: ">", right: "1", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "used", value: "3", state: "new" },
                { name: "return", value: "8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Skip two empty runs",
          body:
            "`remaining = 3 - 3 = 0` and `1 > 0` is True: `n -= 0` (still 1), `used = 0`, `i = 2`. The 9-run is even emptier: `0 - 0 = 0`, again `1 > 0`, so `i = 4`.\n\nNotice `n` never changed - empty runs cost nothing but a comparison.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "active" },
            },
            { kind: "calc", label: "remaining", left: "3", op: "−", right: "3", result: "0" },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True" },
            { kind: "calc", label: "remaining", left: "0", op: "−", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "n", value: "1" }, { name: "i", value: "4", state: "new" }, { name: "used", value: "0" }] },
          ],
        },
        {
          title: "Now remaining = 2 − 0 = 2",
          body: "At the 5-run: `A[4] - used = 2 - 0 = 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "active" },
            },
            { kind: "calc", label: "remaining", left: "2", op: "−", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "1 > 2 is False → return 5",
          body: "It fits: `used = 1` and the call returns `A[5] = 5`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "found" },
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "used", value: "1", state: "new" },
                { name: "return", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "next(2): remaining = 2 − 1 = 1",
          body: "One 5 is left in the final run: `2 - 1 = 1`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "active" },
            },
            { kind: "calc", label: "remaining", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "used", value: "1" }] },
          ],
        },
        {
          title: "2 > 1 is True → skip, then run out",
          body:
            "`n -= 1` leaves 1, `used` resets, `i = 6`. The while condition `i < len(A)` is now False, so the loop ends.\n\nFalling out of the loop returns `-1`: the second requested term never existed.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [3, 8, 0, 9, 2, 5],
              indexLabels: ["cnt", "val", "cnt", "val", "cnt", "val"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out" },
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "n", value: "1" }, { name: "i", value: "6", state: "new" }] },
          ],
        },
        {
          title: "All calls answered in one forward pass",
          body:
            "`i` only ever increases and `used` only resets, so across every call each run is visited once: O(len(A)) total time and O(1) extra space.\n\nOutput: `[null,8,8,5,-1]`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null,8,8,5,-1]",
              sub: "O(1) extra space · O(len(A)) total time",
            },
          ],
        },
      ],
    },
  ],
};
