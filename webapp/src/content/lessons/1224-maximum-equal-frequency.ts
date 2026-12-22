import type { Lesson } from "../../lib/types";

export const maximumEqualFrequency: Lesson = {
  question: 1224,
  statement:
    "Given an array `nums` of positive integers, return the longest possible length of a prefix of `nums` such that, after removing exactly one element from that prefix, every remaining value occurs the same number of times.",
  example: {
    input: "nums = [2,2,1,2,3,1,1]",
    output: "7",
    explanation:
      "In the whole array 2 occurs 3 times, 1 occurs 3 times and 3 occurs once. Remove the single 3 and both remaining values occur 3 times, so the full array works.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "try-every-prefix",
      name: "Try every prefix",
      tagline: "For each prefix length, delete each distinct value once and check whether the rest agree.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for length in 1..n:",
        "    count = occurrences in nums[:length]",
        "    for x in keys(count):",
        "        remove one occurrence of x",
        "        if all remaining counts are equal:",
        "            best = length",
        "        restore x",
        "return best",
      ],
      code: `def max_equal_freq(nums):
    best = 0
    for length in range(1, len(nums) + 1):
        count = Counter(nums[:length])
        for x in list(count):
            count[x] -= 1
            if count[x] == 0:
                del count[x]
            if len(set(count.values())) <= 1:
                best = length
            count[x] = count.get(x, 0) + 1
    return best`,
      steps: [
        {
          title: "length = 1: delete the only 2",
          body:
            "The brute force is the problem statement, literally: for every prefix length, delete each distinct value once and check whether the remaining counts agree.\n\nPrefix `[2]` has counts `{2: 1}`. Deleting the only 2 leaves an empty multiset - nothing is left to disagree - so the check passes and `best = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "1" }] },
            { kind: "hash", label: "after deleting one 2", entries: [], emptyHint: "empty - counts trivially equal" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "length = 2: 2 → 1, still equal",
          body:
            "Prefix `[2,2]` has counts `{2: 2}`. Deleting one 2 leaves `{2: 1}`: a single value, so all remaining counts are equal.\n\n`best = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "2" }] },
            { kind: "hash", label: "after deleting one 2", entries: [{ key: "2", value: "1" }] },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "length = 3: delete a 2 → 1 and 1",
          body:
            "Prefix `[2,2,1]` has counts `{2: 2, 1: 1}`. Deleting a 2 gives `{2: 1, 1: 1}` - two values, but both occur exactly once, so the counts are equal.\n\n`best = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "2" }, { key: "1", value: "1" }] },
            { kind: "hash", label: "after deleting one 2", entries: [{ key: "2", value: "1" }, { key: "1", value: "1" }] },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "length = 4: delete the 1 → {2: 3}",
          body:
            "Prefix `[2,2,1,2]` has counts `{2: 3, 1: 1}`. Try deleting a 2 first: `{2: 2, 1: 1}` - 2 and 1 differ, rejected. Then try deleting the 1: `{2: 3}` - one value, accepted.\n\nA single successful deletion is enough, so `best = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited" },
              window: { from: 0, to: 3 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "1", state: "active" }] },
            { kind: "hash", label: "after deleting the 1", entries: [{ key: "2", value: "3" }] },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "length = 5: no deletion works",
          body:
            "Prefix `[2,2,1,2,3]` has counts `{2: 3, 1: 1, 3: 1}`. Deleting a 2 → `{2: 2, 1: 1, 3: 1}`; deleting the 1 → `{2: 3, 3: 1}`; deleting the 3 → `{2: 3, 1: 1}`. Every attempt leaves at least two different counts.\n\n`best` stays 4.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              window: { from: 0, to: 4 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "1" }, { key: "3", value: "1" }] },
            { kind: "hash", label: "any deletion", entries: [], emptyHint: "always ≥ 2 distinct counts" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "length = 6: still two counts left",
          body:
            "Prefix `[2,2,1,2,3,1]` has counts `{2: 3, 1: 2, 3: 1}`. Deleting a 2 → `{2: 2, 1: 2, 3: 1}`; deleting a 1 → `{2: 3, 1: 1, 3: 1}`; deleting the 3 → `{2: 3, 1: 2}`. No single deletion fixes it.\n\n`best` stays 4.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              window: { from: 0, to: 5 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "2" }, { key: "3", value: "1" }] },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "length = 7: delete the 3",
          body:
            "Prefix `[2,2,1,2,3,1,1]` has counts `{2: 3, 1: 3, 3: 1}`. The lone 3 is the odd one out: deleting it leaves `{2: 3, 1: 3}` - equal at last.\n\n`best = 7`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out", 5: "visited", 6: "active" },
              window: { from: 0, to: 6 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "3" }, { key: "3", value: "1", state: "active" }] },
            { kind: "hash", label: "after deleting the 3", entries: [{ key: "2", value: "3" }, { key: "1", value: "3" }] },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return best = 7",
          body:
            "Every prefix was tested and the longest valid one is the whole array.\n\nCorrect - but each prefix recounts from scratch and each deletion re-checks everything, which is O(n³) in the worst case. The next approach keeps the counts as the prefix grows.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "7", sub: "the whole array" },
          ],
        },
      ],
    },
    {
      id: "incremental-rebuild",
      name: "Incremental counts",
      tagline: "Grow the prefix once and rebuild the frequency table at every step - no restarting.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for i, x in enumerate(nums, 1):",
        "    count[x] += 1",
        "    freq = Counter(count.values())      # occurrences -> how many values",
        "    if len(freq) == 1:",
        "        ok = (the only count == 1 or it belongs to 1 value)",
        "    elif len(freq) == 2:",
        "        (lo, klo), (hi, khi) = sorted(freq.items())",
        "        ok = (lo == 1 and klo == 1) or (hi == lo + 1 and khi == 1)",
        "    else:",
        "        ok = False",
        "    if ok:",
        "        best = i",
        "return best",
      ],
      code: `def max_equal_freq(nums):
    count = Counter()
    best = 0
    for i, x in enumerate(nums, 1):
        count[x] += 1
        freq = Counter(count.values())
        if len(freq) == 1:
            c, k = next(iter(freq.items()))
            ok = c == 1 or k == 1
        elif len(freq) == 2:
            (lo, klo), (hi, khi) = sorted(freq.items())
            ok = (lo == 1 and klo == 1) or (hi == lo + 1 and khi == 1)
        else:
            ok = False
        if ok:
            best = i
    return best`,
      steps: [
        {
          title: "i = 1: one bucket {1: 1}",
          body:
            "Instead of restarting per prefix, grow the prefix one element at a time. `count` tracks occurrences per value; `freq` flips the table: an occurrence count → how many values have it.\n\nAfter `[2]`: `count = {2: 1}`, so `freq = {1: 1}` - one bucket, and its count is 1. A value that occurs once can always be deleted, so the prefix is good: `best = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "1" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1 value" }] },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 2: one bucket {2: 1}",
          body:
            "Add the second 2: `count = {2: 2}` and `freq = {2: 1}`.\n\nOne bucket again, but now the count is 2 and only one value has it - deleting one occurrence of the only value leaves a single value behind, which is trivially equal. `best = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "2" }] },
            { kind: "hash", label: "freq", entries: [{ key: "2", value: "1 value" }] },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3: two buckets {2: 1, 1: 1}",
          body:
            "Add 1: `count = {2: 2, 1: 1}` → `freq = {2: 1, 1: 1}`. Two buckets: `lo = 1` with `klo = 1` value.\n\nThat lone value at count 1 is exactly what we can delete - the rest all have count 2. `best = 3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "2" }, { key: "1", value: "1" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1 value", state: "found" }, { key: "2", value: "1 value" }] },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 4: two buckets {1: 1, 3: 1}",
          body:
            "Add another 2: `count = {2: 3, 1: 1}` → `freq = {3: 1, 1: 1}`. Again `lo = 1` with `klo = 1`, so deleting the 1 fixes everything. `best = 4`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 0, to: 3 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "1" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1 value", state: "found" }, { key: "3", value: "1 value" }] },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 5: {1: 2, 3: 1} fails",
          body:
            "Add 3: `count = {2: 3, 1: 1, 3: 1}` → `freq = {3: 1, 1: 2}`. Two buckets, but `lo = 1` has `klo = 2` values, so deleting one of them still leaves a 1 behind; and `hi = 3` is not `lo + 1 = 2`, so no value can drop onto the others.\n\nNot good - `best` stays 4.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              window: { from: 0, to: 4 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "1" }, { key: "3", value: "1" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "2 values", state: "muted" }, { key: "3", value: "1 value", state: "muted" }] },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "i = 6: three buckets → no",
          body:
            "Add a 1: `count = {2: 3, 1: 2, 3: 1}` → `freq = {3: 1, 2: 1, 1: 1}`. Three different counts are present.\n\nDeleting one element changes only one value's count, so it can merge at most two buckets - three can never collapse into one. `ok = False`, `best` stays 4.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              window: { from: 0, to: 5 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "2" }, { key: "3", value: "1" }] },
            { kind: "hash", label: "freq", entries: [{ key: "3", value: "1 value" }, { key: "2", value: "1 value" }, { key: "1", value: "1 value" }] },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "muted" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "i = 7: {1: 1, 3: 2} works",
          body:
            "Add the last 1: `count = {2: 3, 1: 3, 3: 1}` → `freq = {3: 2, 1: 1}`. `lo = 1` has exactly one value - delete the 3 and the other two values both have count 3.\n\n`best = 7`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out", 5: "visited", 6: "active" },
              window: { from: 0, to: 6 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "3" }, { key: "3", value: "1" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1 value", state: "found" }, { key: "3", value: "2 values" }] },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return best = 7",
          body:
            "The counts are updated incrementally, but `freq` is rebuilt from scratch at every step - O(distinct values) per element, O(n²) overall.\n\nThe last approach keeps `freq` up to date with a single increment and a single decrement per element.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "freq (final)",
              entries: [{ key: "3", value: "2 values" }, { key: "1", value: "1 value" }],
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "freq-of-freq",
      name: "Frequency of frequency",
      tagline: "Keep the frequency table itself updated in O(1) per element - one increment, one decrement.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "count, freq = {}, {}                  # value -> occurrences; occurrences -> #values",
        "for i, x in enumerate(nums, 1):",
        "    c = count.get(x, 0)",
        "    if c:",
        "        freq[c] -= 1",
        "        if freq[c] == 0: del freq[c]",
        "    count[x] = c + 1",
        "    freq[c + 1] = freq.get(c + 1, 0) + 1",
        "    if good(freq): best = i           # same 1- or 2-bucket test as before",
        "return best",
      ],
      code: `def max_equal_freq(nums):
    count, freq = {}, {}
    best = 0
    def good():
        if len(freq) == 1:
            f, k = next(iter(freq.items()))
            return f == 1 or k == 1
        if len(freq) == 2:
            (lo, klo), (hi, khi) = sorted(freq.items())
            return (lo == 1 and klo == 1) or (hi == lo + 1 and khi == 1)
        return False
    for i, x in enumerate(nums, 1):
        c = count.get(x, 0)
        if c:
            freq[c] -= 1
            if freq[c] == 0:
                del freq[c]
        count[x] = c + 1
        freq[c + 1] = freq.get(c + 1, 0) + 1
        if good():
            best = i
    return best`,
      steps: [
        {
          title: "i = 1: new value, freq {1: 1}",
          body:
            "Approach 2 rebuilt `freq` every step. Here only one value changes per element, so only two entries of `freq` can change: the value's old count loses one and its new count gains one.\n\nAt `i = 1`, `x = 2` is new: `c = count.get(2, 0) = 0`, so there is no old bucket to decrement. `count = {2: 1}`, `freq = {1: 1}` - one bucket with count 1 → good → `best = 1`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "1", state: "new" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1 value" }] },
            { kind: "vars", items: [{ name: "c", value: "0" }, { name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 2: move the 2 up a bucket",
          body:
            "`x = 2` already has `c = 1`, so `freq[1]` drops to 0 - and a zero bucket is deleted so it cannot pollute the bucket count. Then `count[2] = 2` and `freq[2] = 1`.\n\n`freq = {2: 1}`: a single value, so deleting one of its occurrences is fine → `best = 2`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "2", state: "new" }] },
            { kind: "hash", label: "freq", entries: [{ key: "2", value: "1 value", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "freq[1]", value: "0 → deleted", state: "muted" },
                { name: "c", value: "1" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: add bucket 1",
          body:
            "`x = 1` is new (`c = 0`), so nothing is decremented and `freq[1]` simply becomes 1. Now `freq = {2: 1, 1: 1}`.\n\nTwo buckets, the smaller one is 1 with exactly one value → deleting that value leaves one count → good → `best = 3`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "2" }, { key: "1", value: "1", state: "new" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1 value", state: "found" }, { key: "2", value: "1 value" }] },
            { kind: "vars", items: [{ name: "c", value: "0" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 4: 2 moves from bucket 1 to 2",
          body:
            "`x = 2` has `c = 1`: `freq[1]` 1 → 0 and is deleted, `count[2]` becomes 3, `freq[3]` becomes 1. Result: `freq = {3: 1, 1: 1}`.\n\n`lo = 1` with one value → good → `best = 4`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 0, to: 3 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3", state: "new" }, { key: "1", value: "1" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1 value", state: "found" }, { key: "3", value: "1 value" }] },
            { kind: "vars", items: [{ name: "c", value: "1" }, { name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 5: {1: 2, 3: 1} fails",
          body:
            "`x = 3` is new: `freq[1]` grows to 2. `freq = {3: 1, 1: 2}`.\n\nTwo buckets, but bucket 1 holds two values (deleting one leaves another), and 3 is not 1 + 1, so nothing can merge. Not good - `best` stays 4.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              window: { from: 0, to: 4 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "1" }, { key: "3", value: "1", state: "new" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "2 values", state: "muted" }, { key: "3", value: "1 value", state: "muted" }] },
            { kind: "vars", items: [{ name: "c", value: "0" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "i = 6: 1 drops from 2 to 1",
          body:
            "`x = 1` has `c = 1`: `freq[1]` 2 → 1, and `count[1]` becomes 2 so `freq[2]` becomes 1. Now `freq = {3: 1, 2: 1, 1: 1}`.\n\nThree buckets - one deletion can merge at most two - so not good. `best` stays 4.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              window: { from: 0, to: 5 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "2", state: "new" }, { key: "3", value: "1" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1 value" }, { key: "2", value: "1 value" }, { key: "3", value: "1 value" }] },
            { kind: "vars", items: [{ name: "c", value: "1" }, { name: "best", value: "4" }] },
          ],
        },
        {
          title: "i = 7: {1: 1, 3: 2} works",
          body:
            "`x = 1` has `c = 2`: `freq[2]` 1 → 0 and is deleted, `freq[3]` 1 → 2. `count = {2: 3, 1: 3, 3: 1}`, `freq = {3: 2, 1: 1}`.\n\n`lo = 1` with exactly one value → good → `best = 7`.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 1, 2, 3, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "out", 5: "visited", 6: "active" },
              window: { from: 0, to: 6 },
            },
            { kind: "hash", label: "count", entries: [{ key: "2", value: "3" }, { key: "1", value: "3", state: "new" }, { key: "3", value: "1" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1 value", state: "found" }, { key: "3", value: "2 values" }] },
            { kind: "vars", items: [{ name: "c", value: "2" }, { name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return best = 7",
          body:
            "Each element touches O(1) hash entries, so the whole scan is O(n) time with O(n) space - the optimal approach.\n\nThe same case analysis can be squeezed into the reference solution's `remain = i - freq[c] * c` shortcut, but this version states each case explicitly.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [{ key: "2", value: "3" }, { key: "1", value: "3" }, { key: "3", value: "1" }],
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
