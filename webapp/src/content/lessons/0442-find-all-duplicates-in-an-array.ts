import type { Lesson } from "../../lib/types";

export const findAllDuplicatesInArray: Lesson = {
  question: 442,
  statement:
    "Given an integer array `nums` of length n where every value lies in `1..n` and appears either once or twice, return all values that appear twice. Try to reach O(n) time and O(1) extra space.",
  example: {
    input: "nums = [4, 3, 2, 7, 8, 2, 3, 1]",
    output: "[2, 3]",
    explanation: "2 and 3 each occur twice; every other value occurs once.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "count-occurrences",
      name: "Count occurrences",
      tagline: "Tally every value in a dictionary, then keep the entries whose count is 2.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "for x in nums:",
        "    counts[x] = counts.get(x, 0) + 1",
        "result = []",
        "for x, c in counts.items():",
        "    if c == 2:",
        "        result.append(x)",
        "return result",
      ],
      code: `def find_duplicates(nums):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    result = []
    for x, c in counts.items():
        if c == 2:
            result.append(x)
    return result`,
      steps: [
        {
          title: "First pass: count every value",
          body:
            "The most literal idea: keep a dictionary `counts` and add 1 for every value you meet. Then read off the values whose count reached 2.\n\nStart with an empty map, an empty result, and `nums = [4, 3, 2, 7, 8, 2, 3, 1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "no counts yet" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "4, 3, 2 → one each",
          body:
            "`counts.get(x, 0)` returns 0 for a value that is not in the map, then we add 1. The first three values are all new, so each row becomes 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "count = get(x, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "7, 8 → one each",
          body: "Same story for 7 and 8 - neither has been seen before, so both counts start at 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1" },
                { key: "3", value: "1" },
                { key: "2", value: "1" },
                { key: "7", value: "1", state: "new" },
                { key: "8", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "count = get(x, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "2 again → count becomes 2",
          body:
            "Index 5 holds 2, which already has count 1. Now `1 + 1 = 2`: the first duplicate is detected purely by counting.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 2: "found", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1" },
                { key: "3", value: "1" },
                { key: "2", value: "2", state: "found" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "count = get(x, 0) + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "seen twice",
            },
          ],
        },
        {
          title: "3 again → count becomes 2",
          body: "Index 6 holds 3, also seen once: `1 + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 1: "found", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1" },
                { key: "3", value: "2", state: "found" },
                { key: "2", value: "2" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "count = get(x, 0) + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "seen twice",
            },
          ],
        },
        {
          title: "1 → count 1",
          body: "The last value is new, so it gets count 1. The counting pass is finished.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 7: "visited" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1" },
                { key: "3", value: "2" },
                { key: "2", value: "2" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "count = get(x, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Collect counts equal to 2",
          body:
            "Walk the map: 2 and 3 have count 2, every other entry has count 1. Each match is appended to `result`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1", state: "muted" },
                { key: "3", value: "2", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "7", value: "1", state: "muted" },
                { key: "8", value: "1", state: "muted" },
                { key: "1", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", label: "count(2) == 2", left: "2", op: "==", right: "2", result: "True", verdict: "match" },
            { kind: "calc", label: "count(3) == 2", left: "2", op: "==", right: "2", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "result", value: "[2, 3]", state: "found" }] },
          ],
        },
        {
          title: "Return [2, 3]",
          body:
            "The answer. It costs O(n) time but O(n) extra memory for the map - the next approaches trade that memory away.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 1: "found", 2: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sort-neighbours",
      name: "Sort + neighbours",
      tagline: "Sort once: every duplicated value lands right next to its twin, so one scan finds them all.",
      time: "O(n log n)",
      space: "O(1) extra (sorts in place)",
      pseudocode: [
        "nums.sort()",
        "result = []",
        "for i in range(1, len(nums)):",
        "    if nums[i] == nums[i - 1]:",
        "        result.append(nums[i])",
        "return result",
      ],
      code: `def find_duplicates(nums):
    nums.sort()
    result = []
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            result.append(nums[i])
    return result`,
      steps: [
        {
          title: "Sort: equal values become neighbours",
          body:
            "After sorting, a duplicated value appears twice in a row. So one pass comparing each cell with its predecessor finds every duplicate.\n\nSorted: `[1, 2, 2, 3, 3, 4, 7, 8]`. Because each value occurs at most twice, one match per value is guaranteed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "sorted nums", values: [1, 2, 2, 3, 3, 4, 7, 8] },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "i = 1: 2 == 1?",
          body: "Compare `nums[1] = 2` with `nums[0] = 1`: not equal, so this is not a duplicate.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "i = 2: 2 == 2?",
          body: "Now `nums[2] = 2` equals `nums[1] = 2` - the first duplicate pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "equal → append",
            },
          ],
        },
        {
          title: "Append 2",
          body: "The condition fired, so add the value to `result`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[2]", state: "found" }] },
          ],
        },
        {
          title: "i = 3: 3 == 2?",
          body: "`nums[3] = 3` differs from `nums[2] = 2` - no append.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 4: 3 == 3?",
          body: "The second duplicate pair: `nums[4] = 3` equals `nums[3] = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 3: "visited", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "equal → append",
            },
          ],
        },
        {
          title: "Append 3",
          body: "`result` becomes `[2, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[2, 3]", state: "found" }] },
          ],
        },
        {
          title: "Return [2, 3]",
          body:
            "The remaining comparisons `4 == 3`, `7 == 4` and `8 == 7` are all false, so the scan ends with `[2, 3]`.\n\nSorting dominated the cost: O(n log n). The duplicate check itself was one linear pass.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 2: "found", 3: "found", 5: "muted", 6: "muted", 7: "muted" },
            },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "negate-in-place",
      name: "In-place negation",
      tagline: "Use the values as indexes: flip the sign of the cell you land on. A cell that is already negative means its value repeated.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for x in nums:",
        "    idx = abs(x) - 1",
        "    if nums[idx] < 0:",
        "        result.append(abs(x))",
        "    else:",
        "        nums[idx] = -nums[idx]",
        "return result",
      ],
      code: `def find_duplicates(nums):
    result = []
    for x in nums:
        idx = abs(x) - 1
        if nums[idx] < 0:
            result.append(abs(x))
        else:
            nums[idx] = -nums[idx]
    return result`,
      steps: [
        {
          title: "A negative value is a visited flag",
          body:
            "Every value `v` is between 1 and n, so it can point at index `v - 1`. If we make the value at that index negative, the sign itself becomes a seen-flag - no extra memory needed.\n\nIf the flag is already negative when we arrive, `v` must have been seen before: it is a duplicate.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 0: "active" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "x = 4 and x = 3 → mark 3 and 2",
          body:
            "First read is `x = 4`: `idx = 4 - 1 = 3`, and `nums[3] = 7` is positive, so flip it to −7. Next `x = 3`: `idx = 2`, and `nums[2] = 2` is positive, so flip it to −2.\n\nThe magnitude stored in a cell never matters - only its sign.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, -2, -7, 8, 2, 3, 1],
              states: { 1: "active", 2: "visited", 3: "visited" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "idx for 4", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", label: "idx for 3", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "x = −2 → abs gives 2 → mark 1",
          body:
            "Position 2 now holds −2, flipped when we processed 3. The loop reads the list as it is now, so `x = -2`; `abs(x)` recovers the original value 2.\n\n`idx = 2 - 1 = 1`, and `nums[1] = 3` is positive → flip to −3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -3, -2, -7, 8, 2, 3, 1],
              states: { 1: "visited", 2: "active" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "idx = abs(x) − 1", left: "|−2|", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "already seen?", left: "3", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "x = −7 → abs gives 7 → mark 6",
          body:
            "Same pattern: position 3 holds −7 (flipped by 4), so `abs(-7) = 7` and `idx = 6`. `nums[6] = 3` is positive → flip to −3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -3, -2, -7, 8, 2, -3, 1],
              states: { 3: "active", 6: "visited" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", label: "idx = abs(x) − 1", left: "|−7|", op: "−", right: "1", result: "6" },
            { kind: "calc", label: "already seen?", left: "3", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "x = 8 → mark 7",
          body: "`idx = 8 - 1 = 7`, and `nums[7] = 1` is positive → flip to −1. Five values have now left a mark.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -3, -2, -7, 8, 2, -3, -1],
              states: { 4: "active", 7: "visited" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", label: "idx = x − 1", left: "8", op: "−", right: "1", result: "7" },
            { kind: "calc", label: "already seen?", left: "1", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "x = 2 → index 1 is already negative",
          body:
            "`idx = 2 - 1 = 1`. This time `nums[1] = -3` is negative - the flag says some earlier value already pointed at index 1, and that value could only be 2.\n\nCheck the sign before collecting anything: `-3 < 0` is true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -3, -2, -7, 8, 2, -3, -1],
              states: { 1: "compare", 5: "active" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
              pointers: [{ name: "x", index: 5 }],
            },
            { kind: "calc", label: "idx = x − 1", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "already seen?", left: "−3", op: "<", right: "0", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Collect 2",
          body: "The flag was negative, so append `abs(x) = 2` to `result`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -3, -2, -7, 8, 2, -3, -1],
              states: { 1: "found", 5: "found" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
            },
            { kind: "vars", items: [{ name: "result", value: "[2]", state: "found" }] },
          ],
        },
        {
          title: "x = −3 → abs gives 3 → index 2 is negative",
          body:
            "Position 6 holds −3, so `abs(x) = 3` and `idx = 2`. `nums[2] = -2` is negative - the flag for 3 was set when we processed it earlier.\n\nAgain the sign check comes first: `-2 < 0` is true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -3, -2, -7, 8, 2, -3, -1],
              states: { 2: "compare", 6: "active" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
              pointers: [{ name: "x", index: 6 }],
            },
            { kind: "calc", label: "idx = abs(x) − 1", left: "|−3|", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "already seen?", left: "−2", op: "<", right: "0", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Collect 3",
          body: "Second duplicate: `result` becomes `[2, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -3, -2, -7, 8, 2, -3, -1],
              states: { 2: "found", 6: "found" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
            },
            { kind: "vars", items: [{ name: "result", value: "[2, 3]", state: "found" }] },
          ],
        },
        {
          title: "x = 1 → mark 0",
          body: "The last read is `x = 1`: `idx = 0`, and `nums[0] = 4` is positive → flip to −4. Every value has now been processed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -3, -2, -7, 8, 2, -3, -1],
              states: { 0: "visited", 7: "active" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
              pointers: [{ name: "x", index: 7 }],
            },
            { kind: "calc", label: "idx = x − 1", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "already seen?", left: "4", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "Return [2, 3]",
          body:
            "One pass, and the array itself stored all the bookkeeping - O(n) time, O(1) extra space. The two cells that stayed positive (8 and 2) simply correspond to values 5 and 6, which never appear.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (final)",
              values: [-4, -3, -2, -7, 8, 2, -3, -1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 6: "visited", 7: "visited" },
              indexLabels: ["for 1", "for 2", "for 3", "for 4", "for 5", "for 6", "for 7", "for 8"],
            },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
