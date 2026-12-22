import type { Lesson } from "../../lib/types";

export const prisonCellsAfterNDays: Lesson = {
  question: 957,
  statement:
    "There are 8 prison cells in a row, each either occupied (`1`) or vacant (`0`). Every day, a cell becomes occupied if both of its neighbors are occupied or both are vacant, and vacant otherwise. The first and last cells have only one neighbor, so they always become vacant. Given the initial `cells` and a number of days `n`, return the state after `n` days.",
  example: {
    input: "cells = [0,1,0,1,1,0,0,1], n = 7",
    output: "[0,0,1,1,0,0,0,0]",
    explanation: "Day 1 is [0,1,1,0,0,0,0,0], day 2 is [0,0,0,0,1,1,1,0], ... and after day 7 only cells 2 and 3 are occupied.",
  },
  tags: ["Array", "Hash Table", "Simulation"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate each day",
      tagline: "Rebuild the row from the previous one, one day at a time.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for day in range(n):",
        "    nxt = [0] * 8             # edges stay 0",
        "    for i in range(1, 7):",
        "        if cells[i-1] == cells[i+1]:",
        "            nxt[i] = 1",
        "    cells = nxt",
        "return cells",
      ],
      code: `def prison_after_n_days(cells, n):
    for _ in range(n):
        nxt = [0] * 8
        for i in range(1, 7):
            if cells[i - 1] == cells[i + 1]:
                nxt[i] = 1
        cells = nxt
    return cells`,
      steps: [
        {
          title: "A fresh row every day",
          body:
            "Each day builds `nxt`, a new row that starts as all zeros. Cell 0 and cell 7 each have only one neighbor, so the rule can never make them occupied - only i = 1..6 are ever written.\n\nStarting cells: `[0,1,0,1,1,0,0,1]`, n = 7 days.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cells (day 0)",
              values: [0, 1, 0, 1, 1, 0, 0, 1],
              states: { 0: "out", 7: "out" },
            },
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "day", value: "0" }] },
          ],
        },
        {
          title: "Cell 1: 0 == 0 → 1",
          body:
            "Cell 1 looks at cells 0 and 2: both are 0 (vacant), so they are equal and the cell becomes occupied: `nxt[1] = 1`.\n\nCell 3 looks at cells 2 and 4: `0` vs `1` - different, so `nxt[3] = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cells (day 0)",
              values: [0, 1, 0, 1, 1, 0, 0, 1],
              states: { 0: "compare", 1: "active", 2: "compare", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "both vacant → nxt[1] = 1" },
            { kind: "calc", left: "0", op: "==", right: "1", result: "False", verdict: "too-big", verdictText: "different → nxt[3] = 0" },
          ],
        },
        {
          title: "Day 1: [0,1,1,0,0,0,0,0]",
          body:
            "Applying the rule to all six middle cells gives the new row. `cells = nxt`, and the two edges are 0 as promised - from now on they always will be.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "cells (day 1)",
              values: [0, 1, 1, 0, 0, 0, 0, 0],
              states: { 0: "out", 1: "found", 2: "found", 7: "out" },
            },
          ],
        },
        {
          title: "Day 2: cell 4: 0 == 0 → 1",
          body:
            "From `[0,1,1,0,0,0,0,0]`: cell 2 sees 1 and 0 → different → 0. Cell 4 sees 0 and 0 → equal → 1.\n\nCell 6 also sees 0 and 0 → 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cells (day 1)",
              values: [0, 1, 1, 0, 0, 0, 0, 0],
              states: { 1: "compare", 2: "active", 3: "compare", 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False", verdict: "too-big", verdictText: "different → nxt[2] = 0" },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "both vacant → nxt[4] = 1" },
          ],
        },
        {
          title: "Day 2: [0,0,0,0,1,1,1,0]",
          body: "`cells = nxt`: only the middle three cells survive this day - the row oscillates between sparse and dense patterns.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "cells (day 2)",
              values: [0, 0, 0, 0, 1, 1, 1, 0],
              states: { 0: "out", 4: "found", 5: "found", 6: "found", 7: "out" },
            },
          ],
        },
        {
          title: "Seven days at a glance",
          body:
            "The loop simply keeps replacing `cells` with `nxt`. Here is every day - the bottom row (day 7) is what we return.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "days 1-7",
              rows: [
                [0, 1, 1, 0, 0, 0, 0, 0],
                [0, 0, 0, 0, 1, 1, 1, 0],
                [0, 1, 1, 0, 0, 1, 0, 0],
                [0, 0, 0, 0, 0, 1, 0, 0],
                [0, 1, 1, 1, 0, 1, 0, 0],
                [0, 0, 1, 0, 1, 1, 0, 0],
                [0, 0, 1, 1, 0, 0, 0, 0],
              ],
              states: {
                "6,0": "found",
                "6,1": "found",
                "6,2": "found",
                "6,3": "found",
                "6,4": "found",
                "6,5": "found",
                "6,6": "found",
                "6,7": "found",
              },
              caption: "day 1 at the top, day 7 at the bottom",
            },
          ],
        },
        {
          title: "Return day 7",
          body:
            "Seven iterations, each touching 8 cells: O(n) time and O(1) extra space. It is correct - but n can be as large as 10⁹, and the next approaches avoid simulating all of them.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "[0,0,1,1,0,0,0,0]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "cycle-detection",
      name: "Cycle detection",
      tagline: "States must repeat - remember each one with its day, then index into the cycle.",
      time: "O(min(n, number of states))",
      space: "O(number of states)",
      pseudocode: [
        "states, index = [], {}",
        "while tuple(cells) not in index:",
        "    index[tuple(cells)] = len(states)",
        "    states.append(cells)",
        "    cells = next_day(cells)",
        "start = index[tuple(cells)]      # cycle starts here",
        "period = len(states) - start",
        "if n < len(states):",
        "    return states[n]",
        "return states[start + (n - start) % period]",
      ],
      code: `def next_day(cells):
    return [0] + [cells[i-1] ^ cells[i+1] ^ 1 for i in range(1, 7)] + [0]

def prison_after_n_days(cells, n):
    states, index = [], {}
    while tuple(cells) not in index:
        index[tuple(cells)] = len(states)
        states.append(cells)
        cells = next_day(cells)
    start = index[tuple(cells)]
    period = len(states) - start
    if n < len(states):
        return states[n]
    return states[start + (n - start) % period]`,
      steps: [
        {
          title: "Store each state with its day",
          body:
            "The next row depends only on the current row - so if a state ever repeats, the whole future repeats too. Record every state the first time it appears: `index[state] = day`.\n\nWrite a state as its 8 digits, e.g. `01011001`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cells (day 0)",
              values: [0, 1, 0, 1, 1, 0, 0, 1],
              states: { 0: "out", 7: "out" },
            },
            {
              kind: "hash",
              label: "index (state → day)",
              entries: [{ key: "01011001", value: "0", state: "new" }],
            },
          ],
        },
        {
          title: "Days 0-7 are all new",
          body:
            "No state has repeated yet, so each day is appended: after 7 days `states` holds 8 rows (days 0-7) and `index` maps each row to its day.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "index (state → day)",
              entries: [
                { key: "01011001", value: "0" },
                { key: "01100000", value: "1" },
                { key: "00001110", value: "2" },
                { key: "01100100", value: "3" },
                { key: "00000100", value: "4" },
                { key: "01110100", value: "5" },
                { key: "00101100", value: "6" },
                { key: "00110000", value: "7", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(states)", value: "8" }] },
          ],
        },
        {
          title: "Day 15 = day 1 → repeat",
          body:
            "Keep simulating: day 8 is `00001100`, day 9 is `01110000`, ... and at day 15 the row is `01100000` - exactly day 1, which is already in `index`. The while condition `tuple(cells) not in index` becomes false and the loop stops.\n\nThe key computation: day 15 equals day 1.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "day 1", values: [0, 1, 1, 0, 0, 0, 0, 0] },
            { kind: "array", label: "day 15", values: [0, 1, 1, 0, 0, 0, 0, 0], states: { 1: "found", 2: "found" } },
            {
              kind: "hash",
              label: "index",
              entries: [{ key: "01100000", value: "1", state: "found" }],
            },
            { kind: "vars", items: [{ name: "len(states)", value: "15" }] },
          ],
        },
        {
          title: "start = index[01100000] = 1",
          body: "The repeated state first appeared at day 1, so the cycle begins there: `start = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "index",
              entries: [{ key: "01100000", value: "1", state: "found" }],
            },
            { kind: "vars", items: [{ name: "start", value: "1", state: "found" }] },
          ],
        },
        {
          title: "period = 15 − 1 = 14",
          body:
            "The repeat appeared when we had simulated up to day 15, so one full cycle lasts `15 − 1 = 14` days. Everything from day 1 onward is this 14-day loop.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "15", op: "−", right: "1", result: "14" },
            { kind: "vars", items: [{ name: "period", value: "14", state: "found" }] },
          ],
        },
        {
          title: "n = 7 is already stored",
          body:
            "Since `n = 7` is smaller than `len(states) = 15`, the answer is simply `states[7]` - the row we simulated for day 7.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "len(states)", value: "15" }] },
            {
              kind: "array",
              label: "states[7]",
              values: [0, 0, 1, 1, 0, 0, 0, 0],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Huge n: jump into the cycle",
          body:
            "When n is larger than the stored list, the last line maps it into the cycle: `states[start + (n − start) % period]`.\n\nFor n = 20: `(20 − 1) % 14 = 5`, then `1 + 5 = 6` → day 6. Direct simulation agrees: day 20 = day 6 because the period is 14.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "20", op: "−", right: "1", result: "19" },
            { kind: "calc", left: "19", op: "%", right: "14", result: "5" },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
          ],
        },
        {
          title: "Return day 7",
          body:
            "For our n = 7 the answer is the stored state `[0,0,1,1,0,0,0,0]`. The work is bounded by the number of distinct rows - day 0 plus at most 64 middle-cell patterns - no matter how large n is.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "[0,0,1,1,0,0,0,0]", sub: "the cycle makes huge n cheap" },
          ],
        },
      ],
    },
    {
      id: "fourteen-day-period",
      name: "The 14-day period",
      tagline: "After day 1 the pattern always repeats every 14 days - so simulate at most 14.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if n == 0:",
        "    return cells",
        "n = (n - 1) % 14 + 1      # jump into the first cycle",
        "for _ in range(n):",
        "    cells = next_day(cells)",
        "return cells",
      ],
      code: `def next_day(cells):
    return [0] + [cells[i-1] ^ cells[i+1] ^ 1 for i in range(1, 7)] + [0]

def prison_after_n_days(cells, n):
    if n == 0:
        return cells
    n = (n - 1) % 14 + 1       # jump into the first cycle
    for _ in range(n):
        cells = next_day(cells)
    return cells`,
      steps: [
        {
          title: "Only 6 cells can change",
          body:
            "After day 1 the edges are always 0, so a row is really just 6 bits - at most `2^6 = 64` different states. A repeat is unavoidable, and in fact every input repeats with a period that divides 14 after day 1.\n\nSo instead of n days we only need the matching day inside one cycle.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "possible rows", left: "2", op: "**", right: "6", result: "64" },
            { kind: "vars", items: [{ name: "period", value: "divides 14" }] },
          ],
        },
        {
          title: "Day 15 = day 1 → period 14",
          body:
            "The previous approach already found the repeat for this example: day 15 equals day 1, so the period is `15 − 1 = 14`. Some inputs repeat even faster (period 7), and 7 still divides 14.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "array", label: "day 1", values: [0, 1, 1, 0, 0, 0, 0, 0] },
            { kind: "array", label: "day 15", values: [0, 1, 1, 0, 0, 0, 0, 0] },
            { kind: "calc", left: "15", op: "−", right: "1", result: "14" },
          ],
        },
        {
          title: "n = (n − 1) % 14 + 1",
          body:
            "Day k (for k ≥ 1) equals day `(k − 1) % 14 + 1`. For n = 7: `(7 − 1) % 14 + 1 = 7` - no change, we are already inside the first cycle.\n\nFor n = 10⁹: `(10⁹ − 1) % 14 + 1 = 6`, so a billion days collapse to 6 simulations.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
            { kind: "calc", left: "6", op: "%", right: "14", result: "6" },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "n = 10⁹ →", value: "(10⁹ − 1) % 14 + 1 = 6" }] },
          ],
        },
        {
          title: "n = 0: return cells unchanged",
          body:
            "Day 0 is before the cycle, so the guard is needed: with n = 0 the loop must not run even once - return the input as it is.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cells",
              values: [0, 1, 0, 1, 1, 0, 0, 1],
              states: { 0: "out", 7: "out" },
            },
            { kind: "vars", items: [{ name: "n", value: "0" }] },
          ],
        },
        {
          title: "Simulate the reduced days",
          body:
            "Each day applies `cells[i-1] ^ cells[i+1] ^ 1`. Equal neighbors XOR to 0, then `^ 1` flips it to 1; different neighbors give 1, flipped to 0 - exactly the rule from the statement in one line.\n\nCell 1 of day 1: `0 ^ 0 = 0`, then `0 ^ 1 = 1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "^", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            {
              kind: "array",
              label: "day 1",
              values: [0, 1, 1, 0, 0, 0, 0, 0],
              states: { 0: "out", 1: "found", 2: "found", 7: "out" },
            },
          ],
        },
        {
          title: "Return day 7",
          body:
            "Seven iterations later: `[0,0,1,1,0,0,0,0]`. The period trick turns any n into at most 14 days - O(1) time and O(1) space.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[0,0,1,1,0,0,0,0]", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
