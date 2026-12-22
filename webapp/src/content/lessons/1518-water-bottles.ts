import type { Lesson } from "../../lib/types";

export const waterBottles: Lesson = {
  question: 1518,
  statement:
    "You have `numBottles` full water bottles. Drinking a bottle leaves one empty bottle behind, and `numExchange` empty bottles can be exchanged for one full bottle. Return the maximum number of bottles you can drink.",
  example: {
    input: "numBottles = 9, numExchange = 3",
    output: "13",
    explanation:
      "Drink 9 → 9 empties → exchange for 3 full → drink 3 → 3 empties → exchange for 1 full → drink 1. Total 9 + 3 + 1 = 13.",
  },
  tags: ["Math", "Simulation"],
  approaches: [
    {
      id: "simulate-one-by-one",
      name: "Simulate one bottle at a time",
      tagline: "Drink everything, then keep trading empties for a single bottle whenever you can.",
      time: "O(numBottles / (numExchange − 1))",
      space: "O(1)",
      pseudocode: [
        "total = num_bottles",
        "empty = num_bottles          # one empty per drink",
        "while empty >= num_exchange:",
        "    empty -= num_exchange   # hand over empties",
        "    empty += 1              # drink the traded bottle",
        "    total += 1",
        "return total",
      ],
      code: `def num_water_bottles(num_bottles, num_exchange):
    total = num_bottles
    empty = num_bottles
    while empty >= num_exchange:
        empty -= num_exchange
        empty += 1
        total += 1
    return total`,
      steps: [
        {
          title: "Drink all 9 bottles",
          body:
            "Every bottle starts full, so drinking them all is free progress: `total` counts the drinks, and each drink leaves exactly one empty behind.\n\nAfter this first sweep `total = 9` and `empty = 9` - the same nine items counted in two ways.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              label: "setup",
              items: [
                { name: "num_bottles", value: "9" },
                { name: "num_exchange", value: "3" },
                { name: "total", value: "9", state: "active" },
                { name: "empty", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "9 empties ≥ 3 → trade",
          body:
            "The loop runs while we hold at least `numExchange` empties. Right now `9 ≥ 3`, so another trade is possible.\n\nIf this check failed we would skip the loop and return immediately.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "empty bottles",
              values: ["∅", "∅", "∅", "∅", "∅", "∅", "∅", "∅", "∅"],
              caption: "nine empties ready to trade",
            },
            {
              kind: "calc",
              left: "9",
              op: "≥",
              right: "3",
              result: "yes",
              verdict: "match",
              verdictText: "enough empties for a trade",
            },
          ],
        },
        {
          title: "Hand over 3 empties: 9 − 3 = 6",
          body:
            "A trade costs exactly `numExchange = 3` empties, so `empty` drops from 9 to 6. This line only pays the price - the reward comes on the next line.\n\nThe first three cells are greyed out: they were handed to the shop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "empty bottles",
              values: ["∅", "∅", "∅", "∅", "∅", "∅", "∅", "∅", "∅"],
              states: { 0: "out", 1: "out", 2: "out" },
              caption: "three empties traded away",
            },
            { kind: "calc", left: "9", op: "−", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "empty", value: "6", state: "active" }] },
          ],
        },
        {
          title: "Drink it: 6 + 1 = 7 empties",
          body:
            "The traded bottle is full, so drink it right away: its empty shell goes back into the pile, `6 + 1 = 7`, and `total` grows 9 → 10.\n\nOne trade turned 3 empties into 1 drink and 1 empty - a net loss of 2 empties.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "empty bottles",
              values: ["∅", "∅", "∅", "∅", "∅", "∅", "∅"],
              states: { 6: "found" },
              caption: "six kept + one returned by the new drink = 7 empties",
            },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "empty", value: "7", state: "found" },
                { name: "total", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Keep looping until 1 empty is left",
          body:
            "The same two lines repeat. From 7 empties: trade 3 → 4, drink → 5, total 11. From 5: trade → 2, drink → 3, total 12. From 3: trade → 0, drink → 1, total 13.\n\nEach round adds exactly one drink and removes a net `numExchange − 1 = 2` empties.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "remaining rounds",
              entries: [
                { key: "7 empties", value: "trade 3 → 4, drink → 5 · total 11" },
                { key: "5 empties", value: "trade 3 → 2, drink → 3 · total 12" },
                { key: "3 empties", value: "trade 3 → 0, drink → 1 · total 13", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "empty", value: "1", state: "muted" },
                { name: "total", value: "13", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1 < 3 → stop and return",
          body:
            "With a single empty left the while-condition fails, the loop ends, and the accumulated `total = 13` is returned.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "3",
              result: "stop",
              verdict: "too-small",
              verdictText: "fewer empties than numExchange",
            },
            {
              kind: "answer",
              label: "return",
              value: "13",
              sub: "9 original drinks + 3 + 1 from trades",
            },
          ],
        },
      ],
    },
    {
      id: "batch-simulation",
      name: "Batch the trades with divmod",
      tagline: "Trade all your empties at once: the quotient is new full bottles, the remainder is leftovers.",
      time: "O(log numBottles)",
      space: "O(1)",
      pseudocode: [
        "total = bottles = num_bottles",
        "while bottles >= num_exchange:",
        "    new, leftover = divmod(bottles, num_exchange)",
        "    total += new",
        "    bottles = new + leftover",
        "return total",
      ],
      code: `def num_water_bottles(num_bottles, num_exchange):
    total = bottles = num_bottles
    while bottles >= num_exchange:
        new, leftover = divmod(bottles, num_exchange)
        total += new
        bottles = new + leftover
    return total`,
      steps: [
        {
          title: "All bottles are drunk - now they are empties",
          body:
            "After drinking the initial `numBottles`, every one of them is empty. So a single variable `bottles` can represent the pile: it starts at 9 and `total` (drinks so far) also starts at 9.\n\nInstead of trading one bottle at a time, we will trade the whole pile in one division.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "num_bottles", value: "9" },
                { name: "num_exchange", value: "3" },
                { name: "bottles", value: "9 empties", state: "active" },
                { name: "total", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "9 ≥ 3 → at least one trade",
          body:
            "The loop condition is the same as before: trade while the pile holds at least `numExchange` empties.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "9", op: "≥", right: "3", result: "yes", verdict: "match", verdictText: "trade the pile" },
          ],
        },
        {
          title: "Trade the pile: divmod(9, 3)",
          body:
            "`divmod(9, 3)` gives `(3, 0)`: 3 full bottles and 0 empties left over.\n\nThis single line replaces every one-at-a-time trade - 9 empties buy exactly 3 bottles, with the remainder kept for later.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "divmod", left: "9", op: "÷", right: "3", result: "3 r 0" },
            {
              kind: "vars",
              items: [
                { name: "new", value: "3", state: "found" },
                { name: "leftover", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Count the drinks: 9 + 3 = 12",
          body:
            "The 3 traded bottles are full, so they all get drunk: `total` grows by `new`, from 9 to 12.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "3", result: "12" },
            { kind: "vars", items: [{ name: "total", value: "12", state: "found" }] },
          ],
        },
        {
          title: "New pile: 3 + 0 = 3 empties",
          body:
            "After drinking, the 3 new bottles are empty again. Set the pile to `new + leftover = 3 + 0 = 3` - exactly what we would hold after the trades.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "bottles", value: "3 empties", state: "active" }] },
          ],
        },
        {
          title: "One more round: divmod(3, 3) = (1, 0)",
          body:
            "`3 ≥ 3`, so trade again: 1 full bottle, 0 left over. Total becomes `12 + 1 = 13` and the pile becomes `1 + 0 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "divmod", left: "3", op: "÷", right: "3", result: "1 r 0" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "13", state: "found" },
                { name: "bottles", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "1 < 3 → return 13",
          body:
            "The pile is too small to trade, so the loop ends. The number of loop rounds shrinks by a factor of `numExchange` each time, which is why this runs in O(log numBottles).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "13",
              sub: "same answer, far fewer loop rounds",
            },
          ],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed-form math",
      tagline: "Each extra drink costs a net numExchange − 1 empties, so count the trades directly.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "# each trade: pay num_exchange empties, drink, get 1 empty back",
        "extra = (num_bottles - 1) // (num_exchange - 1)",
        "return num_bottles + extra",
      ],
      code: `def num_water_bottles(num_bottles, num_exchange):
    extra = (num_bottles - 1) // (num_exchange - 1)
    return num_bottles + extra`,
      steps: [
        {
          title: "A trade nets one drink and −2 empties",
          body:
            "Hand over 3 empties, receive 1 full bottle, drink it, and its empty comes back. Net effect: **+1 drink, −2 empties**.\n\nSo every additional drink after the first costs `numExchange − 1 = 2` empties from the pile.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "one trade, net empties", left: "−3", op: "+", right: "1", result: "−2" },
            { kind: "vars", items: [{ name: "drinks gained", value: "+1" }, { name: "empties lost", value: "2" }] },
          ],
        },
        {
          title: "Why (n − 1) // (m − 1)",
          body:
            "After `k` trades the pile holds `n − k(m − 1)` empties. We stop when fewer than `m` remain, and the pile is never empty - the last drink always returns one - so the smallest possible final pile is 1.\n\n`k` is therefore the largest integer with `n − k(m − 1) ≥ 1`, which is exactly `(n − 1) // (m − 1)`.",
          pseudoLine: 2,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why subtract 1?",
            text: "The −1 reserves the one empty you always keep. Trading needs m empties in hand, so you may not spend your last one.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "m", value: "3" },
                { name: "empties per trade", value: "m − 1 = 2" },
                { name: "final empties", value: "1 or 2" },
              ],
            },
          ],
        },
        {
          title: "Plug in: 8 // 2 = 4",
          body:
            "`(9 − 1) // (3 − 1) = 8 // 2 = 4` extra drinks from trading.\n\nCross-check with the simulation: the first pile of 9 empties bought 3 bottles, and the pile of 3 bought 1 more - `3 + 1 = 4` drinks.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "8", op: "//", right: "2", result: "4" },
            {
              kind: "hash",
              label: "extra drinks",
              entries: [
                { key: "from 9 empties", value: "3 bottles" },
                { key: "from 3 empties", value: "1 bottle" },
                { key: "formula", value: "(9 − 1) // 2 = 4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "9 + 4 = 13",
          body:
            "Add the original 9 bottles: `9 + 4 = 13`. One division and one addition - O(1) time and space.\n\nSanity check on the second example: `15 + (15 − 1) // (4 − 1) = 15 + 4 = 19`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "4", result: "13", verdict: "match", verdictText: "matches the simulation" },
            { kind: "answer", label: "return", value: "13", sub: "numBottles + (numBottles − 1) // (numExchange − 1)" },
          ],
        },
      ],
    },
  ],
};
