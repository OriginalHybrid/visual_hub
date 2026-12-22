import type { Lesson } from "../../lib/types";

export const findOriginalArrayFromDoubledArray: Lesson = {
  question: 2007,
  statement:
    "An integer array `original` is doubled - every value is also copied as `2 * value` - and the resulting `2n` values are shuffled into `changed`. Given `changed`, return `original` if it is a doubled array, otherwise return `[]`.",
  example: {
    input: "changed = [1,3,4,2,6,8]",
    output: "[1,3,4]",
    explanation: "[1,3,4] doubled gives [2,6,8]; together they shuffle into [1,3,4,2,6,8].",
  },
  tags: ["Array", "Hash Table", "Greedy", "Sorting"],
  approaches: [
    {
      id: "sort-and-remove",
      name: "Sort + remove",
      tagline: "The smallest value must be an original - pair it with its double in the list.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "if len(changed) is odd: return []",
        "changed.sort()",
        "original = []",
        "while changed:",
        "    x = changed.pop(0)        # smallest left",
        "    if 2*x not in changed: return []",
        "    changed.remove(2*x)",
        "    original.append(x)",
        "return original",
      ],
      code: `def find_original(changed):
    if len(changed) % 2:
        return []
    changed = sorted(changed)
    original = []
    while changed:
        x = changed.pop(0)
        if 2 * x not in changed:
            return []
        changed.remove(2 * x)
        original.append(x)
    return original`,
      steps: [
        {
          title: "Odd length can never work",
          body:
            "Every original value contributes exactly **two** entries - `x` and `2x` - so a doubled array always has even length.\n\n`len([1,3,4,2,6,8]) = 6` is even, so we continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: [1, 3, 4, 2, 6, 8],
              caption: "unsorted - the order carries no information",
            },
            { kind: "calc", label: "length check", left: "6", op: "%", right: "2", result: "0" },
            {
              kind: "vars",
              items: [{ name: "odd?", value: "False", state: "muted" }],
            },
          ],
        },
        {
          title: "Sort: smallest first",
          body:
            "Sorting gives `[1,2,3,4,6,8]`.\n\nThe **smallest remaining value can never be a double** of something smaller (only 0 doubles itself), so it must belong to `original` - and one copy of its double must exist somewhere to its right.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "changed (sorted)", values: [1, 2, 3, 4, 6, 8] },
          ],
        },
        {
          title: "x = 1 needs a 2",
          body:
            "Pop the smallest value `x = 1` and compute its double.\n\n`2 * 1 = 2` - now we look for 2 in the rest of the list.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "changed (sorted)",
              values: [1, 2, 3, 4, 6, 8],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "double", left: "2", op: "×", right: "1", result: "2" },
          ],
        },
        {
          title: "2 is there → remove both",
          body:
            "The remaining list contains 2, so remove it and keep `x = 1` as an original value.\n\n`changed` shrinks to `[3,4,6,8]` and `original = [1]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "changed (sorted)",
              values: [1, 2, 3, 4, 6, 8],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "original", value: "[1]" },
                { name: "changed", value: "[3,4,6,8]" },
              ],
            },
          ],
        },
        {
          title: "x = 3 pairs with 6",
          body:
            "Next smallest is 3; `2 * 3 = 6` is present.\n\nRemove 6 and append 3: `original = [1, 3]`, `changed = [4, 8]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "changed (sorted)",
              values: [1, 2, 3, 4, 6, 8],
              states: { 0: "out", 1: "out", 2: "found", 4: "found" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "double", left: "2", op: "×", right: "3", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "original", value: "[1, 3]" },
                { name: "changed", value: "[4, 8]" },
              ],
            },
          ],
        },
        {
          title: "x = 4 pairs with 8",
          body:
            "Last pair: `2 * 4 = 8` is present, so both are removed.\n\n`original = [1, 3, 4]` and `changed` is empty.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "changed (sorted)",
              values: [1, 2, 3, 4, 6, 8],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out", 5: "found" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", label: "double", left: "2", op: "×", right: "4", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "original", value: "[1, 3, 4]" },
                { name: "changed", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 3, 4]",
          body:
            "The loop ends when `changed` is empty: every value found a partner.\n\nIf a double were missing we would return `[]` instead - e.g. `[6,3,0,1]` sorted is `[0,1,3,6]`, and 0 has no second 0 to pair with.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "changed (sorted)",
              values: [1, 2, 3, 4, 6, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 4]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "counter-sorted-keys",
      name: "Counter + sorted keys",
      tagline: "Count values once, then walk the keys in order and let each x consume its 2x.",
      time: "O(n + k log k)",
      space: "O(k)",
      pseudocode: [
        "if len(changed) is odd: return []",
        "count = Counter(changed)",
        "for x in sorted(count):",
        "    if count[x] > count[2*x]: return []",
        "    count[2*x] -= count[x] if x else count[x] // 2",
        "return list(count.elements())",
      ],
      code: `from collections import Counter

def find_original(changed):
    if len(changed) % 2:
        return []
    count = Counter(changed)
    for x in sorted(count):
        if count[x] > count[2 * x]:
            return []
        count[2 * x] -= count[x] if x else count[x] // 2
    return list(count.elements())`,
      steps: [
        {
          title: "Count every value",
          body:
            "`Counter(changed)` gives how many times each value occurs: `{1:1, 2:1, 3:1, 4:1, 6:1, 8:1}`.\n\nEvery value in `original` needs one copy of its double, so a count of 2 needing a 4 means two 2s must consume two 4s.",
          pseudoLine: 2,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "The special case x = 0",
            text: "0 is its own double, so a single 0 cannot be split into x and 2x. The code only halves its count: half of the zeros become originals.",
          },
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "6", value: "1" },
                { key: "8", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 1: compare with its double",
          body:
            "Keys are processed in ascending order. For `x = 1`, one 1 needs pairing and `count[2] = 1` copies of 2 are available.\n\n`1 > 1` is false, so it fits.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "6", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            { kind: "calc", left: "count[1] = 1", op: ">", right: "count[2] = 1", result: "False" },
          ],
        },
        {
          title: "Consume: count[2] → 0",
          body:
            "Every 1 uses one 2: `count[2] -= 1` leaves 0.\n\nThe 1 itself stays in the counter - it is an original value and is emitted at the end.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "6", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            { kind: "calc", label: "count[2] − 1", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "x = 2: nothing left to pair",
          body:
            "`count[2]` is now 0, so no 2 needs a 4 and `count[4]` stays 1.\n\nValues already consumed by a smaller half are skipped - that is what keeps the sweep linear in the number of keys.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0", state: "active" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "6", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            { kind: "calc", left: "count[2] = 0", op: ">", right: "count[4] = 1", result: "False" },
          ],
        },
        {
          title: "x = 3 consumes a 6",
          body:
            "`count[3] = 1` and `count[6] = 1`, so the 3 pairs with the 6: `count[6]` becomes 0.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "found" },
                { key: "4", value: "1" },
                { key: "6", value: "0", state: "muted" },
                { key: "8", value: "1" },
              ],
            },
            { kind: "calc", label: "count[6] − 1", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "x = 4 consumes an 8",
          body:
            "`count[4] = 1` and `count[8] = 1` → `count[8]` becomes 0.\n\nBy the time we reach 6 and 8 their counts are 0, so the sweep does nothing more.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1" },
                { key: "4", value: "1", state: "found" },
                { key: "6", value: "0", state: "muted" },
                { key: "8", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "count[8] − 1", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Leftovers are the originals",
          body:
            "`count.elements()` yields each key as many times as its remaining count: 1, 3 and 4.\n\nWhy not 2? Its count dropped to 0 when it served as 1's double. Why not 8? It was consumed by 4.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count at the end",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "1", state: "found" },
                { key: "4", value: "1", state: "found" },
                { key: "6", value: "0", state: "muted" },
                { key: "8", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, 3, 4]", sub: "the keys with positive leftovers" },
          ],
        },
      ],
    },
    {
      id: "counting-array",
      name: "Counting array",
      tagline: "Values are bounded, so an array indexed by value replaces both sorting and hashing.",
      time: "O(n + V)",
      space: "O(V)",
      pseudocode: [
        "if len(changed) is odd: return []",
        "cnt[v] = occurrences of v in changed",
        "if cnt[0] is odd: return []",
        "original = [0] * (cnt[0] // 2)",
        "for x from 1 to max value:",
        "    c = cnt[x]",
        "    if c == 0: continue",
        "    if 2*x out of range or cnt[2*x] < c: return []",
        "    cnt[2*x] -= c",
        "    original += [x] * c",
        "return original",
      ],
      code: `def find_original(changed):
    if len(changed) % 2:
        return []
    cnt = [0] * (max(changed) + 1)
    for x in changed:
        cnt[x] += 1
    if cnt[0] % 2:
        return []
    original = [0] * (cnt[0] // 2)
    cnt[0] = 0
    for x in range(1, len(cnt)):
        c = cnt[x]
        if c == 0:
            continue
        if 2 * x >= len(cnt) or cnt[2 * x] < c:
            return []
        cnt[2 * x] -= c
        original.extend([x] * c)
    return original`,
      steps: [
        {
          title: "Bucket the values by size",
          body:
            "Values are bounded by 10⁵, so a plain array indexed by value works: `cnt[v]` is how many times `v` appears.\n\nThe largest value here is 8, so we allocate 9 buckets and fill them in one pass.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cnt",
              values: [0, 1, 1, 1, 1, 0, 1, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              caption: "cnt[value] = occurrences of that value",
            },
          ],
        },
        {
          title: "Zeros pair with zeros",
          body:
            "`cnt[0] = 0` is even, so no zero is left over and `original` starts empty.\n\nIf it were odd we would return `[]` immediately - a lone 0 has no partner.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "cnt",
              values: [0, 1, 1, 1, 1, 0, 1, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "x = 1 takes a 2",
          body:
            "`c = cnt[1] = 1`. The double 2 has `cnt[2] = 1` - enough for all of them.\n\nConsume: `cnt[2] = 1 - 1 = 0`, and 1 is appended to `original`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "cnt",
              values: [0, 1, 0, 1, 1, 0, 1, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "found", 2: "out" },
              caption: "after consuming one 2",
            },
            { kind: "calc", label: "cnt[2] − c", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "original", value: "[1]" }] },
          ],
        },
        {
          title: "x = 2 is already gone",
          body:
            "`cnt[2]` is 0 now, so the loop skips it.\n\nThe 2 was already used as 1's double - it cannot also need a 4.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cnt",
              values: [0, 1, 0, 1, 1, 0, 1, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "muted" },
            },
          ],
        },
        {
          title: "x = 3 takes a 6",
          body:
            "`cnt[3] = 1` and `cnt[6] = 1` → `cnt[6]` becomes 0; append 3.\n\n`original = [1, 3]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "cnt",
              values: [0, 1, 0, 1, 1, 0, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 3: "found", 6: "out" },
            },
            { kind: "calc", label: "cnt[6] − c", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "original", value: "[1, 3]" }] },
          ],
        },
        {
          title: "x = 4 takes an 8",
          body:
            "`cnt[4] = 1`, `cnt[8] = 1` → consume; append 4.\n\nAfter this every remaining bucket is either 0 or belongs to an original.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "cnt",
              values: [0, 1, 0, 1, 1, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "found", 8: "out" },
            },
            { kind: "calc", label: "cnt[8] − c", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "original", value: "[1, 3, 4]" }] },
          ],
        },
        {
          title: "Return the originals",
          body:
            "The sweep is done: `original = [1, 3, 4]`.\n\nThe cost is O(n + V) where V is the largest value - linear when V is bounded. For a bad input like `[6,3,0,1]` the zero check would already return `[]`.",
          pseudoLine: 11,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "Why x = 2 can be skipped",
            text: "When a smaller value consumes its double, that bucket is decremented. A zero bucket means all its copies were already claimed.",
          },
          visual: [
            {
              kind: "array",
              label: "cnt",
              values: [0, 1, 0, 1, 1, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "visited", 3: "visited", 4: "visited" },
              caption: "the leftover 1s are exactly the originals",
            },
            { kind: "answer", label: "return", value: "[1, 3, 4]", sub: "O(n + V) time · O(V) space" },
          ],
        },
      ],
    },
  ],
};
