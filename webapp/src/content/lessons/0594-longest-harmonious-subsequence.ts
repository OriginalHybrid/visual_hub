import type { Lesson } from "../../lib/types";

export const longestHarmoniousSubsequence: Lesson = {
  question: 594,
  statement:
    "A harmonious subsequence of `nums` is a subsequence whose maximum minus minimum is exactly 1. Return the length of the longest harmonious subsequence, or `0` if there is none. A subsequence keeps the original order but may skip elements.",
  example: {
    input: "nums = [1,3,2,2,5,2,3,7]",
    output: "5",
    explanation: "The longest harmonious subsequence is [3,2,2,2,3] - only 2 and 3, and 3 - 2 = 1.",
  },
  tags: ["Array", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "rescan-every-pair",
      name: "Rescan for every pair",
      tagline:
        "For each value v, count all elements equal to v or v+1 by walking the whole array again.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for each v in nums:",
        "    count = 0",
        "    for each x in nums:",
        "        if x == v or x == v + 1:",
        "            count += 1",
        "    if v + 1 appears in nums:",
        "        best = max(best, count)",
        "return best",
      ],
      code: `def find_lhs(nums):
    best = 0
    for v in nums:
        count = 0
        for x in nums:
            if x == v or x == v + 1:
                count += 1
        if v + 1 in nums:
            best = max(best, count)
    return best`,
      steps: [
        {
          title: "Every harmonious pair is v, v+1",
          body:
            "A harmonious subsequence can only use two values that differ by 1 - call them `v` and `v + 1` - and it may as well take every occurrence of them. Order never matters, so the task is: find the value `v` whose occurrences plus those of `v + 1` are the most.\n\nThe brute force tries every element as `v` and recounts from scratch.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 2, 5, 2, 3, 7],
              pointers: [{ name: "v", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "v", value: "1" },
              ],
            },
          ],
        },
        {
          title: "v = 1: count 1s and 2s",
          body:
            "`v = 1`, so walk the array with `x` and count elements equal to `1` or `2`: one 1 and three 2s → `count = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 2, 5, 2, 3, 7],
              states: { 0: "active", 2: "compare", 3: "compare", 5: "compare" },
              pointers: [{ name: "v", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "1" },
                { name: "count", value: "4" },
              ],
            },
          ],
        },
        {
          title: "2 exists → best = 4",
          body:
            "Because 2 really appears, `max - min = 2 - 1 = 1` and `[1, 2, 2, 2]` is harmonious with length 4. `best` becomes 4.\n\nIf `v + 1` were missing, the subsequence would be all equal values - difference 0 - and we would skip the update.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 2, 5, 2, 3, 7],
              states: { 0: "found", 2: "found", 3: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "v + 1", value: "2 in nums", state: "found" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "v = 3: count 3s and 4s",
          body:
            "Next `v = 3`: only the two 3s match `3 or 4` → `count = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 2, 5, 2, 3, 7],
              states: { 1: "compare", 6: "compare" },
              pointers: [{ name: "v", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "3" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "4 is missing → skip",
          body:
            "`v + 1 = 4` never appears, so the maximum would be 3 and the difference 0 - not harmonious. `best` stays 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "v", value: "3" },
                { name: "v + 1", value: "4" },
                { name: "4 in nums?", value: "no → skip", state: "muted" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "v = 2: count 2s and 3s",
          body:
            "`v = 2`: three 2s and two 3s → `count = 5`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 2, 5, 2, 3, 7],
              states: { 1: "compare", 2: "active", 3: "active", 5: "active", 6: "compare" },
              pointers: [{ name: "v", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "2" },
                { name: "count", value: "5" },
              ],
            },
          ],
        },
        {
          title: "3 exists → best = 5",
          body:
            "3 is present, so `[2,2,2,3,3]` is harmonious: length 5 beats 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 2, 5, 2, 3, 7],
              states: { 1: "found", 2: "found", 3: "found", 5: "found", 6: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "v + 1", value: "3 in nums", state: "found" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "The loop keeps rescanning for every duplicate `v` - 2 appears three times, so the same count runs three times. The remaining values 5 and 7 find no neighbour.\n\nReturn `best = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "The cost",
            text: "n values × n elements per scan = O(n²). The next two approaches make the counting cheaper.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 2, 5, 2, 3, 7],
              states: { 1: "found", 2: "found", 3: "found", 5: "found", 6: "found", 0: "muted", 4: "muted", 7: "muted" },
            },
            { kind: "answer", label: "return", value: "5", sub: "[2,2,2,3,3]" },
          ],
        },
      ],
    },
    {
      id: "sort-window",
      name: "Sort + sliding window",
      tagline:
        "Sorting groups equal values together, so a window whose max - min is at most 1 holds exactly one pair of neighbours.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "sort nums",
        "best, left = 0, 0",
        "for right in 0..n-1:",
        "    while nums[right] - nums[left] > 1:",
        "        left += 1",
        "    if nums[right] - nums[left] == 1:",
        "        best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def find_lhs(nums):
    nums.sort()
    best = 0
    left = 0
    for right in range(len(nums)):
        while nums[right] - nums[left] > 1:
            left += 1
        if nums[right] - nums[left] == 1:
            best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Sort first",
          body:
            "After sorting, equal values sit side by side. Then any window `[left..right]` that spans at most two neighbouring values is a candidate, and we only need its spread `nums[right] - nums[left] ≤ 1`.\n\nSorted: `1, 2, 2, 2, 3, 3, 5, 7`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 2, 3, 3, 5, 7],
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 1: spread 2 - 1 = 1",
          body:
            "Extend the window to index 1. The spread is `2 - 1 = 1`, so the window `[1, 2]` uses two values that differ by exactly 1 - length 2 beats `best = 0`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 2, 3, 3, 5, 7],
              states: { 1: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              label: "nums[right] − nums[left]",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "right = 3: window [1,2,2,2] → best 4",
          body:
            "Push `right` to index 3: still the values 1 and 2, spread `2 - 1 = 1`, window length 4.\n\n`best` becomes 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 2, 3, 3, 5, 7],
              states: { 3: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "nums[right] − nums[left]",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "right = 4: spread 3 - 1 = 2 → too wide",
          body:
            "`nums[4] = 3`, `nums[left] = 1`: `3 - 1 = 2`. The window would contain 1, 2 and 3, so max - min would be 2 - the subsequence would not be harmonious.\n\n`left` has to move right until the spread is at most 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 2, 3, 3, 5, 7],
              states: { 4: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "calc",
              label: "nums[right] − nums[left]",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "spread 2 > 1 → shrink",
            },
          ],
        },
        {
          title: "Shrink: left = 1",
          body:
            "Drop the 1: `left` becomes 1. The spread is now `3 - 2 = 1`, and the window `[2,2,2,3]` has length 4 - the same as `best`, so nothing changes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 2, 3, 3, 5, 7],
              states: { 0: "out", 4: "active" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              label: "nums[right] − nums[left]",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "active" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "right = 5 → best 5",
          body:
            "The next 3 extends the window to `[2,2,2,3,3]`: spread `3 - 2 = 1`, length 5.\n\n`best` becomes 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 2, 3, 3, 5, 7],
              states: { 0: "out", 5: "active" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 5, tone: "mint" }],
              window: { from: 1, to: 5 },
            },
            {
              kind: "calc",
              label: "nums[right] − nums[left]",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "right = 6: 5 - 2 = 3 → left jumps to 6",
          body:
            "`5 - 2 = 3`, so the while loop runs five times: `left` walks 1 → 6, shedding every value below 4. Afterwards `5 - 5 = 0` - a single value, not harmonious.\n\nThis is fine: `left` only ever moves forward, so all the shrinking across the whole run is at most `n` steps.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 2, 3, 3, 5, 7],
              states: { 6: "active", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out" },
              pointers: [{ name: "left", index: 6 }, { name: "right", index: 6, tone: "mint" }],
              window: { from: 6, to: 6 },
            },
            {
              kind: "calc",
              label: "before shrinking",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "left must reach 6",
            },
            {
              kind: "calc",
              label: "after shrinking",
              left: "5",
              op: "−",
              right: "5",
              result: "0",
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "`right = 7`: `7 - 5 = 2`, `left` moves to 7, spread 0 - no update. The loop ends and `best` stays 5.\n\nSorting dominates the cost: O(n log n).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 2, 3, 3, 5, 7],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 0: "muted", 6: "muted", 7: "muted" },
              window: { from: 1, to: 5 },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "counter-neighbours",
      name: "Counter of neighbours",
      tagline:
        "Count every value once, then each v needs a single lookup: count[v] + count[v + 1].",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = Counter(nums)",
        "best = 0",
        "for v in count:",
        "    if v + 1 in count:",
        "        best = max(best, count[v] + count[v + 1])",
        "return best",
      ],
      code: `from collections import Counter

def find_lhs(nums):
    count = Counter(nums)
    best = 0
    for v in count:
        if v + 1 in count:
            best = max(best, count[v] + count[v + 1])
    return best`,
      steps: [
        {
          title: "Count every value once",
          body:
            "Two values can only form a harmonious pair if they are neighbours: `v` and `v + 1`. Instead of rescanning the array, count each value a single time - then the size of a pair is just two dictionary lookups.\n\n`Counter(nums)` does the whole counting pass in one line.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 2, 2, 5, 2, 3, 7],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "empty - about to be filled" },
          ],
        },
        {
          title: "The frequency table",
          body:
            "One pass gives `1 → 1`, `3 → 2`, `2 → 3`, `5 → 1`, `7 → 1`. Iterating the dict yields keys in insertion order, so we will visit `1, 3, 2, 5, 7`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "2" },
                { key: "2", value: "3" },
                { key: "5", value: "1" },
                { key: "7", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "v = 1: is 2 a key?",
          body:
            "`v = 1`, look up `v + 1 = 2`: it is present with count 3. This is the only lookup needed - no array scan.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "3", value: "2" },
                { key: "2", value: "3", state: "found" },
                { key: "5", value: "1" },
                { key: "7", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "1" },
                { name: "v + 1", value: "2" },
                { name: "in count?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1 + 3 = 4 → best = 4",
          body:
            "Add the two frequencies: `1 + 3 = 4`. That is the length of the subsequence using all 1s and 2s, so `best` becomes 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "count[1]",
              op: "+",
              right: "count[2]",
              result: "4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "v = 3: is 4 a key?",
          body:
            "`v = 3`, look up 4: missing. Skip - there is no harmonious pair starting at 3.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "2", state: "active" },
                { key: "2", value: "3" },
                { key: "5", value: "1" },
                { key: "7", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "3" },
                { name: "v + 1", value: "4" },
                { name: "in count?", value: "no → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "v = 2: is 3 a key?",
          body:
            "`v = 2`, look up 3: present with count 2. (Note the pair `{2, 3}` is only examined from its smaller value, so nothing is double-counted.)",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "2", state: "found" },
                { key: "2", value: "3", state: "active" },
                { key: "5", value: "1" },
                { key: "7", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "2" },
                { name: "v + 1", value: "3" },
                { name: "in count?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 + 2 = 5 → best = 5",
          body:
            "`count[2] + count[3] = 3 + 2 = 5`, beating 4. `best` becomes 5 - the subsequence `[2,2,2,3,3]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "count[2]",
              op: "+",
              right: "count[3]",
              result: "5",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "The remaining keys 5 and 7 have no neighbour in the counter, so `best` stays 5. Return it.\n\nOne counting pass plus one lookup per distinct value: O(n) time.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why O(n)",
            text: "Counter is a single pass; the loop over its keys runs at most n times with O(1) dict work each. Duplicates are counted once, not re-scanned.",
          },
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "3" },
                { key: "3", value: "2" },
                { key: "5", value: "1", state: "muted" },
                { key: "7", value: "1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
