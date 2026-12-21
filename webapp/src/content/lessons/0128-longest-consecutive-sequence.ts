import type { Lesson } from "../../lib/types";

export const longestConsecutiveSequence: Lesson = {
  question: 128,
  statement:
    "Given an unsorted array of integers `nums`, return the length of the longest run of consecutive values. The elements do not need to sit next to each other in the array - only their values must be consecutive integers, and each element is used at most once.",
  example: {
    input: "nums = [100, 4, 200, 1, 3, 2]",
    output: "4",
    explanation: "The longest consecutive sequence is [1, 2, 3, 4] - length 4.",
  },
  tags: ["Array", "Hash Table", "Union Find"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every number, keep asking for the next one until the list says no.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for x in nums:",
        "    length = 1",
        "    while x + length in nums:      # each check scans the list",
        "        length += 1",
        "    best = max(best, length)",
        "return best",
      ],
      code: `def longest_consecutive(nums):
    best = 0
    for x in nums:
        length = 1
        while x + length in nums:
            length += 1
        best = max(best, length)
    return best`,
      steps: [
        {
          title: "Try every number as a run start",
          body:
            "The most literal idea: a run starting at `x` is as long as `x + 1`, `x + 2`, ... keep appearing in `nums`. No sorting, no set - just the raw list.\n\nStart with `best = 0` and take the first value, `x = 100`. Its run begins at length 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "length", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Look for 101: scan the list",
          body:
            "Compute the next value first: `x + length = 100 + 1 = 101`.\n\nThen `101 in nums` compares 101 with every cell - six comparisons - and finds nothing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "100", op: "+", right: "1", result: "101" },
            { kind: "vars", items: [{ name: "101 in nums?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "No successor → run stops at 1",
          body:
            "The while test is False, so the run of 100 ends at length 1 and `best = max(0, 1) = 1`.\n\n4 (5 is missing) and 200 (201 is missing) behave the same, so `best` stays 1. The first interesting start is `x = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "length", value: "1" },
              ],
            },
          ],
        },
        {
          title: "2 is in nums → length 2",
          body:
            "`x = 1`: compute `1 + 1 = 2`. This time 2 exists - at index 5, far from 1. Consecutive in value, not in position.\n\nSo the run grows: `length` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 3: "active", 5: "compare" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "length", value: "2", state: "active" }] },
          ],
        },
        {
          title: "3 is in nums → length 3",
          body:
            "Probe again with the new length: `1 + 2 = 3`. 3 sits at index 4, so `length` becomes 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 3: "active", 4: "compare", 5: "visited" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "length", value: "3", state: "active" }] },
          ],
        },
        {
          title: "4 is in nums → length 4",
          body:
            "`1 + 3 = 4`, and 4 is at index 1. `length` becomes 4 - the run is `[1, 2, 3, 4]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 1: "compare", 3: "active", 4: "visited", 5: "visited" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "length", value: "4", state: "active" }] },
          ],
        },
        {
          title: "5 is missing → stop",
          body:
            "One more probe: `1 + 4 = 5`. 5 is nowhere in the list, so the while loop ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 1: "visited", 3: "active", 4: "visited", 5: "visited" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "5 in nums?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "best = max(1, 4) = 4",
          body:
            "The run from 1 has length 4, so `best` becomes 4.\n\nThe other starts only re-walk the same run: from 3 we get `[3, 4]` (length 2), from 2 `[2, 3, 4]` (length 3). None beats 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 1: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every element walks its whole run and every probe scans the list: O(n³) in the worst case, with O(1) extra space.\n\nCorrect, but far too slow - the next approaches attack the lookup cost.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "[1, 2, 3, 4]" }],
        },
      ],
    },
    {
      id: "sort-scan",
      name: "Sort + scan",
      tagline: "Sort the distinct values, then walk once counting the adjacent run.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if nums is empty: return 0",
        "values = sorted(set(nums))",
        "best = streak = 1",
        "for i in 1..len(values)-1:",
        "    if values[i] == values[i - 1] + 1:",
        "        streak += 1",
        "    else:",
        "        streak = 1",
        "    best = max(best, streak)",
        "return best",
      ],
      code: `def longest_consecutive(nums):
    if not nums:
        return 0
    values = sorted(set(nums))
    best = streak = 1
    for i in range(1, len(values)):
        if values[i] == values[i - 1] + 1:
            streak += 1
        else:
            streak = 1
        best = max(best, streak)
    return best`,
      steps: [
        {
          title: "Dedupe, then sort",
          body:
            "After sorting, a consecutive run is a contiguous block - the scattered values become neighbours. `set` first drops duplicates so an equal neighbour can never fake a gap.\n\n`values = [1, 2, 3, 4, 100, 200]`, and a single element is already a streak of 1: `best = streak = 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [1, 2, 3, 4, 100, 200],
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "streak", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 + 1 = 2 → extend",
          body:
            "The only test is `values[i] == values[i - 1] + 1`. Compute the expected successor: `1 + 1 = 2`, and `values[1]` is exactly 2.\n\nSo the streak continues: `streak = 2`, `best = max(1, 2) = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [1, 2, 3, 4, 100, 200],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "values[1] = 2 → consecutive",
            },
            {
              kind: "vars",
              items: [
                { name: "streak", value: "2", state: "active" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2 + 1 = 3 → extend",
          body:
            "`2 + 1 = 3` equals `values[2]`. `streak` becomes 3 and `best` follows to 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [1, 2, 3, 4, 100, 200],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i-1", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "values[2] = 3 → consecutive",
            },
            {
              kind: "vars",
              items: [
                { name: "streak", value: "3", state: "active" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "3 + 1 = 4 → extend",
          body:
            "`3 + 1 = 4` equals `values[3]`. `streak = 4`, `best = 4` - the block `[1, 2, 3, 4]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [1, 2, 3, 4, 100, 200],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "i-1", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "values[3] = 4 → consecutive",
            },
            {
              kind: "vars",
              items: [
                { name: "streak", value: "4", state: "active" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "4 + 1 = 5 ≠ 100 → reset",
          body:
            "Compute the expected successor: `4 + 1 = 5`. But `values[4]` is 100 - the block is broken.\n\n`streak` restarts at 1; `best` keeps 4.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [1, 2, 3, 4, 100, 200],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i-1", index: 3 },
                { name: "i", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdict: "too-small",
              verdictText: "5 < 100 → gap",
            },
            {
              kind: "vars",
              items: [
                { name: "streak", value: "1", state: "active" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "100 + 1 = 101 ≠ 200 → reset",
          body:
            "`100 + 1 = 101`, not 200. Another gap, another reset - `streak = 1`, `best` stays 4.\n\nThe loop ends here: 200 was the last value, so 4 is final.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [1, 2, 3, 4, 100, 200],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [
                { name: "i-1", index: 4 },
                { name: "i", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "100",
              op: "+",
              right: "1",
              result: "101",
              verdict: "too-small",
              verdictText: "101 < 200 → gap",
            },
            {
              kind: "vars",
              items: [
                { name: "streak", value: "1", state: "active" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Sorting costs O(n log n) and the scan is O(n), so the whole approach is O(n log n) - much better than brute force, but not yet linear.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [1, 2, 3, 4, 100, 200],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "hash-set-starts",
      name: "Hash set from starts",
      tagline: "A set gives O(1) lookups; only count a run when its first element has no predecessor.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "num_set = set(nums)",
        "best = 0",
        "for x in num_set:",
        "    if x - 1 in num_set:        # x is not a run start",
        "        continue",
        "    length = 1",
        "    while x + length in num_set:",
        "        length += 1",
        "    best = max(best, length)",
        "return best",
      ],
      code: `def longest_consecutive(nums):
    num_set = set(nums)
    best = 0
    for x in num_set:
        if x - 1 in num_set:
            continue
        length = 1
        while x + length in num_set:
            length += 1
        best = max(best, length)
    return best`,
      steps: [
        {
          title: "Build the set once",
          body:
            "`in nums` was the bottleneck: every check scanned the list. A set answers membership in O(1) average time - and membership is all we need, order is irrelevant.\n\n`num_set = {1, 2, 3, 4, 100, 200}`. `best` starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
            },
            {
              kind: "hash",
              label: "num_set",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "100", value: "✓" },
                { key: "200", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "x = 1: is 0 in the set?",
          body:
            "Before counting anything from `x`, check whether a predecessor exists. Compute it first: `x - 1 = 1 - 1 = 0`.\n\nThen look 0 up: it is not in the set - so 1 is the start of its run.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "0 in set?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Start of run → 1 + 1 = 2",
          body:
            "No predecessor, so this is the only place the run gets counted: `length = 1`. Probe the successor: `1 + 1 = 2` - present, so `length` becomes 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 3: "active", 5: "compare" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "num_set",
              entries: [
                { key: "1", value: "✓", state: "active" },
                { key: "2", value: "✓", state: "found" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "100", value: "✓" },
                { key: "200", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "length", value: "2", state: "active" }] },
          ],
        },
        {
          title: "1 + 2 = 3 → length 3",
          body: "Next probe: `1 + 2 = 3`. 3 is in the set, so `length` becomes 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 3: "active", 4: "compare", 5: "visited" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "num_set",
              entries: [
                { key: "3", value: "✓", state: "found" },
                { key: "4", value: "✓" },
                { key: "100", value: "✓" },
                { key: "200", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "length", value: "3", state: "active" }] },
          ],
        },
        {
          title: "1 + 3 = 4 → length 4",
          body: "`1 + 3 = 4` is present too. `length` becomes 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 1: "compare", 3: "active", 4: "visited", 5: "visited" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "hash",
              label: "num_set",
              entries: [
                { key: "4", value: "✓", state: "found" },
                { key: "100", value: "✓" },
                { key: "200", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "length", value: "4", state: "active" }] },
          ],
        },
        {
          title: "1 + 4 = 5 is missing → best = 4",
          body:
            "`1 + 4 = 5` is not in the set, so the while loop stops. The run is `[1, 2, 3, 4]` and `best = max(0, 4) = 4`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 1: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "x = 2: 2 − 1 = 1 is in the set → skip",
          body:
            "Next `x = 2`. Compute `2 - 1 = 1`; 1 is in the set, so 2 sits in the middle of a run - `continue` without counting.\n\nThe same skip happens for 3 and 4. Each element is counted at most once, which is what makes this O(n).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 1: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "x", index: 5 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "hash",
              label: "num_set",
              entries: [{ key: "1", value: "✓", state: "found" }],
            },
            { kind: "vars", items: [{ name: "action", value: "continue", state: "muted" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "100 and 200 are isolated - none of 99, 101, 199, 201 is in the set - so their runs are length 1 and `best` stays 4.\n\nEach run is walked once and the set lookups are constant time: O(n) time, O(n) space - the expected interview answer.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "num_set (final)",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "100", value: "✓" },
                { key: "200", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "interval-merge",
      name: "Merge intervals in a map",
      tagline: "Each number joins its left and right runs; the map stores exact lengths only at the two ends.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "lengths = {}        # value -> length of the run containing it",
        "best = 0",
        "for x in nums:",
        "    if x in lengths: continue",
        "    left = lengths.get(x - 1, 0)",
        "    right = lengths.get(x + 1, 0)",
        "    run = left + 1 + right",
        "    lengths[x] = run",
        "    lengths[x - left] = run",
        "    lengths[x + right] = run",
        "    best = max(best, run)",
        "return best",
      ],
      code: `def longest_consecutive(nums):
    lengths = {}
    best = 0
    for x in nums:
        if x in lengths:
            continue
        left = lengths.get(x - 1, 0)
        right = lengths.get(x + 1, 0)
        run = left + 1 + right
        lengths[x] = run
        lengths[x - left] = run
        lengths[x + right] = run
        best = max(best, run)
    return best`,
      steps: [
        {
          title: "An empty map of run lengths",
          body:
            "Think of every run as an interval. The map stores the interval length only at its two ends - middle entries go stale and are never read.\n\nStart empty with `best = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "lengths", entries: [], emptyHint: "no runs yet" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "x = 100: no neighbours → run 1",
          body:
            "Look left and right: `lengths.get(99, 0) = 0` and `lengths.get(101, 0) = 0` - both missing, so the default 0 is returned.\n\n`run = 0 + 1 + 0 = 1`: store `lengths[100] = 1` and `best = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "lengths", entries: [{ key: "100", value: "1", state: "new" }] },
            {
              kind: "calc",
              label: "run = left + 1 + right",
              left: "0 + 1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "100" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 4 and 200: still isolated",
          body:
            "4 has no 3 or 5 in the map, and 200 has no 199 or 201 - each gets `run = 0 + 1 + 0 = 1`.\n\n`best` stays 1; the map now holds `{100: 1, 4: 1, 200: 1}`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "lengths",
              entries: [
                { key: "100", value: "1" },
                { key: "4", value: "1", state: "new" },
                { key: "200", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "0 + 1", op: "+", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4, 200" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 1: isolated too → run 1",
          body:
            "`lengths.get(0, 0) = 0` and `lengths.get(2, 0) = 0`, so `run = 1` and `lengths[1] = 1`.\n\nNothing merges yet - every number so far is its own interval.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "lengths",
              entries: [
                { key: "100", value: "1" },
                { key: "4", value: "1" },
                { key: "200", value: "1" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "0 + 1", op: "+", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 3 touches 4's interval",
          body:
            "Now something happens: `lengths.get(2, 0) = 0` on the left, but `lengths.get(4, 0) = 1` on the right - 4 is the right end of a run.\n\n`run = 0 + 1 + 1 = 2`: store `lengths[3] = 2` and refresh the far end `lengths[4] = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "lengths",
              entries: [
                { key: "100", value: "1" },
                { key: "4", value: "2", state: "found" },
                { key: "200", value: "1" },
                { key: "1", value: "1" },
                { key: "3", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "0 + 1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 2 joins both sides: run 4",
          body:
            "`lengths.get(1, 0) = 1` (left interval `[1]`) and `lengths.get(3, 0) = 2` (right interval `[3, 4]`).\n\n`run = 1 + 1 + 2 = 4`: store 4 at `lengths[2]`, `lengths[1]` and `lengths[4]`, and `best = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "lengths",
              entries: [
                { key: "100", value: "1" },
                { key: "4", value: "4", state: "found" },
                { key: "200", value: "1" },
                { key: "1", value: "4", state: "found" },
                { key: "3", value: "2", state: "muted" },
                { key: "2", value: "4", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "best = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 4 again → already in the map",
          body:
            "The input still contains 4, 1 and 2. But `4 in lengths` is True now, so the loop skips it - merging a value twice would corrupt the lengths.\n\nNo change to the map, no change to `best`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [100, 4, 200, 1, 3, 2],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "lengths",
              entries: [
                { key: "100", value: "1" },
                { key: "4", value: "4", state: "active" },
                { key: "200", value: "1" },
                { key: "1", value: "4" },
                { key: "3", value: "2", state: "muted" },
                { key: "2", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "4 in lengths", value: "True" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every number is inserted once and touches at most two map entries: O(n) time, O(n) space - the same bound as the set approach, with interval bookkeeping instead of run-start scanning.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
