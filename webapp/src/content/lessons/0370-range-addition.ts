import type { Lesson } from "../../lib/types";

export const rangeAddition: Lesson = {
  question: 370,
  statement:
    "You have an array of `length` zeros and a list of updates, each `[start, end, inc]`. Every update adds `inc` to every element from index `start` to index `end` inclusive. Return the array after all updates have been applied.",
  example: {
    input: "length = 5, updates = [[1,3,2], [2,4,3], [0,2,-2]]",
    output: "[-2, 0, 3, 5, 3]",
    explanation:
      "After the three range additions: [0,2,2,2,0] → [0,2,5,5,3] → [-2,0,3,5,3].",
  },
  tags: ["Array", "Prefix Sum", "Difference Array"],
  approaches: [
    {
      id: "apply-each-update",
      name: "Apply every update directly",
      tagline: "For each update, loop over its whole range and add inc to each cell. The literal reading of the problem.",
      time: "O(k · n)",
      space: "O(1) extra",
      pseudocode: [
        "result = [0] * length",
        "for start, end, inc in updates:",
        "    for i in range(start, end + 1):",
        "        result[i] += inc",
        "return result",
      ],
      code: `def get_modified_array(length, updates):
    result = [0] * length
    for start, end, inc in updates:
        for i in range(start, end + 1):
            result[i] += inc
    return result`,
      steps: [
        {
          title: "Start with five zeros",
          body:
            "Every position begins at 0, and three updates will be applied on top.\n\nWe do it the most literal way first: for each update, touch every index in its range.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "result", values: [0, 0, 0, 0, 0] },
            {
              kind: "matrix",
              label: "updates",
              rows: [
                [1, 3, 2],
                [2, 4, 3],
                [0, 2, -2],
              ],
              caption: "each row is [start, end, inc]",
            },
          ],
        },
        {
          title: "Update 1: add 2 on [1..3]",
          body:
            "Take the first row `[1, 3, 2]`: `start = 1`, `end = 3`, `inc = 2`. The highlighted range is exactly the indices that must receive +2.\n\nThe inner loop will visit `i = 1, 2, 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "updates",
              rows: [
                [1, 3, 2],
                [2, 4, 3],
                [0, 2, -2],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0, 0],
              window: { from: 1, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "end", value: "3" },
                { name: "inc", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: compute 0 + 2",
          body:
            "Before writing anything, compute the new value: `result[1] + inc = 0 + 2 = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0, 0],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "Write 2, then i = 2 and 3",
          body:
            "The computed 2 is stored. The same addition repeats for the rest of the range: `0 + 2 = 2` at index 2 and index 3.\n\nAfter the first update: `[0, 2, 2, 2, 0]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 2, 2, 2, 0],
              states: { 1: "found", 2: "found", 3: "found" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "Update 2: add 3 on [2..4]",
          body:
            "Next row `[2, 4, 3]`: `start = 2`, `end = 4`, `inc = 3`.\n\nThe array already holds values from update 1, so the inner loop must add to what is there.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "updates",
              rows: [
                [1, 3, 2],
                [2, 4, 3],
                [0, 2, -2],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "array",
              label: "result",
              values: [0, 2, 2, 2, 0],
              window: { from: 2, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "2" },
                { name: "end", value: "4" },
                { name: "inc", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: compute 2 + 3",
          body:
            "`result[2] = 2` from the previous update, so the new value is `2 + 3 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 2, 5, 2, 0],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "i = 3 and 4 finish the range",
          body:
            "`2 + 3 = 5` at index 3, and `0 + 3 = 3` at index 4.\n\nAfter two updates: `[0, 2, 5, 5, 3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 2, 5, 5, 3],
              states: { 3: "found", 4: "found" },
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "Update 3: add -2 on [0..2]",
          body:
            "Last row `[0, 2, -2]`: `start = 0`, `end = 2`, `inc = -2`. A negative increment simply subtracts.\n\nThis touches every index from 0 to 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "updates",
              rows: [
                [1, 3, 2],
                [2, 4, 3],
                [0, 2, -2],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "array",
              label: "result",
              values: [0, 2, 5, 5, 3],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "end", value: "2" },
                { name: "inc", value: "-2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0: compute 0 + (-2)",
          body:
            "`0 + (-2) = -2` - compute first, then store.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [-2, 2, 5, 5, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "0", op: "+", right: "(-2)", result: "-2" },
          ],
        },
        {
          title: "i = 1 and 2 finish the range",
          body:
            "`2 + (-2) = 0` and `5 + (-2) = 3`.\n\nFinal array: `[-2, 0, 3, 5, 3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [-2, 0, 3, 5, 3],
              states: { 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "2", op: "+", right: "(-2)", result: "0" },
            { kind: "calc", left: "5", op: "+", right: "(-2)", result: "3" },
          ],
        },
        {
          title: "Return the array",
          body:
            "All three updates are applied index by index. Correct - but each update costs its full range length, up to `k · n` writes in the worst case.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "[-2, 0, 3, 5, 3]", sub: "3 updates × up to 5 indices each" },
          ],
        },
      ],
    },
    {
      id: "difference-array",
      name: "Difference array",
      tagline: "Record +inc at the start and -inc just after the end, then one prefix-sum pass rebuilds every value.",
      time: "O(k + n)",
      space: "O(1) extra",
      pseudocode: [
        "diff = [0] * length",
        "for start, end, inc in updates:",
        "    diff[start] += inc",
        "    if end + 1 < length:",
        "        diff[end + 1] -= inc",
        "running = 0",
        "for i in range(length):",
        "    running += diff[i]",
        "    diff[i] = running",
        "return diff",
      ],
      code: `def get_modified_array(length, updates):
    diff = [0] * length
    for start, end, inc in updates:
        diff[start] += inc
        if end + 1 < length:
            diff[end + 1] -= inc
    running = 0
    for i in range(length):
        running += diff[i]
        diff[i] = running
    return diff`,
      steps: [
        {
          title: "Start from a zero diff array",
          body:
            "Instead of adding to every index of a range, store only the *change* at its two borders. The array starts all zeros.\n\nA prefix sum later turns those borders into real values.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "diff", values: [0, 0, 0, 0, 0] },
            {
              kind: "matrix",
              label: "updates",
              rows: [
                [1, 3, 2],
                [2, 4, 3],
                [0, 2, -2],
              ],
              caption: "same three updates as before",
            },
          ],
        },
        {
          title: "Update [1, 3, 2]: +2 at index 1",
          body:
            "First mark the start: `diff[1] += 2`, i.e. `0 + 2 = 2`.\n\nFrom index 1 onward the running sum will now be 2 higher.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "updates",
              rows: [
                [1, 3, 2],
                [2, 4, 3],
                [0, 2, -2],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "diff",
              values: [0, 2, 0, 0, 0],
              states: { 1: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "Check the end: end + 1 = 4 < 5",
          body:
            "The range stops at index 3, so the +2 must be cancelled right after it, at index 4.\n\nThe guard is `end + 1 < length`: `4 < 5` is true, so we subtract there: `0 - 2 = -2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 2, 0, 0, -2],
              states: { 1: "active", 4: "compare" },
            },
            { kind: "calc", label: "guard", left: "4", op: "<", right: "5", result: "true" },
            { kind: "calc", left: "0", op: "-", right: "2", result: "-2" },
          ],
        },
        {
          title: "Update [2, 4, 3]: +3 at index 2",
          body:
            "`diff[2] += 3`: `0 + 3 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "updates",
              rows: [
                [1, 3, 2],
                [2, 4, 3],
                [0, 2, -2],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "array",
              label: "diff",
              values: [0, 2, 3, 0, -2],
              states: { 2: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "end + 1 = 5 is not < 5 → skip",
          body:
            "The range ends at the last index, so there is nothing after it to cancel. `5 < 5` is false and no subtraction happens.\n\nThis guard is exactly what prevents an out-of-range write.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 2, 3, 0, -2],
              states: { 2: "active" },
            },
            { kind: "calc", label: "guard", left: "5", op: "<", right: "5", result: "false" },
            { kind: "vars", items: [{ name: "write at index 5", value: "skipped", state: "muted" }] },
          ],
        },
        {
          title: "Update [0, 2, -2]: -2 at index 0",
          body:
            "`diff[0] += (-2)`: `0 + (-2) = -2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "updates",
              rows: [
                [1, 3, 2],
                [2, 4, 3],
                [0, 2, -2],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "array",
              label: "diff",
              values: [-2, 2, 3, 0, -2],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "(-2)", result: "-2" },
          ],
        },
        {
          title: "end + 1 = 3 < 5 → subtract -2",
          body:
            "The range ends at 2, so index 3 cancels it: `diff[3] -= (-2)`, i.e. `0 - (-2) = 2`.\n\nSubtracting a negative adds.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [-2, 2, 3, 2, -2],
              states: { 3: "compare" },
            },
            { kind: "calc", label: "guard", left: "3", op: "<", right: "5", result: "true" },
            { kind: "calc", left: "0", op: "-", right: "(-2)", result: "2" },
          ],
        },
        {
          title: "Borders are set - now prefix sum",
          body:
            "The diff array is `[-2, 2, 3, 2, -2]`. A +inc at `start` and a -inc after `end` means the running sum equals +inc exactly on the range and 0 outside it.\n\nStart `running = 0` and sweep left to right.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why this works",
            text: "Each update contributes +inc from start onward and -inc from end+1 onward. Their sum is +inc only between start and end, 0 everywhere else.",
          },
          visual: [
            { kind: "array", label: "diff", values: [-2, 2, 3, 2, -2] },
            { kind: "vars", items: [{ name: "running", value: "0" }] },
          ],
        },
        {
          title: "i = 0: running = 0 + (-2)",
          body:
            "`0 + (-2) = -2`, and `diff[0]` becomes -2. That is exactly the value all three updates produce at index 0.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [-2, 2, 3, 2, -2],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "(-2)", result: "-2" },
            { kind: "vars", items: [{ name: "running", value: "-2", state: "found" }] },
          ],
        },
        {
          title: "i = 1: -2 + 2 = 0, i = 2: 0 + 3 = 3",
          body:
            "The border at index 1 cancels the +2 from update 1, then index 2 adds 3 from update 2.\n\nRunning: -2 → 0 → 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [-2, 0, 3, 2, -2],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "-2", op: "+", right: "2", result: "0" },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "running", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 3: 3 + 2 = 5, i = 4: 5 + (-2) = 3",
          body:
            "Index 3 adds the +2 that cancels update 3, and index 4 applies the -2 from update 1.\n\nThe running sum ends at 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [-2, 0, 3, 5, 3],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            { kind: "calc", left: "5", op: "+", right: "(-2)", result: "3" },
            { kind: "vars", items: [{ name: "running", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return [-2, 0, 3, 5, 3]",
          body:
            "The same answer as brute force, but each update cost O(1) and the prefix pass cost O(n): `O(k + n)` total instead of `O(k · n)`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "[-2, 0, 3, 5, 3]", sub: "O(k + n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
