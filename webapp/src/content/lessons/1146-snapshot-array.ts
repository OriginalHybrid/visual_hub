import type { Lesson } from "../../lib/types";

export const snapshotArray: Lesson = {
  question: 1146,
  statement:
    "Implement a `SnapshotArray` that behaves like an array with three operations: `set(index, val)`, `snap()` - which freezes the current state and returns a snapshot id - and `get(index, snap_id)`, which reads the value at a given snapshot. Snapshots are immutable: later writes never change earlier ones.",
  example: {
    input:
      'ops = ["SnapshotArray","set","snap","set","get"] · args = [[3],[0,5],[],[0,6],[0,0]]',
    output: "[null, null, 0, null, 5]",
    explanation:
      "set(0, 5) writes 5; snap() freezes it as snapshot 0; set(0, 6) changes the live array; get(0, 0) still reads 5 from snapshot 0.",
  },
  tags: ["Array", "Hash Table", "Binary Search", "Design"],
  approaches: [
    {
      id: "copy-on-snap",
      name: "Copy on snap",
      tagline:
        "Keep the live array; every snap stores a full copy. get then reads straight from the frozen copy.",
      time: "set O(1) · snap O(n) · get O(1)",
      space: "O(n · snapshots)",
      pseudocode: [
        "arr = [0] * length;  snaps = []",
        "set(index, val):",
        "    arr[index] = val",
        "snap():",
        "    snaps.append(arr[:])       # freeze a copy",
        "    return len(snaps) - 1",
        "get(index, snap_id):",
        "    return snaps[snap_id][index]",
      ],
      code: `class SnapshotArray:
    def __init__(self, length):
        self.arr = [0] * length
        self.snaps = []
    def set(self, index, val):
        self.arr[index] = val
    def snap(self):
        self.snaps.append(self.arr[:])
        return len(self.snaps) - 1
    def get(self, index, snap_id):
        return self.snaps[snap_id][index]`,
      steps: [
        {
          title: "Start: zeros and no snapshots",
          body:
            "`arr` is the live array - three zeros. `snaps` is the list of frozen copies, empty for now.\n\nEvery operation either changes `arr` or reads from `snaps`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr (live)", values: [0, 0, 0] },
            { kind: "hash", label: "snaps", entries: [], emptyHint: "no snapshots yet" },
            { kind: "vars", items: [{ name: "length", value: "3" }] },
          ],
        },
        {
          title: "set(0, 5) → arr = [5, 0, 0]",
          body:
            "`set` only touches the live array: index 0 becomes 5. Nothing is copied yet.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr (live)",
              values: [5, 0, 0],
              states: { 0: "active" },
              pointers: [{ name: "index", index: 0 }],
            },
            { kind: "hash", label: "snaps", entries: [], emptyHint: "no snapshots yet" },
            { kind: "vars", items: [{ name: "index", value: "0" }, { name: "val", value: "5" }] },
          ],
        },
        {
          title: "snap() freezes a copy → id 0",
          body:
            "`snap` copies the current array with `arr[:]` and stores it. The copy is independent of `arr` - later writes cannot reach it.\n\nThe returned id is `len(snaps) - 1`: after the first append that is 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "arr (live)", values: [5, 0, 0] },
            {
              kind: "hash",
              label: "snaps",
              entries: [{ key: "snap 0", value: "[5, 0, 0]", state: "new" }],
            },
            { kind: "calc", label: "new snap id", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "set(0, 6) - the live array moves on",
          body:
            "Another set writes 6 into the live array. The stored snapshot is a **copy**, so it still says 5.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr (live)",
              values: [6, 0, 0],
              states: { 0: "active" },
              pointers: [{ name: "index", index: 0 }],
            },
            {
              kind: "hash",
              label: "snaps",
              entries: [{ key: "snap 0", value: "[5, 0, 0]" }],
            },
          ],
        },
        {
          title: "get(0, 0) reads the snapshot, not arr",
          body:
            "A get with `snap_id = 0` indexes into the stored copy: `snaps[0][0]`.\n\nThat copy holds 5 - even though the live array holds 6 right now. This is exactly what a snapshot means.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "arr (live)", values: [6, 0, 0], states: { 0: "muted" } },
            { kind: "array", label: "snaps[0]", values: [5, 0, 0], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "arr[0]", value: "6", state: "muted" },
                { name: "snaps[0][0]", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Output: [null, null, 0, null, 5]",
          body:
            "One entry per operation: the constructor and both sets return nothing (`null`), `snap` returned 0, and `get(0, 0)` returned 5.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, 0, null, 5]",
              sub: "get(0, 0) = 5",
            },
          ],
        },
      ],
    },
    {
      id: "history-linear-scan",
      name: "History per index + linear scan",
      tagline:
        "Store only changes as (snap_id, value) pairs per index; get walks them backwards to the newest entry that is old enough.",
      time: "set O(1) · snap O(1) · get O(changes)",
      space: "O(total sets)",
      pseudocode: [
        "history[i] = [(0, 0)] for each index",
        "snap_id = 0",
        "set(index, val):",
        "    if history[index][-1].id == snap_id: overwrite it",
        "    else: history[index].append((snap_id, val))",
        "snap():",
        "    snap_id += 1",
        "    return snap_id - 1",
        "get(index, s):",
        "    for (saved_id, val) in reversed(history[index]):",
        "        if saved_id <= s: return val",
      ],
      code: `class SnapshotArray:
    def __init__(self, length):
        self.history = [[(0, 0)] for _ in range(length)]
        self.snap_id = 0
    def set(self, index, val):
        h = self.history[index]
        if h[-1][0] == self.snap_id:
            h[-1] = (self.snap_id, val)
        else:
            h.append((self.snap_id, val))
    def snap(self):
        self.snap_id += 1
        return self.snap_id - 1
    def get(self, index, snap_id):
        for saved_id, val in reversed(self.history[index]):
            if saved_id <= snap_id:
                return val`,
      steps: [
        {
          title: "Init: a history per index",
          body:
            "Instead of copying arrays, keep a small history per index: `(snap_id, value)` pairs, oldest first. Every index starts with `(0, 0)` - at snapshot 0 its value is 0.\n\n`snap_id` starts at 0, the snapshot we are currently writing into.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "history",
              entries: [
                { key: "index 0", value: "[(0, 0)]" },
                { key: "index 1", value: "[(0, 0)]" },
                { key: "index 2", value: "[(0, 0)]" },
              ],
            },
            { kind: "vars", items: [{ name: "snap_id", value: "0" }] },
          ],
        },
        {
          title: "set(0, 5): last id 0 = snap_id 0 → overwrite",
          body:
            "The last entry for index 0 is `(0, 0)`, recorded at snapshot 0 - the snapshot we are still in. A newer value for the same snapshot replaces it instead of piling up.\n\nCompare first: 0 = 0 → true, so overwrite.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "=",
              right: "0",
              result: "true",
              verdict: "match",
              verdictText: "same snapshot → overwrite",
            },
            {
              kind: "hash",
              label: "history",
              entries: [
                { key: "index 0", value: "[(0, 5)]", state: "new" },
                { key: "index 1", value: "[(0, 0)]" },
                { key: "index 2", value: "[(0, 0)]" },
              ],
            },
          ],
        },
        {
          title: "snap(): seal snapshot 0, return 0",
          body:
            "`snap` just advances the counter: `snap_id` becomes 1, and the id that was just sealed - 0 - is returned.\n\nNo copying happens; histories simply keep older ids around.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "history",
              entries: [
                { key: "index 0", value: "[(0, 5)]" },
                { key: "index 1", value: "[(0, 0)]" },
                { key: "index 2", value: "[(0, 0)]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "snap_id", value: "1", state: "new" },
                { name: "returned", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "set(0, 6): last id 0 ≠ 1 → append",
          body:
            "Now `snap_id` is 1, so `(1, 6)` describes a **new** snapshot and must be appended: index 0's history becomes `[(0, 5), (1, 6)]`.\n\nCompare: 0 = 1 → false → append.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "=",
              right: "1",
              result: "false",
              verdictText: "different snapshot → append",
            },
            {
              kind: "hash",
              label: "history",
              entries: [
                { key: "index 0", value: "[(0, 5), (1, 6)]", state: "new" },
                { key: "index 1", value: "[(0, 0)]" },
                { key: "index 2", value: "[(0, 0)]" },
              ],
            },
          ],
        },
        {
          title: "get(0, 0): newest entry (1, 6) first",
          body:
            "Scan backwards from the newest entry and ask whether it is old enough: is `1 <= 0`? No - snapshot 1 did not exist yet when snapshot 0 was requested, so skip it.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "history", entries: [{ key: "index 0", value: "[(0, 5), (1, 6)]", state: "active" }] },
            {
              kind: "calc",
              label: "saved_id ≤ requested",
              left: "1",
              op: "≤",
              right: "0",
              result: "false",
              verdict: "too-big",
              verdictText: "entry is newer than snapshot 0 → skip",
            },
            { kind: "vars", items: [{ name: "requested", value: "0" }] },
          ],
        },
        {
          title: "Next: (0, 5) → 0 ≤ 0 → take it",
          body:
            "The next entry back is `(0, 5)`: is `0 <= 0`? Yes - it was recorded at snapshot 0 or earlier, so it is exactly the value snapshot 0 saw.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "history", entries: [{ key: "index 0", value: "[(0, 5), (1, 6)]", state: "found" }] },
            {
              kind: "calc",
              label: "saved_id ≤ requested",
              left: "0",
              op: "≤",
              right: "0",
              result: "true",
              verdict: "match",
              verdictText: "oldest entry that fits → take it",
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "The linear scan returns the value of the first fitting entry: `5`.\n\nWorst case a get walks every change ever made to that index - the next approach makes that walk logarithmic.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [{ kind: "answer", label: "returns", value: "5", sub: "full output: [null, null, 0, null, 5]" }],
        },
      ],
    },
    {
      id: "history-binary-search",
      name: "History per index + binary search",
      tagline:
        "Each index's history is sorted by snap id, so bisect jumps straight to the last entry at or before snap_id.",
      time: "set O(1) · snap O(1) · get O(log changes)",
      space: "O(total sets)",
      pseudocode: [
        "import bisect",
        "history[i] = [(0, 0)] for each index;  snap_id = 0",
        "set(index, val):",
        "    if history[index][-1].id == snap_id: overwrite it",
        "    else: history[index].append((snap_id, val))",
        "snap():  snap_id += 1;  return snap_id - 1",
        "get(index, s):",
        "    h = history[index]",
        "    i = bisect_right(h, (s, inf)) - 1",
        "    return h[i].value",
      ],
      code: `import bisect
class SnapshotArray:
    def __init__(self, length):
        self.history = [[(0, 0)] for _ in range(length)]
        self.snap_id = 0
    def set(self, index, val):
        h = self.history[index]
        if h[-1][0] == self.snap_id:
            h[-1] = (self.snap_id, val)
        else:
            h.append((self.snap_id, val))
    def snap(self):
        self.snap_id += 1
        return self.snap_id - 1
    def get(self, index, snap_id):
        h = self.history[index]
        i = bisect.bisect_right(h, (snap_id, float("inf"))) - 1
        return h[i][1]`,
      steps: [
        {
          title: "Init: sorted histories",
          body:
            "Same structure as before - one `(snap_id, value)` list per index, starting with `(0, 0)`.\n\nThe crucial property: `snap_id` only ever grows, and we always append, so each history stays **sorted by snap id**. That is what makes binary search legal.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "history",
              entries: [
                { key: "index 0", value: "[(0, 0)]" },
                { key: "index 1", value: "[(0, 0)]" },
                { key: "index 2", value: "[(0, 0)]" },
              ],
            },
            { kind: "vars", items: [{ name: "snap_id", value: "0" }] },
          ],
        },
        {
          title: "set(0, 5): 0 = 0 → overwrite",
          body:
            "The last entry of index 0 was recorded at snapshot 0, the same snapshot we are in, so it is replaced: `[(0, 5)]`.\n\nNo new entry, no growth.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "=",
              right: "0",
              result: "true",
              verdict: "match",
              verdictText: "same snapshot → overwrite",
            },
            {
              kind: "hash",
              label: "history",
              entries: [
                { key: "index 0", value: "[(0, 5)]", state: "new" },
                { key: "index 1", value: "[(0, 0)]" },
                { key: "index 2", value: "[(0, 0)]" },
              ],
            },
          ],
        },
        {
          title: "snap(): snap_id 0 → 1, return 0",
          body:
            "Seal the current snapshot and bump the counter. From now on every set creates a new entry.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "history",
              entries: [
                { key: "index 0", value: "[(0, 5)]" },
                { key: "index 1", value: "[(0, 0)]" },
                { key: "index 2", value: "[(0, 0)]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "snap_id", value: "1", state: "new" },
                { name: "returned", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "set(0, 6): 0 ≠ 1 → append",
          body:
            "The last id is 0 but the current snapshot is 1, so append: `[(0, 5), (1, 6)]`. The list stays sorted.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "=",
              right: "1",
              result: "false",
              verdictText: "different snapshot → append",
            },
            {
              kind: "hash",
              label: "history",
              entries: [
                { key: "index 0", value: "[(0, 5), (1, 6)]", state: "new" },
                { key: "index 1", value: "[(0, 0)]" },
                { key: "index 2", value: "[(0, 0)]" },
              ],
            },
          ],
        },
        {
          title: "get(0, 0): bisect finds the cut",
          body:
            "We want the last entry with id ≤ 0. `bisect_right(h, (0, inf))` asks: where would `(0, ∞)` be inserted and stay sorted? After `(0, 5)` and before `(1, 6)` - at position 1.\n\nSo `i = 1 - 1 = 0` points at the entry we want.",
          pseudoLine: 9,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why (snap_id, inf) works",
            text: "Any real entry with id = snap_id is smaller than (snap_id, inf), and every entry with a larger id is bigger - so bisect_right lands right after all entries that fit.",
          },
          visual: [
            { kind: "hash", label: "history", entries: [{ key: "index 0", value: "[(0, 5), (1, 6)]", state: "active" }] },
            { kind: "calc", label: "i = bisect_right(...) - 1", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "bisect_right", value: "1", state: "new" },
                { name: "i", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Read h[0]: return 5",
          body:
            "`h[0]` is `(0, 5)`, so the value is 5. One binary search instead of a backwards walk.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "history", entries: [{ key: "index 0", value: "[(0, 5), (1, 6)]", state: "found" }] },
            { kind: "answer", label: "returns", value: "5", sub: "full output: [null, null, 0, null, 5]" },
          ],
        },
        {
          title: "The complete output",
          body:
            "Snapshot ids are handed out in order 0, 1, 2… - the single snap here sealed id 0.\n\nSo the complete output of the example is `[null, null, 0, null, 5]`: nulls for the constructor and sets, 0 for the snap, 5 for the get.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "returns",
              value: "[null, null, 0, null, 5]",
              sub: "O(log changes) per get",
            },
          ],
        },
      ],
    },
  ],
};
