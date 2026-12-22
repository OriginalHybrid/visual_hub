import type { Lesson } from "../../lib/types";

export const maxConsecutiveOnes: Lesson = {
  question: 485,
  statement:
    "Given a binary array `nums` (only 0s and 1s), return the maximum number of consecutive `1`s in the array.",
  example: {
    input: "nums = [1,1,0,1,1,1]",
    output: "3",
    explanation: "The runs of 1s are [1,1] and [1,1,1] - the longest has length 3.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "every-start",
      name: "Check every start",
      tagline: "For each index that holds a 1, walk right and count until the run breaks. Keep the longest.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    if nums[i] == 0: continue",
        "    run, j = 0, i",
        "    while j < n and nums[j] == 1:",
        "        run += 1",
        "        j += 1",
        "    best = max(best, run)",
        "return best",
      ],
      code: `def find_max_consecutive_ones(nums):
    best = 0
    for i in range(len(nums)):
        if nums[i] == 0:
            continue
        run = 0
        j = i
        while j < len(nums) and nums[j] == 1:
            run += 1
            j += 1
        best = max(best, run)
    return best`,
      steps: [
        {
          title: "Pin i = 0 - a run starts here",
          body:
            "The most literal idea: every 1 could be the start of the best run, so try each start. `i = 0` holds a 1, so we begin counting from it.\n\nIf the cell were a 0 there would be nothing to count - that is the `continue` on the next line.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Count the run: 1 + 1 = 2",
          body:
            "`j` walks right while the cells are 1: `run` becomes 1, then 2. At `j = 2` the value is 0, so the `while` condition fails and the run stops.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "run", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "run", value: "2" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "best = max(0, 2) = 2",
          body:
            "The finished run has length 2, longer than the previous best 0, so `best` becomes 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "found", 1: "found", 2: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "max",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2 is a 0 → skip",
          body:
            "No run can start on a 0, so the loop jumps to the next index without counting anything. The earlier cells are done - they are greyed out.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "muted", 1: "muted", 2: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 3 starts a run of three",
          body:
            "From index 3 the cells are 1, 1, 1: `run` grows 1 → 2 → 3 and `j` runs off the end of the array.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 2: "out", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 5, tone: "mint" }],
            },
            { kind: "calc", label: "run", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "run", value: "3" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "best = max(2, 3) = 3",
          body: "Three beats the old best 2 - update it. This is already the whole array's longest run.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "muted", 1: "muted", 2: "out", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "max",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Later starts can't beat it → return 3",
          body:
            "`i = 4` gives a run of 2 and `i = 5` a run of 1 - neither beats 3. The answer is 3.\n\nEvery start rescans the same cells, so on an all-ones array this does about n²/2 counts - exactly what the next approaches fix.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "muted", 1: "muted", 2: "out", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "longest run of 1s" },
          ],
        },
      ],
    },
    {
      id: "run-list",
      name: "Collect the runs",
      tagline: "Store every run length when a 0 closes it, then take the maximum of the list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "runs, run = [], 0",
        "for n in nums:",
        "    if n == 1: run += 1",
        "    else:",
        "        runs.append(run)",
        "        run = 0",
        "runs.append(run)      # the last run has no 0 after it",
        "return max(runs)",
      ],
      code: `def find_max_consecutive_ones(nums):
    runs = []
    run = 0
    for n in nums:
        if n == 1:
            run += 1
        else:
            runs.append(run)
            run = 0
    runs.append(run)
    return max(runs)`,
      steps: [
        {
          title: "Collect finished runs in a list",
          body:
            "Instead of rescanning, remember every run you have already measured. `runs` stores finished run lengths, `run` counts the current one.\n\nAs soon as a 0 appears, the current run is finished - append it and reset.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "runs", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "run", value: "0" }] },
          ],
        },
        {
          title: "Two 1s: run = 1 + 1 = 2",
          body:
            "The first two cells are 1s, so the current run grows to 2. Nothing is stored yet - the run is still open.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "runs", items: [], topLabel: "top" },
            { kind: "calc", label: "run", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Hit the 0 → store 2, reset",
          body:
            "`nums[2] = 0` closes the run: `runs.append(2)` and `run = 0`. The stack now holds one measured run, and we start counting fresh.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "runs", items: [{ value: "2", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "run", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Three more 1s: run = 3",
          body:
            "The trailing 1, 1, 1 grow a new run: 1 → 2 → 3. The array ends before any 0 closes it.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 2: "out", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "stack", label: "runs", items: [{ value: "2" }], topLabel: "top" },
            { kind: "calc", label: "run", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Append the last run: runs = [2, 3]",
          body:
            "After the loop the final run is still open. One more `append` stores it, so `runs` holds every run length exactly once.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "stack",
              label: "runs",
              items: [{ value: "2" }, { value: "3", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "max([2, 3]) = 3",
          body:
            "The answer is the largest stored run - 3. One pass over the array, but we keep a list of every run, which the last approach drops.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "runs",
              items: [{ value: "2" }, { value: "3", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "2",
              op: "max",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "largest run",
            },
            { kind: "answer", label: "return", value: "3", sub: "max of [2, 3]" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass counter",
      tagline: "Keep only the current streak and the best streak: extend on a 1, reset on a 0.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best, run = 0, 0",
        "for n in nums:",
        "    if n == 1: run += 1",
        "    else: run = 0",
        "    best = max(best, run)",
        "return best",
      ],
      code: `def find_max_consecutive_ones(nums):
    best = 0
    run = 0
    for n in nums:
        if n == 1:
            run += 1
        else:
            run = 0
        best = max(best, run)
    return best`,
      steps: [
        {
          title: "One run counter, updated in place",
          body:
            "The previous approach kept every run, but we only ever need the biggest. `run` is the current streak, `best` its maximum so far - two integers, no list.\n\nEach element does the same tiny update: extend the streak on a 1, kill it on a 0, then refresh `best`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "run", value: "0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "n = 1 → run = 0 + 1 = 1",
          body:
            "A 1 extends the streak: `run = 0 + 1 = 1`. Then `best = max(0, 1) = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "run", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "run", value: "1" }, { name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "n = 1 → run = 1 + 1 = 2",
          body:
            "Another 1 keeps the streak alive: `run = 1 + 1 = 2`, and `best = max(1, 2) = 2`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "run", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "run", value: "2" }, { name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "n = 0 → run resets to 0",
          body:
            "A 0 breaks the streak: `run = 0`. The best is untouched - `max(2, 0)` is still 2.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "run", value: "0", state: "muted" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "n = 1 → run = 0 + 1 = 1",
          body:
            "Counting restarts after the zero: the streak is 1 again, `best` stays 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "run", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "run", value: "1" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "n = 1 → run = 1 + 1 = 2",
          body:
            "The streak catches up with the best: `run = 2`, so `max(2, 2)` leaves `best = 2`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 2: "out", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "run", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "run", value: "2" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "n = 1 → run = 3, best = max(2, 3) = 3",
          body:
            "The last 1 makes the streak 3 - longer than everything before. Both the run and the best are updated, and the loop ends.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 2: "out", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "run", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "calc",
              label: "best",
              left: "2",
              op: "max",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "new best",
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "One pass, two integers of state - the answer is 3. This is the optimal shape: O(n) time and O(1) extra space.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 1, 1, 1],
              states: { 0: "muted", 1: "muted", 2: "out", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
