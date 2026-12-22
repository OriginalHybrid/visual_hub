import type { Lesson } from "../../lib/types";

export const nextGreaterNodeInLinkedList: Lesson = {
  question: 1019,
  statement:
    "You are given the head of a linked list. Return an integer array `answer` where answer[i] is the value of the first node after node i that is strictly greater than it, or 0 if no such node exists.",
  example: {
    input: "head = [2, 1, 5]",
    output: "[5, 5, 0]",
    explanation: "Node 2 is followed by 5, node 1 is followed by 5, and node 5 has nothing greater after it.",
  },
  tags: ["Linked List", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "scan-ahead",
      name: "Scan ahead for each node",
      tagline: "For every node, walk right until a bigger value shows up. Literal, but quadratic.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "values = list of node values",
        "answer = [0] * len(values)",
        "for i in range(len(values)):",
        "    for j in range(i + 1, len(values)):",
        "        if values[j] > values[i]:",
        "            answer[i] = values[j]",
        "            break",
        "return answer",
      ],
      code: `def next_larger_nodes(head):
    values = []
    while head:
        values.append(head.val)
        head = head.next
    answer = [0] * len(values)
    for i in range(len(values)):
        for j in range(i + 1, len(values)):
            if values[j] > values[i]:
                answer[i] = values[j]
                break
    return answer`,
      steps: [
        {
          title: "Flatten the list first",
          body:
            "A linked list has no indexing, so first copy every node value into a Python list. `answer` starts as all zeros, where 0 will mean \"no greater node found\".\n\nNow every node has a position `i` we can scan from.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "list", label: "head", nodes: [2, 1, 5] },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
            { kind: "array", label: "answer", values: [0, 0, 0] },
          ],
        },
        {
          title: "i = 0, j = 1: is 1 > 2?",
          body:
            "For node `i`, look at the nodes after it in order and stop at the first strictly bigger value.\n\nThe condition compares `values[j]` with `values[i]`: `1 > 2 = false`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "false" },
          ],
        },
        {
          title: "Not greater → try j = 2",
          body: "1 cannot be the answer for 2, so `j` moves one node right.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "active", 1: "out", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "array", label: "answer", values: [0, 0, 0] },
          ],
        },
        {
          title: "j = 2: is 5 > 2?",
          body: "Now compare with the next value: `5 > 2 = true`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "active", 1: "out", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "2", result: "true" },
          ],
        },
        {
          title: "5 > 2 → answer[0] = 5, break",
          body:
            "The first greater value wins: record 5 at index 0 and stop scanning for this node. `i` moves on to 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "found", 1: "out", 2: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "answer", values: [5, 0, 0], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1, j = 2: is 5 > 1?",
          body: "The next node starts fresh: `5 > 1 = true`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "1", result: "true" },
          ],
        },
        {
          title: "5 > 1 → answer[1] = 5",
          body: "Record 5 at index 1 and break again.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "visited", 1: "found", 2: "found" },
            },
            { kind: "array", label: "answer", values: [5, 5, 0], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2: nothing to the right",
          body:
            "The last node has no candidates, so `answer[2]` keeps its initial 0 - the same happens for any node with no greater value after it.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "array", label: "answer", values: [5, 5, 0] },
          ],
        },
        {
          title: "Return [5, 5, 0]",
          body:
            "Correct, but every i rescans its whole suffix - about n²/2 comparisons on a decreasing list.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "[5, 5, 0]", sub: "brute force · O(n²)" },
          ],
        },
      ],
    },
    {
      id: "stack-right-to-left",
      name: "Stack from the right",
      tagline: "Walk backwards; the stack keeps only values to the right that could still be somebody's next greater value.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = list of node values",
        "answer = [0] * len(values)",
        "stack = []              # candidates to the right, nearest on top",
        "for i from n - 1 down to 0:",
        "    while stack and stack[-1] <= values[i]:",
        "        stack.pop()",
        "    if stack: answer[i] = stack[-1]",
        "    stack.append(values[i])",
        "return answer",
      ],
      code: `def next_larger_nodes(head):
    values = []
    while head:
        values.append(head.val)
        head = head.next
    answer = [0] * len(values)
    stack = []
    for i in range(len(values) - 1, -1, -1):
        while stack and stack[-1] <= values[i]:
            stack.pop()
        if stack:
            answer[i] = stack[-1]
        stack.append(values[i])
    return answer`,
      steps: [
        {
          title: "Scan from the right",
          body:
            "Process the nodes from the tail back to the head. The stack keeps values seen to the right that are still candidates, with the nearest one on top.\n\nStart at `i = 2` with an empty stack.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "i = 2: stack is empty",
          body:
            "The `while` needs a top to compare with. The stack is empty, so there is nothing to pop - and nothing greater to the right either.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "top", value: "none", state: "muted" }] },
          ],
        },
        {
          title: "answer[2] = 0, push 5",
          body:
            "No candidate → `answer[2]` keeps 0. Then 5 itself becomes a candidate for the nodes to its left: push it on top.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 2: "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "array", label: "answer", values: [0, 0, 0], states: { 2: "muted" } },
          ],
        },
        {
          title: "i = 1: is 5 ≤ 1?",
          body:
            "The top is 5. It can only be the next greater value of 1 if it is **bigger**, so the while pops while `top <= values[i]`: `5 ≤ 1 = false`.\n\nNothing gets popped.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "5", op: "≤", right: "1", result: "false" },
          ],
        },
        {
          title: "answer[1] = 5, push 1",
          body:
            "The top 5 survives the check, so it is the answer for node 1: `answer[1] = 5`. Then push 1 - it may be the answer for something further left.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 1: "found", 2: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "answer", values: [0, 5, 0], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 0: is 1 ≤ 2?",
          body:
            "Top is now 1: `1 ≤ 2 = true`. A value that is not bigger than 2 can never be the next greater value of 2 - or of anything further left, since 2 blocks it.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "1", op: "≤", right: "2", result: "true" },
          ],
        },
        {
          title: "Pop 1",
          body: "The condition was true, so 1 is removed from the stack.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "active", 1: "out", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "Next top: is 5 ≤ 2?",
          body: "Check again with the new top: `5 ≤ 2 = false`, so the popping stops.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "active", 1: "out", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "5", op: "≤", right: "2", result: "false" },
          ],
        },
        {
          title: "answer[0] = 5, push 2",
          body:
            "Top 5 is the answer for node 0 as well: `answer[0] = 5`. Push 2 and the loop ends.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 1, 5],
              states: { 0: "found", 1: "out", 2: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "answer",
              values: [5, 5, 0],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Return [5, 5, 0]",
          body:
            "Each value is pushed once and popped at most once, so the whole scan is linear - a big jump from rescanning every suffix.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "[5, 5, 0]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "stack-left-to-right",
      name: "Monotonic stack (left to right)",
      tagline: "Keep the indices still waiting for a bigger value. A new value resolves every smaller index on top of the stack.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = list of node values",
        "answer = [0] * len(values)",
        "stack = []              # indices still waiting for a bigger value",
        "for i, val in enumerate(values):",
        "    while stack and values[stack[-1]] < val:",
        "        answer[stack.pop()] = val",
        "    stack.append(i)",
        "return answer",
      ],
      code: `def next_larger_nodes(head):
    values = []
    while head:
        values.append(head.val)
        head = head.next
    answer = [0] * len(values)
    stack = []
    for i, val in enumerate(values):
        while stack and values[stack[-1]] < val:
            answer[stack.pop()] = val
        stack.append(i)
    return answer`,
      steps: [
        {
          title: "i = 0: no one waiting → push 0",
          body:
            "Left to right, the stack holds **indices** whose next greater value has not been found yet. Their values decrease from bottom to top.\n\nAt `i = 0` the stack is empty, so index 0 is pushed and waits.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack (index · value)",
              items: [{ value: "0 · 2", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "answer", values: [0, 0, 0] },
          ],
        },
        {
          title: "i = 1: is 2 < 1?",
          body:
            "The top is index 0 with value 2. The while asks whether the top's value is smaller than the incoming value: `2 < 1 = false`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 5],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack (index · value)",
              items: [{ value: "0 · 2", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: "<", right: "1", result: "false" },
          ],
        },
        {
          title: "Not smaller → push 1",
          body:
            "Nothing is popped, so index 1 joins the stack and waits for its own greater value. The stack stays decreasing: 2, then 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack (index · value)",
              items: [{ value: "0 · 2" }, { value: "1 · 1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "answer", values: [0, 0, 0] },
          ],
        },
        {
          title: "i = 2: is 1 < 5?",
          body:
            "Top is index 1 with value 1: `1 < 5 = true`. Index 1 has finally met a bigger value.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 5],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack (index · value)",
              items: [{ value: "0 · 2" }, { value: "1 · 1", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "1", op: "<", right: "5", result: "true" },
          ],
        },
        {
          title: "Pop 1 → answer[1] = 5",
          body:
            "The popped index is resolved with the current value: `answer[1] = 5`. Index 1 leaves the stack forever.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 5],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack (index · value)", items: [{ value: "0 · 2" }], topLabel: "top" },
            { kind: "array", label: "answer", values: [0, 5, 0], states: { 1: "found" } },
          ],
        },
        {
          title: "Next top: is 2 < 5?",
          body:
            "The while checks again - the new top is index 0 with value 2: `2 < 5 = true`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 5],
              states: { 0: "compare", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack (index · value)",
              items: [{ value: "0 · 2", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "true" },
          ],
        },
        {
          title: "Pop 0 → answer[0] = 5",
          body:
            "Both waiting indices are resolved by the same 5: `answer[0] = 5`. The stack is empty again.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 5],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack (index · value)", items: [], topLabel: "top" },
            {
              kind: "array",
              label: "answer",
              values: [5, 5, 0],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Push 2",
          body:
            "The while stops on an empty stack, so index 2 is pushed - it may wait for a greater node that never comes.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 5],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack (index · value)",
              items: [{ value: "2 · 5", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Return [5, 5, 0]",
          body:
            "Index 2 is still on the stack at the end, so `answer[2]` stays 0. Every index is pushed once and popped at most once - O(n).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "stack (final)", items: [{ value: "2 · 5", state: "muted" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "[5, 5, 0]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
