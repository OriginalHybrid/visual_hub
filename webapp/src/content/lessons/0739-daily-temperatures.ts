import type { Lesson } from "../../lib/types";

export const dailyTemperatures: Lesson = {
  question: 739,
  statement:
    "Given an array of integers `temperatures`, return an array `answer` where `answer[i]` is the number of days you have to wait after day `i` to get a **warmer** temperature. If no warmer day ever comes, `answer[i] = 0`.",
  example: {
    input: "temperatures = [73, 74, 75, 71, 69, 72, 76, 73]",
    output: "[1, 1, 4, 2, 1, 1, 0, 0]",
    explanation: "Day 2 (75) waits 4 days for 76 on day 6; days 6 and 7 never see anything warmer, so they stay 0.",
  },
  tags: ["Array", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every day, walk right until the first warmer day. Nothing remembered, nothing skipped.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "result = [0] * n",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        if temperatures[j] > temperatures[i]:",
        "            result[i] = j - i",
        "            break",
        "return result",
      ],
      code: `def daily_temperatures(temperatures):
    n = len(temperatures)
    result = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if temperatures[j] > temperatures[i]:
                result[i] = j - i
                break
    return result`,
      steps: [
        {
          title: "Each day scans forward",
          body:
            "For every day `i`, walk `j` to the right until you meet a temperature above `temperatures[i]` - that first warmer day is exactly the waiting time `j - i`. If the walk runs off the end, the answer stays 0.\n\nWe start at day 0 with `j = 1`, and `result` is all zeros.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0, 0, 0, 0, 0],
              caption: "filled in as each day finds its warmer day",
            },
          ],
        },
        {
          title: "Compare 74 with 73",
          body:
            "The inner loop asks one question: is `temperatures[j]` warmer than `temperatures[i]`? Here `j = 1` holds 74 and `i = 0` holds 73.\n\n`74 > 73` is true, so this is the first warmer day for day 0 - stop scanning.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "74 > 73?", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "74",
              op: ">",
              right: "73",
              result: "True",
              verdict: "match",
              verdictText: "warmer → stop scanning",
            },
          ],
        },
        {
          title: "Record the wait: 1 − 0 = 1",
          body:
            "The assignment stores the distance: `result[0] = 1 - 0 = 1`. Then `break` leaves the inner loop and day 1 becomes the new `i`.\n\nEvery entry of `result` is filled exactly this way.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 0: "found", 1: "visited" },
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            {
              kind: "array",
              label: "result",
              values: [1, 0, 0, 0, 0, 0, 0, 0],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Day 2: 71 is colder",
          body:
            "Now `i = 2`, where `temperatures[2] = 75`, and the scan restarts at `j = 3`. 71 is not warmer, so `j` simply moves on - the inner loop keeps going.\n\nOnly a strictly greater temperature stops it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "71",
              op: ">",
              right: "75",
              result: "False",
              verdictText: "colder → j += 1",
            },
          ],
        },
        {
          title: "Next warmer day is 76",
          body:
            "`j` walks 3 → 4 → 5, each one colder (69, then 72), until `j = 6` holds 76. `76 > 75` is true, so day 2 waits `6 - 2 = 4` days.\n\nThe cells between `i` and `j` are exactly the days that were skipped.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 2: "active", 3: "muted", 4: "muted", 5: "muted", 6: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 6, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 6, label: "wait 4", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "76",
              op: ">",
              right: "75",
              result: "True",
              verdict: "match",
              verdictText: "warmer → stop at day 6",
            },
          ],
        },
        {
          title: "Day 6: nothing warmer left",
          body:
            "At `i = 6` the temperature is 76, the maximum. The scan checks day 7 (73), which is colder, then runs out of days. No assignment happens, so `result[6]` stays 0.\n\nDay 7 has nothing to its right at all - also 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 6: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 6 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "73",
              op: ">",
              right: "76",
              result: "False",
              verdictText: "colder, and no days left",
            },
            {
              kind: "vars",
              items: [
                { name: "result[6]", value: "0" },
                { name: "result[7]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return the waiting times",
          body:
            "After all eight days the scans have produced the full answer: each day recorded the distance to its first warmer day, or 0 if there was none.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 1, 4, 2, 1, 1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "muted", 7: "muted" },
              caption: "days 6 and 7 never get warmer",
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 1, 4, 2, 1, 1, 0, 0]",
              sub: "O(n²) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "right-to-left-jumps",
      name: "Right-to-left with jumps",
      tagline: "Fill answers from the right; when a day is not warmer, jump straight to the day that beat it.",
      time: "O(n) amortized",
      space: "O(n)",
      pseudocode: [
        "result = [0] * n",
        "for i from n-2 down to 0:",
        "    j = i + 1",
        "    while j < n and temperatures[j] <= temperatures[i]:",
        "        j += result[j] if result[j] else n",
        "    if j < n:",
        "        result[i] = j - i",
        "return result",
      ],
      code: `def daily_temperatures(temperatures):
    n = len(temperatures)
    result = [0] * n
    for i in range(n - 2, -1, -1):
        j = i + 1
        while j < n and temperatures[j] <= temperatures[i]:
            j += result[j] if result[j] else n
        if j < n:
            result[i] = j - i
    return result`,
      steps: [
        {
          title: "Solve from the right",
          body:
            "The brute force rescans the same colder days again and again. Instead, fill `result` from right to left: when we reach day `i`, every day after it already knows its own waiting time.\n\nThat known answer is a shortcut: if `temperatures[j]` is not warmer, jump straight to the day that finally beat `j`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              pointers: [{ name: "i", index: 6 }],
              states: { 6: "active" },
            },
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0, 0, 0, 0, 0],
              states: { 7: "muted" },
              caption: "day 7 has nothing to its right, so result[7] = 0 from the start",
            },
          ],
        },
        {
          title: "Day 6: 73 is not warmer",
          body:
            "`j` starts at 7: `73 <= 76` is true, so the while loop would hop. But `result[7] = 0` - day 7 has no warmer day either - so the only option is to jump off the right edge (`j = n`).\n\nWith `j = n` the loop ends and `result[6]` stays 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 6: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 6 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "73",
              op: "≤",
              right: "76",
              result: "True",
              verdictText: "not warmer → must jump",
            },
            { kind: "vars", items: [{ name: "result[7]", value: "0 → j jumps to n" }] },
          ],
        },
        {
          title: "Days 5 and 4: next day wins",
          body:
            "At `i = 5` the neighbour is 76: `76 <= 72` is false, so no hop - `result[5] = 6 - 5 = 1`. At `i = 4` the neighbour is 72: `72 <= 69` is false, so `result[4] = 5 - 4 = 1`.\n\nBoth days are settled by the very next day.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 4: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "76", op: "≤", right: "72", result: "False", verdictText: "warmer → record" },
            { kind: "calc", left: "72", op: "≤", right: "69", result: "False", verdictText: "warmer → record" },
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0, 1, 1, 0, 0],
              states: { 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Day 3: 69 is colder → hop",
          body:
            "`i = 3` (71), `j = 4` (69): `69 <= 71` is true, so a hop is allowed. `result[4] = 1` says day 5 is warmer than 69, so `j` becomes `4 + 1 = 5` - the comparison with 69's own colder neighbours is skipped entirely.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 3: "active", 4: "muted", 5: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 5, label: "hop +1", tone: "amber" }],
            },
            { kind: "calc", label: "j", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Day 3: 72 is warmer → wait 2",
          body:
            "Now `72 <= 71` is false, so the hopping stops. Since `j = 5` is still inside the array, `result[3] = 5 - 3 = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 3: "found", 4: "muted", 5: "found" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "72", op: "≤", right: "71", result: "False", verdictText: "warmer → stop" },
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "Day 2: two hops in a row",
          body:
            "`i = 2` (75), `j = 3` (71): `71 <= 75` → hop by `result[3] = 2`, landing on `j = 5`. There 72 is still not warmer (`72 <= 75`) → hop by `result[5] = 1`, landing on `j = 6`.\n\nThe hop from day 3 to day 5 skipped day 4 entirely - 69 was never even compared.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 2: "active", 3: "muted", 5: "muted", 6: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 6, tone: "mint" },
              ],
              connectors: [
                { from: 3, to: 5, label: "+2", tone: "amber" },
                { from: 5, to: 6, label: "+1", tone: "amber" },
              ],
            },
            { kind: "calc", label: "first hop", left: "3", op: "+", right: "2", result: "5" },
            { kind: "calc", label: "second hop", left: "5", op: "+", right: "1", result: "6" },
          ],
        },
        {
          title: "Day 2: 76 stops the walk → wait 4",
          body:
            "`76 <= 75` is false, so `result[2] = 6 - 2 = 4` - the longest wait in the example, found without ever looking at days 3, 4 or 5 one by one.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 2: "found", 6: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 6, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 6, label: "wait 4", tone: "mint" }],
            },
            { kind: "calc", left: "76", op: "≤", right: "75", result: "False", verdictText: "warmer → stop" },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4" },
          ],
        },
        {
          title: "Return the answers",
          body:
            "Days 1 and 0 finish trivially (the next day is already warmer), giving `[1, 1, 4, 2, 1, 1, 0, 0]`.\n\nEvery hop lands on a day strictly warmer than the one it left, and the total number of hops stays linear - this is O(n) amortized.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 1, 4, 2, 1, 1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 1, 4, 2, 1, 1, 0, 0]",
              sub: "O(n) amortized time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Keep the still-waiting days on a stack; today's temperature settles every colder day on top at once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = [0] * n",
        "stack = []                     # indices, coldest on top",
        "for i, t in enumerate(temperatures):",
        "    while stack and temperatures[stack[-1]] < t:",
        "        j = stack.pop()",
        "        result[j] = i - j",
        "    stack.append(i)",
        "return result",
      ],
      code: `def daily_temperatures(temperatures):
    result = [0] * len(temperatures)
    stack = []
    for i, t in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < t:
            j = stack.pop()
            result[j] = i - j
        stack.append(i)
    return result`,
      steps: [
        {
          title: "Days waiting for warmth",
          body:
            "The stack holds the indices of days that have not yet found a warmer day - and their temperatures decrease from bottom to top. That shape is the invariant: the top is always the coldest waiting day, so it is the first one today's temperature can settle.\n\nStart with an empty stack and `result` full of zeros.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
            },
            { kind: "stack", label: "stack (indices)", items: [] },
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0, 0, 0, 0, 0],
            },
          ],
        },
        {
          title: "Day 0 waits on the stack",
          body:
            "Nothing is on the stack, so the while loop has nothing to pop. Push day 0: it now waits for a day above 73.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack (indices)", items: [{ value: "0 · 73", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Day 1: 73 < 74 → day 0 can settle",
          body:
            "Today is 74. Compare with the top of the stack: 73. Since `73 < 74`, day 0 has found its warmer day - but first the comparison, then the pop.\n\nThe while loop repeats this for as long as the top is colder.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "stack (indices)", items: [{ value: "0 · 73", state: "compare" }], topLabel: "top" },
            { kind: "calc", left: "73", op: "<", right: "74", result: "True", verdict: "match", verdictText: "top is colder → pop" },
          ],
        },
        {
          title: "Pop day 0 → result[0] = 1",
          body:
            "Pop index 0 and record the distance: `1 - 0 = 1` day of waiting. The stack is now empty, so the while loop ends and day 1 is pushed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            {
              kind: "array",
              label: "result",
              values: [1, 0, 0, 0, 0, 0, 0, 0],
              states: { 0: "found" },
            },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · 74", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Day 2: 75 settles 74 and 73",
          body:
            "Today is 75. The top is 74: `74 < 75` is true, so pop day 1 and set `result[1] = 2 - 1 = 1`. The next top is 73: `73 < 75` is also true, so pop day 0 and set `result[0] = 2 - 0 = 2`.\n\nTwo days settled by a single warmer day - each index is popped at most once in the whole run.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "74", op: "<", right: "75", result: "True" },
            { kind: "calc", left: "73", op: "<", right: "75", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "result[1]", value: "2 − 1 = 1", state: "new" },
                { name: "result[0]", value: "2 − 0 = 2", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: [2, 1, 0, 0, 0, 0, 0, 0],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Days 3 and 4 just wait",
          body:
            "Day 2 (75) is pushed. Then 71 and 69 arrive - both colder than everything on the stack, so neither pops anything and each is simply pushed.\n\nStack from bottom to top: 2 · 75, 3 · 71, 4 · 69.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "2 · 75" }, { value: "3 · 71" }, { value: "4 · 69", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Day 5: 69 < 72 → pop day 4",
          body:
            "Today is 72. The top is 69: `69 < 72` is true, so pop day 4 and record `result[4] = 5 - 4 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 4: "found", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "69", op: "<", right: "72", result: "True", verdict: "match", verdictText: "pop day 4" },
            { kind: "calc", left: "5", op: "−", right: "4", result: "1" },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "2 · 75" }, { value: "3 · 71", state: "compare" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Keep popping: 71 < 72 → pop day 3",
          body:
            "The next top is 71: `71 < 72` is true, so pop day 3 and record `result[3] = 5 - 3 = 2`.\n\nThe stack is shrinking because every popped index already has its final answer.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 3: "found", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "71", op: "<", right: "72", result: "True", verdict: "match", verdictText: "pop day 3" },
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "2 · 75", state: "compare" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "75 stops the drain → push day 5",
          body:
            "`75 < 72` is false, so the while loop ends. Day 5 is pushed on top of 75: the stack stays coldest-on-top, ready for the next day.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 2: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "75", op: "<", right: "72", result: "False", verdictText: "top is warmer → stop" },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "2 · 75" }, { value: "5 · 72", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Day 6: 76 settles 72 and 75",
          body:
            "Today is 76. `72 < 76` → pop day 5, `result[5] = 6 - 5 = 1`. Then `75 < 76` → pop day 2, `result[2] = 6 - 2 = 4`.\n\nThat 4 is the longest wait in the example - exactly what brute force found by scanning.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "temperatures",
              values: [73, 74, 75, 71, 69, 72, 76, 73],
              states: { 2: "found", 5: "found", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "72", op: "<", right: "76", result: "True" },
            { kind: "calc", left: "75", op: "<", right: "76", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "result[5]", value: "6 − 5 = 1", state: "new" },
                { name: "result[2]", value: "6 − 2 = 4", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: [2, 1, 4, 2, 1, 1, 0, 0],
              states: { 2: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Days 6 and 7 stay forever",
          body:
            "Push day 6 (76), then day 7 (73) - colder, so also pushed. Nothing after them is warmer, so both remain on the stack and `result[6]` and `result[7]` stay 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack (final)",
              items: [{ value: "6 · 76" }, { value: "7 · 73", state: "muted" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "result",
              values: [1, 1, 4, 2, 1, 1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "muted", 7: "muted" },
            },
          ],
        },
        {
          title: "Return the answers",
          body:
            "Every index was pushed once and popped at most once, so the whole run is O(n). The `result` array is complete - return it.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 1, 4, 2, 1, 1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "muted", 7: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 1, 4, 2, 1, 1, 0, 0]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
