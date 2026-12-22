import type { Lesson } from "../../lib/types";

export const longestSubarrayAfterDeletingOne: Lesson = {
  question: 1493,
  statement:
    "Given a binary array `nums`, delete exactly one element and return the length of the longest non-empty subarray containing only `1`s in the resulting array. Return `0` if no such subarray exists.",
  example: {
    input: "nums = [0,1,1,1,0,1,1,0,1]",
    output: "5",
    explanation: "Delete the 0 at index 4: the runs of three and two 1s join into five consecutive 1s.",
  },
  tags: ["Array", "Dynamic Programming", "Sliding Window"],
  approaches: [
    {
      id: "try-every-deletion",
      name: "Try every deletion",
      tagline: "Delete each index in turn, rescan what is left, and keep the longest run of 1s.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    run = cur = 0",
        "    for j in range(n):",
        "        if j == i: continue",
        "        if nums[j] == 1:",
        "            cur += 1",
        "            run = max(run, cur)",
        "        else:",
        "            cur = 0",
        "    best = max(best, run)",
        "return best",
      ],
      code: `def longest_subarray(nums):
    best = 0
    for i in range(len(nums)):
        run = cur = 0
        for j in range(len(nums)):
            if j == i:
                continue
            if nums[j] == 1:
                cur += 1
                run = max(run, cur)
            else:
                cur = 0
        best = max(best, run)
    return best`,
      steps: [
        {
          title: "Try every possible deletion",
          body:
            "Exactly one element must go, and there are only n = 9 choices: delete index `i`, rescan the rest, keep the longest run of 1s.\n\nStart with `best = 0` and `i = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              pointers: [{ name: "delete i = 0", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Delete index 0: run = 3",
          body:
            "With the first 0 gone, the array starts 1, 1, 1 and then hits the 0 at index 4. The longest run is 3 (original indices 1-3).\n\n`best = max(0, 3) = 3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 0: "out", 1: "found", 2: "found", 3: "found" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "deleted", index: 0, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "3", state: "found" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Delete index 1: run = 2",
          body:
            "Deleting a 1 can only shorten a run. After removing index 1 the best run is 2 (indices 2-3).\n\nNo improvement - `best` stays 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 1: "out", 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
              pointers: [{ name: "deleted", index: 1, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "2" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Delete index 4: 3 + 2 join",
          body:
            "This is the interesting deletion. The 0 at index 4 was the only separator between a run of 3 (indices 1-3) and a run of 2 (indices 5-6).\n\nAfter deleting it they merge: `3 + 2 = 5` consecutive 1s.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 1: "found", 2: "found", 3: "found", 4: "out", 5: "found", 6: "found" },
              window: { from: 1, to: 6 },
              pointers: [{ name: "deleted", index: 4, tone: "muted" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "the two runs join into 5",
            },
          ],
        },
        {
          title: "best 3 → 5",
          body: "`5` beats the previous best of 3, so `best = 5`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 1: "found", 2: "found", 3: "found", 4: "out", 5: "found", 6: "found" },
              window: { from: 1, to: 6 },
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "5" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Delete index 7: run = 3",
          body:
            "The last 0 separates 2 ones from 1 one, so deleting it gives a run of 3.\n\nStill no improvement over 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 5: "found", 6: "found", 7: "out", 8: "found" },
              window: { from: 5, to: 8 },
              pointers: [{ name: "deleted", index: 7, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "3" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "Every deletion has been tried; deleting the 0 at index 4 wins with five 1s.\n\nEach of the n rescans costs O(n), so the whole thing is O(n²) - correct, but far too slow for n = 100,000.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 1: "found", 2: "found", 3: "found", 4: "out", 5: "found", 6: "found" },
              window: { from: 1, to: 6 },
            },
            { kind: "answer", label: "return", value: "5", sub: "delete the 0 at index 4" },
          ],
        },
      ],
    },
    {
      id: "run-lengths",
      name: "Run lengths",
      tagline: "Split the array into runs of 1s once - then a deleted 0 is worth its two neighbouring runs.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "runs = [0]",
        "for x in nums:",
        "    if x == 1:",
        "        runs[-1] += 1",
        "    else:",
        "        runs.append(0)",
        "best = 0",
        "for i in range(len(runs) - 1):",
        "    best = max(best, runs[i] + runs[i + 1])",
        "if len(runs) == 1:",
        "    return runs[0] - 1",
        "return best",
      ],
      code: `def longest_subarray(nums):
    runs = [0]
    for x in nums:
        if x == 1:
            runs[-1] += 1
        else:
            runs.append(0)
    best = 0
    for i in range(len(runs) - 1):
        best = max(best, runs[i] + runs[i + 1])
    if len(runs) == 1:
        return runs[0] - 1
    return best`,
      steps: [
        {
          title: "One pass turns nums into runs",
          body:
            "Between two 0s sits a run of 1s. Scan left to right: every 1 extends the last run, every 0 opens a new one.\n\nFor [0,1,1,1,0,1,1,0,1] that gives runs = [0, 3, 2, 1] - one entry more than there are zeros, because both ends count too.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 0: "compare", 4: "compare", 7: "compare" },
              pointers: [
                { name: "zero", index: 0, tone: "muted" },
                { name: "zero", index: 4, tone: "muted" },
                { name: "zero", index: 7, tone: "muted" },
              ],
            },
            {
              kind: "array",
              label: "runs",
              values: [0, 3, 2, 1],
              indexLabels: ["seg 0", "seg 1", "seg 2", "seg 3"],
              caption: "runs[i] = ones between zero i-1 and zero i",
            },
          ],
        },
        {
          title: "Zero i splits runs i and i + 1",
          body:
            "There are 3 zeros, so there are 4 segments: the ends may be empty (segment 0 is 0 here) and every zero sits between two of them.\n\nDeleting the zero at position i glues `runs[i]` and `runs[i + 1]` - so slide i over every adjacent pair and keep the largest sum.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [0, 3, 2, 1],
              indexLabels: ["seg 0", "seg 1", "seg 2", "seg 3"],
              connectors: [
                { from: 0, to: 1, label: "z0", tone: "muted" },
                { from: 1, to: 2, label: "z1", tone: "muted" },
                { from: 2, to: 3, label: "z2", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs to check", value: "3" }] },
          ],
        },
        {
          title: "Delete zero 0: 0 + 3 = 3",
          body:
            "Deleting a zero glues the runs on its two sides. For the zero at index 0 the left run is 0 and the right run is 3.\n\n`0 + 3 = 3` → `best = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [0, 3, 2, 1],
              indexLabels: ["seg 0", "seg 1", "seg 2", "seg 3"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "join", tone: "amber" }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Delete zero 4: 3 + 2 = 5",
          body:
            "The middle zero is the jackpot: runs of 3 and 2 sit on its sides, so deleting it leaves five consecutive 1s.\n\n`5 > 3` → `best = 5`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [0, 3, 2, 1],
              indexLabels: ["seg 0", "seg 1", "seg 2", "seg 3"],
              states: { 1: "found", 2: "found" },
              connectors: [{ from: 1, to: 2, label: "3 + 2", tone: "mint" }],
            },
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 1: "found", 2: "found", 3: "found", 4: "out", 5: "found", 6: "found" },
              window: { from: 1, to: 6 },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "5 > 3 → best = 5",
            },
          ],
        },
        {
          title: "Delete zero 7: 2 + 1 = 3",
          body:
            "The last zero joins runs 2 and 1 → 3, which does not beat 5.\n\n`best` stays 5.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: [0, 3, 2, 1],
              indexLabels: ["seg 0", "seg 1", "seg 2", "seg 3"],
              states: { 2: "compare", 3: "compare" },
              connectors: [{ from: 2, to: 3, label: "2 + 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < best 5",
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "The best join happens at the zero with index 4: five 1s.\n\nAll-ones edge case: if there are no zeros, runs has a single entry and there is no pair to join - yet one element must still be deleted. That is why the code returns `runs[0] - 1` in that case ([1,1,1] → 2).",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 1: "found", 2: "found", 3: "found", 4: "out", 5: "found", 6: "found" },
              window: { from: 1, to: 6 },
            },
            { kind: "answer", label: "return", value: "5", sub: "delete the 0 at index 4" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Keep one window with at most one 0 inside; its length minus one is the run it leaves.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left = zeros = best = 0",
        "for right in range(n):",
        "    if nums[right] == 0:",
        "        zeros += 1",
        "    while zeros > 1:",
        "        if nums[left] == 0:",
        "            zeros -= 1",
        "        left += 1",
        "    best = max(best, right - left)",
        "return best",
      ],
      code: `def longest_subarray(nums):
    left = zeros = best = 0
    for right, x in enumerate(nums):
        if x == 0:
            zeros += 1
        while zeros > 1:
            if nums[left] == 0:
                zeros -= 1
            left += 1
        best = max(best, right - left)
    return best`,
      steps: [
        {
          title: "One window, at most one zero",
          body:
            "Deleting one element turns any stretch with at most one 0 into a run of 1s. So keep a window `[left..right]` holding at most one 0: its length minus the deleted element is the run it leaves.\n\nStart with `left = right = 0`, `zeros = 0`, `best = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: the first 0 enters",
          body:
            "`nums[0] = 0`, so the zero counter becomes `0 + 1 = 1`.\n\nThe window [0..0] still fits one deletion: `best = max(0, 0 - 0) = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "one zero · still legal",
            },
          ],
        },
        {
          title: "right = 3: best = 3",
          body:
            "Indices 1-3 are 1s, so `zeros` stays 1 while the window grows to four cells. After deleting one element that is `4 - 1 = 3` ones.\n\n`best = max(0, 3 - 0) = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 0: "compare", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "1" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "right = 4: a second 0",
          body:
            "The window [0..4] now holds two zeros - more than one deletion can remove.\n\nCompute first: `1 + 1 = 2 > 1`, so the while loop must shrink.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 4: "active" },
              pointers: [{ name: "right", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > 1 allowed zero",
            },
          ],
        },
        {
          title: "Shrink: the 0 at index 0 leaves",
          body:
            "`nums[left]` is a 0, so the counter drops: `2 - 1 = 1`, and left moves to 1.\n\nWindow [1..4] is legal again: `best = max(3, 4 - 1) = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 0: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "back to one zero",
            },
          ],
        },
        {
          title: "right = 5, 6: best = 5",
          body:
            "Two more 1s grow the window to [1..6]: six cells, one zero. Delete that zero → five 1s.\n\nAt right = 5 the value was 4; at right = 6 it is `6 - 1 = 5`, so `best = 5`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "compare", 5: "visited", 6: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 6, tone: "mint" },
              ],
              window: { from: 1, to: 6 },
            },
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "1" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "right = 7: another 0",
          body: "Index 7 is a 0: `1 + 1 = 2` again, over budget once more.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 7: "active" },
              pointers: [{ name: "right", index: 7, tone: "mint" }],
              window: { from: 1, to: 7 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > 1 allowed zero",
            },
          ],
        },
        {
          title: "Shrink past 1, 1, 1, then the 0",
          body:
            "left walks from 1: the 1s at 1, 2 and 3 leave without touching `zeros`, then the 0 at index 4 leaves: `2 - 1 = 1`. left settles at 5.\n\nWindow [5..7] gives `7 - 5 = 2`, so `best` stays 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 1: "out", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 7, tone: "mint" },
              ],
              window: { from: 5, to: 7 },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "zeros", value: "1" }] },
          ],
        },
        {
          title: "right = 8: return best = 5",
          body:
            "The last cell is a 1, so the window ends as [5..8]: `8 - 5 = 3`, less than 5.\n\nEvery cell entered and left the window at most once → O(n) time, O(1) space. Return 5.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 0, 1, 1, 0, 1],
              states: { 5: "visited", 6: "visited", 7: "compare", 8: "active" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 8, tone: "mint" },
              ],
              window: { from: 5, to: 8 },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
