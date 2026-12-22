import type { Lesson } from "../../lib/types";

export const replaceElements: Lesson = {
  question: 1299,
  statement:
    "Given an array `arr`, replace every element with the greatest element among the elements to its right, and replace the last element with `-1`. Return the resulting array.",
  example: {
    input: "arr = [17, 18, 5, 4, 6, 1]",
    output: "[18, 6, 6, 6, 1, -1]",
    explanation:
      "Index 0 sees max(18, 5, 4, 6, 1) = 18, index 1 sees max(5, 4, 6, 1) = 6, and the last cell has nothing on its right, so it becomes -1.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every index, rescan everything to its right and take the maximum.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(arr)",
        "result = [0] * n",
        "for i in range(n):",
        "    best = -1",
        "    for j in range(i + 1, n):",
        "        best = max(best, arr[j])",
        "    result[i] = best",
        "return result",
      ],
      code: `def replace_elements(arr):
    n = len(arr)
    result = [0] * n
    for i in range(n):
        best = -1
        for j in range(i + 1, n):
            best = max(best, arr[j])
        result[i] = best
    return result`,
      steps: [
        {
          title: "Each cell rescans its right side",
          body:
            "The most literal reading of the problem: for every index `i`, look at all cells to its right and keep the biggest one. No memory is shared between cells.\n\n`i = 0` starts the first scan with `best = -1` (the value used when nothing is on the right), and `result` is still all zeros.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "result", values: [0, 0, 0, 0, 0, 0], caption: "nothing written yet" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "j = 1: max(-1, 18) = 18",
          body:
            "The inner loop starts at `i + 1`, so the first neighbour of index 0 is index 1. Compare it with the current best: `max(-1, 18) = 18`.\n\n18 becomes the largest value seen to the right of `i` so far.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "best = max(best, arr[j])", left: "-1", op: "max", right: "18", result: "18" },
            { kind: "vars", items: [{ name: "best", value: "18", state: "new" }] },
          ],
        },
        {
          title: "j = 2: 5 does not beat 18",
          body:
            "Next neighbour: `max(18, 5) = 18`. A smaller value changes nothing - `best` can only stay or grow.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "18", op: "max", right: "5", result: "18" },
            { kind: "vars", items: [{ name: "best", value: "18" }] },
          ],
        },
        {
          title: "The rest: 4, 6, 1",
          body:
            "The remaining cells are 4, 6 and 1. The biggest of them is 6, and `max(18, 6) = 18`, so the whole scan for `i = 0` ends with `best = 18`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "compare", 5: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "muted" },
              ],
            },
            { kind: "calc", left: "18", op: "max", right: "6", result: "18" },
            { kind: "vars", items: [{ name: "best", value: "18" }] },
          ],
        },
        {
          title: "result[0] = 18",
          body:
            "The inner loop is done, so its maximum is written into `result[0]`. One cell finished, five to go.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "result", values: [18, 0, 0, 0, 0, 0], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "best", value: "18" }] },
          ],
        },
        {
          title: "i = 1: best resets, then 5 wins",
          body:
            "Every outer iteration starts a fresh scan: `best` goes back to `-1`. At `j = 2` the first neighbour is 5, so `max(-1, 5) = 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "array", label: "result", values: [18, 0, 0, 0, 0, 0], states: { 0: "found" } },
            { kind: "calc", label: "fresh scan", left: "-1", op: "max", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "new" }] },
          ],
        },
        {
          title: "j = 4: max(5, 6) = 6",
          body:
            "j = 3 carries 4, which does not beat 5. Then j = 4 carries 6: `max(5, 6) = 6`, a new best. The last neighbour, 1, cannot beat 6 either.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "visited", 1: "active", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "best = max(best, arr[j])", left: "5", op: "max", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "new" }] },
          ],
        },
        {
          title: "result[1] = 6",
          body: "Write the scan result down: `result[1] = 6`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "result",
              values: [18, 6, 0, 0, 0, 0],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "i = 2, 3, 4 - shorter suffixes",
          body:
            "`i = 2` scans 4, 6, 1 and gets 6. `i = 3` scans 6, 1 and gets 6. `i = 4` scans just 1 and gets 1.\n\nEach suffix is one shorter, yet the brute force rescans it from scratch - that is the waste.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "result",
              values: [18, 6, 6, 6, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "i = 5: nothing on the right",
          body:
            "For the last index the inner range is empty, so `best` stays at `-1` and `result[5] = -1` - exactly what the problem asks for the last cell.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "array",
              label: "result",
              values: [18, 6, 6, 6, 1, -1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Return [18, 6, 6, 6, 1, -1]",
          body:
            "All six cells are filled. The answer is right, but every cell triggered a full rescan: about n²/2 comparisons in total.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [18, 6, 6, 6, 1, -1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[18, 6, 6, 6, 1, -1]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "suffix-max",
      name: "Suffix maximum table",
      tagline: "Precompute the maximum of every suffix once, then shift the table by one.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(arr)",
        "suffix = [0] * n",
        "suffix[n-1] = arr[n-1]",
        "for i from n-2 down to 0:",
        "    suffix[i] = max(arr[i], suffix[i+1])",
        "result = [-1] * n",
        "for i from 0 to n-2:",
        "    result[i] = suffix[i+1]",
        "return result",
      ],
      code: `def replace_elements(arr):
    n = len(arr)
    suffix = [0] * n
    suffix[-1] = arr[-1]
    for i in range(n - 2, -1, -1):
        suffix[i] = max(arr[i], suffix[i + 1])
    result = [-1] * n
    for i in range(n - 1):
        result[i] = suffix[i + 1]
    return result`,
      steps: [
        {
          title: "suffix[i] = max of arr[i:]",
          body:
            "Instead of scanning right for every cell, keep the greatest value seen so far while walking from the end. `suffix[i]` will hold the maximum of `arr[i:]`.\n\nThe last cell is its own suffix maximum.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "array",
              label: "suffix",
              values: [0, 0, 0, 0, 0, 1],
              states: { 5: "found" },
              caption: "suffix[5] = arr[5] = 1",
            },
          ],
        },
        {
          title: "i = 4: max(6, 1) = 6",
          body: "Extend the suffix one cell left: `max(arr[4], suffix[5]) = max(6, 1) = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 4: "active", 5: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "suffix",
              values: [0, 0, 0, 0, 6, 1],
              states: { 4: "found", 5: "found" },
            },
            { kind: "calc", left: "6", op: "max", right: "1", result: "6" },
          ],
        },
        {
          title: "i = 3: max(4, 6) = 6",
          body:
            "The running maximum can only stay or grow: 4 is below 6, so the suffix maximum at index 3 is still 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 3: "active", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "suffix",
              values: [0, 0, 0, 6, 6, 1],
              states: { 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", left: "4", op: "max", right: "6", result: "6" },
          ],
        },
        {
          title: "i = 2: max(5, 6) = 6",
          body: "5 is also below 6, so `suffix[2] = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 2: "active", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "suffix",
              values: [0, 0, 6, 6, 6, 1],
              states: { 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", left: "5", op: "max", right: "6", result: "6" },
          ],
        },
        {
          title: "i = 1: max(18, 6) = 18",
          body:
            "18 finally beats 6: everything at or left of index 1 is now bounded by 18.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "muted", 1: "active", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "suffix",
              values: [0, 18, 6, 6, 6, 1],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", left: "18", op: "max", right: "6", result: "18" },
          ],
        },
        {
          title: "i = 0: max(17, 18) = 18",
          body:
            "The table is complete: `suffix = [18, 18, 6, 6, 6, 1]`. Each entry is the maximum of the array from that index to the end.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "suffix",
              values: [18, 18, 6, 6, 6, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "suffix[i] = max(arr[i:])",
            },
            { kind: "calc", left: "17", op: "max", right: "18", result: "18" },
          ],
        },
        {
          title: "Shift the table one step left",
          body:
            "`result[i]` needs the greatest element strictly to the right, which is `suffix[i + 1]`. So copy the table shifted: `result[0] = suffix[1] = 18`.\n\nThe last cell takes nothing from the table - it keeps the `-1` seed.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "suffix",
              values: [18, 18, 6, 6, 6, 1],
              states: { 0: "out", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "suffix[1]", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              values: [18, -1, -1, -1, -1, -1],
              states: { 0: "found" },
              caption: "result[0] = suffix[1] = 18",
            },
          ],
        },
        {
          title: "The rest of the shifted copy",
          body:
            "`result = [18, 6, 6, 6, 1, -1]`: every cell takes its right neighbour's suffix maximum, and the last cell keeps -1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "suffix",
              values: [18, 18, 6, 6, 6, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "result",
              values: [18, 6, 6, 6, 1, -1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "Two linear passes and the answer is correct - but the suffix table costs O(n) extra memory. The next approach removes it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [18, 6, 6, 6, 1, -1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[18, 6, 6, 6, 1, -1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "right-to-left-max",
      name: "Right-to-left running max",
      tagline: "One pass from the end: overwrite each cell with the best of what is to its right, then absorb it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = -1                      # greatest value strictly to the right",
        "for i from n-1 down to 0:",
        "    arr[i], best = best, max(best, arr[i])",
        "return arr",
      ],
      code: `def replace_elements(arr):
    best = -1
    for i in range(len(arr) - 1, -1, -1):
        arr[i], best = best, max(best, arr[i])
    return arr`,
      steps: [
        {
          title: "Walk from the end with best = -1",
          body:
            "`best` means the greatest value strictly to the right of `i`. For the last cell nothing is to the right, so `best` starts at `-1` - the exact value the last cell must receive.\n\nThe loop visits indices 5, 4, 3, 2, 1, 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, 1],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "vars", items: [{ name: "best", value: "-1" }] },
          ],
        },
        {
          title: "i = 5: write -1, absorb 1",
          body:
            "Python evaluates the right side first: `max(best, arr[5]) = max(-1, 1) = 1`. Then both assignments happen at once: `arr[5] = -1` and `best = 1`.\n\nThe cell is overwritten, but its old value lives on inside `best`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 6, -1],
              states: { 5: "found" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "new best", left: "-1", op: "max", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "old arr[5]", value: "1", state: "muted" },
                { name: "best", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4: write 1, absorb 6",
          body:
            "The old value at index 4 is 6 and `best` is 1: `max(1, 6) = 6`. So `arr[4]` becomes 1 (the greatest element to its right) and `best` grows to 6.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 4, 1, -1],
              states: { 4: "found", 5: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "new best", left: "1", op: "max", right: "6", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "old arr[4]", value: "6", state: "muted" },
                { name: "best", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: write 6, absorb 4",
          body:
            "`max(6, 4) = 6`: the best on the right stays 6, and `arr[3]` is overwritten with it. The old 4 cannot raise the maximum.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 5, 6, 1, -1],
              states: { 3: "found", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "new best", left: "6", op: "max", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "i = 2: write 6, absorb 5",
          body: "`max(6, 5) = 6` - same story: write 6, keep 6.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 18, 6, 6, 1, -1],
              states: { 2: "found", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "new best", left: "6", op: "max", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "i = 1: write 6, absorb 18",
          body:
            "Now 18 beats the running maximum: `max(6, 18) = 18`. `arr[1]` becomes 6, and everything further left will be compared against 18.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [17, 6, 6, 6, 1, -1],
              states: { 1: "found", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "new best", left: "6", op: "max", right: "18", result: "18" },
            { kind: "vars", items: [{ name: "best", value: "18", state: "new" }] },
          ],
        },
        {
          title: "i = 0: write 18, absorb 17",
          body:
            "Last cell: `max(18, 17) = 18`, so `arr[0] = 18` and `best` stays 18. Every position was written exactly once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [18, 6, 6, 6, 1, -1],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "new best", left: "18", op: "max", right: "17", result: "18" },
            { kind: "vars", items: [{ name: "best", value: "18" }] },
          ],
        },
        {
          title: "Return [18, 6, 6, 6, 1, -1]",
          body:
            "One right-to-left pass, no extra array - the array itself is reused. This is the optimal solution.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [18, 6, 6, 6, 1, -1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[18, 6, 6, 6, 1, -1]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
