import type { Lesson } from "../../lib/types";

export const finalValueOfVariable: Lesson = {
  question: 2011,
  statement:
    "There is a variable `x` that starts at 0. Given an array of strings `operations`, where each string is one of `++X`, `X++`, `--X` or `X--`, apply every operation in order - the `++` forms add 1, the `--` forms subtract 1 - and return the final value of `x`.",
  example: {
    input: 'operations = ["--X", "X++", "X++"]',
    output: "1",
    explanation: "--X turns x from 0 into -1, then the two X++ operations bring it to 0 and finally 1.",
  },
  tags: ["Array", "String", "Simulation"],
  approaches: [
    {
      id: "match-spellings",
      name: "Match each spelling",
      tagline: "Compare the whole string against the plus spellings and update x accordingly.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "x = 0",
        "for op in operations:",
        '    if op == "++X" or op == "X++":',
        "        x += 1",
        "    else:",
        "        x -= 1",
        "return x",
      ],
      code: `def final_value(operations):
    x = 0
    for op in operations:
        if op == "++X" or op == "X++":
            x += 1
        else:
            x -= 1
    return x`,
      steps: [
        {
          title: "Start x at 0",
          body:
            "`x` begins at 0 and every operation changes it by exactly 1. The pointer sits on the first operation, `--X`.\n\nThere are three operations, so the loop will run three times.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "x", value: "0", state: "active" }] },
          ],
        },
        {
          title: "First op: --X",
          body:
            "Check the whole string: is it `++X` or `X++`? Neither - it is `--X`. The plus branch is skipped, so the `else` will run.\n\nMatching full spellings means comparing up to four strings per operation.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "--X" },
                { name: "is ++X or X++?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x -= 1 → -1",
          body:
            "The `else` branch subtracts one: `0 - 1 = -1`. The first operation is done, so the pointer moves on to the next one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "-1" },
            { kind: "vars", items: [{ name: "x", value: "-1", state: "found" }] },
          ],
        },
        {
          title: "Second op: X++",
          body:
            "Now `op` is `X++`. This time the condition matches the second spelling exactly, so the `if` branch is taken.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "X++" },
                { name: "is ++X or X++?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x += 1 → 0",
          body: "Add one: `-1 + 1 = 0`. The second operation is consumed and the pointer advances again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "-1", op: "+", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "x", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Third op: X++",
          body: "The last operation is `X++` again - same match, same branch.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "X++" },
                { name: "is ++X or X++?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x += 1 → 1",
          body: "`0 + 1 = 1`. All three operations are applied - the loop has nothing left to visit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match" },
            { kind: "vars", items: [{ name: "x", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return x",
          body:
            "The loop is exhausted, so `return x` hands back the final value `1`.\n\nEvery operation changed `x` by exactly one - so there must be a cheaper way to decide the direction.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Different spellings, same effect",
            text: "All four operations do the same thing to x: add or subtract 1. Only the sign differs, and the sign is always a single character.",
          },
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "1", sub: "0 → -1 → 0 → 1" },
          ],
        },
      ],
    },
    {
      id: "middle-char",
      name: "Read the middle character",
      tagline: "All four spellings keep the sign at index 1, so one character lookup decides everything.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "x = 0",
        "for op in operations:",
        "    if op[1] == '+':      # the sign is always the middle char",
        "        x += 1",
        "    else:",
        "        x -= 1",
        "return x",
      ],
      code: `def final_value(operations):
    x = 0
    for op in operations:
        if op[1] == '+':
            x += 1
        else:
            x -= 1
    return x`,
      steps: [
        {
          title: "Start x at 0",
          body:
            "Same walk over the operations, but this time we will not compare the whole string. `x` starts at 0 and the pointer sits on `--X`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "x", value: "0", state: "active" }] },
          ],
        },
        {
          title: "First op: --X",
          body:
            "Every operation is exactly three characters with one sign, always in the middle: `op[1]`. For `--X` that character is `-`, so the condition `op[1] == '+'` is false and we take the `else`.\n\nOne character lookup replaced four string comparisons.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "One character carries all the meaning",
            text: "++X and X++ both contain '+', --X and X-- both contain '-', and in every spelling the sign is at index 1.",
          },
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "--X" },
                { name: "op[1]", value: "-", state: "active" },
                { name: "is '+'?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x -= 1 → -1",
          body: "The sign is `-`, so subtract: `0 - 1 = -1`. Pointer moves to the second operation.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "-1" },
            { kind: "vars", items: [{ name: "x", value: "-1", state: "found" }] },
          ],
        },
        {
          title: "Second op: X++",
          body: "For `X++` the middle character is `+`, so the condition is true and the `if` branch runs.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "X++" },
                { name: "op[1]", value: "+", state: "found" },
                { name: "is '+'?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x += 1 → 0",
          body: "Add one: `-1 + 1 = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "-1", op: "+", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "x", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Third op: X++",
          body: "Middle character `+` again - the last operation also increments.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "X++" },
                { name: "op[1]", value: "+", state: "found" },
                { name: "is '+'?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x += 1 → 1",
          body: "`0 + 1 = 1`. The loop ends after the last operation.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match" },
            { kind: "vars", items: [{ name: "x", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return x",
          body:
            "Return the final value `1`. Each operation now costs a single character comparison, so the whole loop is O(n) time and O(1) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "operations",
              values: ["--X", "X++", "X++"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "1", sub: "the sign at op[1] decides +1 or -1" },
          ],
        },
      ],
    },
  ],
};
