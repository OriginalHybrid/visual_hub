import type { Lesson } from "../../lib/types";

export const baseballGame: Lesson = {
  question: 682,
  statement:
    "You are keeping score for a baseball game with strange rules. Starting from an empty record, apply each operation in `ops`: an integer records a new score; `\"+\"` records the sum of the last two scores; `\"D\"` records double the last score; `\"C\"` removes the last score. Return the sum of all scores on the record at the end.",
  example: {
    input: 'ops = ["5", "2", "C", "D", "+"]',
    output: "30",
    explanation:
      "5 → [5]; 2 → [5, 2]; C → [5]; D → [5, 10]; + → [5, 10, 15]; the total is 5 + 10 + 15 = 30.",
  },
  tags: ["Array", "Stack", "Simulation"],
  approaches: [
    {
      id: "rescan-each-round",
      name: "Rescan the record each round",
      tagline: "Simulate with a list, then add the whole record up again after every single operation.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "record = []",
        "for op in ops:",
        "    if op is a number: push int(op)",
        "    elif op == \"+\": push top + second",
        "    elif op == \"D\": push 2 * top",
        "    elif op == \"C\": pop",
        "    total = sum(record)    # rescore everything",
        "return total",
      ],
      code: `def cal_points(ops):
    record = []
    total = 0
    for op in ops:
        if op == "+":
            record.append(record[-1] + record[-2])
        elif op == "D":
            record.append(record[-1] * 2)
        elif op == "C":
            record.pop()
        else:
            record.append(int(op))
        total = sum(record)
    return total`,
      steps: [
        {
          title: "Start: empty record",
          body:
            "The record behaves like a stack: the end of the list is the most recent score. Before touching any op, `record = []` and `total = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              pointers: [{ name: "op", index: 0 }],
            },
            { kind: "stack", label: "record", items: [] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: '"5" → push 5',
          body:
            'Read the op and convert it first: `int("5") = 5`. Only then is it pushed. The record becomes `[5]`, and the rescan `total = sum([5])` gives 5.',
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "active" },
              pointers: [{ name: "op", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: '"5"' },
                { name: "score", value: "int('5') = 5", state: "active" },
              ],
            },
            { kind: "stack", label: "record", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "total", value: "sum([5]) = 5" }] },
          ],
        },
        {
          title: '"2" → push 2',
          body:
            'A plain number is pushed as-is: `2`. The record is `[5, 2]` and the rescan adds both: `5 + 2 = 7`.',
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "op", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: '"2"' },
                { name: "score", value: "2", state: "active" },
              ],
            },
            {
              kind: "stack",
              label: "record",
              items: [{ value: "5" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "total = sum(record)", left: "5", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: '"C" → remove the 2',
          body:
            '`"C"` invalidates the previous score, so the top of the record is popped: 2 disappears and the record is `[5]` again. The rescan is now just `sum([5]) = 5`.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "op", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: '"C"' },
                { name: "removed", value: "2", state: "muted" },
              ],
            },
            { kind: "stack", label: "record", items: [{ value: "5" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "total", value: "sum([5]) = 5" }] },
          ],
        },
        {
          title: '"D" → double to 10',
          body:
            '`"D"` records double the last score. Compute it on the current top, 5: `5 × 2 = 10`, then push. The record is `[5, 10]` and `sum([5, 10]) = 15`.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "op", index: 3 }],
            },
            { kind: "calc", label: "top × 2", left: "5", op: "×", right: "2", result: "10" },
            {
              kind: "stack",
              label: "record",
              items: [{ value: "5" }, { value: "10", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "total", value: "sum([5, 10]) = 15" }] },
          ],
        },
        {
          title: '"+": 10 + 5 → 15',
          body:
            '`"+"` records the sum of the last two scores. Add the current top and the one below it - `record[-1] + record[-2]` is `10 + 5 = 15` - then push 15.\n\nThe record is `[5, 10, 15]` and the rescan gives 30.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "op", index: 4 }],
            },
            { kind: "calc", label: "record[-1] + record[-2]", left: "10", op: "+", right: "5", result: "15" },
            {
              kind: "stack",
              label: "record",
              items: [{ value: "5" }, { value: "10" }, { value: "15", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "total = sum(record)", left: "5 + 10", op: "+", right: "15", result: "30" },
          ],
        },
        {
          title: "Return total = 30",
          body:
            "No ops are left, so the last rescan is the answer: `5 + 10 + 15 = 30`.\n\nThe price of rescanning: with n ops the record grows to n and is re-added every round, about n²/2 additions in total.",
          pseudoLine: 7,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Wasted work",
            text: "Every round re-adds scores that have not changed. Keeping a running total would make each round O(1) instead.",
          },
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "stack",
              label: "record (final)",
              items: [{ value: "5", state: "found" }, { value: "10", state: "found" }, { value: "15", state: "found" }],
              topLabel: "top",
            },
            { kind: "answer", label: "return", value: "30", sub: "5 + 10 + 15" },
          ],
        },
      ],
    },
    {
      id: "stack-final-sum",
      name: "Stack + final sum",
      tagline: "The reference solution: push and pop as the ops demand, and add everything up once at the end.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "record = []",
        "for op in ops:",
        "    if op == \"+\": push top + second",
        "    elif op == \"D\": push 2 * top",
        "    elif op == \"C\": pop",
        "    else: push int(op)",
        "return sum(record)",
      ],
      code: `def cal_points(ops):
    record = []
    for op in ops:
        if op == "+":
            record.append(record[-1] + record[-2])
        elif op == "D":
            record.append(record[-1] * 2)
        elif op == "C":
            record.pop()
        else:
            record.append(int(op))
    return sum(record)`,
      steps: [
        {
          title: "Start: empty record",
          body:
            "No total is tracked during the game now - the record itself holds every score, and one final `sum` will close the game. `record = []`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              pointers: [{ name: "op", index: 0 }],
            },
            { kind: "stack", label: "record", items: [] },
          ],
        },
        {
          title: '"5" → push 5',
          body: 'Convert first: `int("5") = 5`. Then push. The record is `[5]`.',
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "active" },
              pointers: [{ name: "op", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: '"5"' },
                { name: "score", value: "5", state: "active" },
              ],
            },
            { kind: "stack", label: "record", items: [{ value: "5", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: '"2" → push 2',
          body: "Another number, so simply push 2. The record becomes `[5, 2]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "op", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: '"2"' },
                { name: "score", value: "2", state: "active" },
              ],
            },
            {
              kind: "stack",
              label: "record",
              items: [{ value: "5" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: '"C" → pop the 2',
          body:
            '`"C"` removes the previous score: `record.pop()` drops the 2 from the top. The record is `[5]` again - the pop returns the removed value, which is simply discarded here.',
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "op", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: '"C"' },
                { name: "removed", value: "2", state: "muted" },
              ],
            },
            { kind: "stack", label: "record", items: [{ value: "5" }], topLabel: "top" },
          ],
        },
        {
          title: '"D" → double to 10',
          body:
            "Compute before pushing: the top is 5, and `5 × 2 = 10`. The record becomes `[5, 10]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "op", index: 3 }],
            },
            { kind: "calc", label: "record[-1] × 2", left: "5", op: "×", right: "2", result: "10" },
            {
              kind: "stack",
              label: "record",
              items: [{ value: "5" }, { value: "10", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: '"+": 10 + 5 → 15',
          body:
            "The last two scores are 10 (top) and 5 (below it): `record[-1] + record[-2] = 10 + 5 = 15`, pushed on top. The record is `[5, 10, 15]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "op", index: 4 }],
            },
            { kind: "calc", label: "record[-1] + record[-2]", left: "10", op: "+", right: "5", result: "15" },
            {
              kind: "stack",
              label: "record",
              items: [{ value: "5" }, { value: "10" }, { value: "15", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Sum once: 5 + 10 + 15 = 30",
          body:
            "The loop is over, so `return sum(record)` adds the record one single time: `5 + 10 + 15 = 30`.\n\nEach op did O(1) stack work and each score was added exactly once - O(n) overall.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "stack",
              label: "record (final)",
              items: [{ value: "5", state: "found" }, { value: "10", state: "found" }, { value: "15", state: "found" }],
              topLabel: "top",
            },
            { kind: "calc", left: "5 + 10", op: "+", right: "15", result: "30" },
            { kind: "answer", label: "return", value: "30", sub: "sum of the whole record" },
          ],
        },
      ],
    },
    {
      id: "stack-running-total",
      name: "Stack + running total",
      tagline: "Keep the total in a variable: every push adds its score, every pop subtracts it - no final pass.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "record, total = [], 0",
        "for op in ops:",
        "    if op == \"C\":",
        "        total -= record.pop()",
        "        continue",
        "    if op == \"+\": score = record[-1] + record[-2]",
        "    elif op == \"D\": score = record[-1] * 2",
        "    else: score = int(op)",
        "    record.append(score)",
        "    total += score",
        "return total",
      ],
      code: `def cal_points(ops):
    record = []
    total = 0
    for op in ops:
        if op == "C":
            total -= record.pop()
            continue
        if op == "+":
            score = record[-1] + record[-2]
        elif op == "D":
            score = record[-1] * 2
        else:
            score = int(op)
        record.append(score)
        total += score
    return total`,
      steps: [
        {
          title: "Start: record and total",
          body:
            "Same stack, one extra variable: `total` always equals the sum of the record, maintained as we go instead of recomputed. Both start empty: `record = []`, `total = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              pointers: [{ name: "op", index: 0 }],
            },
            { kind: "stack", label: "record", items: [] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: '"5": total 0 + 5 = 5',
          body:
            'A number sets `score = int("5") = 5`. Then two updates: push the score, and add it to the total - `0 + 5 = 5`.',
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "active" },
              pointers: [{ name: "op", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: '"5"' },
                { name: "score", value: "5", state: "active" },
              ],
            },
            { kind: "stack", label: "record", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "calc", label: "total += score", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: '"2": total 5 + 2 = 7',
          body: 'Push 2, then `total += 2`: `5 + 2 = 7`. The record is `[5, 2]` and the total already equals its sum.',
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "op", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: '"2"' },
                { name: "score", value: "2", state: "active" },
              ],
            },
            {
              kind: "stack",
              label: "record",
              items: [{ value: "5" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "total += score", left: "5", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: '"C": total 7 − 2 = 5',
          body:
            '`"C"` pops the 2 - and `pop()` hands it back, so the total can be corrected in the same move: `total -= 2` gives `7 - 2 = 5`. No rescan needed.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "op", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: '"C"' },
                { name: "popped", value: "record.pop() = 2", state: "muted" },
              ],
            },
            { kind: "stack", label: "record", items: [{ value: "5" }], topLabel: "top" },
            { kind: "calc", label: "total -= popped", left: "7", op: "−", right: "2", result: "5" },
          ],
        },
        {
          title: '"D": score 5 × 2 = 10, total 15',
          body:
            "Compute the score first: `5 × 2 = 10`. Push it, then `total += 10`: `5 + 10 = 15`. The record is `[5, 10]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "op", index: 3 }],
            },
            { kind: "calc", label: "score = record[-1] × 2", left: "5", op: "×", right: "2", result: "10" },
            {
              kind: "stack",
              label: "record",
              items: [{ value: "5" }, { value: "10", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "total += score", left: "5", op: "+", right: "10", result: "15" },
          ],
        },
        {
          title: '"+": score 10 + 5 = 15, total 30',
          body:
            "The score is the sum of the top two: `10 + 5 = 15`. Push it, then `total += 15`: `15 + 15 = 30`.\n\nThe record is `[5, 10, 15]` and the total is already final.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["5", "2", "C", "D", "+"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "op", index: 4 }],
            },
            { kind: "calc", label: "score = record[-1] + record[-2]", left: "10", op: "+", right: "5", result: "15" },
            {
              kind: "stack",
              label: "record",
              items: [{ value: "5" }, { value: "10" }, { value: "15", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "total += score", left: "15", op: "+", right: "15", result: "30" },
          ],
        },
        {
          title: "Return total = 30",
          body:
            "The loop ends and `total` is already 30 - no final `sum` pass. Every op did a constant amount of work, so this is O(n) time with O(n) space for the record.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "record (final)",
              items: [{ value: "5", state: "found" }, { value: "10", state: "found" }, { value: "15", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "total", value: "30", state: "found" }] },
            { kind: "answer", label: "return", value: "30", sub: "maintained incrementally" },
          ],
        },
      ],
    },
  ],
};
