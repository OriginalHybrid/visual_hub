import type { Lesson } from "../../lib/types";

export const numberOfStudentsUnableToEatLunch: Lesson = {
  question: 1700,
  statement:
    "A queue of students each prefer a circular sandwich (`0`) or a square one (`1`), and the sandwiches sit in a stack. At each step the front student takes the top sandwich only if they like it - otherwise they walk to the back of the queue. Return how many students cannot eat.",
  example: {
    input: "students = [1,1,0,0], sandwiches = [0,1,0,1]",
    output: "0",
    explanation: "The line keeps rotating until every student meets a sandwich they like.",
  },
  tags: ["Array", "Queue", "Simulation"],
  approaches: [
    {
      id: "queue-simulation",
      name: "Queue simulation",
      tagline:
        "Rotate the line exactly like the cafeteria does, and give up when a full pass finds nobody who wants the top sandwich.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "queue = deque(students)",
        "for sandwich in sandwiches:",
        "    skipped = 0",
        "    while skipped < len(queue) and queue[0] != sandwich:",
        "        queue.append(queue.popleft())   # rotate",
        "        skipped += 1",
        "    if skipped == len(queue):",
        "        return len(queue)",
        "    queue.popleft()                    # eat",
        "return 0",
      ],
      code: `from collections import deque
def count_students(students, sandwiches):
    queue = deque(students)
    for sandwich in sandwiches:
        skipped = 0
        while skipped < len(queue) and queue[0] != sandwich:
            queue.append(queue.popleft())
            skipped += 1
        if skipped == len(queue):
            return len(queue)
        queue.popleft()
    return 0`,
      steps: [
        {
          title: "Queue on the left, stack on the left",
          body:
            "`students` is a queue - index 0 is the front and people leave from there. `sandwiches` is a stack - index 0 is the top. Each round only the front student and the top sandwich matter.\n\nFor both lists `0` means circular and `1` means square.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "students (queue)",
              values: [1, 1, 0, 0],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "front student", value: "1" },
                { name: "top sandwich", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Front 1 vs top 0",
          body:
            "Compare the only two things that can act: the front student wants `1`, the top sandwich is `0`. `1 ≠ 0`, so this student cannot eat right now.\n\nNothing is removed - the student rotates to the back and the sandwich stays on top.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "students (queue)",
              values: [1, 1, 0, 0],
              states: { 0: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "compare" },
              pointers: [{ name: "top", index: 0 }],
            },
            {
              kind: "calc",
              left: "queue[0] = 1",
              op: "≠",
              right: "sandwich = 0",
              result: "True",
              verdictText: "mismatch → rotate",
            },
          ],
        },
        {
          title: "Rotate the front to the back",
          body:
            "`queue.append(queue.popleft())` does exactly that: [1,1,0,0] becomes [1,0,0,1] and `skipped` becomes 1.\n\nThe new front is still a 1 facing the same 0, so the mismatch repeats and one more rotation gives [0,0,1,1] with `skipped = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "students (queue)",
              values: [0, 0, 1, 1],
              states: { 0: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "front", index: 0 }],
              caption: "two rotations later: both 1s sit at the back",
            },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "vars", items: [{ name: "skipped", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Now 0 vs 0 → match",
          body:
            "The front student wants `0` and the top sandwich is `0`: `0 ≠ 0` is false, so nobody rotates.\n\nThe while loop stops, and `skipped = 2` is smaller than `len(queue) = 4` - the sandwich will definitely be eaten.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "students (queue)",
              values: [0, 0, 1, 1],
              states: { 0: "found" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "found" },
              pointers: [{ name: "top", index: 0 }],
            },
            {
              kind: "calc",
              left: "queue[0] = 0",
              op: "≠",
              right: "sandwich = 0",
              result: "False",
              verdictText: "they match → stop rotating",
            },
          ],
        },
        {
          title: "The student eats",
          body:
            "`queue.popleft()` sends the student away and the top sandwich leaves the stack: the queue becomes [0,1,1] and the top moves to sandwich index 1.\n\nOne sandwich down. `skipped` resets to 0 for the next one.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "students (queue)",
              values: [0, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
              caption: "the 0 that ate is gone",
            },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out" },
              pointers: [{ name: "top", index: 1 }],
            },
            { kind: "vars", items: [{ name: "eaten", value: "1" }] },
          ],
        },
        {
          title: "Next sandwich: 0 vs 1",
          body:
            "The new top sandwich is `1`, but the front student still wants `0`. `0 ≠ 1` → mismatch, so rotate again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "students (queue)",
              values: [0, 1, 1],
              states: { 0: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "top", index: 1 }],
            },
            {
              kind: "calc",
              left: "queue[0] = 0",
              op: "≠",
              right: "sandwich = 1",
              result: "True",
              verdictText: "mismatch → rotate",
            },
          ],
        },
        {
          title: "Rotate: [0,1,1] → [1,1,0]",
          body:
            "One rotation puts the 0 at the back. `skipped = 1` for this sandwich, and the front student is now a `1` - matching the top `1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "students (queue)",
              values: [1, 1, 0],
              states: { 0: "active", 2: "visited" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "top", index: 1 }],
            },
            { kind: "vars", items: [{ name: "skipped", value: "1", state: "new" }] },
          ],
        },
        {
          title: "1 vs 1 → match",
          body:
            "`1 ≠ 1` is false, so the rotation loop stops immediately. `skipped = 0 < len(queue) = 3`, so the front student eats.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "students (queue)",
              values: [1, 1, 0],
              states: { 0: "found" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "top", index: 1 }],
            },
            {
              kind: "calc",
              left: "queue[0] = 1",
              op: "≠",
              right: "sandwich = 1",
              result: "False",
              verdictText: "they match → eat",
            },
          ],
        },
        {
          title: "Second sandwich eaten",
          body:
            "Pop both again: queue [1,0], top sandwich index 2 (a `0`). Two students have eaten and two sandwiches are gone.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "students (queue)",
              values: [1, 0],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "top", index: 2 }],
            },
            { kind: "vars", items: [{ name: "eaten", value: "2" }] },
          ],
        },
        {
          title: "The rest is forced",
          body:
            "Front `1` vs top `0` → rotate → [0,1]. Then `0` eats that sandwich: queue [1], top moves to index 3. The last student is a `1` and the last sandwich is a `1`, so they eat too and the queue is empty.\n\nEvery sandwich was taken, so the loop ends and the function returns `0` - no student is left hungry.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "When the simulation gives up",
            text: "If nobody in a full pass wants the top sandwich, `skipped` reaches `len(queue)` and the code returns the whole queue. Example: students [1,1,1,0,0,1] with sandwiches [1,0,0,0,1,1] leaves 3 students stuck.",
          },
          visual: [
            { kind: "array", label: "students (queue)", values: [], caption: "empty - everyone ate" },
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "0", sub: "all 4 students ate" },
          ],
        },
      ],
    },
    {
      id: "count-preferences",
      name: "Count preferences",
      tagline:
        "The queue order is irrelevant: only how many students still want each type matters. Serve the stack and count down.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = [0, 0]",
        "for s in students:",
        "    count[s] += 1",
        "for i, sandwich in enumerate(sandwiches):",
        "    if count[sandwich] == 0:",
        "        return len(sandwiches) - i",
        "    count[sandwich] -= 1",
        "return 0",
      ],
      code: `def count_students(students, sandwiches):
    count = [0, 0]
    for s in students:
        count[s] += 1
    for i, sandwich in enumerate(sandwiches):
        if count[sandwich] == 0:
            return len(sandwiches) - i
        count[sandwich] -= 1
    return 0`,
      steps: [
        {
          title: "Only the counts matter",
          body:
            "The order of the queue never matters. A sandwich is eaten as long as at least one remaining student wants it - and when nobody does, every rotation is pointless.\n\nSo tally the preferences: two students want `0`, two want `1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "students",
              values: [1, 1, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              caption: "order is irrelevant - only the two counts matter",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "2", state: "active" },
                { key: "1", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Top sandwich 0: someone wants it",
          body:
            "Check `count[0] = 2`. It is not 0, so at least one student in the queue wants this sandwich - somewhere in the line. One of them eats it, so the count drops to 1.\n\nWho exactly eats it does not matter for the final number.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1", state: "new" },
                { key: "1", value: "2", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "count[0] = 2",
              op: "≠",
              right: "0",
              result: "True",
              verdictText: "serve one → 2 − 1 = 1",
            },
          ],
        },
        {
          title: "Top sandwich 1: serve one",
          body:
            "The next sandwich is `1` and `count[1] = 2`, so again someone can eat it. Decrement: `count[1] = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "top", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1", state: "muted" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "count[1] = 2",
              op: "≠",
              right: "0",
              result: "True",
              verdictText: "serve one → 2 − 1 = 1",
            },
          ],
        },
        {
          title: "Top sandwich 0 again",
          body:
            "`count[0] = 1` - still someone wants a circular sandwich, so it is eaten and the count becomes 0. This is the last student who prefers `0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "top", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "0", state: "new" },
                { key: "1", value: "1", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "count[0] = 1",
              op: "≠",
              right: "0",
              result: "True",
              verdictText: "serve one → 1 − 1 = 0",
            },
          ],
        },
        {
          title: "Last sandwich: serve",
          body:
            "`count[1] = 1`, so the final square sandwich is eaten too and both counters reach 0. Every student and every sandwich is now accounted for.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "top", index: 3 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "1", value: "0", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "count[1] = 1",
              op: "≠",
              right: "0",
              result: "True",
              verdictText: "serve one → 1 − 1 = 0",
            },
          ],
        },
        {
          title: "Stack empty → return 0",
          body:
            "The loop ran over all four sandwiches without ever seeing an empty counter, so nothing was left over: return `0`.\n\nThe `return` inside the loop is the early exit for the stuck case - the moment the top sandwich has no fan, every student left is unable to eat.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "The stuck case",
            text: "With students [1,1,1,0,0,1] and sandwiches [1,0,0,0,1,1] the counters are count[1] = 4, count[0] = 2. After serving 1, 0, 0 the counts are 3 and 0; the next sandwich is 0, so count[0] == 0 and we return 6 − 3 = 3.",
          },
          visual: [
            {
              kind: "array",
              label: "sandwiches (stack)",
              values: [0, 1, 0, 1],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "0", state: "found" },
                { key: "1", value: "0", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
