import type { Lesson } from "../../lib/types";

export const fancySequence: Lesson = {
  question: 1622,
  statement:
    "Design a class `Fancy` that keeps a sequence of integers and supports `append(val)`, `addAll(inc)`, `multAll(m)` and `getIndex(idx)` - the value at `idx` modulo 10⁹ + 7, or -1 when `idx` is out of range. All four operations should run in O(1).",
  example: {
    input:
      'operations = ["Fancy","append","addAll","append","multAll","getIndex","addAll","append","multAll","getIndex","getIndex","getIndex"], args = [[],[2],[3],[7],[2],[0],[3],[10],[2],[0],[1],[2]]',
    output: "[null,null,null,null,null,10,null,null,null,26,34,20]",
    explanation:
      "After all calls the sequence is [26, 34, 20]; the four getIndex calls return 10, 26, 34 and 20.",
  },
  tags: ["Math", "Design"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Keep the real sequence and rewrite every element on each addAll or multAll.",
      time: "O(n) per update, O(1) per query",
      space: "O(n)",
      pseudocode: [
        "arr = []",
        "append(val): arr.append(val)",
        "addAll(inc):",
        "    for every element: arr[i] += inc",
        "multAll(m):",
        "    for every element: arr[i] *= m",
        "getIndex(idx):",
        "    return arr[idx] if idx < len(arr) else -1",
      ],
      code: `class Fancy:
    MOD = 10**9 + 7

    def __init__(self):
        self.arr = []

    def append(self, val):
        self.arr.append(val)

    def addAll(self, inc):
        for i in range(len(self.arr)):
            self.arr[i] = (self.arr[i] + inc) % self.MOD

    def multAll(self, m):
        for i in range(len(self.arr)):
            self.arr[i] = self.arr[i] * m % self.MOD

    def getIndex(self, idx):
        if idx >= len(self.arr):
            return -1
        return self.arr[idx]`,
      steps: [
        {
          title: "append(2) → [2]",
          body:
            "The literal implementation stores the sequence as it really is, so `append` is just a push.\n\nAfter `append(2)` the sequence is `[2]`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "arr", values: [2], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "len(arr)", value: "1" }] },
          ],
        },
        {
          title: "addAll(3): 2 + 3 = 5",
          body:
            "`addAll` has to visit **every** element: `2 + 3 = 5`.\n\nWith one element that is cheap, but the cost grows with the sequence.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "array", label: "arr", values: [2], states: { 0: "active" } },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "append(7) → [5, 7]",
          body:
            "The new value joins the sequence untouched by earlier operations - it simply is 7.\n\nThe sequence is now `[5, 7]`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "arr", values: [5, 7], states: { 1: "active" } },
          ],
        },
        {
          title: "multAll(2): every element × 2",
          body:
            "Again a full sweep: `5 × 2 = 10` and `7 × 2 = 14`.\n\nTwo updates have now each cost O(n) work.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "arr", values: [10, 14], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "5", op: "×", right: "2", result: "10", verdictText: "and 7 × 2 = 14" },
          ],
        },
        {
          title: "getIndex(0) → 10",
          body:
            "A query is trivial here: the stored array is already up to date, so we just read `arr[0] = 10`.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            { kind: "array", label: "arr", values: [10, 14], states: { 0: "found" } },
            { kind: "answer", label: "getIndex(0)", value: "10" },
          ],
        },
        {
          title: "addAll(3): 10 + 3 = 13",
          body:
            "Another full sweep: `10 + 3 = 13` and `14 + 3 = 17`.\n\nThe sequence becomes `[13, 17]`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "array", label: "arr", values: [10, 14], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "10", op: "+", right: "3", result: "13", verdictText: "and 14 + 3 = 17" },
          ],
        },
        {
          title: "append(10) → [13, 17, 10]",
          body: "One more element, no transformation applied to it.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [{ kind: "array", label: "arr", values: [13, 17, 10], states: { 2: "active" } }],
        },
        {
          title: "multAll(2): three elements × 2",
          body:
            "`13 × 2 = 26`, `17 × 2 = 34`, `10 × 2 = 20`. The sequence is `[26, 34, 20]`.\n\nThis sweep touched all three elements - with 10⁵ operations on a long sequence that is the bottleneck.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "arr", values: [26, 34, 20], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "calc", left: "13", op: "×", right: "2", result: "26", verdictText: "17 × 2 = 34 · 10 × 2 = 20" },
          ],
        },
        {
          title: "getIndex(1) → 34",
          body:
            "Reading is O(1), but every `addAll` / `multAll` is O(n). Can we defer the updates instead?",
          pseudoLine: 8,
          codeLine: 21,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Up to 10⁵ calls with 10⁵ elements each → 10¹⁰ element updates in the worst case.",
          },
          visual: [
            { kind: "array", label: "arr", values: [26, 34, 20], states: { 1: "found" } },
            { kind: "answer", label: "getIndex results", value: "[10, 26, 34, 20]", sub: "the canonical example" },
          ],
        },
      ],
    },
    {
      id: "snapshot-ops",
      name: "Snapshot the affine ops",
      tagline: "Every addAll/multAll is x → mul·x + add. Save a copy of that pair at each append and undo it on demand.",
      time: "O(1) amortized (O(log MOD) for the inverse)",
      space: "O(n)",
      pseudocode: [
        "arr = []                    # raw appended values",
        "ops = [[1, 0]]              # ops[i] = (mul, add) snapshot at append i",
        "append(val):",
        "    arr.append(val)",
        "    ops.append(copy of ops[-1])",
        "addAll(inc):",
        "    ops[-1][1] += inc",
        "multAll(m):",
        "    ops[-1] = (ops[-1][0] * m, ops[-1][1] * m)",
        "getIndex(idx):",
        "    if idx is out of range: return -1",
        "    a1, b1 = ops[idx]        # transform when arr[idx] was appended",
        "    a2, b2 = ops[-1]         # transform now",
        "    a = a2 * inverse(a1)",
        "    b = b2 - b1 * a",
        "    return arr[idx] * a + b",
      ],
      code: `class Fancy:
    MOD = 10**9 + 7

    def __init__(self):
        self.arr = []
        self.ops = [[1, 0]]

    def append(self, val):
        self.arr.append(val)
        self.ops.append(self.ops[-1][:])

    def addAll(self, inc):
        self.ops[-1][1] = (self.ops[-1][1] + inc) % self.MOD

    def multAll(self, m):
        a, b = self.ops[-1]
        self.ops[-1] = [a * m % self.MOD, b * m % self.MOD]

    def getIndex(self, idx):
        if idx >= len(self.arr):
            return -1
        a1, b1 = self.ops[idx]
        a2, b2 = self.ops[-1]
        a = a2 * pow(a1, self.MOD - 2, self.MOD) % self.MOD
        b = (b2 - b1 * a) % self.MOD
        return (self.arr[idx] * a + b) % self.MOD`,
      steps: [
        {
          title: "One transform describes everything",
          body:
            "All updates ever applied to the sequence are `x → mul·x + add` for one pair `(mul, add)`: `addAll` adds to `add`, `multAll` scales both.\n\nWe store that pair once, and every `append` saves a **snapshot** of it. An element appended at time `i` should only receive the operations that came after `i`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "ops", entries: [{ key: "ops[0]", value: "(1, 0)", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "current mul", value: "1" },
                { name: "current add", value: "0" },
              ],
            },
          ],
        },
        {
          title: "append(2): snapshot (1, 0)",
          body:
            "Storing 2 also copies the current pair: `ops[1] = (1, 0)`. Later operations will change `ops[-1]`, not this copy.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "arr", values: [2], states: { 0: "active" } },
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "ops[0]", value: "(1, 0)" },
                { key: "ops[1]", value: "(1, 0)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "addAll(3): add becomes 3",
          body:
            "Only the last pair changes: `(1, 0) → (1, 0 + 3) = (1, 3)`.\n\nNo element was touched - the +3 is now part of the global transform.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "arr", values: [2] },
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "ops[0]", value: "(1, 0)" },
                { key: "ops[1]", value: "(1, 3)", state: "active" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "append(7): snapshot (1, 3)",
          body:
            "The new element 7 is appended with the current pair copied: `ops[2] = (1, 3)`. It will never receive the earlier +3.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "arr", values: [2, 7], states: { 1: "active" } },
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "ops[0]", value: "(1, 0)" },
                { key: "ops[1]", value: "(1, 3)" },
                { key: "ops[2]", value: "(1, 3)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "multAll(2): (1, 3) → (2, 6)",
          body:
            "Multiply both parts of the current pair by 2: `1 × 2 = 2` and `3 × 2 = 6`.\n\nScaling `add` too is what keeps `x → 2x + 6` equal to `2 × (x + 3)`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "ops[0]", value: "(1, 0)" },
                { key: "ops[1]", value: "(1, 3)" },
                { key: "ops[2]", value: "(2, 6)", state: "active" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "2", result: "6" },
          ],
        },
        {
          title: "getIndex(0): undo the snapshot",
          body:
            "Element 0 was appended when the pair was `(a1, b1) = (1, 0)`; now it is `(a2, b2) = (2, 6)`. The net transform is `a = a2 · a1⁻¹ = 2 · 1 = 2` and `b = b2 − b1 · a = 6 − 0 = 6`.\n\nSo the value is `2 · 2 + 6 = 10`.",
          pseudoLine: 16,
          codeLine: 26,
          visual: [
            { kind: "array", label: "arr", values: [2, 7], states: { 0: "active" } },
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "ops[0] · snapshot", value: "(a1, b1) = (1, 0)", state: "found" },
                { key: "ops[-1] · now", value: "(a2, b2) = (2, 6)", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "a", value: "2" }, { name: "b", value: "6" }] },
            { kind: "calc", left: "2 · 2", op: "+", right: "6", result: "10" },
          ],
        },
        {
          title: "addAll(3): (2, 6) → (2, 9)",
          body: "Only `add` moves: `6 + 3 = 9`. `mul` stays 2.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "ops[0]", value: "(1, 0)" },
                { key: "ops[1]", value: "(1, 3)" },
                { key: "ops[2]", value: "(2, 9)", state: "active" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "3", result: "9" },
          ],
        },
        {
          title: "append(10): snapshot (2, 9)",
          body:
            "`ops[3] = (2, 9)`. Note how `ops[2]` stays `(2, 9)` while `ops[3]` is a separate copy.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "arr", values: [2, 7, 10], states: { 2: "active" } },
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "ops[0]", value: "(1, 0)" },
                { key: "ops[1]", value: "(1, 3)" },
                { key: "ops[2]", value: "(2, 9)" },
                { key: "ops[3]", value: "(2, 9)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "multAll(2): (2, 9) → (4, 18)",
          body: "Scale both: `2 × 2 = 4`, `9 × 2 = 18`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "ops",
              entries: [
                { key: "ops[0]", value: "(1, 0)" },
                { key: "ops[1]", value: "(1, 3)" },
                { key: "ops[2]", value: "(2, 9)" },
                { key: "ops[3]", value: "(4, 18)", state: "active" },
              ],
            },
            { kind: "calc", left: "9", op: "×", right: "2", result: "18" },
          ],
        },
        {
          title: "getIndex(0): 2 · 4 + 18 = 26",
          body:
            "Snapshot `(1, 0)`, now `(4, 18)`: `a = 4 · 1⁻¹ = 4`, `b = 18 − 0 · 4 = 18`.\n\n`2 · 4 + 18 = 26`.",
          pseudoLine: 16,
          codeLine: 26,
          visual: [
            { kind: "array", label: "arr", values: [2, 7, 10], states: { 0: "active" } },
            { kind: "calc", left: "2 · 4", op: "+", right: "18", result: "26" },
          ],
        },
        {
          title: "getIndex(1): 7 · 4 + 6 = 34",
          body:
            "Snapshot `(1, 3)`: `a = 4 · 1⁻¹ = 4`, `b = 18 − 3 · 4 = 6`.\n\n`7 · 4 + 6 = 34`.",
          pseudoLine: 16,
          codeLine: 26,
          visual: [
            { kind: "array", label: "arr", values: [2, 7, 10], states: { 1: "active" } },
            { kind: "calc", left: "7 · 4", op: "+", right: "6", result: "34" },
          ],
        },
        {
          title: "getIndex(2): 10 · 2 + 0 = 20",
          body:
            "Snapshot `(2, 9)`: `a = 4 · 2⁻¹ = 4 · 500000004 ≡ 2` and `b = 18 − 9 · 2 = 0`.\n\n`10 · 2 + 0 = 20`. Every query undid exactly the operations that happened after its append.",
          pseudoLine: 16,
          codeLine: 26,
          visual: [
            { kind: "array", label: "arr", values: [2, 7, 10], states: { 2: "active" } },
            { kind: "calc", left: "10 · 2", op: "+", right: "0", result: "20" },
            { kind: "answer", label: "getIndex results", value: "[10, 26, 34, 20]", sub: "O(1) per operation" },
          ],
        },
      ],
    },
    {
      id: "normalized-affine",
      name: "Normalize on append",
      tagline: "Store each value pre-divided by the current transform, so getIndex is one multiply plus one add.",
      time: "O(1) amortized (O(log MOD) for the inverse)",
      space: "O(n)",
      pseudocode: [
        "mul, add = 1, 0           # every value reads as x -> mul*x + add",
        "arr = []                  # stored in normalized form",
        "append(val):",
        "    arr.append((val - add) * inverse(mul))",
        "addAll(inc):",
        "    add += inc",
        "multAll(m):",
        "    mul *= m",
        "    add *= m              # the old add is scaled too",
        "getIndex(idx):",
        "    if idx is out of range: return -1",
        "    return arr[idx] * mul + add",
      ],
      code: `class Fancy:
    MOD = 10**9 + 7

    def __init__(self):
        self.arr = []
        self.mul, self.add = 1, 0

    def append(self, val):
        inv = pow(self.mul, self.MOD - 2, self.MOD)
        self.arr.append((val - self.add) * inv % self.MOD)

    def addAll(self, inc):
        self.add = (self.add + inc) % self.MOD

    def multAll(self, m):
        self.mul = self.mul * m % self.MOD
        self.add = self.add * m % self.MOD

    def getIndex(self, idx):
        if idx >= len(self.arr):
            return -1
        return (self.arr[idx] * self.mul + self.add) % self.MOD`,
      steps: [
        {
          title: "Start with the identity",
          body:
            "Keep a single global transform `x → mul·x + add`, initially `(1, 0)`: the identity.\n\nEach stored element is kept **normalized**, meaning the real value is always `stored · mul + add`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "mul", value: "1", state: "active" },
                { name: "add", value: "0", state: "active" },
              ],
            },
            { kind: "hash", label: "arr (normalized)", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "append(2): store (2 − 0) · 1⁻¹",
          body:
            "To make `stored · mul + add = 2` true now, store `(val − add) · mul⁻¹ = (2 − 0) · 1 = 2`.\n\nWith the identity transform the stored value is just the value itself.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "arr (normalized)", entries: [{ key: "arr[0]", value: "2", state: "new" }] },
            { kind: "calc", left: "(2 − 0) · 1", op: "=", right: "2", result: "2" },
          ],
        },
        {
          title: "addAll(3): add = 3",
          body:
            "One scalar changes: `add = 0 + 3 = 3`. The stored values are untouched, yet `arr[0]` now reads as `2 · 1 + 3 = 5`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "arr (normalized)", entries: [{ key: "arr[0]", value: "2" }] },
            {
              kind: "vars",
              items: [
                { name: "mul", value: "1" },
                { name: "add", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "2 · 1", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "append(7): store (7 − 3) · 1⁻¹ = 4",
          body:
            "The new element must not inherit the +3, so we subtract it first: `(7 − 3) · 1 = 4`.\n\nCheck: `4 · 1 + 3 = 7`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "arr (normalized)",
              entries: [
                { key: "arr[0]", value: "2" },
                { key: "arr[1]", value: "4", state: "new" },
              ],
            },
            { kind: "calc", left: "(7 − 3) · 1", op: "=", right: "4", result: "4" },
          ],
        },
        {
          title: "multAll(2): mul = 2, add = 6",
          body:
            "Multiplying every value by 2 means `(stored · mul + add) × 2 = stored · (2·mul) + (2·add)`. Both scalars double: `mul = 2`, `add = 6`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "mul", value: "2", state: "new" },
                { name: "add", value: "6", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "2", result: "6" },
          ],
        },
        {
          title: "getIndex(0): 2 · 2 + 6 = 10",
          body: "One multiply and one add - no history to replay: `2 · 2 + 6 = 10`.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "hash", label: "arr (normalized)", entries: [{ key: "arr[0]", value: "2", state: "found" }] },
            { kind: "calc", left: "2 · 2", op: "+", right: "6", result: "10", verdict: "match" },
          ],
        },
        {
          title: "addAll(3): add = 9",
          body: "`add = 6 + 3 = 9`. `mul` stays 2.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "mul", value: "2" },
                { name: "add", value: "9", state: "new" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "3", result: "9" },
          ],
        },
        {
          title: "append(10): store (10 − 9) · 2⁻¹",
          body:
            "`2⁻¹ mod (10⁹+7) = 500000004`, so `(10 − 9) · 500000004 = 500000004`.\n\nCheck: `500000004 · 2 + 9 ≡ 1 + 9 = 10`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "arr (normalized)",
              entries: [
                { key: "arr[0]", value: "2" },
                { key: "arr[1]", value: "4" },
                { key: "arr[2]", value: "500000004", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "500000004", result: "500000004" },
          ],
        },
        {
          title: "multAll(2): mul = 4, add = 18",
          body: "Double both again: `mul = 2 × 2 = 4`, `add = 9 × 2 = 18`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "mul", value: "4", state: "new" },
                { name: "add", value: "18", state: "new" },
              ],
            },
            { kind: "calc", left: "9", op: "×", right: "2", result: "18" },
          ],
        },
        {
          title: "getIndex(0): 2 · 4 + 18 = 26",
          body: "`arr[0] · mul + add = 2 · 4 + 18 = 26`.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "hash", label: "arr (normalized)", entries: [{ key: "arr[0]", value: "2", state: "found" }] },
            { kind: "calc", left: "2 · 4", op: "+", right: "18", result: "26", verdict: "match" },
          ],
        },
        {
          title: "getIndex(1): 4 · 4 + 18 = 34",
          body: "`4 · 4 + 18 = 34`.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "hash", label: "arr (normalized)", entries: [{ key: "arr[1]", value: "4", state: "found" }] },
            { kind: "calc", left: "4 · 4", op: "+", right: "18", result: "34", verdict: "match" },
          ],
        },
        {
          title: "getIndex(2): reduce, then 2 + 18",
          body:
            "`500000004 · 4 = 2000000016`, which is `2` modulo `10⁹+7`; then `2 + 18 = 20`.\n\nEvery operation touched only two scalars (plus one modular inverse on append), so the whole class is O(1) per call.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "500000004", op: "×", right: "4", result: "2000000016" },
            { kind: "calc", left: "2000000016", op: "mod", right: "1000000007", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "18", result: "20", verdict: "match" },
            { kind: "answer", label: "getIndex results", value: "[10, 26, 34, 20]", sub: "O(1) per operation · O(n) space" },
          ],
        },
      ],
    },
  ],
};
