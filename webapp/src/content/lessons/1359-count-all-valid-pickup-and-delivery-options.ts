import type { Lesson } from "../../lib/types";

export const countAllValidPickupAndDeliveryOptions: Lesson = {
  question: 1359,
  statement:
    "There are `n` orders, each with a pickup `P_i` and a delivery `D_i`. Count the sequences of all `2n` events in which `D_i` always comes after `P_i`, and return the answer modulo `10^9 + 7`.",
  example: {
    input: "n = 3",
    output: "90",
    explanation: "Six labeled events (P1, D1, P2, D2, P3, D3) have 720 orderings; 90 of them keep every delivery after its own pickup.",
  },
  tags: ["Math", "Dynamic Programming", "Combinatorics"],
  approaches: [
    {
      id: "enumerate-permutations",
      name: "Enumerate every ordering",
      tagline: "Generate all (2n)! sequences of events and keep the ones where each pickup comes first.",
      time: "O((2n)! · n)",
      space: "O(n)",
      pseudocode: [
        "events = [P1, D1, P2, D2, ..., Pn, Dn]",
        "valid = 0",
        "for seq in all permutations(events):",
        "    if P_i comes before D_i in seq for every i:",
        "        valid += 1",
        "return valid",
      ],
      code: `from itertools import permutations

def count_orders(n):
    events = [f"P{i}" for i in range(1, n + 1)] + [f"D{i}" for i in range(1, n + 1)]
    valid = 0
    for seq in permutations(events):
        if all(seq.index(f"P{i}") < seq.index(f"D{i}") for i in range(1, n + 1)):
            valid += 1
    return valid % (10**9 + 7)`,
      steps: [
        {
          title: "n = 3 → six labeled events",
          body:
            "The most literal solution: every event is a distinct item, so list all orderings and test each one with a simple rule - for every order `i`, the position of `P_i` must be smaller than the position of `D_i`.\n\nWith `n = 3` there are `6! = 720` orderings to check.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["P1", "D1", "P2", "D2", "P3", "D3"],
              caption: "pickups and deliveries of three orders",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "orderings", value: "(2n)! = 720" },
              ],
            },
          ],
        },
        {
          title: "P1 D1 P2 D2 P3 D3 → valid",
          body:
            "Walk the rule for this ordering: `P1` at 0 is before `D1` at 1, `P2` at 2 is before `D2` at 3, `P3` at 4 is before `D3` at 5.\n\nAll three arrows point right, so this ordering is counted.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: ["P1", "D1", "P2", "D2", "P3", "D3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 0, to: 1, tone: "mint" },
                { from: 2, to: 3, tone: "mint" },
                { from: 4, to: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "P1", value: "0 < 1", state: "found" },
                { name: "P2", value: "2 < 3", state: "found" },
                { name: "P3", value: "4 < 5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "P1 D1 P2 D2 D3 P3 → rejected",
          body:
            "Same multiset of events, different order: `D3` sits at index 4 while `P3` is at index 5 - a delivery before its own pickup.\n\nOne broken order is enough to discard the whole ordering.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: ["P1", "D1", "P2", "D2", "D3", "P3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare", 5: "active" },
              connectors: [
                { from: 0, to: 1, tone: "mint" },
                { from: 2, to: 3, tone: "mint" },
                { from: 4, to: 5, tone: "amber", label: "D3 before P3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "P1", value: "0 < 1", state: "found" },
                { name: "P2", value: "2 < 3", state: "found" },
                { name: "P3", value: "5 < 4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "D1 P1 P2 D2 P3 D3 → rejected",
          body:
            "Here the very first pair fails: `D1` is at index 0 and `P1` at index 1.\n\nMost orderings die early like this - which is exactly why the factorial approach is hopeless for larger `n`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: ["D1", "P1", "P2", "D2", "P3", "D3"],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 0, to: 1, tone: "amber", label: "D1 before P1" }],
            },
            {
              kind: "vars",
              items: [
                { name: "P1", value: "1 < 0", state: "muted" },
                { name: "check", value: "stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "P2 P3 P1 D3 D1 D2 → valid",
          body:
            "Order does not have to be sorted by index: `P2` at 0 pairs with `D2` at 5, `P3` at 1 with `D3` at 3, `P1` at 2 with `D1` at 4.\n\nAll three arrows still point right, so this one counts too.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: ["P2", "P3", "P1", "D3", "D1", "D2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 0, to: 5, tone: "mint" },
                { from: 1, to: 3, tone: "mint" },
                { from: 2, to: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "P2", value: "0 < 5", state: "found" },
                { name: "P3", value: "1 < 3", state: "found" },
                { name: "P1", value: "2 < 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "720 checked → 90 survive",
          body:
            "After testing all 720 orderings exactly 90 pass - which matches the expected answer for `n = 3`.\n\nThe idea is trivially correct, but `(2n)!` explodes: `n = 5` already gives 10! = 3.6 million orderings.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Factorial is not a plan",
            text: "Each extra order multiplies the work by (2n+2)(2n+1). We need to count smarter, without listing anything.",
          },
          visual: [{ kind: "answer", label: "return", value: "90", sub: "720 orderings · 90 valid" }],
        },
      ],
    },
    {
      id: "insert-pairs",
      name: "Insert pairs one by one",
      tagline: "Choose 2 of the 2i open slots for each new pair - the pickup takes the earlier slot.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10^9 + 7",
        "result = 1",
        "for slots from 2n down to 2, step 2:",
        "    result = result * slots * (slots - 1) / 2 mod MOD",
        "return result",
      ],
      code: `def count_orders(n):
    MOD = 10**9 + 7
    result = 1
    for slots in range(2 * n, 0, -2):
        result = result * (slots * (slots - 1) // 2) % MOD
    return result`,
      steps: [
        {
          title: "Start with result = 1",
          body:
            "Build the sequence by filling positions from the largest pair down. With `slots` open positions, the number of ways to choose where a pair's pickup and delivery go is `C(slots, 2) = slots·(slots-1)/2` - the pickup always takes the earlier of the two chosen slots.\n\nFor `n = 3` the loop runs with `slots = 6, 4, 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "positions to fill",
              values: ["_", "_", "_", "_", "_", "_"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              caption: "2n = 6 slots",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "1" },
                { name: "slots", value: "6" },
              ],
            },
          ],
        },
        {
          title: "slots = 6: choose 2 of 6",
          body:
            "Place the third pair (P3, D3): `6 · 5 / 2 = 15` different choices of two positions. Whatever two slots are chosen, P3 goes in the earlier one - exactly what the rule requires.\n\nOne possible choice is shown: P3 at slot 2, D3 at slot 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: ["_", "P3", "_", "_", "D3", "_"],
              states: { 1: "active", 4: "active" },
              indexLabels: [1, 2, 3, 4, 5, 6],
            },
            {
              kind: "calc",
              label: "C(6, 2)",
              left: "6 · 5",
              op: "÷",
              right: "2",
              result: "15",
            },
          ],
        },
        {
          title: "result = 1 × 15 = 15",
          body:
            "Multiply into the running total: every earlier choice combines with every new placement, so the counts multiply.\n\n`result = 15` after placing the third pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "1 × 15 = 15", state: "new" },
                { name: "next slots", value: "4" },
              ],
            },
          ],
        },
        {
          title: "slots = 4: choose 2 of 4",
          body:
            "Now place the second pair into the 4 remaining slots: `4 · 3 / 2 = 6` placements.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "C(4, 2)",
              left: "4 · 3",
              op: "÷",
              right: "2",
              result: "6",
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "15" }],
            },
          ],
        },
        {
          title: "result = 15 × 6 = 90",
          body:
            "`result = 90` after placing two of the three pairs - and the last iteration can only multiply by 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "15 × 6 = 90", state: "new" },
                { name: "next slots", value: "2" },
              ],
            },
          ],
        },
        {
          title: "slots = 2: only one placement",
          body:
            "The first pair has just 2 slots left: `2 · 1 / 2 = 1` choice, so the total stays 90. The loop ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "C(2, 2)",
              left: "2 · 1",
              op: "÷",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "90 × 1 = 90", state: "new" }],
            },
          ],
        },
        {
          title: "Return 90",
          body:
            "The product `15 · 6 · 1 = 90` counts every valid sequence exactly once - each sequence is built by a unique set of slot choices.\n\nOnly `n` multiplications, O(1) space: this is the interview solution.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "one valid sequence",
              values: ["P2", "P1", "P3", "D3", "D1", "D2"],
              connectors: [
                { from: 0, to: 5, tone: "mint" },
                { from: 1, to: 4, tone: "mint" },
                { from: 2, to: 3, tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "90", sub: "15 · 6 · 1 mod 10^9 + 7" },
          ],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed form: (2n)! / 2ⁿ",
      tagline: "Every pair is correctly ordered half the time - divide the total number of orderings by 2ⁿ.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10^9 + 7",
        "total = factorial(2n)",
        "return total / 2^n mod MOD",
      ],
      code: `from math import factorial

def count_orders(n):
    MOD = 10**9 + 7
    total = factorial(2 * n)
    return total // 2**n % MOD`,
      steps: [
        {
          title: "Count without building anything",
          body:
            "There is a direct formula. Count all orderings of the `2n` labeled events, then remove the ones that break the rule - no loop over pairs needed.\n\nIn Python the huge factorial is fine: integers of any size are exact.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "events", value: "2n = 6" },
              ],
            },
          ],
        },
        {
          title: "All orderings: 6! = 720",
          body:
            "Six distinct labels can be arranged in `6 · 5 · 4 · 3 · 2 · 1 = 720` ways - that is `total`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "total",
              left: "6 · 5 · 4 · 3",
              op: "·",
              right: "2 · 1",
              result: "720",
            },
          ],
        },
        {
          title: "One pair is right half the time",
          body:
            "Fix a pair `{P_i, D_i}`. Swapping the two labels turns every ordering where `P_i` is first into one where `D_i` is first, and back - so exactly half of the 720 orderings have `P_i` before `D_i`.\n\n`720 / 2 = 360`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "720",
              op: "÷",
              right: "2",
              result: "360",
            },
          ],
        },
        {
          title: "Three independent pairs → divide by 2³",
          body:
            "The relative order of different pairs does not interact, so the halving happens independently `n` times: `2³ = 8`.\n\nEquivalently, all `2^n` pickup/delivery orders of the pairs are equally likely.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "2^n", value: "8" },
                { name: "total", value: "720" },
              ],
            },
          ],
        },
        {
          title: "720 / 8 = 90",
          body:
            "`factorial(6) // 2**3 = 720 // 8 = 90`. The `//` is exact because `(2n)!` contains at least `n` factors of 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "720",
              op: "÷",
              right: "8",
              result: "90",
              verdict: "match",
              verdictText: "same as the pair-insertion count",
            },
          ],
        },
        {
          title: "Sanity check small n",
          body:
            "`n = 1`: 2! / 2 = 1 (only P1 D1). `n = 2`: 4! / 4 = 24 / 4 = 6. Both agree with the known answers.\n\nFor `n = 3` the formula gives the same 90 as the O(n) product.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n = 1", value: "2! / 2 = 1", state: "found" },
                { name: "n = 2", value: "4! / 4 = 6", state: "found" },
                { name: "n = 3", value: "6! / 8 = 90", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 90",
          body:
            "One factorial and one division: O(n) time, O(1) space, and a one-line derivation you can defend in an interview.\n\nThe pair-insertion product is the safer implementation when `n` is large, since it never builds a giant integer.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "90", sub: "720 // 8 mod 10^9 + 7" }],
        },
      ],
    },
  ],
};
