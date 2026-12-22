import type { Lesson } from "../../lib/types";

export const nextGreaterElementI: Lesson = {
  question: 496,
  statement:
    "The next greater element of `x` in an array is the first value to the right of `x` that is strictly larger. Given `nums1` (a subset of `nums2`, all values distinct), return for each `x` in `nums1` its next greater element in `nums2`, or `-1` when there is none.",
  example: {
    input: "nums1 = [4, 1, 2], nums2 = [1, 3, 4, 2]",
    output: "[-1, 3, -1]",
    explanation: "4 and 2 have nothing larger to their right; 1 is followed by 3.",
  },
  tags: ["Array", "Hash Table", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "For each query, find it in nums2 and scan right until a larger value appears.",
      time: "O(m × n)",
      space: "O(1)",
      pseudocode: [
        "res = []",
        "for x in nums1:",
        "    j = nums2.index(x)        # where x sits",
        "    nxt = -1",
        "    for k in j+1 .. len(nums2)-1:",
        "        if nums2[k] > x: nxt = nums2[k]; break",
        "    res.append(nxt)",
        "return res",
      ],
      code: `def next_greater_element(nums1, nums2):
    res = []
    for x in nums1:
        j = nums2.index(x)
        nxt = -1
        for k in range(j + 1, len(nums2)):
            if nums2[k] > x:
                nxt = nums2[k]
                break
        res.append(nxt)
    return res`,
      steps: [
        {
          title: "Query x = 4: locate it",
          body:
            "Work through `nums1` one query at a time. For `x = 4`, first find where it lives inside `nums2`: `nums2.index(4) = 2`. Only indexes to the right of 2 can hold the next greater element.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums1 (queries)",
              values: [4, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
          ],
        },
        {
          title: "Compare 2 with 4",
          body:
            "The only candidate to the right is `nums2[3] = 2`. Compute the comparison before acting on it: `2 > 4` is False, so 2 is not greater and the scan would move on - except there is nothing left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "k", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: ">", right: "4", result: "False" },
          ],
        },
        {
          title: "Exhausted → nxt = -1",
          body:
            "No greater element was found, so `nxt` keeps its initial value `-1`, and it is appended to `res`: `res = [-1]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 2: "active", 3: "out" },
            },
            { kind: "array", label: "res", values: [-1], states: { 0: "active" } },
          ],
        },
        {
          title: "Query x = 1: it sits at index 0",
          body:
            "Next query. `nums2.index(1) = 0`, so the inner loop will scan indexes 1, 2, 3 looking for the first value greater than 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums1 (queries)",
              values: [4, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
          ],
        },
        {
          title: "Compare 3 with 1",
          body:
            "`nums2[1] = 3`. Compute `3 > 1` → True. This is the first greater value, so the scan stops immediately and `nxt` becomes 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "k", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: ">", right: "1", result: "True", verdict: "match", verdictText: "first greater → stop" },
          ],
        },
        {
          title: "Record 3",
          body:
            "`res = [-1, 3]`. The answer came from the very first comparison here - but a descending `nums2` would force every query to walk to the end.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "res",
              values: [-1, 3],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Query x = 2: nothing to the right",
          body:
            "`nums2.index(2) = 3` - the last index. The range `4 .. 3` is empty, so the loop body never runs and `nxt` stays -1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1 (queries)",
              values: [4, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
          ],
        },
        {
          title: "Return [-1, 3, -1]",
          body:
            "The third query appends -1 as well. `res` now matches `nums1` one to one - but every query repeated a scan, which is O(m × n) in the worst case.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [-1, 3, -1],
              states: { 2: "active" },
            },
            { kind: "answer", label: "return", value: "[-1, 3, -1]", sub: "one scan per query" },
          ],
        },
      ],
    },
    {
      id: "stack-right",
      name: "Stack from the right",
      tagline: "Scan nums2 backwards, keeping a stack of candidates that are still greater than the current value.",
      time: "O(m + n)",
      space: "O(n)",
      pseudocode: [
        "nxt = {}                  # value -> next greater",
        "stack = []                # decreasing candidates, top = nearest",
        "for x in reversed(nums2):",
        "    while stack and stack[-1] <= x:",
        "        stack.pop()",
        "    nxt[x] = stack[-1] if stack else -1",
        "    stack.append(x)",
        "return [nxt[x] for x in nums1]",
      ],
      code: `def next_greater_element(nums1, nums2):
    nxt = {}
    stack = []
    for x in reversed(nums2):
        while stack and stack[-1] <= x:
            stack.pop()
        nxt[x] = stack[-1] if stack else -1
        stack.append(x)
    return [nxt[x] for x in nums1]`,
      steps: [
        {
          title: "x = 2: the stack is empty",
          body:
            "Scan `nums2` from right to left. Everything already processed lies to the right of `x`, so the stack is the set of candidates for “next greater”.\n\nAt the last cell nothing has been seen yet: `nxt[2] = -1`; then push 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top" },
            { kind: "hash", label: "nxt", entries: [{ key: "2", value: "-1", state: "new" }] },
          ],
        },
        {
          title: "x = 4: compare top 2 ≤ 4",
          body:
            "The closest candidate is the top of the stack, 2. Compute `2 <= 4` → True: 2 is smaller than 4, so it can never be the next greater for 4 - and 4 blocks it for everything further left as well. Pop it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "compare" }], topLabel: "top" },
            { kind: "calc", left: "2", op: "≤", right: "4", result: "True", verdictText: "top is smaller → pop" },
          ],
        },
        {
          title: "Pop 2",
          body:
            "After the pop the stack is empty - nothing else could beat 4. The while condition is checked again and stops immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 2: "active", 3: "out" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Record nxt[4] = -1, push 4",
          body:
            "The stack is empty, so there is nothing greater: `nxt[4] = -1`. Then 4 itself becomes a candidate for the elements on its left - push it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 2: "active", 3: "out" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4", state: "active" }], topLabel: "top" },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "2", value: "-1" },
                { key: "4", value: "-1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 3: compare top 4 ≤ 3",
          body:
            "Compute `4 <= 3` → False. The top candidate is greater than 3, so it survives - and it is exactly the nearest greater element.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 1: "active", 2: "visited", 3: "out" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            { kind: "calc", left: "4", op: "≤", right: "3", result: "False", verdictText: "4 is greater → keep" },
          ],
        },
        {
          title: "Record nxt[3] = 4, push 3",
          body:
            "The top of the stack answers the query: `nxt[3] = 4`. Push 3 on top - it is smaller than 4, so the stack stays decreasing from bottom to top.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 1: "active", 2: "visited", 3: "out" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "3", state: "active" }], topLabel: "top" },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "2", value: "-1" },
                { key: "4", value: "-1" },
                { key: "3", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 1: compare top 3 ≤ 1",
          body:
            "`3 <= 1` → False, so nothing is popped. The stack still reads top-down 3, 4 - a wall of bigger values.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "out" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "3" }], topLabel: "top" },
            { kind: "calc", left: "3", op: "≤", right: "1", result: "False", verdictText: "3 is greater → keep" },
          ],
        },
        {
          title: "Record nxt[1] = 3, push 1",
          body:
            "The nearest greater element of 1 is the current top, 3: `nxt[1] = 3`. The stack ends as [4, 3, 1] - bottom to top, strictly decreasing.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "3" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "2", value: "-1" },
                { key: "4", value: "-1" },
                { key: "3", value: "4" },
                { key: "1", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "x", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Answer the queries",
          body:
            "Finally map every query through the dictionary: `nxt[4] = -1`, `nxt[1] = 3`, `nxt[2] = -1` → `[-1, 3, -1]`.\n\nEach value of `nums2` is pushed once and popped at most once, so the scan is O(n) - plus O(m) for the queries.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [4, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "nxt (final)",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "-1" },
                { key: "3", value: "4" },
                { key: "4", value: "-1" },
              ],
            },
            { kind: "answer", label: "return", value: "[-1, 3, -1]", sub: "O(m + n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack + lookup",
      tagline: "Push every element; when a bigger value arrives it is the answer for everything smaller on top.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "stack, lookup = [], {}",
        "for num in nums2:",
        "    while stack and num > stack[-1]:",
        "        lookup[stack.pop()] = num",
        "    stack.append(num)",
        "while stack:",
        "    lookup[stack.pop()] = -1",
        "return [lookup[x] for x in nums1]",
      ],
      code: `def next_greater_element(nums1, nums2):
    stack, lookup = [], {}
    for num in nums2:
        while stack and num > stack[-1]:
            lookup[stack.pop()] = num
        stack.append(num)
    while stack:
        lookup[stack.pop()] = -1
    return [lookup[x] for x in nums1]`,
      steps: [
        {
          title: "num = 1: push it",
          body:
            "One left-to-right pass over `nums2`. The stack holds values that are still **waiting** for a greater element. With an empty stack the while check fails immediately, so 1 is simply pushed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "hash", label: "lookup", entries: [], emptyHint: "nothing answered yet" },
          ],
        },
        {
          title: "num = 3: compare 3 > 1",
          body:
            "The new value 3 faces the top of the stack, 1. Compute `3 > 1` → True: 3 is the first greater element to the right of 1. Decide after computing: pop.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "compare" }], topLabel: "top" },
            { kind: "calc", left: "3", op: ">", right: "1", result: "True", verdictText: "1 found its answer" },
          ],
        },
        {
          title: "Pop 1 → lookup[1] = 3",
          body:
            "1 leaves the stack and its answer is recorded: `lookup[1] = 3`. A value is answered exactly when a greater value arrives.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "hash", label: "lookup", entries: [{ key: "1", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Push 3",
          body:
            "The stack is empty again, so the while loop ends and 3 is pushed - it is now waiting for its own greater element.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
            { kind: "hash", label: "lookup", entries: [{ key: "1", value: "3" }] },
          ],
        },
        {
          title: "num = 4: compare 4 > 3",
          body:
            "Compute `4 > 3` → True. Once again a greater value has arrived, so the top of the stack gets its answer.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "compare" }], topLabel: "top" },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True" },
          ],
        },
        {
          title: "Pop 3 → lookup[3] = 4",
          body:
            "`lookup[3] = 4`. The stack empties, so 4 is the greater element for everything that was waiting - here just 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "1", value: "3" },
                { key: "3", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Push 4",
          body:
            "Push 4. From now on it is the biggest value on the stack, so nothing below it can ever be popped before it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "1", value: "3" },
                { key: "3", value: "4" },
              ],
            },
          ],
        },
        {
          title: "num = 2: compare 2 > 4",
          body:
            "Compute `2 > 4` → False. 2 is smaller than the top, so it cannot answer 4 - nothing is popped this round.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            { kind: "calc", left: "2", op: ">", right: "4", result: "False" },
          ],
        },
        {
          title: "Push 2",
          body:
            "The while loop is skipped, so 2 is pushed on top of 4. The stack reads 4, 2 bottom to top - bigger values always sit below smaller ones.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [1, 3, 4, 2],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "2", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Drain: 2 → -1, 4 → -1",
          body:
            "`nums2` is exhausted but two values are still waiting - nothing greater ever came for them. Pop each and record -1: 2 first (it is on top), then 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "hash",
              label: "lookup (final)",
              entries: [
                { key: "1", value: "3" },
                { key: "3", value: "4" },
                { key: "2", value: "-1", state: "muted" },
                { key: "4", value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Answer the queries",
          body:
            "Map `nums1` through the dictionary: `lookup[4] = -1`, `lookup[1] = 3`, `lookup[2] = -1` → `[-1, 3, -1]`.\n\nEvery element of `nums2` is pushed once and popped at most once - O(n) for the scan, O(m) for the queries.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [4, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "4", value: "-1", state: "active" },
                { key: "1", value: "3", state: "active" },
                { key: "2", value: "-1", state: "active" },
              ],
            },
            { kind: "answer", label: "return", value: "[-1, 3, -1]", sub: "O(m + n) time · O(m + n) space" },
          ],
        },
      ],
    },
  ],
};
