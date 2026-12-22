import type { Lesson } from "../../lib/types";

export const findingPairsWithACertainSum: Lesson = {
  question: 1865,
  statement:
    "You are given two integer arrays `nums1` and `nums2`. Implement `FindSumPairs`: `add(index, val)` adds `val` to `nums2[index]`, and `count(tot)` returns the number of index pairs `(i, j)` with `nums1[i] + nums2[j] == tot`.",
  example: {
    input:
      '["FindSumPairs","count","add","count","count","add","add","count"] with [[[1,1,2,2,2,3],[1,4,5,2,5,4]],[7],[3,2],[8],[4],[0,1],[1,1],[7]]',
    output: "[null, 8, null, 2, 1, null, null, 11]",
    explanation:
      "count(7) = 8. Then add(3, 2) turns nums2[3] from 2 into 4, so count(8) = 2 and count(4) = 1. After add(0, 1) and add(1, 1), count(7) = 11.",
  },
  tags: ["Array", "Hash Table", "Design"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Keep both arrays exactly as given and test every pair on each count.",
      time: "O(n1·n2) per count",
      space: "O(1) extra",
      pseudocode: [
        "store nums1, nums2 as given",
        "add(index, val):",
        "    nums2[index] += val",
        "count(tot):",
        "    pairs = 0",
        "    for x in nums1:",
        "        for y in nums2:",
        "            if x + y == tot: pairs += 1",
        "    return pairs",
      ],
      code: `class FindSumPairs:
    def __init__(self, nums1, nums2):
        self.nums1 = nums1
        self.nums2 = nums2

    def add(self, index, val):
        self.nums2[index] += val

    def count(self, tot):
        pairs = 0
        for x in self.nums1:
            for y in self.nums2:
                if x + y == tot:
                    pairs += 1
        return pairs`,
      steps: [
        {
          title: "Two arrays, one question",
          body:
            "`count(7)` asks how many index pairs `(i, j)` satisfy `nums1[i] + nums2[j] == 7`.\n\nThe literal plan: keep both arrays exactly as given, and for every element of `nums1` test it against every element of `nums2`. `add` simply edits `nums2` in place.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums1", values: [1, 1, 2, 2, 2, 3], caption: "nums1 never changes" },
            { kind: "array", label: "nums2", values: [1, 4, 5, 2, 5, 4], caption: "nums2 changes on add" },
            { kind: "vars", items: [{ name: "tot", value: "7" }] },
          ],
        },
        {
          title: "x = 1 → need 6",
          body:
            "Take the first value `x = 1`. It can only pair with `y = 7 - 1 = 6`, so 6 is the only cell worth looking for.\n\nCompute the partner first - then go scan for it.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "need = tot − x", left: "7", op: "−", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "Scan nums2 for 6 → none",
          body:
            "Walking `nums2 = [1, 4, 5, 2, 5, 4]`, no cell is 6, so this `x` contributes nothing. The second 1 is identical - still 0.\n\nEvery pair costs a comparison, even the hopeless ones.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 4, 5, 2, 5, 4],
              caption: "no cell equals 6",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "need", value: "6" },
                { name: "matches", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 2 → need 5",
          body:
            "Move to the first 2, at index 2. Its partner must be `7 - 2 = 5`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "need = tot − x", left: "7", op: "−", right: "2", result: "5" },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "Two 5s match → +2",
          body:
            "`nums2` holds 5 at indices 2 and 4, so `2 + 5 = 7` happens twice. The running total becomes 2.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 4, 5, 2, 5, 4],
              states: { 2: "found", 4: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "5",
              result: "7",
              verdict: "match",
              verdictText: "equals tot 7",
            },
            { kind: "vars", items: [{ name: "pairs", value: "2", state: "found" }] },
          ],
        },
        {
          title: "The other 2s repeat it",
          body:
            "`nums1` has three 2s and `nums2` has two 5s, so the remaining two 2s add 2 + 2 more pairs: `pairs = 6`.\n\nBrute force re-scans `nums2` from scratch each time - exactly the repeated work the next approaches remove.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "2s", value: "3" },
                { name: "5s", value: "2" },
                { name: "pairs", value: "6" },
              ],
            },
          ],
        },
        {
          title: "x = 3 → need 4 → +2",
          body:
            "The last value is 3, so the partner is `7 - 3 = 4`. The 4s sit at indices 1 and 5: two more pairs, `pairs = 8`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 4, 5, 2, 5, 4],
              states: { 1: "found", 5: "found" },
            },
            { kind: "calc", label: "need = tot − x", left: "7", op: "−", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "pairs", value: "8" }] },
          ],
        },
        {
          title: "count(7) = 8",
          body:
            "Every pair was tested and 8 summed to 7, so `count` returns 8. Correct - but it examined 6 × 6 = 36 pairs to get there.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "8", sub: "count(7) · 36 pair checks" }],
        },
        {
          title: "add(3, 2): 2 becomes 4",
          body:
            "`add` writes straight into `nums2`: index 3 held 2 and now holds 4.\n\nNo index is maintained, so later counts simply see the new array.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 4, 5, 4, 5, 4],
              states: { 3: "active" },
              pointers: [{ name: "index", index: 3 }],
            },
            { kind: "vars", items: [{ name: "nums2[3]", value: "2 → 4", state: "active" }] },
          ],
        },
        {
          title: "count(8): 3 needs 5",
          body:
            "With `tot = 8`: the 1s need 7 and the 2s need 6 - neither exists. For 3 the partner is `8 - 3 = 5`, and two 5s remain, so `count(8) = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 4, 5, 4, 5, 4],
              states: { 2: "found", 4: "found" },
            },
            { kind: "calc", label: "need = tot − x", left: "8", op: "−", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "pairs", value: "2" }] },
          ],
        },
        {
          title: "count(8) = 2",
          body: "The answer is 2. Same code path, a fresh scan of the updated array.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "count(8) after the add" }],
        },
      ],
    },
    {
      id: "hash-nums2",
      name: "Hash map of nums2",
      tagline: "Count every value of nums2 once, then each count is one lookup per element of nums1.",
      time: "O(n1) per count",
      space: "O(n2)",
      pseudocode: [
        "count2 = Counter(nums2)",
        "add(index, val):",
        "    count2[nums2[index]] -= 1",
        "    nums2[index] += val",
        "    count2[nums2[index]] += 1",
        "count(tot):",
        "    pairs = 0",
        "    for x in nums1:",
        "        pairs += count2[tot - x]",
        "    return pairs",
      ],
      code: `from collections import Counter

class FindSumPairs:
    def __init__(self, nums1, nums2):
        self.nums1 = nums1
        self.nums2 = nums2
        self.count2 = Counter(nums2)

    def add(self, index, val):
        self.count2[self.nums2[index]] -= 1
        self.nums2[index] += val
        self.count2[self.nums2[index]] += 1

    def count(self, tot):
        pairs = 0
        for x in self.nums1:
            pairs += self.count2[tot - x]
        return pairs`,
      steps: [
        {
          title: "Index nums2 by value",
          body:
            "One pass over `nums2` gives `count2 = {1: 1, 2: 1, 4: 2, 5: 2}` - how many times each value appears.\n\nFrom now on “how many 5s?” is one dictionary lookup instead of a scan.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums2", values: [1, 4, 5, 2, 5, 4] },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
                { key: "4", value: "2", state: "new" },
                { key: "5", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 1 → need 6 → miss",
          body:
            "For each `x` in `nums1` we add `count2[tot - x]` to the total - one lookup per element.\n\n`x = 1` needs 6, and 6 is not in the map, so it adds 0. The second 1 adds 0 too.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "need = tot − x", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "2" },
                { key: "5", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count2[6]", value: "0", state: "muted" },
                { name: "pairs", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 2 → need 5 → +2",
          body:
            "`7 - 2 = 5` and `count2[5] = 2`, so two pairs are added at once: `pairs = 2`.\n\nNo inner loop - the multiplicity was computed when the map was built.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "need = tot − x", left: "7", op: "−", right: "2", result: "5" },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "2" },
                { key: "5", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "2" }] },
          ],
        },
        {
          title: "Two more 2s → pairs = 6",
          body:
            "Each of the remaining 2s performs the same lookup and adds 2: `pairs = 2 + 2 + 2 = 6`.\n\nCost per element is constant, no matter how long `nums2` is.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "lookups", value: "3" },
                { name: "pairs", value: "6" },
              ],
            },
          ],
        },
        {
          title: "x = 3 → need 4 → +2 → 8",
          body: "`7 - 3 = 4` and `count2[4] = 2` - the two 4s. Final total: `pairs = 8`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "need = tot − x", left: "7", op: "−", right: "3", result: "4" },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "2", state: "found" },
                { key: "5", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "8" }] },
          ],
        },
        {
          title: "count(7) = 8",
          body:
            "Return 8. The loop ran six times - once per element of `nums1` - instead of testing 36 pairs.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "8", sub: "count(7) · 6 lookups" }],
        },
        {
          title: "add(3, 2): remove the old 2",
          body:
            "The array still says `nums2[3] = 2`, so first decrement its count in the map: `count2[2]` goes from 1 to 0.\n\nArray and map must never disagree.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 4, 5, 2, 5, 4],
              states: { 3: "active" },
              pointers: [{ name: "index", index: 3 }],
            },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1 → 0", state: "active" },
                { key: "4", value: "2" },
                { key: "5", value: "2" },
              ],
            },
          ],
        },
        {
          title: "add(3, 2): insert the new 4",
          body:
            "Now `nums2[3] = 4`, so increment `count2[4]` from 2 to 3. The update is complete - O(1) work.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 4, 5, 4, 5, 4],
              states: { 3: "found" },
              pointers: [{ name: "index", index: 3 }],
            },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0" },
                { key: "4", value: "2 → 3", state: "new" },
                { key: "5", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "nums2[3]", value: "4" }] },
          ],
        },
        {
          title: "count(8): 3 needs 5",
          body:
            "With the updated map: the 1s need 7 (0), the 2s need 6 (0), and 3 needs `8 - 3 = 5` → `count2[5] = 2`.\n\nReturn 2.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2, 2, 3],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "need = tot − x", left: "8", op: "−", right: "3", result: "5" },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0" },
                { key: "4", value: "3" },
                { key: "5", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "2" }] },
          ],
        },
        {
          title: "count(8) = 2",
          body:
            "The add touched one map entry, yet every later count instantly reflects it. This is the expected interview solution.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "count(8) after the add" }],
        },
      ],
    },
    {
      id: "two-counters",
      name: "Two counters",
      tagline: "Count both arrays, then multiply multiplicities: one lookup per distinct value of nums1.",
      time: "O(distinct n1) per count",
      space: "O(n1 + n2)",
      pseudocode: [
        "count1, count2 = Counter(nums1), Counter(nums2)",
        "add(index, val):",
        "    old = nums2[index]",
        "    count2[old] -= 1",
        "    nums2[index] = old + val",
        "    count2[old + val] += 1",
        "count(tot):",
        "    pairs = 0",
        "    for x, c1 in count1.items():",
        "        pairs += c1 * count2[tot - x]",
        "    return pairs",
      ],
      code: `from collections import Counter

class FindSumPairs:
    def __init__(self, nums1, nums2):
        self.nums2 = nums2
        self.count1 = Counter(nums1)
        self.count2 = Counter(nums2)

    def add(self, index, val):
        old = self.nums2[index]
        self.count2[old] -= 1
        self.nums2[index] = old + val
        self.count2[old + val] += 1

    def count(self, tot):
        pairs = 0
        for x, c1 in self.count1.items():
            pairs += c1 * self.count2[tot - x]
        return pairs`,
      steps: [
        {
          title: "Count both arrays once",
          body:
            "`count1 = {1: 2, 2: 3, 3: 1}` and `count2 = {1: 1, 2: 1, 4: 2, 5: 2}`.\n\nNow each distinct value carries its multiplicity, so the count loop can iterate over distinct values only.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums2", values: [1, 4, 5, 2, 5, 4] },
            {
              kind: "hash",
              label: "count1",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "2" },
                { key: "5", value: "2" },
              ],
            },
          ],
        },
        {
          title: "x = 1 → need 6",
          body:
            "Walk the distinct values of `nums1`. For `x = 1` (which occurs `c1 = 2` times) the partner is `7 - 1 = 6`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "count1",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "3" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "calc", label: "need = tot − x", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "2" },
                { key: "5", value: "2" },
              ],
            },
          ],
        },
        {
          title: "count2[6] = 0 → 2 × 0 = 0",
          body:
            "No 6 exists in `nums2`, so all `c1 = 2` copies of 1 find nothing: `2 × 0 = 0` pairs.\n\nOne multiplication covers every duplicate at once.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "c1 × count2[6]", left: "2", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "x = 2 → 3 × 2 = 6",
          body:
            "`x = 2` occurs three times and `count2[5] = 2`: `7 - 2 = 5`, then `3 × 2 = 6` pairs - the two 5s paired with each of the three 2s.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "need = tot − x", left: "7", op: "−", right: "2", result: "5" },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "2" },
                { key: "5", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "c1 × count2[5]", left: "3", op: "×", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "pairs", value: "6" }] },
          ],
        },
        {
          title: "x = 3 → 1 × 2 = 2 → 8",
          body:
            "The last distinct value is 3: `7 - 3 = 4`, `count2[4] = 2`, so `1 × 2 = 2` more. Final total: `pairs = 8`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "need = tot − x", left: "7", op: "−", right: "3", result: "4" },
            { kind: "calc", label: "c1 × count2[4]", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "pairs", value: "8", state: "found" }] },
          ],
        },
        {
          title: "count(7) = 8",
          body:
            "Return 8. Only 3 distinct values were visited, no matter that `nums1` has 6 elements.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "8", sub: "count(7) · 3 lookups" }],
        },
        {
          title: "add(3, 2): 2 → 4",
          body:
            "`old = nums2[3] = 2`, so `count2[2]` drops from 1 to 0, the cell becomes 4, and `count2[4]` rises from 2 to 3.\n\nThe array and both counters stay in sync.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 4, 5, 4, 5, 4],
              states: { 3: "active" },
              pointers: [{ name: "index", index: 3 }],
            },
            {
              kind: "hash",
              label: "count2",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0" },
                { key: "4", value: "3", state: "new" },
                { key: "5", value: "2" },
              ],
            },
          ],
        },
        {
          title: "count(8): 1 and 2 miss",
          body:
            "`8 - 1 = 7` and `8 - 2 = 6` - neither exists in `count2`, so both contribute `c1 × 0 = 0`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
            { kind: "calc", left: "8", op: "−", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "x = 3 → 1 × 2 = 2",
          body:
            "`8 - 3 = 5` and `count2[5] = 2` → `1 × 2 = 2` pairs. Return 2.",
          pseudoLine: 10,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "add is O(1) and count touches only distinct values of nums1, multiplying by counts instead of walking duplicates.",
          },
          visual: [
            { kind: "calc", label: "need = tot − x", left: "8", op: "−", right: "3", result: "5" },
            { kind: "calc", label: "c1 × count2[5]", left: "1", op: "×", right: "2", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "count(8) after the add" },
          ],
        },
      ],
    },
  ],
};
