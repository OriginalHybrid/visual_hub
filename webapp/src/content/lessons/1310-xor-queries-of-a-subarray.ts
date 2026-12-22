import type { Lesson } from "../../lib/types";

export const xorQueriesOfASubarray: Lesson = {
  question: 1310,
  statement:
    "Given an array `arr` and a list of `queries` where `queries[j] = [left, right]`, return the XOR of the elements `arr[left] ^ arr[left+1] ^ ... ^ arr[right]` for every query.",
  example: {
    input: "arr = [1, 3, 4, 8], queries = [[0, 1], [1, 2], [0, 3], [3, 3]]",
    output: "[2, 7, 14, 8]",
    explanation:
      "[0,1] → 1 ^ 3 = 2 · [1,2] → 3 ^ 4 = 7 · [0,3] → 1 ^ 3 ^ 4 ^ 8 = 14 · [3,3] → 8.",
  },
  tags: ["Array", "Bit Manipulation", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Answer each query by re-XORing its whole window from scratch.",
      time: "O(n · q)",
      space: "O(1) extra",
      pseudocode: [
        "answer = []",
        "for left, right in queries:",
        "    value = 0",
        "    for i in range(left, right + 1):",
        "        value ^= arr[i]",
        "    answer.append(value)",
        "return answer",
      ],
      code: `def xor_queries(arr, queries):
    answer = []
    for left, right in queries:
        value = 0
        for i in range(left, right + 1):
            value ^= arr[i]
        answer.append(value)
    return answer`,
      steps: [
        {
          title: "Query 1: [0, 1]",
          body:
            "Every query is independent: XOR the elements from `left` to `right`, then start over for the next query. The window marks the range this query covers.\n\n`value` starts at 0 - the XOR identity - so the first XOR simply copies the first element.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 1 },
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1],
                [1, 2],
                [0, 3],
                [3, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "one row per query",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "0" },
                { name: "answer", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "XOR the window: 0^1=1, 1^3=2",
          body:
            "Run the inner loop over both cells: `0 ^ 1 = 1`, then `1 ^ 3 = 2`.\n\nThe running value is carried from cell to cell - that is what makes this a fold instead of a fresh sum each time.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 1 },
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            {
              kind: "calc",
              left: "1",
              op: "^",
              right: "3",
              result: "2",
              verdict: "match",
              verdictText: "query [0,1] → 2",
            },
            { kind: "vars", items: [{ name: "value", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Append 2 → next query [1, 2]",
          body:
            "The scan is done, so `answer.append(2)` stores it: `answer = [2]`.\n\nThe next query slides the window to [1, 2] and `value` is reset to 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 1, to: 2 },
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1],
                [1, 2],
                [0, 3],
                [3, 3],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "answer", value: "[2]", state: "found" },
                { name: "value", value: "0 (reset)" },
              ],
            },
          ],
        },
        {
          title: "0 ^ 3 = 3",
          body:
            "`value = 0` again, then the first cell of the new window: `0 ^ 3 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 1, to: 2 },
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "^", right: "3", result: "3" },
          ],
        },
        {
          title: "3 ^ 4 = 7",
          body:
            "`3 ^ 4 = 7` - the XOR of arr[1..2]. The window is exhausted, so 7 is the second answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 1, to: 2 },
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "^",
              right: "4",
              result: "7",
              verdict: "match",
              verdictText: "query [1,2] → 7",
            },
          ],
        },
        {
          title: "Append 7 → query [0, 3]",
          body:
            "`answer = [2, 7]`. The third query spans the whole array, so this scan runs four times - the width of the window is exactly the cost.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 3 },
              states: {},
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1],
                [1, 2],
                [0, 3],
                [3, 3],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "active",
                "2,1": "active",
              },
            },
            { kind: "vars", items: [{ name: "answer", value: "[2, 7]", state: "found" }] },
          ],
        },
        {
          title: "0 ^ 1 = 1",
          body: "Reset and start the wide window at the left edge: `0 ^ 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 3 },
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
          ],
        },
        {
          title: "1 ^ 3 = 2",
          body:
            "`1 ^ 3 = 2`. The running value never restarts in the middle of a query - each cell is folded into it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 3 },
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "^", right: "3", result: "2" },
          ],
        },
        {
          title: "2 ^ 4 = 6, then 6 ^ 8 = 14",
          body:
            "Two cells left: `2 ^ 4 = 6` and `6 ^ 8 = 14`.\n\nFour XORs for one query - and a query could be as wide as the whole array.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 3 },
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "2", op: "^", right: "4", result: "6" },
            {
              kind: "calc",
              left: "6",
              op: "^",
              right: "8",
              result: "14",
              verdict: "match",
              verdictText: "query [0,3] → 14",
            },
          ],
        },
        {
          title: "Append 14 → last query [3, 3]",
          body:
            "`answer = [2, 7, 14]`. The last query is a single cell, so one XOR finishes the job.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 3, to: 3 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "left", index: 3 }, { name: "right", index: 3, tone: "mint" }],
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1],
                [1, 2],
                [0, 3],
                [3, 3],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
                "3,0": "active",
                "3,1": "active",
              },
            },
            { kind: "vars", items: [{ name: "answer", value: "[2, 7, 14]", state: "found" }] },
          ],
        },
        {
          title: "0 ^ 8 = 8",
          body:
            "`0 ^ 8 = 8`: a one-cell query is just that cell. Append it and every query is answered.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 3, to: 3 },
              states: { 3: "visited" },
              pointers: [{ name: "right", index: 3 }],
            },
            { kind: "calc", left: "0", op: "^", right: "8", result: "8" },
          ],
        },
        {
          title: "Return [2, 7, 14, 8]",
          body:
            "The loop over queries is finished, so the collected list is returned.\n\nCorrect, but each query pays for its own width: with q queries over n elements this is O(n · q).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queries → answers",
              values: [2, 7, 14, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: ["[0,1]", "[1,2]", "[0,3]", "[3,3]"],
            },
            { kind: "answer", label: "return", value: "[2, 7, 14, 8]", sub: "8 XORs for 4 queries" },
          ],
        },
      ],
    },
    {
      id: "prefix-xor",
      name: "Prefix XOR",
      tagline: "Precompute the XOR of every prefix, then each query is one XOR of two prefix values.",
      time: "O(n + q)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0] * (n + 1)",
        "for i in range(n):",
        "    prefix[i + 1] = prefix[i] ^ arr[i]",
        "answer = []",
        "for left, right in queries:",
        "    answer.append(prefix[right + 1] ^ prefix[left])",
        "return answer",
      ],
      code: `def xor_queries(arr, queries):
    n = len(arr)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] ^ arr[i]
    answer = []
    for left, right in queries:
        answer.append(prefix[right + 1] ^ prefix[left])
    return answer`,
      steps: [
        {
          title: "prefix[0] = 0 is the identity",
          body:
            "`prefix[k]` will hold `arr[0] ^ ... ^ arr[k-1]`, so the prefix table has one extra slot in front.\n\nThe leading 0 matters: `x ^ 0 = x`, so `prefix[right + 1] ^ prefix[left]` also works when `left = 0`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, "?", "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found" },
              caption: "prefix[k] = XOR of the first k elements",
            },
          ],
        },
        {
          title: "i = 0: prefix[1] = 0 ^ 1 = 1",
          body:
            "Each new prefix cell is the previous prefix XORed with one more element: `prefix[1] = prefix[0] ^ arr[0] = 0 ^ 1 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, "?", "?", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 1: prefix[2] = 1 ^ 3 = 2",
          body:
            "`prefix[2] = prefix[1] ^ arr[1] = 1 ^ 3 = 2` - the XOR of the first two elements.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, "?", "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "1", op: "^", right: "3", result: "2" },
          ],
        },
        {
          title: "i = 2: prefix[3] = 2 ^ 4 = 6",
          body: "`2 ^ 4 = 6`, so `prefix[3] = 1 ^ 3 ^ 4`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 6, "?"],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "2", op: "^", right: "4", result: "6" },
          ],
        },
        {
          title: "i = 3: prefix[4] = 6 ^ 8 = 14",
          body:
            "The last prefix is the XOR of the entire array: `6 ^ 8 = 14`.\n\nThe table is complete: `[0, 1, 2, 6, 14]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 6, 14],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "visited", 4: "found" },
            },
            { kind: "calc", left: "6", op: "^", right: "8", result: "14" },
          ],
        },
        {
          title: "Query [0, 1]: prefix[2] ^ prefix[0]",
          body:
            "The XOR of arr[0..1] is `prefix[2] ^ prefix[0] = 2 ^ 0 = 2`.\n\nWhy: `prefix[2] = 1 ^ 3` and `prefix[0] = 0`, so nothing is removed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 6, 14],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "compare", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "2 ^ 0", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "^", right: "0", result: "2" },
          ],
        },
        {
          title: "Query [1, 2]: 6 ^ 1 = 7",
          body:
            "`prefix[3] = 1 ^ 3 ^ 4` and `prefix[1] = 1`. The 1 appears twice, so it cancels (`x ^ x = 0`) and `3 ^ 4 = 7` is left.\n\n`6 ^ 1 = 7`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 1, to: 2 },
              states: { 1: "active", 2: "active" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 6, 14],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "compare", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "6 ^ 1", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "^", right: "1", result: "7" },
          ],
        },
        {
          title: "Query [0, 3]: 14 ^ 0 = 14",
          body:
            "`prefix[4] ^ prefix[0] = 14 ^ 0 = 14` - the whole array, unchanged by the identity.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 3 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 6, 14],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "compare", 4: "active" },
              connectors: [{ from: 0, to: 4, label: "14 ^ 0", tone: "amber" }],
            },
            { kind: "calc", left: "14", op: "^", right: "0", result: "14" },
          ],
        },
        {
          title: "Query [3, 3]: 14 ^ 6 = 8",
          body:
            "`prefix[4] = 1 ^ 3 ^ 4 ^ 8` and `prefix[3] = 1 ^ 3 ^ 4`. The shared part cancels, leaving 8: `14 ^ 6 = 8`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 4, 8],
              window: { from: 3, to: 3 },
              states: { 3: "active" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 2, 6, 14],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "compare", 4: "active" },
              connectors: [{ from: 2, to: 4, label: "14 ^ 6", tone: "amber" }],
            },
            { kind: "calc", left: "14", op: "^", right: "6", result: "8" },
          ],
        },
        {
          title: "Return [2, 7, 14, 8]",
          body:
            "One pass builds the table, then each query costs a single XOR: O(n + q) time.\n\nThe table itself costs O(n) extra memory - the next approach stores the same information inside `arr`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [2, 7, 14, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 7, 14, 8]", sub: "O(n + q) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "in-place-prefix",
      name: "In-place prefix XOR",
      tagline: "Overwrite arr with its own prefix XORs, then each query removes the part before left.",
      time: "O(n + q)",
      space: "O(1) extra",
      pseudocode: [
        "for i in range(1, len(arr)):",
        "    arr[i] ^= arr[i - 1]",
        "answer = []",
        "for left, right in queries:",
        "    if left == 0:",
        "        answer.append(arr[right])",
        "    else:",
        "        answer.append(arr[right] ^ arr[left - 1])",
        "return answer",
      ],
      code: `def xor_queries(arr, queries):
    for i in range(1, len(arr)):
        arr[i] ^= arr[i - 1]
    answer = []
    for left, right in queries:
        if left == 0:
            answer.append(arr[right])
        else:
            answer.append(arr[right] ^ arr[left - 1])
    return answer`,
      steps: [
        {
          title: "i = 1: arr[1] = 3 ^ 1 = 2",
          body:
            "Turn `arr` itself into the prefix table: each cell absorbs everything to its left.\n\n`arr[1] ^= arr[0]` → `3 ^ 1 = 2`, so arr[1] now holds `1 ^ 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr (updated in place)",
              values: [1, 2, 4, 8],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              caption: "cell 1 was 3, now 1 ^ 3",
            },
            { kind: "calc", left: "3", op: "^", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 2: arr[2] = 4 ^ 2 = 6",
          body:
            "`arr[2] ^= arr[1]` → `4 ^ 2 = 6`. Because arr[1] is already a prefix, one XOR extends it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr (updated in place)",
              values: [1, 2, 6, 8],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "4", op: "^", right: "2", result: "6" },
          ],
        },
        {
          title: "i = 3: arr[3] = 8 ^ 6 = 14",
          body:
            "`8 ^ 6 = 14`. The array is now its own prefix table: `arr[k] = original[0] ^ ... ^ original[k]`.\n\nNo extra list was needed - the old values were consumed as we went.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr (updated in place)",
              values: [1, 2, 6, 14],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "8", op: "^", right: "6", result: "14" },
          ],
        },
        {
          title: "Query [0, 1]: left == 0 → arr[1] = 2",
          body:
            "When `left` is 0 there is nothing to remove, so the range XOR is just the prefix at `right`: `arr[1] = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr = prefix",
              values: [1, 2, 6, 14],
              states: { 1: "active" },
              pointers: [{ name: "right", index: 1 }],
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1],
                [1, 2],
                [0, 3],
                [3, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "vars", items: [{ name: "answer", value: "[2]", state: "new" }] },
          ],
        },
        {
          title: "Query [1, 2]: arr[2] ^ arr[0] = 7",
          body:
            "Now `left > 0`, so the prefix before `left` must be removed: `arr[right] ^ arr[left - 1]`.\n\n`6 ^ 1 = 7` - the leading 1 cancels against the 1 inside 6.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr = prefix",
              values: [1, 2, 6, 14],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "right", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "6 ^ 1", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "^", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "answer", value: "[2, 7]", state: "new" }] },
          ],
        },
        {
          title: "Query [0, 3]: left == 0 → arr[3] = 14",
          body:
            "Again `left == 0`, so read the prefix directly: `arr[3] = 14`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr = prefix",
              values: [1, 2, 6, 14],
              states: { 3: "active" },
              pointers: [{ name: "right", index: 3 }],
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1],
                [1, 2],
                [0, 3],
                [3, 3],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "active",
                "2,1": "active",
              },
            },
            { kind: "vars", items: [{ name: "answer", value: "[2, 7, 14]", state: "new" }] },
          ],
        },
        {
          title: "Query [3, 3]: arr[3] ^ arr[2] = 8",
          body:
            "`14 ^ 6 = 8`: the prefix up to index 2 is stripped off, leaving exactly `arr[3]`.\n\nA one-cell query and a wide query now cost the same.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr = prefix",
              values: [1, 2, 6, 14],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "right", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "14 ^ 6", tone: "amber" }],
            },
            { kind: "calc", left: "14", op: "^", right: "6", result: "8" },
          ],
        },
        {
          title: "Return [2, 7, 14, 8]",
          body:
            "Every query is answered with at most one XOR, and the prefix table lived inside the input array.\n\nThis is the reference solution: O(n + q) time with O(1) extra space (the output list aside).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [2, 7, 14, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 7, 14, 8]", sub: "O(n + q) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
