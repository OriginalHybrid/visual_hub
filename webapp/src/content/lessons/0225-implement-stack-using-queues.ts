import type { Lesson } from "../../lib/types";

export const implementStackUsingQueues: Lesson = {
  question: 225,
  statement:
    "Implement a last-in-first-out (LIFO) stack using only queues. The stack must support `push`, `pop`, `top` and `empty`, yet a queue is FIFO: it appends at the back and removes from the front. Rebuild the LIFO order with queue rotations.",
  example: {
    input: 'ops = ["MyStack","push","push","top","pop","empty"], args = [[],[1],[2],[],[],[]]',
    output: "[null, null, null, 2, 2, false]",
    explanation: "push 1 then 2 - top and pop both return 2 (the newest), and empty is false because 1 is still inside.",
  },
  tags: ["Stack", "Queue", "Design"],
  approaches: [
    {
      id: "two-queues-pop",
      name: "Two queues - rotate on pop",
      tagline: "Keep the stack in q1 and move all but the last item to q2 before every pop.",
      time: "push O(1) · pop O(n)",
      space: "O(n)",
      pseudocode: [
        "push(x): q1.append(x)",
        "pop():",
        "    while len(q1) > 1:",
        "        q2.append(q1.popleft())",
        "    top = q1.popleft()",
        "    q1, q2 = q2, q1",
        "    return top",
        "top(): return q1[-1]",
        "empty(): return not q1",
      ],
      code: `from collections import deque
class MyStack:
    def __init__(self):
        self.q1, self.q2 = deque(), deque()
    def push(self, x):
        self.q1.append(x)
    def pop(self):
        while len(self.q1) > 1:
            self.q2.append(self.q1.popleft())
        top = self.q1.popleft()
        self.q1, self.q2 = self.q2, self.q1
        return top
    def top(self):
        return self.q1[-1]
    def empty(self):
        return not self.q1`,
      steps: [
        {
          title: "Two queues, one scratch pad",
          body:
            "A queue removes the **oldest** item; a stack removes the **newest**. So keep the stack inside `q1` and use `q2` as scratch space.\n\nInvariant: the top of the stack is always the **back** of `q1`, because that is where the newest item was appended.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "queue", label: "q1", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "queue", label: "q2", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "stack", label: "logical stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "push(1) → q1 = [1]",
          body:
            "`push` is a single `append`: 1 joins the back of `q1`. With one item, front and back point at the same cell.\n\nThe logical stack has one item, 1, on top.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "queue",
              label: "q1",
              items: [{ value: "1", state: "active" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "queue", label: "q2", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "stack", label: "logical stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "push(2) → q1 = [1, 2]",
          body:
            "2 is appended after 1, so the newest item - the stack top - is now `q1[-1] = 2`.\n\nThe front still holds the oldest item, 1 - that mismatch is exactly what `pop` will have to fix.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "queue",
              label: "q1",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "queue", label: "q2", items: [], frontLabel: "front", backLabel: "back" },
            {
              kind: "stack",
              label: "logical stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "top() peeks at the back: 2",
          body:
            "`top` only reads: `q1[-1] = 2`. Nothing is removed and no rotation happens.\n\nBoth the queue cell and the stack top light up - they describe the same item.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "queue",
              label: "q1",
              items: [{ value: "1" }, { value: "2", state: "found" }],
              frontLabel: "front",
              backLabel: "back",
            },
            {
              kind: "stack",
              label: "logical stack",
              items: [{ value: "1" }, { value: "2", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "pop(): is q1 longer than 1?",
          body:
            "`pop` must remove 2, but a queue can only remove from the **front** - that is 1. Before touching anything, evaluate the loop condition: `len(q1) = 2 > 1` is True, so at least one rotation is needed.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "queue",
              label: "q1",
              items: [{ value: "1", state: "active" }, { value: "2" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "calc", label: "len(q1) > 1", left: "2", op: ">", right: "1", result: "True", verdictText: "rotate" },
          ],
        },
        {
          title: "Rotate 1 to q2",
          body:
            "`q2.append(q1.popleft())`: the front item 1 leaves `q1` and joins `q2`. The logical stack is untouched - only the storage is shuffled.\n\n`q1` is now `[2]`, so the stack top is alone at the front, exactly where a queue can remove it.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "queue",
              label: "q1",
              items: [{ value: "2", state: "found" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "queue", label: "q2", items: [{ value: "1" }], frontLabel: "front", backLabel: "back" },
            {
              kind: "stack",
              label: "logical stack",
              items: [{ value: "1" }, { value: "2", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Check again: 1 > 1 is False",
          body:
            "Only one item is left in `q1`, so the loop stops. `q1.popleft()` now removes exactly the stack top and stores it in `top`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "len(q1) > 1", left: "1", op: ">", right: "1", result: "False", verdictText: "stop rotating" },
            {
              kind: "queue",
              label: "q1",
              items: [{ value: "2", state: "found" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "queue", label: "q2", items: [{ value: "1" }], frontLabel: "front", backLabel: "back" },
            { kind: "vars", items: [{ name: "top", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Swap: q1 = [1], q2 = []",
          body:
            "The older items wait in `q2` in their original order, so swap the names: `q1` becomes the stack again and `q2` becomes the empty scratch pad.\n\nThe popped value 2 is returned.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "queue",
              label: "q1",
              items: [{ value: "1" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "queue", label: "q2", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "stack", label: "logical stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "empty() → False",
          body:
            "`empty` checks only `q1`: it still holds 1, so `not q1` is False.\n\nThe full output of the example is `[null, null, null, 2, 2, false]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "queue", label: "q1", items: [{ value: "1" }], frontLabel: "front", backLabel: "back" },
            { kind: "vars", items: [{ name: "empty", value: "False", state: "muted" }] },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, 2, 2, false]",
              sub: "top and pop returned 2 · empty returned False",
            },
          ],
        },
      ],
    },
    {
      id: "two-queues-push",
      name: "Two queues - rotate on push",
      tagline: "Pay the rotation once per push so the newest item is always at the front and pop is O(1).",
      time: "push O(n) · pop O(1)",
      space: "O(n)",
      pseudocode: [
        "push(x):",
        "    q2.append(x)",
        "    while q1:",
        "        q2.append(q1.popleft())",
        "    q1, q2 = q2, q1",
        "pop(): return q1.popleft()",
        "top(): return q1[0]",
        "empty(): return not q1",
      ],
      code: `from collections import deque
class MyStack:
    def __init__(self):
        self.q1, self.q2 = deque(), deque()
    def push(self, x):
        self.q2.append(x)
        while self.q1:
            self.q2.append(self.q1.popleft())
        self.q1, self.q2 = self.q2, self.q1
    def pop(self):
        return self.q1.popleft()
    def top(self):
        return self.q1[0]
    def empty(self):
        return not self.q1`,
      steps: [
        {
          title: "Turn the invariant around",
          body:
            "The previous version paid O(n) on every pop. Instead, pay it once per push: after each push, rotate until the newest item is at the **front**.\n\nThen `pop` and `top` are O(1) - they only look at the front of `q1`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "queue", label: "q1", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "queue", label: "q2", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "stack", label: "logical stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "push(1): q2 gets 1",
          body:
            "The new item never goes directly into `q1`. It enters the scratch queue `q2` first, so it can end up ahead of everything older.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "queue", label: "q1", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "queue", label: "q2", items: [{ value: "1", state: "active" }], frontLabel: "front", backLabel: "back" },
            { kind: "stack", label: "logical stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "q1 is empty → swap at once",
          body:
            "The `while q1` loop has nothing to move because `q1` is empty. Swap the queues: `q1 = [1]` and `q2 = []`.\n\nOne item, zero rotations.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "queue", label: "q1", items: [{ value: "1" }], frontLabel: "front", backLabel: "back" },
            { kind: "queue", label: "q2", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "vars", items: [{ name: "moves", value: "0", state: "muted" }] },
            { kind: "stack", label: "logical stack", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "push(2): q2 = [2]",
          body:
            "Append 2 to `q2`. If `q1` were empty this would already be the answer - but it holds 1, so 1 must be moved behind 2.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "queue", label: "q1", items: [{ value: "1" }], frontLabel: "front", backLabel: "back" },
            { kind: "queue", label: "q2", items: [{ value: "2", state: "active" }], frontLabel: "front", backLabel: "back" },
            {
              kind: "stack",
              label: "logical stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Move 1 into q2: q2 = [2, 1]",
          body:
            "`while q1` is True (one item), so `q2.append(q1.popleft())` runs once: 1 leaves the front of `q1` and lands **behind** 2.\n\nNow `q2` reads newest-first: 2, then 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "queue", label: "q1", items: [], frontLabel: "front", backLabel: "back" },
            {
              kind: "queue",
              label: "q2",
              items: [{ value: "2", state: "found" }, { value: "1", state: "visited" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "vars", items: [{ name: "moves", value: "1" }] },
            { kind: "stack", label: "logical stack", items: [{ value: "1" }, { value: "2" }], topLabel: "top" },
          ],
        },
        {
          title: "Swap → q1 = [2, 1]",
          body:
            "Swap the names again: `q1` is `[2, 1]` and `q2` is empty. The front of `q1` is 2 - the stack top - and it stays there until it is popped.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "queue",
              label: "q1",
              items: [{ value: "2", state: "found" }, { value: "1" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "queue", label: "q2", items: [], frontLabel: "front", backLabel: "back" },
            {
              kind: "stack",
              label: "logical stack",
              items: [{ value: "1" }, { value: "2", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "top() = q1[0] = 2",
          body: "Reading the front is a plain index lookup: `q1[0] = 2`. No rotation, no removal.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "queue",
              label: "q1",
              items: [{ value: "2", state: "found" }, { value: "1" }],
              frontLabel: "front",
              backLabel: "back",
            },
            {
              kind: "stack",
              label: "logical stack",
              items: [{ value: "1" }, { value: "2", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "pop() = q1.popleft() = 2",
          body:
            "The front item is the stack top, so `popleft` is the whole pop: it removes 2 and returns it.\n\n`q1` is back to `[1]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "queue", label: "q1", items: [{ value: "1" }], frontLabel: "front", backLabel: "back" },
            { kind: "vars", items: [{ name: "popped", value: "2", state: "found" }] },
            { kind: "stack", label: "logical stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "empty() → False",
          body: "`q1` still holds 1, so `not q1` is False. Same output as before: `[null, null, null, 2, 2, false]`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "queue", label: "q1", items: [{ value: "1" }], frontLabel: "front", backLabel: "back" },
            { kind: "vars", items: [{ name: "empty", value: "False", state: "muted" }] },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, 2, 2, false]",
              sub: "push does the rotation · pop and top are O(1)",
            },
          ],
        },
      ],
    },
    {
      id: "one-queue-rotation",
      name: "One queue rotation",
      tagline: "Rotate inside a single queue after each push - the newest item ends up at the front, so pop is O(1).",
      time: "push O(n) · pop O(1)",
      space: "O(n)",
      pseudocode: [
        "push(x):",
        "    q.append(x)",
        "    repeat len(q) - 1 times:",
        "        q.append(q.popleft())",
        "pop(): return q.popleft()",
        "top(): return q[0]",
        "empty(): return not q",
      ],
      code: `from collections import deque
class MyStack:
    def __init__(self):
        self.q = deque()
    def push(self, x):
        self.q.append(x)
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())
    def pop(self):
        return self.q.popleft()
    def top(self):
        return self.q[0]
    def empty(self):
        return not self.q`,
      steps: [
        {
          title: "One queue is enough",
          body:
            "The second queue only ever held items temporarily. Rotate inside a single queue instead: after appending the new item, move every **older** item from the front to the back.\n\nThe new item then sits at the front - a stack top - and `pop` / `top` stay O(1).",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "queue", label: "q", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "stack", label: "logical stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "push(1): append → q = [1]",
          body: "Append 1. It is both the oldest and the newest item.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "1", state: "active" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "stack", label: "logical stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Rotations needed: len(q) − 1 = 0",
          body:
            "The rotation count is `len(q) - 1`: the new item is not rotated, only the ones before it. Here `1 - 1 = 0`, so the loop body never runs.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "1" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "calc", label: "len(q) − 1", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "push(2): append → q = [1, 2]",
          body:
            "2 joins the back. The stack top (2) is now at the back, which is wrong for O(1) pop - rotate next.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              frontLabel: "front",
              backLabel: "back",
            },
            {
              kind: "stack",
              label: "logical stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Rotations needed: 2 − 1 = 1",
          body: "`len(q) - 1 = 1`: exactly one item - the older 1 - must move behind 2.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "1" }, { value: "2" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "calc", label: "len(q) − 1", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Rotate once: 1 goes behind 2",
          body:
            "`q.append(q.popleft())`: 1 leaves the front and is appended at the back, so `q = [2, 1]`.\n\nThe loop has now run `len(q) - 1 = 1` time and stops. The newest item is at the front - LIFO order restored.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "2", state: "found" }, { value: "1", state: "visited" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "vars", items: [{ name: "rotated", value: "1" }] },
            {
              kind: "stack",
              label: "logical stack",
              items: [{ value: "1" }, { value: "2", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "top() = q[0] = 2",
          body: "The front is the stack top: `q[0] = 2`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "queue", label: "q", items: [{ value: "2", state: "found" }, { value: "1" }], frontLabel: "front", backLabel: "back" },
            {
              kind: "stack",
              label: "logical stack",
              items: [{ value: "1" }, { value: "2", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "pop() = q.popleft() = 2",
          body: "Remove the front: 2 is returned and `q = [1]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "queue", label: "q", items: [{ value: "1" }], frontLabel: "front", backLabel: "back" },
            { kind: "vars", items: [{ name: "popped", value: "2", state: "found" }] },
            { kind: "stack", label: "logical stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "empty() → False",
          body:
            "One item left, so `not q` is False. Push costs O(n) but pop, top and empty are O(1), and only one queue is needed: `[null, null, null, 2, 2, false]`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "queue", label: "q", items: [{ value: "1" }], frontLabel: "front", backLabel: "back" },
            { kind: "vars", items: [{ name: "empty", value: "False", state: "muted" }] },
            {
              kind: "answer",
              label: "output",
              value: "[null, null, null, 2, 2, false]",
              sub: "one queue · O(n) push, O(1) pop",
            },
          ],
        },
      ],
    },
  ],
};
