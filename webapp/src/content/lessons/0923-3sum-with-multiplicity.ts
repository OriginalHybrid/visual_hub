import type { Lesson } from "../../lib/types";

export const threeSumWithMultiplicity: Lesson = {
  question: 923,
  statement:
    "Given an integer array `arr` and an integer `target`, count the tuples of indices `i < j < k` with `arr[i] + arr[j] + arr[k] == target`. The answer can be huge, so return it modulo `10**9 + 7`.",
  example: {
    input: "arr = [1,1,2,2,3,3,4,4,5,5], target = 8",
    output: "20",
    explanation:
      "Grouped by values: (1,2,5) appears 8 times, (1,3,4) 8 times, (2,2,4) 2 times and (2,3,3) 2 times - total 20.",
  },
  tags: ["Array", "Hash Table", "Two Pointers", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Triple loop",
      tagline: "Try every triple of indices and count the ones that sum to target.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        for k in range(j + 1, n):",
        "            if arr[i] + arr[j] + arr[k] == target:",
        "                count += 1",
        "return count % (10**9 + 7)",
      ],
      code: `def three_sum_multi(arr, target):
    count = 0
    n = len(arr)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if arr[i] + arr[j] + arr[k] == target:
                    count += 1
    return count % (10**9 + 7)`,
      steps: [
        {
          title: "120 triples of indices",
          body:
            "With `n = 10`, choosing 3 indexes gives C(10, 3) = 10·9·8 / 6 = 120 triples, and the three loops visit every one of them.\n\n`count` starts at 0 - a triple only adds to it when the three values sum to `target = 8`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "triples", value: "120" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First triple: 1 + 1 + 2",
          body:
            "Compute the sum before looking at the target: `1 + 1 + 2 = 4`.\n\n4 is not 8, so this triple is rejected and `k` advances.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 + 1 + 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "2",
              result: "4",
              verdict: "too-small",
              verdictText: "4 ≠ 8",
            },
          ],
        },
        {
          title: "j = 1, k runs to 9",
          body:
            "`k` keeps walking to the end. For `i = 0, j = 1` the sums are 4, 4, 5, 5, 6, 6, 7, 7 - the last one is `1 + 1 + 5 = 7`, still short of 8.\n\nNo triple with this `i, j` matches, so `j` advances.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 0: "active", 1: "active", 9: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 9, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "5",
              result: "7",
              verdict: "too-small",
              verdictText: "7 ≠ 8",
            },
          ],
        },
        {
          title: "j = 2, k = 8: 1 + 2 + 5",
          body:
            "Now `i = 0, j = 2` (value 2). As `k` walks, the first hit is at `k = 8`: `1 + 2 + 5 = 8`.\n\nThe sum equals the target, so `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 0: "active", 2: "active", 8: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 8, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 8, label: "1 + 2 + 5", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1 + 2",
              op: "+",
              right: "5",
              result: "8",
              verdict: "match",
              verdictText: "equals target 8 → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "k = 9: 1 + 2 + 5 again",
          body:
            "The next index holds another 5, so the sum is 8 again - a second valid tuple `(i, j, k) = (0, 2, 9)`. `count = 2`.\n\nIndexes matter, not values: these are two different tuples.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 0: "active", 2: "active", 9: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 9, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1 + 2",
              op: "+",
              right: "5",
              result: "8",
              verdict: "match",
              verdictText: "equals target 8 → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "j = 3: two more 5s",
          body:
            "`j = 3` is the second 2. It pairs with both 5s at indexes 8 and 9: `1 + 2 + 5 = 8` twice. `count = 4`.\n\nOne 1 at index 0 has now produced 4 matching triples.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 0: "active", 3: "active", 8: "found", 9: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3 },
                { name: "k", index: 9, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1 + 2",
              op: "+",
              right: "5",
              result: "8",
              verdict: "match",
              verdictText: "equals target 8 → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 1 repeats it: +4",
          body:
            "The other 1 at index 1 anchors the same pattern: 2 twos × 2 fives = 4 more triples. So the value triple (1, 2, 5) contributes `2 × 2 × 2 = 8`.\n\n`count = 8` with the other value groups still to go.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "matches by value",
              entries: [{ key: "(1, 2, 5)", value: "8", state: "found" }],
            },
            { kind: "vars", items: [{ name: "count", value: "8", state: "found" }] },
          ],
        },
        {
          title: "The other value groups",
          body:
            "The remaining matches group by values: (1, 3, 4) is hit 8 times, (2, 2, 4) 2 times and (2, 3, 3) 2 times - each index tuple counted exactly once by the loops.\n\n8 + 8 + 2 + 2 = 20.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "matches by value",
              entries: [
                { key: "(1, 2, 5)", value: "8" },
                { key: "(1, 3, 4)", value: "8", state: "found" },
                { key: "(2, 2, 4)", value: "2", state: "found" },
                { key: "(2, 3, 3)", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Return 20",
          body:
            "Brute force is correct, but it checks all 120 triples here - and C(n, 3) grows cubically, about 4.5 billion for n = 3000. The next approaches count smarter.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "20", sub: "20 % (10**9 + 7) = 20" },
          ],
        },
      ],
    },
    {
      id: "pair-sums",
      name: "Pair sums on the fly",
      tagline: "Sweep left to right: before adding x, ask how many earlier pairs already sum to target - x.",
      time: "O(n²)",
      space: "O(n + distinct pair sums)",
      pseudocode: [
        "count = 0",
        "pairs = {}              # pair sum -> number of pairs",
        "seen = []",
        "for x in arr:",
        "    count += pairs.get(target - x, 0)",
        "    for y in seen:",
        "        pairs[x + y] = pairs.get(x + y, 0) + 1",
        "    seen.append(x)",
        "return count % (10**9 + 7)",
      ],
      code: `def three_sum_multi(arr, target):
    count = 0
    pairs = {}
    seen = []
    for x in arr:
        count += pairs.get(target - x, 0)
        for y in seen:
            s = x + y
            pairs[s] = pairs.get(s, 0) + 1
        seen.append(x)
    return count % (10**9 + 7)`,
      steps: [
        {
          title: "Remember pairs, not triples",
          body:
            "When `x` is the last index of a triple, the other two indexes must sum to `target - x`. `pairs` maps each sum to how many index pairs produce it, and `seen` holds the values already processed.\n\nEvery triple is counted exactly once - at its largest index.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "pairs", entries: [], emptyHint: "no pairs yet" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Two 1s: need 7, nothing yet",
          body:
            "For `x = 1` the lookup is `pairs.get(8 - 1) = pairs.get(7)` - the map is empty, so +0. The second 1 gives the same 0.\n\nAfter the second 1 the first pair is stored: `1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              label: "need = target − x",
              left: "8",
              op: "−",
              right: "1",
              result: "7",
              verdictText: "pairs[7] missing → count += 0",
            },
            { kind: "hash", label: "pairs", entries: [], emptyHint: "7 not found" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Store the first pair: 1 + 1",
          body:
            "For every earlier value `y` in `seen`, bump the counter for `x + y`. Here `1 + 1 = 2`, so `pairs[2] = 1`: exactly one index pair sums to 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "pairs after x = 1",
              entries: [{ key: "2", value: "1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "seen", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "Two 2s: need 6, still 0",
          body:
            "For each 2 the lookup is `pairs.get(8 - 2) = pairs.get(6)` - 6 is not in the map yet, so +0 twice.\n\nThen each 2 pairs with both 1s (`2 + 1 = 3`, four pairs) and with each other (`2 + 2 = 4`).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "calc",
              label: "need = target − x",
              left: "8",
              op: "−",
              right: "2",
              result: "6",
              verdictText: "pairs[6] missing → count += 0",
            },
            {
              kind: "hash",
              label: "pairs after both 2s",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "4", state: "new" },
                { key: "4", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "First 3: need 5, still 0",
          body:
            "`pairs.get(8 - 3) = pairs.get(5)` - nothing yet, so `count` stays 0.\n\nAdding this 3 creates `3 + 1 = 4` twice and `3 + 2 = 5` twice.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "calc",
              label: "need = target − x",
              left: "8",
              op: "−",
              right: "3",
              result: "5",
              verdictText: "pairs[5] missing → count += 0",
            },
            {
              kind: "hash",
              label: "pairs after x = 3",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "4" },
                { key: "4", value: "3", state: "new" },
                { key: "5", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Second 3: need 5 → 2 pairs",
          body:
            "Now the lookup pays off: `pairs[5] = 2` - two earlier index pairs sum to 5, and each forms a triple with this 3. `count = 2`.\n\nStoring the 3 adds 4 once more, 5 twice more and creates 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 5: "active" },
              pointers: [{ name: "x", index: 5 }],
            },
            {
              kind: "calc",
              label: "need = target − x",
              left: "8",
              op: "−",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "pairs[5] = 2 → count += 2",
            },
            {
              kind: "hash",
              label: "pairs after x = 3",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "4" },
                { key: "4", value: "5", state: "new" },
                { key: "5", value: "4", state: "found" },
                { key: "6", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "First 4: need 4 → 5 pairs",
          body:
            "`pairs.get(8 - 4) = pairs.get(4) = 5`. Five earlier pairs sum to 4, so `count = 2 + 5 = 7`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 6: "active" },
              pointers: [{ name: "x", index: 6 }],
            },
            {
              kind: "calc",
              label: "need = target − x",
              left: "8",
              op: "−",
              right: "4",
              result: "4",
              verdict: "match",
              verdictText: "pairs[4] = 5 → count += 5",
            },
            {
              kind: "hash",
              label: "pairs after x = 4",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "4" },
                { key: "4", value: "5", state: "found" },
                { key: "5", value: "6", state: "new" },
                { key: "6", value: "3", state: "new" },
                { key: "7", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Second 4: need 4 → 5 more",
          body:
            "The second 4 reads the same `pairs[4] = 5` - the pairs made by the first 4 are added after the lookup, never counted twice. `count = 12`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 7: "active" },
              pointers: [{ name: "x", index: 7 }],
            },
            {
              kind: "calc",
              label: "need = target − x",
              left: "8",
              op: "−",
              right: "4",
              result: "4",
              verdict: "match",
              verdictText: "pairs[4] = 5 → count += 5",
            },
            {
              kind: "hash",
              label: "pairs after x = 4",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "4" },
                { key: "4", value: "5", state: "found" },
                { key: "5", value: "8", state: "new" },
                { key: "6", value: "5", state: "new" },
                { key: "7", value: "4", state: "new" },
                { key: "8", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "12", state: "found" }] },
          ],
        },
        {
          title: "First 5: need 3 → 4 pairs",
          body:
            "`pairs.get(8 - 5) = pairs[3] = 4`. `count = 12 + 4 = 16`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 8: "active" },
              pointers: [{ name: "x", index: 8 }],
            },
            {
              kind: "calc",
              label: "need = target − x",
              left: "8",
              op: "−",
              right: "5",
              result: "3",
              verdict: "match",
              verdictText: "pairs[3] = 4 → count += 4",
            },
            {
              kind: "hash",
              label: "pairs after x = 5",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "4", state: "found" },
                { key: "4", value: "5" },
                { key: "5", value: "8" },
                { key: "6", value: "7", state: "new" },
                { key: "7", value: "6", state: "new" },
                { key: "8", value: "3", state: "new" },
                { key: "9", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Second 5: need 3 → 4 more",
          body:
            "`pairs[3] = 4` again → `count = 20`. The sweep is over.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 9: "active" },
              pointers: [{ name: "x", index: 9 }],
            },
            {
              kind: "calc",
              label: "need = target − x",
              left: "8",
              op: "−",
              right: "5",
              result: "3",
              verdict: "match",
              verdictText: "pairs[3] = 4 → count += 4",
            },
            { kind: "vars", items: [{ name: "count", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Return 20",
          body:
            "Each element does one lookup plus a loop over everything before it - 0 + 1 + … + 9 = 45 pair updates, so O(n²) time. The pair map keeps one entry per distinct sum.\n\nNow let us count values instead of indexes.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "20", sub: "O(n²) time · O(n + sums) space" },
          ],
        },
      ],
    },
    {
      id: "count-values",
      name: "Count values, combine groups",
      tagline: "Five distinct values instead of ten indexes: for each sorted value triple, multiply how many copies each value has.",
      time: "O(d²), d = distinct values",
      space: "O(d)",
      pseudocode: [
        "count = occurrences of each value",
        "result = 0",
        "for a in count:",
        "    for b in count:",
        "        c = target - a - b",
        "        if c missing or not a <= b <= c: continue",
        "        if a == b == c: result += C(count[a], 3)",
        "        elif a == b:    result += C(count[a], 2) * count[c]",
        "        elif b == c:    result += count[a] * C(count[b], 2)",
        "        else:           result += count[a] * count[b] * count[c]",
        "return result % (10**9 + 7)",
      ],
      code: `from collections import Counter

def three_sum_multi(arr, target):
    count = Counter(arr)          # value -> occurrences
    result = 0
    for a in count:
        for b in count:
            c = target - a - b
            if c not in count or not (a <= b <= c):
                continue
            ca, cb, cc = count[a], count[b], count[c]
            if a == b == c:
                result += ca * (ca - 1) * (ca - 2) // 6
            elif a == b:
                result += ca * (ca - 1) // 2 * cc
            elif b == c:
                result += ca * cb * (cb - 1) // 2
            else:
                result += ca * cb * cc
    return result % (10**9 + 7)`,
      steps: [
        {
          title: "Five values, not ten indexes",
          body:
            "Equal values are interchangeable, so any index triple is fully described by its sorted values. Count how many copies of each value exist: 2 copies of 1, 2, 3, 4 and 5 each.\n\nOnly 5 distinct values means at most 5 × 5 = 25 value pairs instead of 120 index triples.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "distinct", value: "5" },
                { name: "value pairs", value: "25" },
                { name: "index triples", value: "120" },
              ],
            },
          ],
        },
        {
          title: "a = 1, b = 1: c = 8 − 1 − 1",
          body:
            "For every pair of values `(a, b)` compute which third value would complete the target: `c = 8 - 1 - 1 = 6`.\n\nThis is pure arithmetic - the decision comes next.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "2" },
              ],
            },
            { kind: "calc", label: "c = target − a − b", left: "8 − 1", op: "−", right: "1", result: "6" },
          ],
        },
        {
          title: "6 is not a value → skip",
          body:
            "There is no 6 in `count`, so no triple can start with (1, 1). The `continue` jumps to the next pair.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "muted" },
                { key: "2", value: "2", state: "muted" },
                { key: "3", value: "2", state: "muted" },
                { key: "4", value: "2", state: "muted" },
                { key: "5", value: "2", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "6" },
                { name: "in count?", value: "no → continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "a = 1, b = 2: c = 5",
          body:
            "`c = 8 - 1 - 2 = 5` - and 5 is a key. Also check the order: `1 <= 2 <= 5` holds, so this triple is counted exactly here, as its sorted version.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "5", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "c = target − a − b", left: "8 − 1", op: "−", right: "2", result: "5", verdict: "match", verdictText: "5 exists · 1 ≤ 2 ≤ 5" },
          ],
        },
        {
          title: "All different → 2 × 2 × 2",
          body:
            "The three values differ, so any copy of 1, any copy of 2 and any copy of 5 form a triple: `count[1] × count[2] × count[5] = 2 × 2 × 2 = 8`.\n\n`result` becomes 8.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "ways = ca × cb × cc", left: "2 × 2", op: "×", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "result", value: "8", state: "found" }] },
          ],
        },
        {
          title: "a = 1, b = 3: c = 4 → 8 more",
          body:
            "`c = 8 - 1 - 3 = 4`, present and ordered. Another set of distinct values: `2 × 2 × 2 = 8`, so `result = 16`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "c = target − a − b", left: "8 − 1", op: "−", right: "3", result: "4", verdict: "match", verdictText: "4 exists · 1 ≤ 3 ≤ 4" },
            { kind: "calc", label: "ways = ca × cb × cc", left: "2 × 2", op: "×", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "result", value: "16", state: "found" }] },
          ],
        },
        {
          title: "a = 1, b = 4: c = 3 → rejected",
          body:
            "`c = 8 - 1 - 4 = 3` exists, but `1 <= 4 <= 3` is false. This same value triple was already counted as (1, 3, 4) - the ordering filter exists exactly to stop double counting.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why the a ≤ b ≤ c filter matters",
            text: "Every multiset of values has exactly one sorted form. Without the filter, (1, 3, 4), (1, 4, 3), (3, 1, 4)… would each add the same triples again.",
          },
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
                { key: "3", value: "2", state: "muted" },
              ],
            },
            { kind: "calc", label: "c = target − a − b", left: "8 − 1", op: "−", right: "4", result: "3", verdict: "too-big", verdictText: "4 > 3 → not sorted" },
            {
              kind: "vars",
              items: [{ name: "a ≤ b ≤ c", value: "false → continue", state: "muted" }],
            },
          ],
        },
        {
          title: "a = 2, b = 2: c = 4",
          body:
            "`c = 8 - 2 - 2 = 4`, and `2 <= 2 <= 4`. Now `a == b`, so the two 2s are chosen from the same group: `C(2, 2) × count[4] = 1 × 2 = 2`.\n\n`C(m, 2) = m(m-1)/2` counts unordered pairs inside a group of m equal values.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "c = target − a − b", left: "8 − 2", op: "−", right: "2", result: "4", verdict: "match", verdictText: "4 exists · 2 ≤ 2 ≤ 4" },
            { kind: "calc", label: "ways = C(ca, 2) × cc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "18", state: "found" }] },
          ],
        },
        {
          title: "a = 2, b = 3: c = 3",
          body:
            "`c = 8 - 2 - 3 = 3`, ordered as 2 ≤ 3 ≤ 3. Here `b == c`, so the two 3s come from one group: `count[2] × C(2, 2) = 2 × 1 = 2`.\n\n`result = 18 + 2 = 20`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "c = target − a − b", left: "8 − 2", op: "−", right: "3", result: "3", verdict: "match", verdictText: "3 exists · 2 ≤ 3 ≤ 3" },
            { kind: "calc", label: "ways = ca × C(cb, 2)", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Return 20",
          body:
            "Every remaining pair either misses a value or fails the ordering, so `result` stays 20. If a triple had three equal values the first branch would use `C(m, 3) = m(m-1)(m-2)/6` instead.\n\nOnly distinct values are combined - 25 pairs here instead of 120 triples - which is why this scales best.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "20", sub: "20 % (10**9 + 7) = 20 · O(d²)" },
          ],
        },
      ],
    },
  ],
};
