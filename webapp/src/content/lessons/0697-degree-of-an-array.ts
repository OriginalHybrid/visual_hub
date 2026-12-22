import type { Lesson } from "../../lib/types";

export const degreeOfAnArray: Lesson = {
  question: 697,
  statement:
    "Given a non-empty array of non-negative integers `nums`, the degree of the array is the maximum frequency of any one of its elements. Return the length of the shortest contiguous subarray of `nums` that has the same degree as `nums`.",
  example: {
    input: "nums = [1, 2, 2, 3, 1, 4, 2]",
    output: "6",
    explanation:
      "The degree is 3 because 2 appears three times. The shortest subarray with degree 3 is [2, 2, 3, 1, 4, 2] (indices 1-6), length 6.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "every-subarray",
      name: "Every subarray",
      tagline: "Try all i..j windows, count each one, and keep the shortest whose degree matches.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "degree = max(Counter(nums).values())",
        "best = len(nums)",
        "for i in range(len(nums)):",
        "    for j in range(i, len(nums)):",
        "        window = Counter(nums[i:j + 1])",
        "        if max(window.values()) == degree:",
        "            best = min(best, j - i + 1)",
        "return best",
      ],
      code: `from collections import Counter

def find_shortest_sub_array(nums):
    degree = max(Counter(nums).values())
    best = len(nums)
    for i in range(len(nums)):
        for j in range(i, len(nums)):
            window = Counter(nums[i:j + 1])
            if max(window.values()) == degree:
                best = min(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Degree of the whole array",
          body:
            "The degree is the highest frequency in `nums`. Count every value: 1 appears twice, 2 appears three times, 3 and 4 once each.\n\nThe maximum is 3, so any subarray we accept must also reach 3. Start with `best = 7` - the whole array is always a valid fallback.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 3, 1, 4, 2] },
            {
              kind: "hash",
              label: "Counter(nums)",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "degree", value: "3", state: "found" },
                { name: "best", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Window [0..5]: count it",
          body:
            "Fix `i = 0` and grow `j`. A window ending before index 6 holds at most two 2s, so its degree is at most 2 - the first interesting window is `j = 5`: `[1, 2, 2, 3, 1, 4]`.\n\nCount it: 1 → 2, 2 → 2, 3 → 1, 4 → 1. This window's degree is 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              window: { from: 0, to: 5 },
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "Counter(nums[0:6])",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "max(window)", value: "2" }] },
          ],
        },
        {
          title: "2 ≠ 3 → skip",
          body:
            "The window's degree is 2, the array's degree is 3. They differ, so this window is not a candidate and `best` stays 7.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              window: { from: 0, to: 5 },
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "degree", value: "3" },
                { name: "window degree", value: "2" },
                { name: "2 == 3", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Window [0..6]: count it",
          body:
            "`j` moves one step right, so the window is the entire array. The last 2 joins the counts: 2 goes from 2 to 3.\n\nNow the window's degree is 3 - it finally matches the array.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              window: { from: 0, to: 6 },
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "Counter(nums[0:7])",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "max(window)", value: "3", state: "found" }] },
          ],
        },
        {
          title: "3 == 3 → length 7",
          body:
            "The degrees match. Compute the window's length: `j - i + 1 = 6 - 0 + 1 = 7`.\n\nThis is the first candidate, so it sets the baseline.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              window: { from: 0, to: 6 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "length",
              left: "6 − 0",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "degree 3 == 3 → candidate",
            },
          ],
        },
        {
          title: "best = min(7, 7) = 7",
          body: "The first matching window just confirms the fallback: `best` stays 7. From here on, only something strictly shorter can improve it.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "7" },
                { name: "best", value: "min(7, 7) = 7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Window [1..6]: count it",
          body:
            "`i` advances to 1. Windows starting at 1 and ending before 6 hold at most two 2s, so the next possible match is `j = 6`: `[2, 2, 3, 1, 4, 2]`.\n\nCounts: 2 → 3, 3 → 1, 1 → 1, 4 → 1. Degree 3 again.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              window: { from: 1, to: 6 },
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "Counter(nums[1:7])",
              entries: [
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "1" },
                { key: "1", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "max(window)", value: "3", state: "found" }] },
          ],
        },
        {
          title: "3 == 3 → length 6",
          body: "Degree matches again. Compute the length: `6 - 1 + 1 = 6` - already shorter than the previous candidate.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              window: { from: 1, to: 6 },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "length",
              left: "6 − 1",
              op: "+",
              right: "1",
              result: "6",
              verdict: "match",
              verdictText: "degree 3 == 3 → candidate",
            },
          ],
        },
        {
          title: "best = min(7, 6) = 6",
          body: "A shorter valid window, so `best` drops from 7 to 6.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "previous best", value: "7", state: "muted" },
                { name: "best", value: "min(7, 6) = 6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "No shorter window can match",
          body:
            "A window with degree 3 must contain all three 2s, and they sit at indices 1, 2 and 6 - that span alone is 6 cells. Every other window is either shorter without three 2s, or longer.\n\nSo the shortest length is 6.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              window: { from: 1, to: 6 },
              states: { 0: "out", 1: "found", 2: "found", 3: "visited", 4: "visited", 5: "visited", 6: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "indices 1-6 · [2, 2, 3, 1, 4, 2]" },
          ],
        },
      ],
    },
    {
      id: "count-per-value",
      name: "Count per value",
      tagline: "Only values whose count equals the degree matter - find their first and last index with list methods.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "degree = max(nums.count(x) for x in set(nums))",
        "best = len(nums)",
        "for x in set(nums):",
        "    if nums.count(x) == degree:",
        "        first = nums.index(x)",
        "        last = len(nums) - 1 - nums[::-1].index(x)",
        "        best = min(best, last - first + 1)",
        "return best",
      ],
      code: `def find_shortest_sub_array(nums):
    degree = max(nums.count(x) for x in set(nums))
    best = len(nums)
    for x in set(nums):
        if nums.count(x) == degree:
            first = nums.index(x)
            last = len(nums) - 1 - nums[::-1].index(x)
            best = min(best, last - first + 1)
    return best`,
      steps: [
        {
          title: "Degree = 3, best = 7",
          body:
            "Instead of counting every window, note this: a shortest subarray with the full degree must start at some value's first occurrence and end at its last. So examine each distinct value once.\n\n`set(nums)` is {1, 2, 3, 4}; counting each gives 2, 3, 1, 1 → the degree is 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 3, 1, 4, 2] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "degree", value: "3", state: "found" },
                { name: "best", value: "7" },
              ],
            },
          ],
        },
        {
          title: "x = 1: nums.count(1) = 2",
          body: "Take the first distinct value and count it: two 1s, at indices 0 and 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              states: { 0: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "x", value: "1" }, { name: "nums.count(x)", value: "2" }] },
          ],
        },
        {
          title: "2 ≠ 3 → skip x = 1",
          body: "Its count is not the degree, so no subarray needs to cover all occurrences of 1. Nothing is computed for it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "degree", value: "3" },
                { name: "count", value: "2" },
                { name: "2 == 3", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 2: nums.count(2) = 3",
          body: "Three 2s - this is the value that defines the degree.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              states: { 1: "visited", 2: "visited", 6: "visited" },
            },
            { kind: "vars", items: [{ name: "x", value: "2" }, { name: "nums.count(x)", value: "3", state: "found" }] },
          ],
        },
        {
          title: "3 == 3 → enter the branch",
          body: "The count equals the degree, so this value is a candidate. Now the expensive part begins: find where it starts and where it ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "degree", value: "3" },
                { name: "count", value: "3" },
                { name: "3 == 3", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "first = nums.index(2) = 1",
          body: "`index` scans from the left and stops at the first 2 - index 1. The 1 at index 0 is skipped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "index", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "first", value: "1", state: "found" }] },
          ],
        },
        {
          title: "last = 6 − 0 = 6",
          body:
            "There is no `last_index` method, so flip it: `nums[::-1]` is `[2, 4, 1, 3, 2, 2, 1]`, and `index(2)` there is 0.\n\nConvert back to an original index: `7 - 1 - 0 = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums[::-1]",
              values: [2, 4, 1, 3, 2, 2, 1],
              indexLabels: [6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found" },
              pointers: [{ name: "index", index: 0, tone: "mint" }],
              caption: "small labels show the original index",
            },
            {
              kind: "calc",
              label: "last = len - 1 - reversed_index",
              left: "7 − 1",
              op: "−",
              right: "0",
              result: "6",
            },
          ],
        },
        {
          title: "span = 6 − 1 + 1 = 6",
          body: "The subarray from the first 2 to the last 2 is exactly the shortest one that contains all three copies. Its length is `last - first + 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              window: { from: 1, to: 6 },
              states: { 0: "out", 1: "found", 2: "found", 3: "visited", 4: "visited", 5: "visited", 6: "found" },
            },
            { kind: "calc", label: "span", left: "6 − 1", op: "+", right: "1", result: "6" },
          ],
        },
        {
          title: "best = min(7, 6) = 6",
          body: "The new span is shorter, so `best` becomes 6.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "span", value: "6" },
                { name: "best", value: "min(7, 6) = 6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 3, 4: counts 1 ≠ 3",
          body: "The remaining values appear once each - they cannot beat a degree-3 span. The loop ends with `best = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "muted" },
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body: "The answer is the smallest span among the values that reach the degree - here only 2 qualified.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "shortest degree-3 subarray" }],
        },
      ],
    },
    {
      id: "one-pass-maps",
      name: "One pass, three maps",
      tagline: "Record count, first and last index in a single sweep, then take the smallest span among degree holders.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count, first, last = {}, {}, {}",
        "for i, x in enumerate(nums):",
        "    count[x] = count.get(x, 0) + 1",
        "    if x not in first:",
        "        first[x] = i",
        "    last[x] = i",
        "degree = max(count.values())",
        "best = len(nums)",
        "for x, c in count.items():",
        "    if c == degree:",
        "        best = min(best, last[x] - first[x] + 1)",
        "return best",
      ],
      code: `def find_shortest_sub_array(nums):
    count, first, last = {}, {}, {}
    for i, x in enumerate(nums):
        count[x] = count.get(x, 0) + 1
        if x not in first:
            first[x] = i
        last[x] = i
    degree = max(count.values())
    best = len(nums)
    for x, c in count.items():
        if c == degree:
            best = min(best, last[x] - first[x] + 1)
    return best`,
      steps: [
        {
          title: "i = 0, x = 1: count it",
          body:
            "One sweep collects everything at once: how often each value appears, where it started, where it ended. `count.get(x, 0)` reads the old count (0 for a new value) and adds 1.\n\nAt `i = 0`: `count[1] = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "1 is new → first[1] = 0",
          body: "`1 not in first` is true, so this is the first time we see 1: store its index. The same pass also sets `last[1] = 0` - right now first and last coincide.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "first", entries: [{ key: "1", value: "0", state: "new" }] },
            { kind: "hash", label: "last", entries: [{ key: "1", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "1 not in first", value: "True", state: "found" }] },
          ],
        },
        {
          title: "i = 1, x = 2: count it",
          body: "A new value: `count[2] = 0 + 1 = 1`. The first and last maps get `first[2] = last[2] = 1` by the same two rules as for 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "hash", label: "first · last", entries: [{ key: "2", value: "first 1 · last 1", state: "new" }] },
          ],
        },
        {
          title: "i = 2, x = 2 again: count 1 → 2",
          body: "The second 2: read the old count with `count.get(2, 0)` and add one. `1 + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "count.get(2, 0) + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1" }, { key: "2", value: "2", state: "active" }] },
          ],
        },
        {
          title: "first[2] stays 1",
          body: "`2 not in first` is false now - we have seen 2 before - so the first occurrence is not overwritten. This is exactly why `first` keeps the earliest index.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "first", entries: [{ key: "1", value: "0" }, { key: "2", value: "1", state: "found" }] },
            { kind: "vars", items: [{ name: "2 not in first", value: "False", state: "muted" }, { name: "first[2]", value: "1 (unchanged)" }] },
          ],
        },
        {
          title: "last[2] = 2",
          body: "`last` is overwritten unconditionally, so it always holds the most recent index - after this step, 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "last", entries: [{ key: "1", value: "0" }, { key: "2", value: "2", state: "active" }] },
            { kind: "vars", items: [{ name: "old last[2]", value: "1", state: "muted" }, { name: "new last[2]", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 6: the final 2",
          body: "The last 2 pushes the count to 3: `2 + 1 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3, 1, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", label: "count.get(2, 0) + 1", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "last[2] = 6",
          body: "Now `last[2]` jumps to 6 while `first[2]` is still 1 - the span of 2 is already 6 wide.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "last", entries: [{ key: "1", value: "4" }, { key: "2", value: "6", state: "active" }, { key: "3", value: "3" }, { key: "4", value: "5" }] },
            { kind: "hash", label: "first", entries: [{ key: "1", value: "0" }, { key: "2", value: "1", state: "found" }, { key: "3", value: "3" }, { key: "4", value: "5" }] },
          ],
        },
        {
          title: "degree = max(count) = 3",
          body: "The scan is done. The counts are 2, 3, 1, 1 - the maximum, 3, is the degree.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "degree", value: "max(2, 3, 1, 1) = 3", state: "found" }] },
          ],
        },
        {
          title: "x = 2: c = 3 == degree",
          body: "Only values with `c == degree` can produce the shortest subarray. For 2 that is `3 == 3` → true; 1, 3 and 4 are skipped with counts 2, 1, 1.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2", state: "muted" },
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "c == degree", value: "3 == 3 → True", state: "found" }] },
          ],
        },
        {
          title: "span = 6 − 1 + 1 = 6 → best = 6",
          body: "Compute the span first, then take the minimum: `last[2] - first[2] + 1 = 6 - 1 + 1 = 6`, so `best = min(7, 6) = 6`.\n\nEvery value was touched a constant number of times - one pass to collect, one pass over the distinct values.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "span", left: "6 − 1", op: "+", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "best (before)", value: "7", state: "muted" },
                { name: "best", value: "min(7, 6) = 6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body: "The single sweep recorded everything needed; the second sweep over the map picks the shortest span. Overall O(n) time and O(n) space.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
