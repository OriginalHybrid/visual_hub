import type { Lesson } from "../../lib/types";

export const summaryRanges: Lesson = {
  question: 228,
  statement:
    "Given a sorted array of unique integers `nums`, return the smallest sorted list of ranges that covers exactly all the numbers in the array. Each range `[a, b]` is written as `\"a->b\"` when `a != b`, or just `\"a\"` when `a == b`.",
  example: {
    input: "nums = [0, 1, 2, 4, 5, 7]",
    output: '["0->2", "4->5", "7"]',
    explanation: "0, 1, 2 form one consecutive run, 4 and 5 the next, and 7 stands alone.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "collect-groups",
      name: "Collect runs into groups",
      tagline: "Append each number to the last group if it is consecutive, otherwise open a new group. Format at the end.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "groups = []",
        "for x in nums:",
        "    if groups and x == end of the last group + 1:",
        "        append x to the last group",
        "    else:",
        "        groups.append([x])",
        "res = []",
        "for g in groups:",
        '    if len(g) == 1: res.append(str(g[0]))',
        '    else: res.append(f"{g[0]}->{g[-1]}")',
        "return res",
      ],
      code: `def summary_ranges(nums):
    groups = []
    for x in nums:
        if groups and x == groups[-1][-1] + 1:
            groups[-1].append(x)
        else:
            groups.append([x])
    res = []
    for g in groups:
        if len(g) == 1:
            res.append(str(g[0]))
        else:
            res.append(f"{g[0]}->{g[-1]}")
    return res`,
      steps: [
        {
          title: "x = 0 opens the first run",
          body:
            "`groups` is empty, so the condition is skipped and `[0]` is appended: each group is a plain list of consecutive numbers.\n\nLater groups are compared against the **end** of the previous one - `groups[-1][-1]` is the last number of the last group.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "x", value: "0" }, { name: "groups", value: "[[0]]" }] },
          ],
        },
        {
          title: "x = 1: is 1 == 0 + 1?",
          body:
            "Compare the new number with the end of the last group plus one. `0 + 1 = 1`, and `x` really is 1 - consecutive, so it joins the group.\n\n`groups = [[0, 1]]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "last group end + 1", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "x = 1 joins the run" },
            { kind: "vars", items: [{ name: "groups", value: "[[0, 1]]" }] },
          ],
        },
        {
          title: "x = 2: is 2 == 1 + 1?",
          body:
            "Again: `1 + 1 = 2` and `x = 2`, so the run keeps growing.\n\n`groups = [[0, 1, 2]]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "last group end + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "x = 2 joins the run" },
            { kind: "vars", items: [{ name: "groups", value: "[[0, 1, 2]]" }] },
          ],
        },
        {
          title: "x = 4: 2 + 1 = 3 is not 4",
          body:
            "Now the arithmetic says the run must stop: `2 + 1 = 3`, but the next number is 4. There is a gap, so 4 cannot join `[0, 1, 2]`.\n\nNothing is decided yet - the comparison just failed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "x", index: 3 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "last group end + 1", left: "2", op: "+", right: "1", result: "3", verdict: "too-small", verdictText: "3 ≠ 4 -> break" },
          ],
        },
        {
          title: "Close [0, 1, 2], open [4]",
          body:
            "The `else` branch runs: the old run stays as it is and a brand-new group `[4]` is appended.\n\n`groups = [[0, 1, 2], [4]]` - the first run will never change again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "vars", items: [{ name: "groups", value: "[[0, 1, 2], [4]]" }] },
          ],
        },
        {
          title: "x = 5: is 5 == 4 + 1?",
          body:
            "Compare with the end of the **new** last group: `4 + 1 = 5 = x`.\n\n`groups = [[0, 1, 2], [4, 5]]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "last group end + 1", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "x = 5 joins the run" },
            { kind: "vars", items: [{ name: "groups", value: "[[0, 1, 2], [4, 5]]" }] },
          ],
        },
        {
          title: "x = 7: 5 + 1 = 6 is not 7",
          body: "Another gap: `5 + 1 = 6`, but `x = 7`. The second run ends at 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited", 5: "compare" },
              pointers: [{ name: "x", index: 5 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "last group end + 1", left: "5", op: "+", right: "1", result: "6", verdict: "too-small", verdictText: "6 ≠ 7 -> break" },
          ],
        },
        {
          title: "Open the last group [7]",
          body:
            "`groups = [[0, 1, 2], [4, 5], [7]]`. Every number has been assigned exactly once.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
              pointers: [{ name: "x", index: 5 }],
              window: { from: 5, to: 5 },
            },
            { kind: "vars", items: [{ name: "groups", value: "[[0, 1, 2], [4, 5], [7]]" }] },
          ],
        },
        {
          title: "Format the first group: 0 -> 2",
          body:
            "The second loop turns each group into text. For `[0, 1, 2]`: `str(g[0])` is `\"0\"`, and since the group has more than one element, `\"->\" + str(g[-1])` is appended: `\"0->2\"`.\n\nA singleton like `[7]` would skip the arrow and stay `\"7\"`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "res", items: [{ value: '"0->2"', state: "found" }] },
            { kind: "vars", items: [{ name: "g", value: "[0, 1, 2]" }, { name: "g[0]", value: "0" }, { name: "g[-1]", value: "2" }] },
          ],
        },
        {
          title: "Return all ranges",
          body:
            "The remaining groups format the same way: `[4, 5]` becomes `\"4->5\"` and `[7]` becomes `\"7\"`.\n\nOne pass to group, one pass to format - linear time.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "return",
              values: ["0->2", "4->5", "7"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
      ],
    },
    {
      id: "two-pointers-run",
      name: "Extend each run with two pointers",
      tagline: "i marks the start of a run, j walks to its end, then i jumps past it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "res = []",
        "i = 0",
        "while i < n:",
        "    j = i",
        "    while j + 1 < n and nums[j+1] == nums[j] + 1:",
        "        j += 1",
        "    if i == j: res.append(str(nums[i]))",
        '    else: res.append(f"{nums[i]}->{nums[j]}")',
        "    i = j + 1",
        "return res",
      ],
      code: `def summary_ranges(nums):
    res = []
    i = 0
    while i < len(nums):
        j = i
        while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1:
            j += 1
        if i == j:
            res.append(str(nums[i]))
        else:
            res.append(f"{nums[i]}->{nums[j]}")
        i = j + 1
    return res`,
      steps: [
        {
          title: "Start a run at index 0",
          body:
            "`i` is the first number of the current run; `j` starts there too and will walk right while the numbers stay consecutive.\n\nNo group lists are built - the range text is produced immediately when a run ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
          ],
        },
        {
          title: "1 == 0 + 1 -> extend j",
          body: "The next number after `j` is `nums[1] = 1`, and `nums[0] + 1 = 1`. Consecutive, so `j` moves to 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "nums[j] + 1", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "nums[1] = 1" },
          ],
        },
        {
          title: "2 == 1 + 1 -> extend j",
          body: "`nums[2] = 2` and `nums[1] + 1 = 2`. The run is now `[0..2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "nums[j] + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "nums[2] = 2" },
          ],
        },
        {
          title: "4 != 2 + 1 -> stop j",
          body:
            "`nums[3] = 4`, but `nums[2] + 1 = 3`. The inner while fails, so the run ends with `j = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "nums[j] + 1", left: "2", op: "+", right: "1", result: "3", verdict: "too-small", verdictText: "nums[3] = 4 ≠ 3" },
          ],
        },
        {
          title: "Format: i != j -> 0->2",
          body:
            "Because `i = 0` differs from `j = 2`, the run has more than one element: `f\"{nums[i]}->{nums[j]}\"` gives `\"0->2\"`.\n\nThen `i = j + 1 = 3` jumps straight past the finished run.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 2 },
            },
            { kind: "stack", label: "res", items: [{ value: '"0->2"', state: "found" }] },
          ],
        },
        {
          title: "New run: 5 == 4 + 1",
          body:
            "`i = 3`, so `j` restarts at 3. `nums[4] = 5` equals `nums[3] + 1 = 5`, so `j` advances to 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "nums[j] + 1", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "nums[4] = 5" },
          ],
        },
        {
          title: "7 != 5 + 1 -> stop j",
          body: "`nums[5] = 7` but `nums[4] + 1 = 6`. The second run is `[4, 5]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited", 5: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "nums[j] + 1", left: "5", op: "+", right: "1", result: "6", verdict: "too-small", verdictText: "nums[5] = 7 ≠ 6" },
          ],
        },
        {
          title: "Format: 4->5, jump to 5",
          body: "`i = 3 != j = 4`, so append `\"4->5\"` and set `i = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 3, to: 4 },
            },
            { kind: "stack", label: "res", items: [{ value: '"0->2"' }, { value: '"4->5"', state: "found" }] },
          ],
        },
        {
          title: "Last run is a singleton: 7",
          body:
            "`i = 5`, `j = 5`, and `j + 1 = 6` is out of bounds, so the inner while stops immediately. Since `i == j`, only `str(nums[i])` is appended: `\"7\"`.\n\nThen `i = 6` ends the outer loop.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 5, tone: "mint" },
              ],
              window: { from: 5, to: 5 },
            },
            { kind: "stack", label: "res", items: [{ value: '"0->2"' }, { value: '"4->5"' }, { value: '"7"', state: "found" }] },
          ],
        },
        {
          title: "Return the three ranges",
          body:
            "Each index is visited by `i` once and by `j` once, so the work is linear and no extra lists are built.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "return",
              values: ["0->2", "4->5", "7"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
      ],
    },
    {
      id: "start-end-sentinel",
      name: "Start/end with a sentinel pass",
      tagline: "Remember only the start and end of the current run, and let i = n close the final one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "ranges = []",
        "if nums is empty: return ranges",
        "start = end = nums[0]",
        "for i in 1..n (inclusive):",
        "    if i < n and nums[i] == end + 1:",
        "        end = nums[i]",
        "    else:",
        "        interval = str(start)",
        '        if start != end: interval += "->" + str(end)',
        "        ranges.append(interval)",
        "        if i < n: start = end = nums[i]",
        "return ranges",
      ],
      code: `def summary_ranges(nums):
    ranges = []
    if not nums:
        return ranges
    start = end = nums[0]
    for i in range(1, len(nums) + 1):
        if i < len(nums) and nums[i] == end + 1:
            end = nums[i]
        else:
            interval = str(start)
            if start != end:
                interval += "->" + str(end)
            ranges.append(interval)
            if i < len(nums):
                start = end = nums[i]
    return ranges`,
      steps: [
        {
          title: "One run, tracked by its ends",
          body:
            "Only two numbers are remembered: `start` and `end` of the current run. The loop runs one index **past** the array (`range(1, n + 1)`) so the last run is closed by the same `else` branch as every other run.\n\nNo group lists are needed - the range text is built on the spot.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "start", value: "0" }, { name: "end", value: "0" }, { name: "ranges", value: "[]" }] },
          ],
        },
        {
          title: "i = 1: nums[1] == 0 + 1",
          body: "`end + 1 = 1` and `nums[1] = 1` - consecutive, so `end` becomes 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "end + 1", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "nums[1] = 1" },
          ],
        },
        {
          title: "i = 2: nums[2] == 1 + 1",
          body: "`1 + 1 = 2 = nums[2]`, so `end` grows to 2. The run is `[0..2]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "end + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "nums[2] = 2" },
          ],
        },
        {
          title: "i = 3: nums[3] != 2 + 1",
          body:
            "`end + 1 = 3`, but `nums[3] = 4`. The condition fails - and that is all it takes to close the run.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "end + 1", left: "2", op: "+", right: "1", result: "3", verdict: "too-small", verdictText: "nums[3] = 4 ≠ 3" },
          ],
        },
        {
          title: "Format 0->2 and start over at 4",
          body:
            "The `else` branch runs. `interval = str(0)` is `\"0\"`; because `start != end`, `\"->\" + str(2)` is appended, giving `\"0->2\"`, which is stored.\n\nThen, since `i` is still inside the array, `start = end = 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [
                { name: "start", index: 3 },
                { name: "end", index: 3, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
            { kind: "stack", label: "ranges", items: [{ value: '"0->2"', state: "found" }] },
            { kind: "vars", items: [{ name: "interval", value: '"0->2"' }] },
          ],
        },
        {
          title: "i = 4: nums[4] == 4 + 1",
          body: "`4 + 1 = 5 = nums[4]`, so the new run extends to `end = 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "active" },
              pointers: [
                { name: "start", index: 3 },
                { name: "end", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "end + 1", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "nums[4] = 5" },
          ],
        },
        {
          title: "i = 5: nums[5] != 5 + 1",
          body: "`5 + 1 = 6`, but `nums[5] = 7`. Close this run too.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited", 5: "compare" },
              pointers: [
                { name: "start", index: 3 },
                { name: "end", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "end + 1", left: "5", op: "+", right: "1", result: "6", verdict: "too-small", verdictText: "nums[5] = 7 ≠ 6" },
          ],
        },
        {
          title: "Format 4->5, start over at 7",
          body: "`str(4)` plus `\"->\" + str(5)` gives `\"4->5\"`; then `start = end = 7`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
              pointers: [
                { name: "start", index: 5 },
                { name: "end", index: 5, tone: "mint" },
              ],
              window: { from: 5, to: 5 },
            },
            { kind: "stack", label: "ranges", items: [{ value: '"0->2"' }, { value: '"4->5"', state: "found" }] },
          ],
        },
        {
          title: "i = 6 = n: close the last run",
          body:
            "`i < len(nums)` is false, so the `else` branch runs one final time. `interval = str(7)` is `\"7\"`, and `start != end` is false - no arrow. The reset is skipped because there is nothing left.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 4, 5, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "start", index: 5 },
                { name: "end", index: 5, tone: "mint" },
              ],
              window: { from: 5, to: 5 },
            },
            { kind: "vars", items: [{ name: "i", value: "6 (out of bounds)" }, { name: "interval", value: '"7"', state: "found" }] },
          ],
        },
        {
          title: "Return the three ranges",
          body:
            "Every element is read once, and only a handful of scalars are stored - O(n) time, O(1) extra space.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "return",
              values: ["0->2", "4->5", "7"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
      ],
    },
  ],
};
