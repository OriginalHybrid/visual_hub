import type { Lesson } from "../../lib/types";

export const buildingsWithAnOceanView: Lesson = {
  question: 1762,
  statement:
    "There are `n` buildings in a line, given by `heights`. The ocean is to the right of the line. A building has an ocean view when every building to its right is strictly shorter than it. Return the indices of all buildings with an ocean view, sorted in increasing order.",
  example: {
    input: "heights = [4,2,3,1]",
    output: "[0,2,3]",
    explanation:
      "Building 1 (height 2) is blocked by building 2 (height 3). Buildings 0 (4), 2 (3) and 3 (1) are each taller than everything to their right.",
  },
  tags: ["Array", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-force-scan",
      name: "Brute force scan",
      tagline: "For every building, check all buildings to its right.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for i in 0..n-1:",
        "    sees = True",
        "    for j in i+1..n-1:",
        "        if heights[j] >= heights[i]:",
        "            sees = False; break",
        "    if sees: result.append(i)",
        "return result",
      ],
      code: `def find_buildings(heights):
    result = []
    n = len(heights)
    for i in range(n):
        sees = True
        for j in range(i + 1, n):
            if heights[j] >= heights[i]:
                sees = False
                break
        if sees:
            result.append(i)
    return result`,
      steps: [
        {
          title: "i = 0: scan everything to the right",
          body:
            "A building sees the ocean only if nothing to its right is at least as tall. Fix `i` and walk `j` from `i+1` to the end; `sees` stays True unless a comparison fails.\n\nStart with i = 0, height 4.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "j will visit 1, 2, 3",
            },
            {
              kind: "vars",
              items: [
                { name: "sees", value: "True" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "j = 1: 2 ≥ 4? No",
          body:
            "Compare the neighbor with the current building: `heights[1] = 2` against `heights[0] = 4`.\n\n2 is not ≥ 4, so building 1 does not block the view. Move j to 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "≥", right: "4", result: "no" },
          ],
        },
        {
          title: "j = 2: 3 ≥ 4? No",
          body:
            "The next building is 3 tall - still shorter than 4. No block, keep scanning.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "≥", right: "4", result: "no" },
          ],
        },
        {
          title: "j = 3: 1 ≥ 4? No",
          body:
            "Last comparison for i = 0: `1 ≥ 4` is false. No building to the right is at least as tall, so the view from 0 is clear.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "≥", right: "4", result: "no" },
          ],
        },
        {
          title: "j runs out → append 0",
          body:
            "The inner loop finished without a break, so `sees` is still True and `result.append(0)` runs.\n\nBuilding 0 is the tallest overall, so its view was guaranteed - the code just proved it by elimination.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "sees", value: "True" },
                { name: "result", value: "[0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 3 ≥ 2 → blocked",
          body:
            "Building 1 is only 2 tall and its neighbor is 3. `3 ≥ 2` is True, so `sees = False` and the loop breaks immediately.\n\nOne blocker is enough - nothing further right needs checking.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "≥", right: "2", result: "yes" },
            { kind: "vars", items: [{ name: "sees", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "i = 2: 1 ≥ 3? No",
          body:
            "For building 2 (height 3) the only building right of it is height 1: `1 ≥ 3` is false, so j runs out immediately.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "visited", 1: "out", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "≥", right: "3", result: "no" },
          ],
        },
        {
          title: "append 2",
          body: "The scan finished clean, so building 2 joins the result: `[0, 2]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "found", 1: "out", 2: "found", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "result", value: "[0, 2]", state: "new" }] },
          ],
        },
        {
          title: "i = 3: nothing to its right",
          body:
            "The last building's inner loop is empty - `range(4, 4)` yields nothing - so `sees` stays True and 3 is appended trivially.\n\nThe ocean is literally next to it.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "found", 1: "out", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[0, 2, 3]", state: "new" }] },
          ],
        },
        {
          title: "Return [0, 2, 3]",
          body:
            "Indices were appended in increasing order, exactly as required. The cost: building i scans up to n-i neighbors, about n²/2 comparisons in total.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "[0, 2, 3]", sub: "O(n²) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Keep candidates in a stack with strictly decreasing heights; a new tall building pops everything it blocks.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = []          # candidate indices, heights decreasing",
        "for i, h in enumerate(heights):",
        "    while result and heights[result[-1]] <= h:",
        "        result.pop()       # h blocks the stored building",
        "    result.append(i)",
        "return result",
      ],
      code: `def find_buildings(heights):
    result = []
    for i, h in enumerate(heights):
        while result and heights[result[-1]] <= h:
            result.pop()
        result.append(i)
    return result`,
      steps: [
        {
          title: "A stack of candidates",
          body:
            "The stack holds indices whose heights strictly decrease from bottom to top. When a new building is at least as tall as the top, the top can never see the ocean - pop it. Otherwise push the new index.\n\nStart empty at i = 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "stack", label: "result", items: [], topLabel: "top" },
            { kind: "bars", label: "heights", values: [4, 2, 3, 1], pointers: [{ name: "i", index: 0 }] },
          ],
        },
        {
          title: "i = 0: push 0",
          body:
            "h = 4. The stack is empty, so the while check has nothing to compare - skip it and push 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [{ value: "0 (h=4)", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "i = 1: 4 ≤ 2? No",
          body:
            "The top of the stack is 0 with height 4. Is `4 ≤ 2`? No - building 1 is shorter, so it does not block building 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "result", items: [{ value: "0 (h=4)", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "4", op: "≤", right: "2", result: "no" },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "push 1",
          body:
            "No pop happened, so append i = 1. The stack is now [0, 1] with heights 4 then 2 - still decreasing.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [{ value: "0 (h=4)" }, { value: "1 (h=2)", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "i = 2: 2 ≤ 3 → pop 1",
          body:
            "h = 3 and the top is 1 with height 2. `2 ≤ 3` is True: building 1 is shorter than 3 and sits to its left, so 3 blocks its ocean view forever.\n\nPop 1 - it is removed from the candidates.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why ≤ and not <",
            text: "Equal height also blocks the view - a building exactly as tall to the right hides the ocean. Using < would keep both indices and return a wrong answer.",
          },
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [{ value: "0 (h=4)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: "≤", right: "3", result: "yes" },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "Still 4 ≤ 3? No → stop",
          body:
            "The while re-checks with the new top: `4 ≤ 3` is false. The popping stops.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "result", items: [{ value: "0 (h=4)", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "4", op: "≤", right: "3", result: "no" },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "push 2",
          body:
            "Now append i = 2. The stack is [0, 2] with heights 4 then 3 - decreasing again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [{ value: "0 (h=4)" }, { value: "2 (h=3)", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "visited", 1: "out", 2: "active", 3: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "i = 3: 3 ≤ 1? No",
          body:
            "h = 1, top height 3. `3 ≤ 1` is false, so nothing is popped - the last building is shorter than its left neighbor.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [{ value: "0 (h=4)" }, { value: "2 (h=3)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "3", op: "≤", right: "1", result: "no" },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "push 3",
          body:
            "Append the last index. The stack is [0, 2, 3] with heights 4, 3, 1 - every remaining candidate.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [
                { value: "0 (h=4)" },
                { value: "2 (h=3)" },
                { value: "3 (h=1)", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "found", 1: "out", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return [0, 2, 3]",
          body:
            "The surviving stack is exactly the answer, already in increasing index order. Each index is pushed once and popped at most once, so the loop is O(n).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "[0, 2, 3]", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "right-to-left-max",
      name: "Right-to-left max",
      tagline: "Walk from the ocean inward, remembering the tallest height seen so far.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "tallest = 0                 # highest building seen to the right",
        "for i from n-1 down to 0:",
        "    if heights[i] > tallest:",
        "        result.append(i)",
        "        tallest = heights[i]",
        "result.reverse()",
        "return result",
      ],
      code: `def find_buildings(heights):
    result = []
    tallest = 0
    for i in range(len(heights) - 1, -1, -1):
        if heights[i] > tallest:
            result.append(i)
            tallest = heights[i]
    result.reverse()
    return result`,
      steps: [
        {
          title: "Scan from the ocean inward",
          body:
            "Instead of asking every building if something taller is to its right, walk right to left carrying the tallest height seen so far. `tallest` starts at 0 - the ocean horizon.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              pointers: [{ name: "i", index: 3 }],
              caption: "i moves 3 → 2 → 1 → 0",
            },
            { kind: "vars", items: [{ name: "tallest", value: "0" }] },
          ],
        },
        {
          title: "i = 3: 1 > 0 → sees the ocean",
          body:
            "The rightmost building has nothing to its right, so 1 beats the horizon 0. Append 3 and raise `tallest` to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: ">", right: "0", result: "yes" },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[3]", state: "new" },
                { name: "tallest", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 3 > 1 → append 2",
          body:
            "The tallest building to the right of 2 is height 1. Since `3 > 1`, building 2 has an unobstructed view: append 2 and raise `tallest` to 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "1", result: "yes" },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 2: "active", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[3, 2]", state: "new" },
                { name: "tallest", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 > 3? No → blocked",
          body:
            "Building 1 is 2 tall but building 2 to its right is 3. `2 > 3` is false, so 1 gets no view and nothing changes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "3", result: "no" },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 1: "active", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[3, 2]" },
                { name: "tallest", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 4 > 3 → append 0",
          body:
            "The tallest to the right is 3, and `4 > 3` - the first building sees the ocean too. Append 0 and set `tallest` to 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: ">", right: "3", result: "yes" },
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 3, 1],
              states: { 0: "active", 1: "out", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[3, 2, 0]", state: "new" },
                { name: "tallest", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Reverse the collected indices",
          body:
            "Indices were discovered from right to left, so the list is descending. `result.reverse()` turns it into the required increasing order: [0, 2, 3].",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "after reverse",
            },
          ],
        },
        {
          title: "Return [0, 2, 3]",
          body:
            "One pass, one running maximum, no stack - O(n) time with O(1) extra space beyond the output.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[0, 2, 3]", sub: "O(n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
