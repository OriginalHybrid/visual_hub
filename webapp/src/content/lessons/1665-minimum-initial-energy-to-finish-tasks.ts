import type { Lesson } from "../../lib/types";

export const minimumInitialEnergyToFinishTasks: Lesson = {
  question: 1665,
  statement:
    "You are given `tasks` where `tasks[i] = [actual_i, minimum_i]`: task i needs at least `minimum_i` energy to start and consumes `actual_i` energy when finished. You may do the tasks in any order. Return the minimum initial energy that lets you finish all of them.",
  example: {
    input: "tasks = [[1,2],[2,4],[4,8]]",
    output: "8",
    explanation:
      "Start with 8: do [4,8] (8 → 4), then [2,4] (4 → 2), then [1,2] (2 → 1). Every task starts with enough energy, and checking all orders shows no smaller start can finish all three.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "try-every-order",
      name: "Try every order",
      tagline: "For each permutation compute the energy it needs, then keep the smallest.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "best = infinity",
        "for order in permutations(tasks):",
        "    need = spent = 0",
        "    for actual, minimum in order:",
        "        need = max(need, minimum + spent)",
        "        spent += actual",
        "    best = min(best, max(need, spent))",
        "return best",
      ],
      code: `from itertools import permutations

def minimum_effort(tasks):
    best = float("inf")
    for order in permutations(tasks):
        need = spent = 0
        for actual, minimum in order:
            need = max(need, minimum + spent)
            spent += actual
        best = min(best, max(need, spent))
    return best`,
      steps: [
        {
          title: "Only six orders to check",
          body:
            "The order matters: a task that needs a lot of energy should run while the tank is still full. With 3 tasks there are 3! = 6 permutations, so the literal solution tries each one and keeps the smallest requirement.\n\nEach row is `[actual, minimum]` - the energy it burns and the energy it needs to start.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "tasks = [actual, minimum]",
              rows: [
                [1, 2],
                [2, 4],
                [4, 8],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "orders", value: "3! = 6" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Order [1,2] → [2,4] → [4,8]",
          body:
            "Walk the order keeping `spent`, the energy already burned. Before task j the tank must hold its `minimum`, and the initial energy must also cover everything spent before it - so the required start is `max(need, minimum + spent)`. At the very end, `max(need, spent)` also covers the total bill.\n\nTerms: 2 + 0 = 2, then 4 + 1 = 5, then 8 + 3 = 11. This order needs 11.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "executed left to right",
              rows: [
                [1, 2],
                [2, 4],
                [4, 8],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "calc",
              label: "last term",
              left: "8",
              op: "+",
              right: "3",
              result: "11",
            },
            {
              kind: "vars",
              items: [
                { name: "spent", value: "3" },
                { name: "need", value: "11", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Order [4,8] → [2,4] → [1,2]",
          body:
            "Do the hungriest task first. Terms: 8 + 0 = 8, then 4 + 4 = 8, then 2 + 6 = 8 - every task starts exactly when the tank is just big enough.\n\nNeed 8, which beats 11: `best` drops to 8.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "executed left to right",
              rows: [
                [4, 8],
                [2, 4],
                [1, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "visited", "1,1": "visited", "2,0": "visited", "2,1": "visited" },
            },
            {
              kind: "calc",
              label: "last term",
              left: "2",
              op: "+",
              right: "6",
              result: "8",
              verdict: "match",
              verdictText: "still 8 → best = 8",
            },
            {
              kind: "vars",
              items: [
                { name: "spent", value: "6" },
                { name: "best", value: "8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A middle order: 9",
          body:
            "Order [1,2] → [4,8] → [2,4]: terms 2 + 0 = 2, 8 + 1 = 9, 4 + 5 = 9. It needs 9 - better than 11, worse than 8.\n\nSo far the best is 8, and no order can do better than the minimum over all of them.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "executed left to right",
              rows: [
                [1, 2],
                [4, 8],
                [2, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active", "2,0": "visited", "2,1": "visited" },
            },
            {
              kind: "calc",
              label: "last term",
              left: "4",
              op: "+",
              right: "5",
              result: "9",
              verdict: "too-big",
              verdictText: "9 > best 8",
            },
          ],
        },
        {
          title: "Tally all six orders",
          body:
            "Every permutation, with the energy it needs: the best is 8, from running the tasks in decreasing order of “spare energy” (minimum − actual).\n\nThat pattern is not a coincidence - the next two approaches exploit it. Brute force itself is far too slow: n! orders.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "order → needed energy",
              entries: [
                { key: "[1,2] [2,4] [4,8]", value: "11" },
                { key: "[1,2] [4,8] [2,4]", value: "9" },
                { key: "[2,4] [1,2] [4,8]", value: "11" },
                { key: "[2,4] [4,8] [1,2]", value: "10" },
                { key: "[4,8] [1,2] [2,4]", value: "9" },
                { key: "[4,8] [2,4] [1,2]", value: "8", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "8",
              sub: "minimum over all 6 orders",
            },
          ],
        },
      ],
    },
    {
      id: "sort-by-waste-fold",
      name: "Sort by waste + fold",
      tagline: "Sort by spare energy ascending and grow the required energy one task at a time.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort tasks by (minimum - actual) ascending",
        "need = 0",
        "for actual, minimum in tasks:",
        "    need = max(need + actual, minimum)",
        "return need",
      ],
      code: `def minimum_effort(tasks):
    tasks.sort(key=lambda t: t[1] - t[0])
    need = 0
    for actual, minimum in tasks:
        need = max(need + actual, minimum)
    return need`,
      steps: [
        {
          title: "Sort by spare energy",
          body:
            "For each task, `minimum - actual` is the energy it reserves but never spends - its **waste**. Sorting by waste ascending puts the most wasteful task last.\n\nHere the wastes are 1, 2 and 4, so the order happens to stay unchanged: [1,2], [2,4], [4,8].",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why this order?",
            text: "Read the sorted list backwards and you get the best execution order - the fold below builds the answer from the last task to the first.",
          },
          visual: [
            {
              kind: "matrix",
              label: "tasks (sorted)",
              rows: [
                [1, 2],
                [2, 4],
                [4, 8],
              ],
            },
            {
              kind: "hash",
              label: "waste = minimum − actual",
              entries: [
                { key: "[1, 2]", value: "1", state: "new" },
                { key: "[2, 4]", value: "2", state: "new" },
                { key: "[4, 8]", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Task [1,2]: need 2",
          body:
            "`need` is the energy required to finish the tasks processed so far, assuming they run last. Adding a task in front of them costs its `actual`, and it must also be startable: `need = max(need + actual, minimum)`.\n\nmax(0 + 1, 2) = 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [4, 8],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted" },
            },
            {
              kind: "calc",
              label: "need + actual",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "vars",
              items: [{ name: "need", value: "max(1, 2) = 2", state: "new" }],
            },
          ],
        },
        {
          title: "Task [2,4]: need 4",
          body:
            "Prepend [2,4]: max(2 + 2, 4) = max(4, 4) = 4. The minimum requirement is now the binding constraint.\n\n`need` means: with 4 energy you could finish these two tasks, in the order [2,4] then [1,2].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [4, 8],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active", "2,0": "muted", "2,1": "muted" },
            },
            {
              kind: "calc",
              label: "need + actual",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
            },
            {
              kind: "vars",
              items: [{ name: "need", value: "max(4, 4) = 4", state: "new" }],
            },
          ],
        },
        {
          title: "Task [4,8]: need 8",
          body:
            "Prepend [4,8]: max(4 + 4, 8) = max(8, 8) = 8. Final answer: 8.\n\nOne sort plus one pass - **O(n log n)** time and O(1) extra space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [4, 8],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "calc",
              label: "need + actual",
              left: "4",
              op: "+",
              right: "4",
              result: "8",
            },
            {
              kind: "vars",
              items: [{ name: "need", value: "max(8, 8) = 8", state: "found" }],
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "The fold ends at 8, the same minimum the six permutations produced. Because the sorted order is optimal, no order can need less than this fold - so 8 is exact.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [4, 8],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "found", "2,1": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "8",
              sub: "O(n log n) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "sort-by-spare-simulate",
      name: "Sort by spare energy + simulate",
      tagline: "Run the most demanding tasks first and top up the initial energy only when the tank runs dry.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort tasks by (minimum - actual) descending",
        "energy = 0        # left over after the tasks done so far",
        "need = 0          # initial energy granted so far",
        "for actual, minimum in tasks:",
        "    required = max(minimum, actual)",
        "    if energy < required:",
        "        need += required - energy",
        "        energy = required",
        "    energy -= actual",
        "return need",
      ],
      code: `def minimum_effort(tasks):
    tasks.sort(key=lambda t: t[1] - t[0], reverse=True)
    energy = need = 0
    for actual, minimum in tasks:
        required = max(minimum, actual)
        if energy < required:
            need += required - energy
            energy = required
        energy -= actual
    return need`,
      steps: [
        {
          title: "Execute in spare-energy order",
          body:
            "Now sort the other way: the task with the largest waste first. That is the optimal execution order - [4,8], then [2,4], then [1,2].\n\n`energy` tracks what is left in the tank, `need` tracks how much initial energy we have handed ourselves so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "tasks (execution order)",
              rows: [
                [4, 8],
                [2, 4],
                [1, 2],
              ],
            },
            {
              kind: "hash",
              label: "waste = minimum − actual",
              entries: [
                { key: "[4, 8]", value: "4", state: "new" },
                { key: "[2, 4]", value: "2", state: "new" },
                { key: "[1, 2]", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "energy", value: "0" },
                { name: "need", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Task [4,8]: 0 < 8",
          body:
            "Before a task the tank must hold `required = max(minimum, actual)` - enough to begin **and** enough to pay for what the task burns. Here max(8, 4) = 8.\n\nCheck first: `energy < required` → 0 < 8 is true, so a top-up is unavoidable.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [4, 8],
                [2, 4],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted" },
            },
            {
              kind: "calc",
              label: "energy < required",
              left: "0",
              op: "<",
              right: "8",
              result: "True",
            },
          ],
        },
        {
          title: "Top up by 8",
          body:
            "Grant exactly the missing energy: `need += required - energy` = 8 - 0 = 8, and set `energy = required` = 8.\n\nWe now assume a start of 8 energy - the smallest amount that lets this task begin.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "top up",
              left: "8",
              op: "−",
              right: "0",
              result: "8",
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "8", state: "new" },
                { name: "energy", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Spend 4 → energy 4",
          body:
            "Finishing the task burns its `actual` energy: `energy -= actual` → 8 - 4 = 4.\n\nFour energy remain for the next task.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "energy - actual",
              left: "8",
              op: "−",
              right: "4",
              result: "4",
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "8" },
                { name: "energy", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Task [2,4]: 4 ≥ 4, spend 2",
          body:
            "Check: 4 < max(4, 2) = 4 is false, so no top-up is needed - the tank already satisfies the requirement. Then spend: 4 - 2 = 2.\n\nThe initial 8 was enough for both tasks.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [4, 8],
                [2, 4],
                [1, 2],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active", "2,0": "muted", "2,1": "muted" },
            },
            {
              kind: "calc",
              label: "energy < required",
              left: "4",
              op: "<",
              right: "4",
              result: "False",
            },
            {
              kind: "calc",
              label: "energy - actual",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "8" },
                { name: "energy", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Task [1,2]: 2 ≥ 2, spend 1",
          body:
            "Last task: 2 < max(2, 1) = 2 is false, so no top-up again. Spend 1 → energy 1.\n\nEvery task started legally and `need` never had to grow past 8.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [4, 8],
                [2, 4],
                [1, 2],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "calc",
              label: "energy < required",
              left: "2",
              op: "<",
              right: "2",
              result: "False",
            },
            {
              kind: "calc",
              label: "energy - actual",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "8" },
                { name: "energy", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "`need` is the total energy we had to grant: 8. Sorting by spare energy descending guarantees no other order could have started with less - **O(n log n)** time, O(1) space.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [4, 8],
                [2, 4],
                [1, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "visited", "1,1": "visited", "2,0": "visited", "2,1": "visited" },
            },
            {
              kind: "answer",
              label: "return",
              value: "8",
              sub: "O(n log n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
