import type { Lesson } from "../../lib/types";

export const nextGreaterElementII: Lesson = {
  question: 503,
  statement:
    "Given a circular integer array `nums`, return the next greater number for every element. The next greater number of an element is the first number greater than it when scanning to its right, wrapping around the end of the array if needed. If no greater number exists, its answer is `-1`.",
  example: {
    input: "nums = [1, 2, 1]",
    output: "[2, -1, 2]",
    explanation:
      "Index 0 (1) sees 2 immediately. Index 1 (2) has no greater number anywhere. Index 2 (1) wraps to index 0 (1, not greater) and then index 1 (2) → 2.",
  },
  tags: ["Array", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "For each position, walk the circle until a bigger number appears.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "res = [-1] * n",
        "for i in 0..n-1:",
        "    for k in 1..n-1:",
        "        j = (i + k) % n",
        "        if nums[j] > nums[i]:",
        "            res[i] = nums[j]",
        "            break",
        "return res",
      ],
      code: `def next_greater_elements(nums):
    n = len(nums)
    res = [-1] * n
    for i in range(n):
        for k in range(1, n):
            j = (i + k) % n
            if nums[j] > nums[i]:
                res[i] = nums[j]
                break
    return res`,
      steps: [
        {
          title: "Every answer starts at -1",
          body:
            "The literal reading of the problem: for each index, look at the next element, then the one after, going around the circle, until something bigger shows up.\n\nNothing found means the answer stays at the initial -1. With `n = 3`, `res` starts as [-1, -1, -1].",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 1] },
            {
              kind: "array",
              label: "res (answers)",
              values: [-1, -1, -1],
              caption: "filled in as each i is processed",
            },
          ],
        },
        {
          title: "i = 0: first candidate is j = 1",
          body:
            "For `i = 0` start with `k = 1`: the neighbour is `j = (0 + 1) % 3 = 1`. The modulo is what makes the array circular - stepping past the end lands back at index 0.\n\nSo the first number to test against `nums[0] = 1` is `nums[1] = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "k = 1", tone: "amber" }],
            },
            { kind: "array", label: "res", values: [-1, -1, -1], states: { 0: "active" } },
          ],
        },
        {
          title: "Compute 2 > 1 → True",
          body:
            "Before deciding anything, just compare: `nums[j] = 2` against `nums[i] = 1`.\n\n`2 > 1` is True, so 2 is the next greater number of the 1 at index 0.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 > 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdictText: "first greater value found",
            },
          ],
        },
        {
          title: "res[0] = 2, stop scanning",
          body:
            "The test passed, so store the candidate: `res[0] = 2`, then `break`. The first greater value is by definition the next greater one - anything later is farther away.\n\nMove on to `i = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "res", values: [2, -1, -1], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1: compare 1 with 2",
          body:
            "Now `i = 1`, the value 2. The first candidate is `j = (1 + 1) % 3 = 2`, so compare `nums[2] = 1` against `nums[1] = 2`.\n\n`1 > 2` is False - not greater, keep walking.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "1 > 2", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "2",
              result: "False",
              verdictText: "not greater - keep walking",
            },
            { kind: "array", label: "res", values: [2, -1, -1], states: { 1: "active" } },
          ],
        },
        {
          title: "Wrap around: compare 1 with 1",
          body:
            "`k = 2` wraps: `j = (1 + 2) % 3 = 0`. Compare `nums[0] = 1` with `nums[1] = 2`: `1 > 1` is False as well.\n\nThe whole circle is exhausted, so `res[1]` stays -1 - nothing in [1, 2, 1] is greater than 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 1: "active", 0: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "wrap", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "1",
              result: "False",
              verdictText: "equal is not greater",
            },
            { kind: "array", label: "res", values: [2, -1, -1], states: { 1: "muted" } },
          ],
        },
        {
          title: "i = 2: compare 1 with 1",
          body:
            "`i = 2` holds the last 1. `j = (2 + 1) % 3 = 0`: `1 > 1` is False again.\n\nStill walking around.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 2: "active", 0: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "1",
              result: "False",
              verdictText: "not greater - keep walking",
            },
            { kind: "array", label: "res", values: [2, -1, -1], states: { 2: "active" } },
          ],
        },
        {
          title: "Next: 2 > 1 → res[2] = 2",
          body:
            "One more step around: `j = (2 + 2) % 3 = 1` and `2 > 1` is True. So `res[2] = 2` and we break.\n\nAll three answers are filled.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 2: "found", 1: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
            {
              kind: "array",
              label: "res",
              values: [2, -1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Return [2, -1, 2]",
          body:
            "Each of the n positions may scan n - 1 candidates, so the brute force does O(n²) comparisons - worst case on a circle with no greater elements anywhere.\n\nCorrect, but a stack can remember the waiting elements instead of rescanning.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[2, -1, 2]",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "mono-reverse",
      name: "Reverse scan + stack",
      tagline: "Walk the doubled array backwards: the stack top is always the next greater candidate.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "res = [-1] * n",
        "stack = []                    # candidates, smallest on top",
        "for i from 2*n - 1 down to 0:",
        "    x = nums[i % n]",
        "    while stack and stack[-1] <= x:",
        "        stack.pop()           # can never be greater for anyone left",
        "    res[i % n] = stack[-1] if stack else -1",
        "    stack.append(x)",
        "return res",
      ],
      code: `def next_greater_elements(nums):
    n = len(nums)
    res = [-1] * n
    stack = []
    for i in range(2 * n - 1, -1, -1):
        x = nums[i % n]
        while stack and stack[-1] <= x:
            stack.pop()
        res[i % n] = stack[-1] if stack else -1
        stack.append(x)
    return res`,
      steps: [
        {
          title: "Walk the doubled array backwards",
          body:
            "Scanning right to left means every element already has all the values to its right on record. Running 2n steps - from index 2n-1 down to 0 - gives each element a full lap of the circle to its right.\n\nThe stack holds candidates for the next greater number, smallest on top. The array is shown twice, with the real index under each cell.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              pointers: [{ name: "i", index: 5 }],
              caption: "positions 0-2 are the first lap, 3-5 the second",
            },
            { kind: "stack", label: "stack (greater candidates)", items: [] },
            { kind: "array", label: "res", values: [-1, -1, -1] },
          ],
        },
        {
          title: "i = 5: stack empty → res[2] = -1",
          body:
            "`x = nums[5 % 3] = nums[2] = 1`. Nothing is on the stack, so there is no greater candidate: `res[2] = -1`.\n\nThen push x = 1 - it may be the next greater number for something further left. This -1 is provisional: index 2 will be visited again later.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [-1, -1, -1], states: { 2: "active" } },
          ],
        },
        {
          title: "i = 4: compare 1 <= 2",
          body:
            "`x = nums[4 % 3] = nums[1] = 2`. Before any pop, compute the check `stack[-1] <= x`, i.e. `1 <= 2`.\n\nTrue: the 1 on top can never be a next greater number for anything still to the left - 2 is bigger and closer.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              states: { 4: "active", 5: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<=",
              right: "2",
              result: "True",
              verdictText: "pop the top",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "compare" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 1 → stack empty → res[1] = -1",
          body:
            "Popping removes the 1. With the stack empty, `res[1] = -1`, then 2 is pushed.\n\nNotice the order: res is filled in reverse - index 1 settles before index 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              states: { 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [-1, -1, -1], states: { 1: "active" } },
          ],
        },
        {
          title: "i = 3: compare 2 <= 1",
          body:
            "`x = nums[3 % 3] = nums[0] = 1`. The check `2 <= 1` is False, so nothing is popped.\n\nThat means the 2 survives on the stack: it is the first greater value to the right of index 0.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              states: { 3: "active", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<=",
              right: "1",
              result: "False",
              verdictText: "keep 2 on the stack",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2", state: "compare" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "res[0] = 2, push 1",
          body:
            "The top of the stack is the answer for the current index: `res[0] = 2`. Then `x = 1` is pushed for whatever lies further left.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              states: { 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [2, -1, -1], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 2: 1 <= 1 → pop the equal",
          body:
            "`x = nums[2 % 3] = nums[2] = 1`. Compute `1 <= 1` → True: an equal value is not greater, so it cannot be anyone's next greater number either.\n\nPop it - the 2 underneath becomes the top.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              states: { 2: "active", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<=",
              right: "1",
              result: "True",
              verdictText: "equal is not greater → pop",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "1", state: "compare" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "res[2] = 2 - now final",
          body:
            "After the pop the top is 2, so `res[2] = 2`. It had been -1 from the provisional pass at i = 5 - the last n iterations are the ones with the full circle on record, so they settle every answer.\n\nPush 1 back on the stack.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              states: { 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [2, -1, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 1: 2 pops everything",
          body:
            "`x = nums[1 % 3] = nums[1] = 2`. First `1 <= 2` pops the 1, then `2 <= 2` pops the 2. The stack is empty → `res[1] = -1` - this element has no greater number in the whole circle.\n\nThen 2 is pushed again.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<=",
              right: "2",
              result: "True",
              verdictText: "pop both",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [2, -1, 2], states: { 1: "muted" } },
          ],
        },
        {
          title: "i = 0: res[0] = 2",
          body:
            "Last position: `x = nums[0] = 1`, the top is 2 and `2 <= 1` is False, so `res[0] = 2` and 1 is pushed.\n\nAll six positions of the doubled array are processed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums + nums",
              values: [1, 2, 1, 1, 2, 1],
              indexLabels: [0, 1, 2, 0, 1, 2],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<=",
              right: "1",
              result: "False",
              verdictText: "keep 2",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [2, -1, 2], states: { 0: "found" } },
          ],
        },
        {
          title: "Return [2, -1, 2]",
          body:
            "Every index was processed twice and each value is pushed and popped at most once per lap: O(n) time. The stack never holds more than n values: O(n) space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[2, -1, 2]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "mono-doubled",
      name: "Doubled array + stack",
      tagline: "One forward pass over two laps: indices wait on the stack until a greater value resolves them.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "res = [-1] * n",
        "stack = []                   # indices still waiting",
        "for i in range(2 * n):",
        "    x = nums[i % n]",
        "    while stack and nums[stack[-1]] < x:",
        "        res[stack.pop()] = x",
        "    if i < n:",
        "        stack.append(i)",
        "return res",
      ],
      code: `def next_greater_elements(nums):
    n = len(nums)
    res = [-1] * n
    stack = []
    for i in range(2 * n):
        x = nums[i % n]
        while stack and nums[stack[-1]] < x:
            res[stack.pop()] = x
        if i < n:
            stack.append(i)
    return res`,
      steps: [
        {
          title: "A stack of indices still waiting",
          body:
            "Instead of rescanning the circle for each element, keep a stack of indices that have not met a greater value yet. When a bigger x arrives, it is the answer for everything smaller on top.\n\nTwo laps are needed because an element near the end may only find its answer at the start of the array.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 1] },
            { kind: "stack", label: "stack (waiting indices)", items: [] },
            { kind: "array", label: "res", values: [-1, -1, -1] },
          ],
        },
        {
          title: "i = 0: nothing to resolve → push 0",
          body:
            "`x = nums[0] = 1`. The stack is empty, so the while loop does nothing and index 0 joins the stack.\n\nIt will wait there until a value greater than 1 appears.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [-1, -1, -1] },
          ],
        },
        {
          title: "i = 1: compare 1 < 2",
          body:
            "`x = nums[1] = 2`. Before popping, compute `nums[stack[-1]] < x`, i.e. `nums[0] = 1 < 2`.\n\nTrue - index 0 has just found its next greater number.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdictText: "resolve index 0",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0", state: "compare" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 0 → res[0] = 2, push 1",
          body:
            "Pop index 0 and write the answer: `res[0] = 2`. The stack is empty again, so index 1 is pushed.\n\nEach index is popped at most once - that is where O(n) comes from.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [2, -1, -1], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 2: 2 < 1 is False → push 2",
          body:
            "`x = nums[2] = 1`. Compare the top: `nums[1] = 2 < 1` → False, so nothing is popped.\n\nIndex 2 is pushed and waits too: the stack from bottom is 1, 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "no pop",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "res",
              values: [2, -1, -1],
              states: { 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "i = 3: wrap around, x = 1 again",
          body:
            "The first lap is over - `i % n` points at 0 again: `x = nums[3 % 3] = 1`. Compare `nums[2] = 1 < 1` → False.\n\nNo push this time: `i < n` is False, the second lap only resolves answers, it does not add new waiters.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i % n", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "no pop",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 4: now 1 < 2 → resolve index 2",
          body:
            "`x = nums[4 % 3] = nums[1] = 2`. Compare with the top: `nums[2] = 1 < 2` → True.\n\nIndex 2 waited the whole first lap for this wrapped-around 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 2: "compare", 1: "active" },
              pointers: [{ name: "i % n", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdictText: "resolve index 2",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2", state: "compare" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 2 → res[2] = 2",
          body:
            "Write `res[2] = 2`. Next check `nums[1] = 2 < 2` → False, so the loop stops with index 1 still waiting.\n\n`i = 5` adds nothing new and the loop ends.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 2: "found" },
              pointers: [{ name: "i % n", index: 1, tone: "mint" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [2, -1, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "Return [2, -1, 2]",
          body:
            "The 2 at index 1 never met a greater value, so its -1 stayed. Every index is pushed once and popped at most once: O(n) time, O(n) space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [2, -1, 2],
              states: { 0: "found", 1: "muted", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[2, -1, 2]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
