import type { Lesson } from "../../lib/types";

export const partitioningIntoMinimumNumberOfDeciBinaryNumbers: Lesson = {
  question: 1689,
  statement:
    "A decimal number is called **deci-binary** if each of its digits is either 0 or 1 without any leading zeros. For example, `101` and `1100` are deci-binary, while `112` and `3001` are not.\n\nGiven a string `n` that represents a positive decimal integer, return the minimum number of positive deci-binary numbers needed so that they sum up to `n`.",
  example: {
    input: 'n = "32"',
    output: "3",
    explanation: "32 = 11 + 11 + 10, three deci-binary numbers - and no two could reach the tens digit 3.",
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "peel-layers",
      name: "Peel off deci-binary layers",
      tagline: "Build the sum literally: each round subtract the biggest deci-binary that fits, and count the rounds.",
      time: "O(9 · len(n))",
      space: "O(len(n))",
      pseudocode: [
        "digits = the decimal digits of n",
        "count = 0",
        "while some digit is > 0:",
        "    peel one layer: subtract 1 from every nonzero digit",
        "    count += 1",
        "return count",
      ],
      code: `def min_partitions(n):
    digits = [int(c) for c in n]
    count = 0
    while any(digits):
        digits = [d - 1 if d > 0 else 0 for d in digits]
        count += 1
    return count`,
      steps: [
        {
          title: "Read the digits of 32",
          body:
            "One deci-binary number can put at most a 1 into each column. So think of `n` as column heights: how many layers must pass through each digit position.\n\nFor `n = \"32\"` the digits are `[3, 2]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [3, 2],
              indexLabels: [0, 1],
              caption: 'n = "32"',
            },
          ],
        },
        {
          title: "count starts at 0",
          body: "No deci-binary number has been used yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "count", value: "0" }] },
            { kind: "array", label: "digits", values: [3, 2] },
          ],
        },
        {
          title: "Any nonzero digit? Yes",
          body:
            "The `while` condition asks whether anything is left to cover. `3` and `2` are both nonzero, so we enter the loop.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [3, 2],
              states: { 0: "active", 1: "active" },
            },
          ],
        },
        {
          title: "Peel layer 1: 11",
          body:
            "The layer is `1` wherever the digit is nonzero - here `11`, a valid deci-binary number.\n\nSubtracting it position by position is safe (no borrows), because every nonzero digit loses exactly 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits", values: [3, 2], states: { 0: "compare", 1: "compare" } },
            { kind: "array", label: "layer", values: [1, 1], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "[3, 2]", op: "−", right: "[1, 1]", result: "[2, 1]" },
          ],
        },
        {
          title: "count = 1",
          body: "One deci-binary number has been spent. The remaining digits are `[2, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits", values: [2, 1], states: { 0: "visited", 1: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "found" },
                { name: "last layer", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Peel layer 2: 11",
          body:
            "Still nonzero: `[2, 1]`. The next layer is `11` again.\n\n`[2, 1] - [1, 1] = [1, 0]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits", values: [2, 1], states: { 0: "compare", 1: "compare" } },
            { kind: "array", label: "layer", values: [1, 1], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "[2, 1]", op: "−", right: "[1, 1]", result: "[1, 0]" },
          ],
        },
        {
          title: "count = 2",
          body: "Two numbers used: `11 + 11 = 22`, and `32 - 22 = 10` remains.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits", values: [1, 0], states: { 0: "visited", 1: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "found" },
                { name: "used so far", value: "11 + 11 = 22" },
              ],
            },
          ],
        },
        {
          title: "Peel layer 3: 10",
          body:
            "The digits are `[1, 0]`, so the layer has a 1 only in the tens column: `10`.\n\n`[1, 0] - [1, 0] = [0, 0]` - everything is covered.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits", values: [1, 0], states: { 0: "compare", 1: "muted" } },
            { kind: "array", label: "layer", values: [1, 0], states: { 0: "active", 1: "muted" } },
            { kind: "calc", left: "[1, 0]", op: "−", right: "[1, 0]", result: "[0, 0]" },
          ],
        },
        {
          title: "count = 3",
          body: "Three numbers used, and their sum is exactly the target: `11 + 11 + 10 = 32`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits", values: [0, 0], states: { 0: "muted", 1: "muted" } },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "All digits are zero",
          body:
            "The `while` condition now fails - there is nothing left to cover - so the loop exits.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [0, 0],
              states: { 0: "muted", 1: "muted" },
              caption: "no nonzero digit left",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The count is returned. Notice it ended at 3 - exactly the largest digit of 32. The next approach proves that is not a coincidence.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "32 = 11 + 11 + 10" },
          ],
        },
      ],
    },
    {
      id: "max-digit",
      name: "Max digit",
      tagline: "The tallest column decides everything: the answer is simply the largest digit of n.",
      time: "O(len(n))",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for each digit d of n:",
        "    best = max(best, d)",
        "# lower bound: a column with digit d needs d numbers",
        "# upper bound: best layers always cover every column",
        "return best",
      ],
      code: `def min_partitions(n):
    best = 0
    for ch in n:
        best = max(best, int(ch))
    # a column with digit d needs d numbers,
    # and best layers always suffice
    return best`,
      steps: [
        {
          title: "Start the scan: best = 0",
          body:
            "Instead of building the numbers, look for the busiest column. Each deci-binary contributes at most a 1 to any column, so a column showing `d` needs at least `d` numbers.\n\nScan the digits and keep the largest one seen.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "digits", values: [3, 2] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "First digit: max(0, 3)",
          body: "`best = max(0, 3) = 3`. The tens column alone forces at least 3 numbers.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [3, 2],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", label: "best = max(best, digit)", left: "0", op: "max", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Second digit: max(3, 2)",
          body: "`best = max(3, 2) = 3`. The ones column is smaller, so it changes nothing.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [3, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "calc", label: "best = max(best, digit)", left: "3", op: "max", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Lower bound: 3 numbers are needed",
          body:
            "A deci-binary number has only 0 or 1 in the tens place, so the tens column can reach 3 only if at least 3 numbers each add 1 there.\n\nThree layers are unavoidable.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "digit heights",
              values: [3, 2],
              states: { 0: "active" },
              caption: "the tens column is 3 high - at least 3 layers",
            },
            { kind: "vars", items: [{ name: "lower bound", value: "3" }] },
          ],
        },
        {
          title: "Upper bound: 3 layers are enough",
          body:
            "Stack exactly `best = 3` deci-binary numbers. At every column with digit `d`, put a 1 in the first `d` of the layers - every row stays a valid deci-binary number.\n\nFor 32 the rows are `11`, `11` and `10`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "3 layers",
              rows: [
                ["1", "1"],
                ["1", "1"],
                ["1", "0"],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
              caption: "each row is one deci-binary number",
            },
          ],
        },
        {
          title: "Column sums rebuild 32",
          body:
            "Add each column of the stack: the tens column gives `1 + 1 + 1 = 3`, the ones column gives `1 + 1 + 0 = 2`.\n\nThat is exactly `\"32\"`, so 3 layers really do suffice.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "tens", left: "1 + 1", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "ones", left: "1 + 1", op: "+", right: "0", result: "2" },
            {
              kind: "array",
              label: "reconstructed",
              values: [3, 2],
              states: { 0: "found", 1: "found" },
              caption: 'matches n = "32"',
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Lower bound 3 and upper bound 3 meet: the answer is the maximum digit, `3`, found in a single pass over the string.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: 'max digit of "32" is 3' },
          ],
        },
      ],
    },
  ],
};
