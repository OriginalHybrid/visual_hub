import type { Lesson } from "../../lib/types";

export const stoneGameVI: Lesson = {
  question: 1686,
  statement:
    "Alice and Bob take turns removing stones from a pile, Alice first. When Alice takes stone `i` she scores `aliceValues[i]`; when Bob takes stone `i` he scores `bobValues[i]`. Both play optimally - return `1` if Alice wins, `-1` if Bob wins, and `0` for a draw.",
  example: {
    input: "aliceValues = [1,3], bobValues = [2,1]",
    output: "1",
    explanation: "Alice takes stone 1 (3 points), Bob takes stone 0 (2 points): 3 > 2.",
  },
  tags: ["Array", "Math", "Greedy", "Sorting", "Game Theory"],
  approaches: [
    {
      id: "brute-minimax",
      name: "Brute-force minimax",
      tagline: "Try every pick order; each player keeps the move that is best for their own final score.",
      time: "O(n!)",
      space: "O(n)",
      pseudocode: [
        "best(turn, remaining):                # lead from this state",
        "    if remaining is empty: return 0",
        "    if turn is Alice:",
        "        return max(alice[i] + best(Bob, remaining - {i}))",
        "    else:",
        "        return min(-bob[i] + best(Alice, remaining - {i}))",
        "lead = best(Alice, all stones)",
        "return sign(lead)",
      ],
      code: `def stone_game_vi(alice_values, bob_values):
    def best(turn, remaining):
        if not remaining:
            return 0
        picks = list(remaining)
        if turn == 0:                        # Alice maximizes the lead
            return max(alice_values[i] + best(1, remaining - {i}) for i in picks)
        return min(-bob_values[i] + best(0, remaining - {i}) for i in picks)

    lead = best(0, frozenset(range(len(alice_values))))
    return (lead > 0) - (lead < 0)`,
      steps: [
        {
          title: "Minimax on one number: the lead",
          body:
            "Track `lead = Alice points - Bob points`. When Alice takes stone `i` the lead grows by `aliceValues[i]`; when Bob takes it the lead shrinks by `bobValues[i]`.\n\nAlice maximizes the final lead, Bob minimizes it - so each level of the recursion is just a max or a min.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "aliceValues", values: [1, 3] },
            { kind: "array", label: "bobValues", values: [2, 1] },
            {
              kind: "vars",
              items: [
                { name: "turn", value: "Alice" },
                { name: "remaining", value: "{0, 1}" },
                { name: "lead", value: "0" },
              ],
            },
          ],
        },
        {
          title: "No stones left → 0",
          body:
            "The base case: with `remaining` empty nobody can score again, so the lead from here is exactly 0. Every branch of the search bottoms out on this line.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best", args: "turn = Bob, remaining = ∅", state: "done" }],
            },
            { kind: "vars", items: [{ name: "returns", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Alice tries stone 0: 1 − 1 = 0",
          body:
            "Alice takes stone 0 and gains `aliceValues[0] = 1`. Only stone 1 is left, so Bob takes it and gains `bobValues[1] = 1`, which counts against the lead.\n\nThis branch ends at `1 − 1 = 0`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "aliceValues",
              values: [1, 3],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "bobValues",
              values: [2, 1],
              states: { 0: "muted", 1: "compare" },
            },
            {
              kind: "calc",
              label: "Alice takes 0, Bob replies with 1",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
            },
          ],
        },
        {
          title: "Alice tries stone 1: 3 − 2 = 1",
          body:
            "The other option: Alice takes stone 1 for `3`, and Bob takes stone 0 for `2`.\n\nThis branch ends at `3 − 2 = 1`, which is better for Alice.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "aliceValues",
              values: [1, 3],
              states: { 0: "muted", 1: "active" },
            },
            {
              kind: "array",
              label: "bobValues",
              values: [2, 1],
              states: { 0: "compare", 1: "muted" },
            },
            {
              kind: "calc",
              label: "Alice takes 1, Bob replies with 0",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
            },
          ],
        },
        {
          title: "max(0, 1) = 1 → take stone 1",
          body:
            "Alice compares the two branch values and keeps the larger: `max(0, 1) = 1`. She takes stone 1.\n\nBob is left with a single stone, so his reply is forced - for `n = 2` the whole tree already has 4 leaves.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "aliceValues",
              values: [1, 3],
              states: { 0: "out", 1: "found" },
            },
            {
              kind: "array",
              label: "bobValues",
              values: [2, 1],
              states: { 0: "out", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "take 0", value: "0", state: "muted" },
                { name: "take 1", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sign of the lead → 1",
          body:
            "The optimal lead is `1`. It is positive, so Alice wins: `(1 > 0) - (1 < 0) = 1`.\n\nThe search is correct but exponential - every stone multiplies the branches, so there are about `n!` leaves for `n` stones. The next approach avoids the search entirely.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "sign(lead)",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "positive → Alice wins",
            },
            { kind: "answer", label: "return", value: "1", sub: "Alice wins by 1" },
          ],
        },
      ],
    },
    {
      id: "greedy-combined",
      name: "Greedy by combined value",
      tagline: "A stone is worth a_i to Alice and b_i to Bob - so its real swing is a_i + b_i. Both players grab the biggest swing.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "swing[i] = aliceValues[i] + bobValues[i]",
        "order = indices sorted by swing, descending",
        "alice = sum(aliceValues[i] for i in order[::2])",
        "bob = sum(bobValues[i] for i in order[1::2])",
        "return sign(alice - bob)",
      ],
      code: `def stone_game_vi(alice_values, bob_values):
    order = sorted(range(len(alice_values)),
                   key=lambda i: alice_values[i] + bob_values[i],
                   reverse=True)
    alice = sum(alice_values[i] for i in order[::2])
    bob = sum(bob_values[i] for i in order[1::2])
    return (alice > bob) - (alice < bob)`,
      steps: [
        {
          title: "Stone 0 swing: 1 + 2 = 3",
          body:
            "Taking a stone does two things: it earns your value **and** it denies the opponent theirs. So the true worth of stone `i` is the swing `aliceValues[i] + bobValues[i]`.\n\nFor stone 0: `1 + 2 = 3`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "aliceValues",
              values: [1, 3],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "bobValues",
              values: [2, 1],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "swing of stone 0",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
            },
          ],
        },
        {
          title: "Stone 1 swing: 3 + 1 = 4",
          body:
            "For stone 1: `3 + 1 = 4`. The bigger swing - whoever takes this stone both scores a lot and denies the other a lot.\n\nSorting by your **own** value would be a trap: with `aliceValues = [5,4]` and `bobValues = [4,100]`, taking 5 first loses, because Bob then takes the stone worth 100 to him.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "aliceValues",
              values: [1, 3],
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "bobValues",
              values: [2, 1],
              states: { 1: "active" },
            },
            {
              kind: "calc",
              label: "swing of stone 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
            },
          ],
        },
        {
          title: "Sort: stone 1 first, stone 0 second",
          body:
            "Descending swing gives `order = [1, 0]`. Both players now act greedily on the same order: Alice takes the 1st, 3rd, 5th ... stones, Bob the 2nd, 4th, 6th ...\n\nWhy is that optimal? If two adjacent stones `x, y` are taken in the order x then y, swapping them changes the lead by `(a_x + b_y) - (a_y + b_x) = swing_x - swing_y` - so the larger swing must go first.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "swing = a + b",
              values: [3, 4],
              indexLabels: ["stone 0", "stone 1"],
              pointers: [
                { name: "1st pick", index: 1 },
                { name: "2nd pick", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Alice takes stone 1: alice = 3",
          body:
            "`k = 0` is even, so Alice takes `order[0] = 1` and adds `aliceValues[1] = 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "aliceValues",
              values: [1, 3],
              states: { 0: "out", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "alice", value: "3", state: "found" },
                { name: "bob", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Bob takes stone 0: bob = 2",
          body:
            "`k = 1` is odd, so Bob takes `order[1] = 0` and adds `bobValues[0] = 2`.\n\nAll stones are gone - only the comparison is left.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bobValues",
              values: [2, 1],
              states: { 0: "found", 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "alice", value: "3" },
                { name: "bob", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 vs 2 → return 1",
          body:
            "Compare the totals: `3 > 2`, so Alice wins. Return `1`.\n\nSorting is the only real work: `O(n log n)` time and `O(n)` space.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "alice > bob",
            },
            { kind: "answer", label: "return", value: "1", sub: "Alice wins 3 to 2" },
          ],
        },
      ],
    },
  ],
};
