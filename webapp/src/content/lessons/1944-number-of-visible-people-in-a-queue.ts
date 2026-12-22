import type { Lesson } from "../../lib/types";

export const numberOfVisiblePeopleInAQueue: Lesson = {
  question: 1944,
  statement:
    "There are `n` people standing in a queue, and `heights[i]` is the height of the i-th person. Person i can see person j (with j > i) if every person standing between them is shorter than both of them. Return an array `answer` where `answer[i]` is the number of people person i can see to their right.",
  example: {
    input: "heights = [10,6,8,5,11,9]",
    output: "[3,1,2,1,1,0]",
    explanation:
      "Person 0 (height 10) sees 6, 8 and 11 - the 9 is hidden behind the taller 11.",
  },
  tags: ["Array", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For each person, walk right keeping the tallest blocker seen so far.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "answer = [0] * n",
        "for i in 0..n-1:",
        "    tallest = 0",
        "    for j in i+1..n-1:",
        "        if tallest < heights[i] and tallest < heights[j]: answer[i] += 1",
        "        tallest = max(tallest, heights[j])",
        "        if heights[j] >= heights[i]: break",
        "return answer",
      ],
      code: `def can_see_persons_count(heights):
    n = len(heights)
    answer = [0] * n
    for i in range(n):
        tallest = 0
        for j in range(i + 1, n):
            if tallest < heights[i] and tallest < heights[j]:
                answer[i] += 1
            tallest = max(tallest, heights[j])
            if heights[j] >= heights[i]:
                break
    return answer`,
      steps: [
        {
          title: "Everyone looks right",
          body:
            "Fix a person `i` and walk `j` to the right. `tallest` is the tallest person strictly between `i` and `j` - the only thing that can block the view.\n\nPerson `j` is visible when `tallest < heights[i]` **and** `tallest < heights[j]`. Start with `i = 0` (height 10) and `tallest = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "tallest", value: "0" },
                { name: "answer[0]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1 (6): 0 < 6 → visible",
          body:
            "Nothing stands between 0 and 1, so `tallest = 0`. Both checks pass: `0 < 10` and `0 < 6`.\n\n`answer[0]` becomes 1. Then the 6 enters the blocker set: `tallest = 6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "sees", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "tallest", value: "6", state: "new" },
                { name: "answer[0]", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 2 (8): 6 < 8 → visible",
          body:
            "Between 0 and 2 sits the 6, so `tallest = 6`. It is below both heights: `6 < 10` and `6 < 8`.\n\nCount another one - `answer[0] = 2` - and `tallest` rises to 8.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "sees", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "tallest", value: "8", state: "new" },
                { name: "answer[0]", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 3 (5): 8 blocks it",
          body:
            "Now `tallest = 8`, the 8 at index 2. The person at 3 is only 5 tall: `8 < 5` is false, so the 8 hides them.\n\nNo count, and `tallest` stays 8.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "8 blocks 5", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "tallest", value: "8" },
                { name: "8 < 5?", value: "no", state: "muted" },
                { name: "answer[0]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "j = 4 (11): 8 < 11 → visible",
          body:
            "The 11 is taller than the 8 in between, and `tallest < heights[i]` still holds (`8 < 10`). Both checks pass (`8 < 11` too), so the 11 is visible: `answer[0] = 3`.\n\n`tallest` becomes 11.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "sees", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "tallest", value: "11", state: "new" },
                { name: "answer[0]", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "11 ≥ 10 → stop for i = 0",
          body:
            "Someone at least as tall as you blocks everything beyond: `11 ≥ 10`, so `break`. Person 0 is done with 3 visible people - the 9 at index 5 can never be seen through the 11.\n\nThen `i` moves on.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "found", 4: "active", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "heights[j]", value: "11" },
                { name: "heights[i]", value: "10" },
                { name: "11 ≥ 10", value: "break", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Every start checked → [3,1,2,1,1,0]",
          body:
            "The same scan for the other starts: from the 6 you see only the 8; from the 8 you see the 5 and the 11; from the 5 only the 11; from the 11 only the 9; the last person sees nobody.\n\nThe answer is `[3,1,2,1,1,0]`. Correct, but each of the n starts may scan n people - O(n²).",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "The cost",
            text: "On a decreasing queue every start scans to the end: n(n-1)/2 checks. For n = 100,000 that is 5 billion.",
          },
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [3, 1, 2, 1, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "visible people to the right of each index",
            },
            { kind: "answer", label: "return", value: "[3,1,2,1,1,0]", sub: "brute force · O(n²)" },
          ],
        },
      ],
    },
    {
      id: "stack-right-to-left",
      name: "Monotonic stack (right to left)",
      tagline: "Walk from the right and keep a skyline on the stack: everyone still visible from where you stand.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "answer = [0] * n",
        "stack = []                 # indices; heights decrease bottom → top",
        "for i in n-1 down to 0:",
        "    count = 0",
        "    while stack and heights[stack[-1]] < heights[i]:",
        "        stack.pop(); count += 1",
        "    answer[i] = count + 1 if stack else count",
        "    if stack and heights[stack[-1]] == heights[i]: stack.pop()",
        "    stack.append(i)",
        "return answer",
      ],
      code: `def can_see_persons_count(heights):
    n = len(heights)
    answer = [0] * n
    stack = []
    for i in range(n - 1, -1, -1):
        count = 0
        while stack and heights[stack[-1]] < heights[i]:
            stack.pop()
            count += 1
        answer[i] = count + 1 if stack else count
        if stack and heights[stack[-1]] == heights[i]:
            stack.pop()
        stack.append(i)
    return answer`,
      steps: [
        {
          title: "The stack is the skyline",
          body:
            "Read the stack from the **top down** and you get exactly the people person `i` can see: the nearest one first, each taller than the last. The heights decrease from bottom to top.\n\nWe walk `i` from right to left, so everyone on the stack is already to the right of `i`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              pointers: [{ name: "start", index: 5 }],
            },
            { kind: "stack", label: "stack · height·index", items: [], topLabel: "top" },
          ],
        },
        {
          title: "i = 5 (9): empty → sees 0",
          body:
            "The last person has nobody to the right: the stack is empty, so `count = 0` and `answer[5] = 0`.\n\nPush them - they become the first entry of the skyline.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "stack", label: "stack · height·index", items: [{ value: "9·5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "answer[5]", value: "0", state: "found" }] },
          ],
        },
        {
          title: "i = 4 (11): pop the 9",
          body:
            "Compare the top with us: `9 < 11`, so the 9 is visible from here and gets popped - `count = 1`. A taller person in front also means the 9 can never be seen from further left again.\n\nStack is empty after that: `answer[4] = 1`. Push 11.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 4, to: 5, label: "sees 9", tone: "mint" }],
            },
            { kind: "stack", label: "stack · height·index", items: [{ value: "11·4", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "answer[4]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 3 (5): 11 stays → sees 1",
          body:
            "The top is 11 and `11 < 5` is false - nothing to pop. But the stack is not empty, so the 11 itself is visible (and blocks everything behind it): `answer[3] = 0 + 1 = 1`.\n\nPush the 5: it hides nothing yet.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 3: "active", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack · height·index",
              items: [{ value: "11·4" }, { value: "5·3", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "answer[3]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 2 (8): pop the 5",
          body:
            "`5 < 8` - pop, `count = 1`. The next top is 11 and `11 < 8` is false, so it stays and is visible too: `answer[2] = 1 + 1 = 2`.\n\nPush the 8; the stack is now 11, 8.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 2: "active", 3: "compare", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "sees 5", tone: "mint" }, { from: 2, to: 4, label: "sees 11", tone: "accent" }],
            },
            {
              kind: "stack",
              label: "stack · height·index",
              items: [{ value: "11·4" }, { value: "8·2", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "answer[2]", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1 (6): 8 stays → sees 1",
          body:
            "`8 < 6` is false - no pops. The 8 is the first person at least as tall, so it is visible and blocks the 11 behind it: `answer[1] = 0 + 1 = 1`.\n\nPush the 6. The skyline is 11, 8, 6.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 1: "active", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack · height·index",
              items: [{ value: "11·4" }, { value: "8·2" }, { value: "6·1", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "answer[1]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 0 (10): pop 6 and 8",
          body:
            "`6 < 10` → pop, count 1. `8 < 10` → pop, count 2. Then 11 is not smaller, so it stays and is visible: `answer[0] = 2 + 1 = 3`.\n\nPush the 10 - and note the equal-height check: if the top had exactly our height, we would pop it too, because we are closer to the left and hide it completely.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why popping is safe",
            text: "A popped person is shorter than i and stands behind i for everyone on the left - they can never be seen again. Each index is pushed and popped at most once, so the whole loop is O(n).",
          },
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "active", 1: "compare", 2: "compare", 4: "visited" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 2, label: "sees 8", tone: "mint" }, { from: 0, to: 4, label: "sees 11", tone: "accent" }],
            },
            {
              kind: "stack",
              label: "stack · height·index",
              items: [{ value: "11·4" }, { value: "10·0", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "answer[0]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return [3,1,2,1,1,0]",
          body:
            "Every person was pushed once and popped at most once, so the sweep is linear.\n\nThe result matches the brute force - but in O(n) instead of O(n²).",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [3, 1, 2, 1, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "answer", label: "return", value: "[3,1,2,1,1,0]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "stack-left-to-right",
      name: "Monotonic stack (left to right)",
      tagline: "Let people wait on the stack; a taller newcomer settles them all at once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "answer = [0] * n",
        "stack = []                 # indices still waiting",
        "for i, h in enumerate(heights):",
        "    while stack and heights[stack[-1]] < h:",
        "        answer[stack.pop()] += 1",
        "    if stack:",
        "        answer[stack[-1]] += 1",
        "    if stack and heights[stack[-1]] == h:",
        "        stack.pop()",
        "    stack.append(i)",
        "return answer",
      ],
      code: `def can_see_persons_count(heights):
    n = len(heights)
    answer = [0] * n
    stack = []
    for i, h in enumerate(heights):
        while stack and heights[stack[-1]] < h:
            answer[stack.pop()] += 1
        if stack:
            answer[stack[-1]] += 1
        if stack and heights[stack[-1]] == h:
            stack.pop()
        stack.append(i)
    return answer`,
      steps: [
        {
          title: "Unresolved people wait on the stack",
          body:
            "Sweep left to right. The stack holds indices of people who still have something to the right they might see - heights decreasing from bottom to top.\n\nFor `i = 0` (height 10) the stack is empty, so push 0. No answer changes yet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack · height·index", items: [{ value: "10·0", state: "active" }], topLabel: "top" },
            { kind: "array", label: "answer", values: [0, 0, 0, 0, 0, 0], caption: "nothing resolved yet" },
          ],
        },
        {
          title: "i = 1 (6): the 10 sees the 6",
          body:
            "`10 < 6` is false - nobody is popped. But the stack is not empty: the person on top (10) can see the newcomer 6, so `answer[0] += 1`.\n\nThe 10 stays because it may still see further, and the 6 is pushed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "sees", tone: "mint" }],
            },
            {
              kind: "stack",
              label: "stack · height·index",
              items: [{ value: "10·0" }, { value: "6·1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "answer", values: [1, 0, 0, 0, 0, 0], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 2 (8): pop the 6, then 10 sees 8",
          body:
            "`6 < 8` → the 6 is popped and `answer[1] += 1`: it sees the 8. Now `10 < 8` is false, so the 10 stays - and it also sees the 8: `answer[0] += 1`.\n\nPush the 8. Answers so far: 2 for the 10, 1 for the 6.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "active", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "sees 8", tone: "mint" }, { from: 0, to: 2, label: "sees 8", tone: "accent" }],
            },
            {
              kind: "stack",
              label: "stack · height·index",
              items: [{ value: "10·0" }, { value: "8·2", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "answer", values: [2, 1, 0, 0, 0, 0], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "i = 3 (5): the 8 sees the 5",
          body:
            "`8 < 5` is false - no pops. The 8 on top sees the 5: `answer[2] += 1`. Push the 5.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "sees", tone: "mint" }],
            },
            {
              kind: "stack",
              label: "stack · height·index",
              items: [{ value: "10·0" }, { value: "8·2" }, { value: "5·3", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "answer", values: [2, 1, 1, 0, 0, 0], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 4 (11): pops everyone",
          body:
            "The 11 is taller than the whole stack: pop 5 (`answer[3] += 1`), pop 8 (`answer[2] += 1`), pop 10 (`answer[0] += 1`). Each popped person sees the 11.\n\n`11` even settles the 10, which is why the stack empties. Push the 11.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 0: "compare", 2: "compare", 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 0, to: 4, label: "sees 11", tone: "amber" }, { from: 2, to: 4, tone: "muted" }, { from: 3, to: 4, tone: "muted" }],
            },
            { kind: "stack", label: "stack · height·index", items: [{ value: "11·4", state: "active" }], topLabel: "top" },
            { kind: "array", label: "answer", values: [3, 1, 2, 1, 0, 0], states: { 0: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "i = 5 (9): the 11 sees the 9",
          body:
            "`11 < 9` is false, so the 11 stays and sees the 9: `answer[4] += 1`. Push the 9 - nobody is left to its right, so it will never resolve.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heights",
              values: [10, 6, 8, 5, 11, 9],
              states: { 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [{ from: 4, to: 5, label: "sees", tone: "mint" }],
            },
            {
              kind: "stack",
              label: "stack · height·index",
              items: [{ value: "11·4" }, { value: "9·5", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "answer", values: [3, 1, 2, 1, 1, 0], states: { 4: "found" } },
          ],
        },
        {
          title: "Return [3,1,2,1,1,0]",
          body:
            "Every index is pushed once and popped once, and every pop adds exactly one visible person - O(n) in total.\n\nThe equal-height branch (lines 8-9) pops the top when it is exactly as tall as the newcomer: the newcomer is closer to the left and hides it forever.",
          pseudoLine: 11,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Two ways, same O(n)",
            text: "Right-to-left asks \"who can I see from here?\"; left-to-right asks \"who am I the first blocker for?\". Both are monotonic stacks over the same skyline.",
          },
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [3, 1, 2, 1, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "answer", label: "return", value: "[3,1,2,1,1,0]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
