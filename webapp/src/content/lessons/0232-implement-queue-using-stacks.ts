import type { Lesson } from "../../lib/types";

export const implementQueueUsingStacks: Lesson = {
  question: 232,
  statement:
    "Implement a first-in-first-out (FIFO) queue using only two stacks. `MyQueue` supports `push(x)` (add to the back), `pop()` (remove and return the front), `peek()` (return the front) and `empty()` (whether the queue is empty), using only standard stack operations - push, pop, top, size and is-empty.",
  example: {
    input: 'operations = ["MyQueue","push","push","peek","pop","empty"], args = [[],[1],[2],[],[],[]]',
    output: "[null,null,null,1,1,false]",
    explanation: "push 1 then 2. peek sees 1 (the oldest), pop removes it, and 2 is still queued so empty is false.",
  },
  tags: ["Stack", "Queue", "Design"],
  approaches: [
    {
      id: "rotate-on-pop",
      name: "Rotate on pop",
      tagline: "Stack the values normally; when you need the oldest, shovel the newer ones aside first.",
      time: "O(1) push · O(n) pop/peek",
      space: "O(n)",
      pseudocode: [
        "in_stack, helper = [], []",
        "push(x): in_stack.append(x)",
        "pop():",
        "    while len(in_stack) > 1: helper.append(in_stack.pop())",
        "    front = in_stack.pop()",
        "    while helper: in_stack.append(helper.pop())",
        "    return front",
        "peek(): same shuffle, read in_stack[-1] instead of popping",
        "empty(): return not in_stack",
      ],
      code: `class MyQueue:
    def __init__(self):
        self.in_stack = []
        self.helper = []
    def push(self, x):
        self.in_stack.append(x)
    def pop(self):
        while len(self.in_stack) > 1:
            self.helper.append(self.in_stack.pop())
        front = self.in_stack.pop()
        while self.helper:
            self.in_stack.append(self.helper.pop())
        return front
    def peek(self):
        while len(self.in_stack) > 1:
            self.helper.append(self.in_stack.pop())
        front = self.in_stack[-1]
        while self.helper:
            self.in_stack.append(self.helper.pop())
        return front
    def empty(self):
        return not self.in_stack`,
      steps: [
        {
          title: "Two stacks, one queue",
          body:
            "`in_stack` stores the values newest-on-top, exactly like a stack. A queue needs the **oldest** element first - and that one is buried at the bottom.\n\n`helper` exists to dig it out: move everything above it, take it, move everything back.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "in_stack", items: [], topLabel: "top" },
            { kind: "stack", label: "helper", items: [], topLabel: "top" },
            { kind: "queue", label: "queue", items: [], frontLabel: "front", backLabel: "back" },
          ],
        },
        {
          title: "push(1)",
          body: "Appending is the only stack operation needed for push - O(1). The queue now holds `[1]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "in_stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "helper", items: [], topLabel: "top" },
            {
              kind: "queue",
              label: "queue",
              items: [{ value: "1", state: "active" }],
              frontLabel: "front",
              backLabel: "back",
            },
          ],
        },
        {
          title: "push(2)",
          body:
            "Append 2 as well. Now 2 is on top, but the queue front is still 1 - at the very bottom of the stack.\n\nThat mismatch between stack order and queue order is the whole problem.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "in_stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "helper", items: [], topLabel: "top" },
            {
              kind: "queue",
              label: "queue",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "vars", items: [{ name: "front", value: "1 (bottom)" }] },
          ],
        },
        {
          title: "peek: len(in_stack) = 2 > 1 → move 2",
          body:
            "`peek` needs the bottom element, so first compute how many items sit above it: `len(in_stack) = 2`, and `2 > 1` is True.\n\nSo pop the top item (2) and push it onto `helper`. The loop would repeat until only one item is left in `in_stack`.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            { kind: "stack", label: "in_stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "helper", items: [{ value: "2", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "len(in_stack)", value: "2" },
                { name: "len(in_stack) > 1", value: "True" },
              ],
            },
          ],
        },
        {
          title: "peek returns in_stack[-1] = 1",
          body:
            "Only 1 remains in `in_stack`, and it is the oldest element - exactly what `peek` must return.\n\nNote it is only read, not removed.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "stack",
              label: "in_stack",
              items: [{ value: "1", state: "found" }],
              topLabel: "top",
            },
            { kind: "stack", label: "helper", items: [{ value: "2" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Put 2 back",
          body:
            "Before leaving, restore the queue: pop from `helper` and push onto `in_stack` until it is empty.\n\n`in_stack` is `[1, 2]` again - the same state we started with, just after a detour.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            { kind: "stack", label: "in_stack", items: [{ value: "1" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "helper", items: [], topLabel: "top" },
          ],
        },
        {
          title: "pop: rotate again",
          body:
            "`pop` repeats the same shuffle: `len(in_stack) = 2 > 1`, so 2 moves to `helper` and 1 is exposed.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "in_stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "helper", items: [{ value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "len(in_stack)", value: "2" }, { name: "len(in_stack) > 1", value: "True" }] },
          ],
        },
        {
          title: "Remove 1, restore 2",
          body:
            "`front = in_stack.pop()` removes 1, then `helper` is poured back. The queue now holds only `[2]`, and `pop` returns 1.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "in_stack", items: [{ value: "2", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "helper", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "empty() → False",
          body:
            "`empty` only asks whether `in_stack` is empty: `not [2]` is False, so the queue is not empty.\n\nOne entry per operation, `null` for the ones that return nothing: the full output is `[null,null,null,1,1,false]`. But every pop paid O(n) for the rotation.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            { kind: "stack", label: "in_stack", items: [{ value: "2", state: "active" }], topLabel: "top" },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,1,1,false]",
              sub: "peek and pop both returned 1",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-on-push",
      name: "Keep the front on top",
      tagline: "Reverse the stack on every push, so pop and peek are plain stack operations.",
      time: "O(n) push · O(1) pop/peek",
      space: "O(n)",
      pseudocode: [
        "stack = []                  # top is always the queue front",
        "push(x):",
        "    temp = []",
        "    while stack: temp.append(stack.pop())",
        "    stack.append(x)",
        "    while temp: stack.append(temp.pop())",
        "pop(): return stack.pop()",
        "peek(): return stack[-1]",
        "empty(): return not stack",
      ],
      code: `class MyQueue:
    def __init__(self):
        self.stack = []
    def push(self, x):
        temp = []
        while self.stack:
            temp.append(self.stack.pop())
        self.stack.append(x)
        while temp:
            self.stack.append(temp.pop())
    def pop(self):
        return self.stack.pop()
    def peek(self):
        return self.stack[-1]
    def empty(self):
        return not self.stack`,
      steps: [
        {
          title: "Invariant: the front is on top",
          body:
            "If the top of the stack is always the **oldest** element, then `pop` and `peek` are one-liners. All the work moves into `push`.\n\nStart with an empty stack.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "stack", label: "stack", items: [], topLabel: "front" }],
        },
        {
          title: "push(1): nothing to reverse",
          body:
            "`temp` starts empty and the stack is empty, so both while loops do nothing. 1 is simply appended - it is the front and the top at once.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "front" },
            { kind: "vars", items: [{ name: "temp", value: "[]" }] },
          ],
        },
        {
          title: "push(2): move 1 to temp",
          body:
            "Before 2 can go in, the stack is emptied into `temp`: `while self.stack` sees one item, so 1 is popped and pushed onto `temp`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "front" },
            { kind: "stack", label: "temp", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "while stack", value: "1 item → move" }] },
          ],
        },
        {
          title: "Append 2",
          body: "The stack is empty now, so 2 is appended. It sits alone for a moment.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "front" },
            { kind: "stack", label: "temp", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Move temp back: 1 on top",
          body:
            "`while temp` pops 1 and pushes it back onto the stack: `[2, 1]`, with 1 on top.\n\n1 is older than 2, so it must leave first - and now it is exactly where `pop` looks.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "2" }, { value: "1", state: "found" }], topLabel: "front" },
            { kind: "stack", label: "temp", items: [], topLabel: "top" },
          ],
        },
        {
          title: "peek() → stack[-1] = 1",
          body: "The top is the front: `stack[-1]` is 1. Constant time.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "1", state: "found" }],
              topLabel: "front",
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "pop() → 1",
          body:
            "A plain stack pop: 1 is removed, leaving `[2]`. No rotation needed - the invariant did the work earlier.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "front" },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "empty() → False",
          body:
            "`not [2]` is False, so the queue is not empty. The output is `[null,null,null,1,1,false]`.\n\nPop and peek are O(1), but each push reversed the whole stack - O(n) per push.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "front" },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,1,1,false]",
              sub: "peek and pop both returned 1",
            },
          ],
        },
      ],
    },
    {
      id: "lazy-transfer",
      name: "Lazy two stacks",
      tagline: "Transfer only when the output stack runs dry - each element moves at most twice.",
      time: "Amortized O(1) per operation",
      space: "O(n)",
      pseudocode: [
        "in_stack, out_stack = [], []",
        "push(x): in_stack.append(x)",
        "pop():",
        "    peek()",
        "    return out_stack.pop()",
        "peek():",
        "    if not out_stack:",
        "        while in_stack: out_stack.append(in_stack.pop())",
        "    return out_stack[-1]",
        "empty(): return not in_stack and not out_stack",
      ],
      code: `class MyQueue:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []
    def push(self, x):
        self.in_stack.append(x)
    def pop(self):
        self.peek()
        return self.out_stack.pop()
    def peek(self):
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
        return self.out_stack[-1]
    def empty(self):
        return not self.in_stack and not self.out_stack`,
      steps: [
        {
          title: "Two stacks with different jobs",
          body:
            "Pushes go into `in_stack`; pops come out of `out_stack`. When `out_stack` is non-empty its **top is the queue front**, because the transfer reverses the order.\n\nBoth stacks start empty.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "in_stack", items: [], topLabel: "top" },
            { kind: "stack", label: "out_stack", items: [], topLabel: "front" },
          ],
        },
        {
          title: "push(1) → in_stack",
          body: "Push always appends to `in_stack` - O(1), no shuffling.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "in_stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "out_stack", items: [], topLabel: "front" },
          ],
        },
        {
          title: "push(2) → in_stack",
          body:
            "Append 2. `in_stack` is `[1, 2]` with 2 on top - the newest is on top, the way a stack likes it.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "in_stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "out_stack", items: [], topLabel: "front" },
          ],
        },
        {
          title: "peek: out_stack empty → transfer",
          body:
            "First compute the condition `if not out_stack`: `out_stack` is `[]`, so `not out_stack` is True - the transfer runs.\n\nPop 2 and push it to `out_stack`, then pop 1 and push it too. The order reverses, so the oldest element, 1, lands on top.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "in_stack", items: [], topLabel: "top" },
            {
              kind: "stack",
              label: "out_stack",
              items: [{ value: "2" }, { value: "1", state: "active" }],
              topLabel: "front",
            },
            { kind: "vars", items: [{ name: "not out_stack", value: "True" }] },
          ],
        },
        {
          title: "peek returns out_stack[-1] = 1",
          body: "The top of `out_stack` is 1 - the front of the queue. Just read it.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "in_stack", items: [], topLabel: "top" },
            {
              kind: "stack",
              label: "out_stack",
              items: [{ value: "2" }, { value: "1", state: "found" }],
              topLabel: "front",
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "pop: out_stack not empty → skip transfer",
          body:
            "`pop` calls `peek` first, and `peek` checks the same condition: `out_stack` is `[2, 1]`, so `not out_stack` is False and nothing is moved.\n\nThat guard matters: transferring now would put 2 on top of 1 and break FIFO order.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "in_stack", items: [], topLabel: "top" },
            {
              kind: "stack",
              label: "out_stack",
              items: [{ value: "2" }, { value: "1", state: "active" }],
              topLabel: "front",
            },
            { kind: "vars", items: [{ name: "not out_stack", value: "False" }] },
          ],
        },
        {
          title: "pop returns 1",
          body: "Now `out_stack.pop()` removes the top, 1. `out_stack` is `[2]`, still ordered front-to-back.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "in_stack", items: [], topLabel: "top" },
            { kind: "stack", label: "out_stack", items: [{ value: "2", state: "active" }], topLabel: "front" },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "empty() → False",
          body:
            "Compute both parts: `not in_stack` is True (it is empty), but `not out_stack` is False (2 is still there). `True and False` is False.\n\nEach element moves at most once from `in_stack` to `out_stack`, so every operation is amortized O(1). Output: `[null,null,null,1,1,false]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "stack", label: "in_stack", items: [], topLabel: "top" },
            { kind: "stack", label: "out_stack", items: [{ value: "2", state: "active" }], topLabel: "front" },
            {
              kind: "vars",
              items: [
                { name: "not in_stack", value: "True" },
                { name: "not out_stack", value: "False" },
                { name: "and", value: "False", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,1,1,false]",
              sub: "amortized O(1) per operation",
            },
          ],
        },
      ],
    },
  ],
};
