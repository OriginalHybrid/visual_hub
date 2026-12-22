import type { Lesson } from "../../lib/types";

export const airplaneSeatAssignmentProbability: Lesson = {
  question: 1227,
  statement:
    "`n` passengers board a plane with `n` seats, one at a time. The first passenger lost their ticket and picks a seat uniformly at random; every later passenger sits in their own seat if it is free, otherwise picks uniformly at random among the free seats. Return the probability that the `n`-th passenger ends up in the `n`-th seat.",
  example: {
    input: "n = 2",
    output: "0.50000",
    explanation:
      "Passenger 1 picks seat 1 (probability 1/2) and passenger 2 keeps seat 2, or picks seat 2 (probability 1/2) and passenger 2 loses it. For n = 1 the answer is 1.00000.",
  },
  tags: ["Math", "Dynamic Programming", "Probability"],
  approaches: [
    {
      id: "enumerate-outcomes",
      name: "Enumerate every outcome",
      tagline: "Recursively branch on every random seat choice, weighting each branch by its probability.",
      time: "O(n!)",
      space: "O(n) recursion",
      pseudocode: [
        "def walk(i, free):",
        "    if i == n: return 1 if n in free else 0",
        "    if i > 1 and i in free: return walk(i+1, free - {i})",
        "    return average of walk(i+1, free - {s}) for s in free",
        "return walk(1, all seats)",
      ],
      code: `def nth_seat_prob(n):
    def walk(i, free):
        if i == n:
            return 1.0 if n in free else 0.0
        if i > 1 and i in free:
            return walk(i + 1, free - {i})
        return sum(walk(i + 1, free - {s}) for s in free) / len(free)
    return walk(1, frozenset(range(1, n + 1)))`,
      steps: [
        {
          title: "Passenger 1 picks at random",
          body:
            "This approach follows the boarding process literally: every random choice is branched on, weighted by its probability. `walk(i, free)` is the chance that the last passenger ends in seat `n`, given that passenger `i` is about to board and `free` seats remain.\n\nPassenger 1 has no own-seat rule - `i > 1` is false - so the call averages over all 3 free seats, each with probability 1/3.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seats (n = 3)",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(1, {1,2,3})", args: "passenger 1 picks uniformly", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "branches", value: "3" },
                { name: "each", value: "1/3" },
              ],
            },
          ],
        },
        {
          title: "Branch seat 1: everyone matches",
          body:
            "Say passenger 1 takes seat 1. Passenger 2 finds seat 2 free and sits there, then passenger 3 finds seat 3 free: `walk(3, {3})` hits the base case `i == n`, and `3 in {3}` gives 1.0.\n\nThis branch contributes `1/3 × 1 = 1/3`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seats (n = 3)",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(3, {3})", args: "3 in free → 1.0", state: "returning" },
                { name: "walk(2, {2,3})", args: "sits in seat 2", state: "done" },
                { name: "walk(1, {1,2,3})", args: "picked seat 1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "contribution", value: "1/3 × 1 = 1/3", state: "found" }] },
          ],
        },
        {
          title: "Branch seat 3: last seat taken",
          body:
            "If passenger 1 takes seat 3, passenger 2 still sits in seat 2 - but then `walk(3, {1})` finds `3 not in {1}` and returns 0.0.\n\nThis branch contributes `1/3 × 0 = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seats (n = 3)",
              values: [1, 2, 3],
              states: { 0: "active", 1: "visited", 2: "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(3, {1})", args: "3 not in free → 0.0", state: "returning" },
                { name: "walk(2, {1,2})", args: "sits in seat 2", state: "done" },
                { name: "walk(1, {1,2,3})", args: "picked seat 3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "contribution", value: "1/3 × 0 = 0", state: "muted" }] },
          ],
        },
        {
          title: "Branch seat 2: passenger 2 displaced",
          body:
            "If passenger 1 takes seat 2, then passenger 2's seat is gone. In `walk(2, {1,3})` the condition `i > 1` holds but `2 not in free`, so passenger 2 also picks uniformly - between seats 1 and 3, probability 1/2 each.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seats (n = 3)",
              values: [1, 2, 3],
              states: { 0: "active", 1: "out", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(2, {1,3})", args: "seat 2 taken → pick among {1,3}", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "free", value: "{1, 3}" },
                { name: "each", value: "1/2" },
              ],
            },
          ],
        },
        {
          title: "That branch is worth 1/2",
          body:
            "Picking seat 1 leads to `walk(3, {3})` = 1.0; picking seat 3 leads to `walk(3, {1})` = 0.0. Average: `(1 + 0)/2 = 0.5`.\n\nContribution: `1/3 × 1/2 = 1/6`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "seat 2 branch",
              entries: [
                { key: "→ seat 1", value: "1.0" },
                { key: "→ seat 3", value: "0.0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "average", value: "(1 + 0)/2 = 0.5" },
                { name: "contribution", value: "1/3 × 1/2 = 1/6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Total: 1/3 + 1/6 = 1/2",
          body:
            "Sum the three branches: `1/3 + 1/6 + 0 = 1/2`. So for n = 3 the answer is 0.5 - and for the canonical n = 2 the sum is just `1/2 + 0 = 1/2`.\n\nExact, but the recursion explores every possible subset of free seats: the work grows exponentially with n.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "branches",
              entries: [
                { key: "seat 1", value: "1/3" },
                { key: "seat 2", value: "1/6" },
                { key: "seat 3", value: "0" },
              ],
            },
            { kind: "answer", label: "return", value: "0.50000", sub: "exact enumeration · exponential" },
          ],
        },
      ],
    },
    {
      id: "dp-recurrence",
      name: "DP recurrence",
      tagline: "p(m) = 1/m + (m-2)/m · p(m-1): one random pick either wins, loses, or shrinks the problem.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "p = 1.0                       # p(1) = 1",
        "for m in 2..n:",
        "    p = 1/m + (m-2)/m * p     # p(m) from p(m-1)",
        "return p",
      ],
      code: `def nth_seat_prob(n):
    p = 1.0
    for m in range(2, n + 1):
        p = 1.0 / m + (m - 2) / m * p
    return p`,
      steps: [
        {
          title: "Base: one free seat → 1.0",
          body:
            "Let `p(m)` be the chance the last passenger wins when a displaced passenger faces `m` free seats. With `m = 1` the only free seat left is the last passenger's, so `p(1) = 1`. Passenger 1 faces n free seats, so the answer is `p(n)`.\n\nStart: `p = 1.0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "m", value: "1" },
                { name: "p", value: "1.0" },
              ],
            },
          ],
        },
        {
          title: "m = 2: 1/2 + 0 = 0.5",
          body:
            "With two free seats they are exactly seat 1 (picking it makes everyone after sit correctly → win) and the last seat (→ lose). Compute: `1/2 + (2-2)/2 · 1 = 0.5 + 0 = 0.5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1/2", op: "+", right: "0", result: "0.5" },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "p", value: "0.5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "m = 3: 1/3 + 1/6 = 0.5",
          body:
            "With three free seats the pick is seat 1 (win, 1/3), the last seat (lose, 1/3), or the third seat (1/3) - after which the same situation repeats with 2 free seats, worth `p(2) = 0.5`.\n\n`1/3 + (1/3) · 0.5 = 1/3 + 1/6 = 0.5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1/3", op: "+", right: "1/6", result: "0.5" },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "p", value: "0.5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "m = 4: 1/4 + 1/4 = 0.5",
          body:
            "`1/4 + (2/4) · 0.5 = 0.25 + 0.25 = 0.5`.\n\nEach extra free seat adds `1/m` but scales the old value by `(m-2)/m` - the two terms keep cancelling.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1/4", op: "+", right: "1/4", result: "0.5" },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "p", value: "0.5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "m = 5: still 0.5",
          body:
            "`1/5 + (3/5) · 0.5 = 0.2 + 0.3 = 0.5`. The value never leaves 1/2 - suspicious enough that the next approach proves it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1/5", op: "+", right: "3/10", result: "0.5" },
            {
              kind: "vars",
              items: [
                { name: "m", value: "5" },
                { name: "p", value: "0.5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return p = 0.5",
          body:
            "For n = 2 the loop runs once and returns 0.5; for n = 1 the loop is skipped and returns 1.0.\n\nOne multiplication and one addition per m: O(n) time, O(1) space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "computed p(m)",
              values: [1, 0.5, 0.5, 0.5, 0.5],
              indexLabels: ["p(1)", "p(2)", "p(3)", "p(4)", "p(5)"],
            },
            { kind: "answer", label: "return", value: "0.50000", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "symmetry-race",
      name: "Symmetry race",
      tagline: "Seat 1 and seat n are always free together - whichever is picked first decides the game, and it is a fair coin.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if n == 1: return 1.0",
        "# seat 1 and seat n are free whenever a displaced passenger picks",
        "# every pick is uniform, so the first of the two is 1 or n with equal odds",
        "# seat 1 first → all remaining passengers sit correctly",
        "# seat n first → the last passenger loses",
        "return 0.5",
      ],
      code: `def nth_seat_prob(n):
    if n == 1:
        return 1.0
    # seat 1 and seat n stay free until one of them is picked;
    # every pick is uniform, so each is equally likely to come first
    # seat 1 first: everybody after sits correctly - success
    # seat n first: the last passenger loses
    return 0.5`,
      steps: [
        {
          title: "Seats 1 and n are both free",
          body:
            "The key observation: while the outcome is undecided, seat 1 and seat n are both free. Seat 1 is only ever taken by a displaced passenger, and nobody before the last passenger takes seat n unless they are displaced.\n\nShown for n = 4: the two special seats are highlighted.",
          note: {
            kind: "notice",
            title: "Why n = 4 here",
            text: "The argument works for every n ≥ 2; n = 4 just makes the picture less cramped. The canonical n = 2 example ends at the same 0.50000.",
          },
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seats (n = 4)",
              values: [1, 2, 3, 4],
              states: { 0: "found", 3: "found" },
              pointers: [
                { name: "seat 1", index: 0 },
                { name: "seat n", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Every random pick is uniform",
          body:
            "When a displaced passenger chooses among `m` free seats, each one has probability `1/m`. Both seat 1 and seat n are in that set, so they are equally likely to be picked - the race between them is symmetric.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "P(pick 1)", value: "1/m" },
                { name: "P(pick n)", value: "1/m" },
                { name: "P(other)", value: "(m-2)/m" },
              ],
            },
          ],
        },
        {
          title: "Other picks just re-roll",
          body:
            "If a different seat is picked, the conflict simply moves to that passenger - and seats 1 and n are still free. So the first of the two to be picked is seat 1 with probability 1/2 and seat n with probability 1/2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "seats (n = 4)",
              values: [1, 2, 3, 4],
              states: { 0: "found", 3: "found" },
              caption: "both still free after any other pick",
            },
            {
              kind: "vars",
              items: [
                { name: "P(1 first)", value: "1/2" },
                { name: "P(n first)", value: "1/2" },
              ],
            },
          ],
        },
        {
          title: "Seat 1 first → success",
          body:
            "If seat 1 is taken, no one is displaced any more: every remaining passenger's own seat is still free, so they all sit correctly - including passenger n in seat n.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seats (n = 4)",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "found" },
            },
          ],
        },
        {
          title: "Seat n first → failure",
          body:
            "If seat n is taken first, the last passenger's seat is gone forever - the last passenger must lose.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seats (n = 4)",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "out" },
            },
          ],
        },
        {
          title: "So P = 1/2 for n ≥ 2",
          body:
            "Two equal halves: 1/2 success, 1/2 failure. For n = 1 there is no randomness at all - the first passenger is the last passenger - so the answer is 1.0.\n\n`n = 2` → 0.50000 and `n = 1` → 1.00000, in O(1) time and space.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "P(win)", value: "1/2", state: "found" },
                { name: "P(lose)", value: "1/2" },
              ],
            },
            { kind: "answer", label: "return", value: "0.50000", sub: "1.00000 when n = 1" },
          ],
        },
      ],
    },
  ],
};
