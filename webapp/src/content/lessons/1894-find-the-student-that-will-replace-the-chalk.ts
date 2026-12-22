import type { Lesson } from "../../lib/types";

export const findTheStudentThatWillReplaceTheChalk: Lesson = {
  question: 1894,
  statement:
    "There are `n` students numbered 0 to n-1. The teacher hands out chalk starting at student 0 and wraps back to 0 after the last student. Student `i` uses `chalk[i]` pieces. When the remaining chalk `k` is smaller than what the current student needs, that student replaces the chalk. Return the index of the student who replaces it.",
  example: {
    input: "chalk = [5,1,5], k = 22",
    output: "0",
    explanation: "One round costs 5 + 1 + 5 = 11, and 22 is exactly two rounds, so student 0 runs out first.",
  },
  tags: ["Array", "Prefix Sum", "Simulation"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate student by student",
      tagline: "Hand out the chalk literally: one student at a time, round after round.",
      time: "O(k)",
      space: "O(1)",
      pseudocode: [
        "repeat forever:",
        "    for i, cost in chalk:",
        "        if k < cost: return i",
        "        k -= cost",
      ],
      code: `def chalk_replacer(chalk, k):
    while True:
        for i, cost in enumerate(chalk):
            if k < cost:
                return i
            k -= cost`,
      steps: [
        {
          title: "Round 1 · k = 22",
          body:
            "Students take turns 0, 1, 2, 0, 1, 2, ... and each one uses `chalk[i]` pieces; after the last student the round simply restarts.\n\nSimulate it literally: give the chalk to student 0 first.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "22" },
                { name: "round", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Student 0 pays: 22 − 5",
          body:
            "Student 0 needs 5 and `k = 22` has enough, so the cost is subtracted.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "22", op: "−", right: "5", result: "17" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "17" },
                { name: "round", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Student 1 pays: 17 − 1",
          body: "Next in line is student 1, whose cost is only 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "17", op: "−", right: "1", result: "16" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "16" },
                { name: "round", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Student 2 pays: 16 − 5",
          body:
            "Student 2 needs 5. After paying, the round is over and the next student is 0 again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "16", op: "−", right: "5", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "11" },
                { name: "round", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 2 · student 0: 11 − 5",
          body: "Back to student 0. The box holds 11 pieces, still enough for 5.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "11", op: "−", right: "5", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "6" },
                { name: "round", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Student 1 pays: 6 − 1",
          body: "Then student 1 takes 1 piece.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "round", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Student 2 pays: 5 − 5",
          body:
            "Student 2 takes the last 5 pieces - `k` is now exactly 0 and the turn goes back to student 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "round", value: "2" },
              ],
            },
          ],
        },
        {
          title: "0 < 5 → student 0 replaces",
          body:
            "Student 0 needs 5 but the box is empty. The check fails and student 0 replaces the chalk.\n\nThe simulation is correct but can run `k` times - with k up to 10⁹ that is far too slow.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "5",
              result: "true",
              verdict: "too-small",
              verdictText: "k is smaller than the cost",
            },
            {
              kind: "answer",
              label: "return",
              value: "0",
              sub: "student 0 runs out of chalk first",
            },
          ],
        },
      ],
    },
    {
      id: "skip-rounds",
      name: "Skip whole rounds",
      tagline: "Every round costs the same, so subtract the round total instead of visiting each student.",
      time: "O(n + k/total)",
      space: "O(1)",
      pseudocode: [
        "total = sum(chalk)",
        "while k >= total:",
        "    k -= total",
        "for i, cost in chalk:",
        "    if k < cost: return i",
        "    k -= cost",
      ],
      code: `def chalk_replacer(chalk, k):
    total = sum(chalk)
    while k >= total:
        k -= total
    for i, cost in enumerate(chalk):
        if k < cost:
            return i
        k -= cost`,
      steps: [
        {
          title: "One round costs 11",
          body:
            "Every round is identical: 5 + 1 + 5 = 11 pieces. Instead of visiting students one by one, subtract whole rounds at once - the student order repeats exactly.\n\n`total = 11` and `k = 22`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
            },
            { kind: "calc", left: "5 + 1", op: "+", right: "5", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "11" },
                { name: "k", value: "22" },
              ],
            },
          ],
        },
        {
          title: "22 ≥ 11 → k = 11",
          body: "One full round fits inside 22, so remove it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "22", op: "−", right: "11", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "11" },
                { name: "total", value: "11" },
              ],
            },
          ],
        },
        {
          title: "11 ≥ 11 → k = 0",
          body:
            "Another full round fits. Now `k < total`, so the while loop stops - two rounds were skipped in two steps.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "11", op: "−", right: "11", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0", state: "new" },
                { name: "total", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Scan starts at student 0",
          body: "Whatever is left (`k = 0`) is now spent student by student, in order.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Student 0 needs 5: 0 < 5",
          body: "The first student in line needs more than the box holds.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "5",
              result: "true",
              verdict: "too-small",
              verdictText: "k is smaller than the cost",
            },
          ],
        },
        {
          title: "return 0",
          body:
            "Student 0 is the one who replaces the chalk.\n\nWorst case this still loops `k / total` times - the next approach removes that loop entirely.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 0: "found", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "0",
              sub: "after skipping two full rounds",
            },
          ],
        },
      ],
    },
    {
      id: "modulo-scan",
      name: "Total sum modulo + scan",
      tagline: "Only k mod total matters: drop every full round with one modulo, then scan once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(chalk)",
        "k = k % total",
        "for i, cost in chalk:",
        "    if k < cost: return i",
        "    k -= cost",
      ],
      code: `def chalk_replacer(chalk, k):
    total = sum(chalk)
    k %= total
    for i, cost in enumerate(chalk):
        if k < cost:
            return i
        k -= cost`,
      steps: [
        {
          title: "One round costs 11",
          body:
            "The same sum as before: 5 + 1 + 5 = 11. But `k` can be enormous, and subtracting rounds in a loop is still slow in the worst case.\n\nWe can jump straight to the leftovers.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "11" },
                { name: "k", value: "22" },
              ],
            },
          ],
        },
        {
          title: "22 % 11 = 0",
          body:
            "The remainder of `k` divided by one round is exactly where the chalk box stands inside the current round: 22 is two full rounds with nothing left over.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "22", op: "%", right: "11", result: "0", verdict: "match", verdictText: "two exact rounds" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Why the remainder is enough",
          body:
            "Every full round removes exactly 11 pieces and returns the turn to student 0. So `22 = 2 × 11 + 0`: two rounds vanish and the leftover 0 decides the answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "2 × 11", op: "+", right: "0", result: "22", verdict: "match", verdictText: "same k, minus full rounds" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0", state: "new" },
                { name: "total", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Scan starts at student 0",
          body: "After two exact rounds the class restarts at student 0 with an empty box.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Student 0 needs 5: 0 < 5",
          body: "Check the first student: the box holds 0, the cost is 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "5",
              result: "true",
              verdict: "too-small",
              verdictText: "k is smaller than the cost",
            },
          ],
        },
        {
          title: "return 0",
          body:
            "Student 0 cannot pay, so they replace the chalk.\n\nOne sum and one scan: O(n) time, O(1) space - the optimal solution.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chalk",
              values: [5, 1, 5],
              states: { 0: "found", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "0",
              sub: "two rounds skipped with one modulo",
            },
          ],
        },
      ],
    },
  ],
};
