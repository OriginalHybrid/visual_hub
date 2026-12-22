import type { Lesson } from "../../lib/types";

export const distributeCandiesToPeople: Lesson = {
  question: 1103,
  statement:
    "We distribute `candies` candies to `num_people` people in rounds. In round 0 person 0 gets 1 candy, person 1 gets 2, ... person n−1 gets n. In round 1 person 0 gets n+1, person 1 gets n+2, and so on. If fewer candies remain than the next person should get, that person takes all the remaining candies and the process stops. Return how many candies each person ended up with.",
  example: {
    input: "candies = 7, num_people = 4",
    output: "[1, 2, 3, 1]",
    explanation: "Give 1, then 2, then 3 - only 1 candy is left, so person 3 receives 1 instead of 4.",
  },
  tags: ["Math", "Simulation"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate one gift at a time",
      tagline: "The most literal solution: hand out min(candies, next gift) to person i % n until nothing is left.",
      time: "O(√candies + n)",
      space: "O(n)",
      pseudocode: [
        "result = [0] * num_people",
        "i = 0",
        "while candies > 0:",
        "    give = min(candies, i + 1)",
        "    result[i % num_people] += give",
        "    candies -= give",
        "    i += 1",
        "return result",
      ],
      code: `def distribute_candies(candies, num_people):
    result = [0] * num_people
    i = 0
    while candies > 0:
        give = min(candies, i + 1)
        result[i % num_people] += give
        candies -= give
        i += 1
    return result`,
      steps: [
        {
          title: "Round-robin with a shrinking pile",
          body:
            "The gift number `i` (starting at 0) decides both the size - `i + 1` - and the receiver - person `i % num_people`.\n\nStart with an empty result, `candies = 7` and `i = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0],
              pointers: [{ name: "i", index: 0 }],
              caption: "person 0 is next",
            },
            {
              kind: "vars",
              items: [
                { name: "candies", value: "7" },
                { name: "num_people", value: "4" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: how many can person 0 get?",
          body:
            "The next gift would be `i + 1 = 1` candy, but there must be enough in the pile: `give = min(candies, i + 1)`.\n\n`min(7, 1) = 1` - compute this before handing anything out.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "give = min(candies, i + 1)", left: "7", op: "min", right: "1", result: "1" },
          ],
        },
        {
          title: "Give 1 to person 0",
          body:
            "`result[0] += 1`, and the pile shrinks: `7 − 1 = 6`. Person 0 is done for this round; the next gift goes to person 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 0, 0, 0],
              states: { 0: "found" },
              pointers: [{ name: "just gave", index: 0 }],
            },
            { kind: "calc", label: "candies left", left: "7", op: "−", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "candies", value: "6" }, { name: "next i", value: "1" }] },
          ],
        },
        {
          title: "i = 1: min(6, 2) = 2",
          body: "The second gift is 2 candies, and 6 remain - plenty. `min(6, 2) = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 0, 0, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "give = min(candies, i + 1)", left: "6", op: "min", right: "2", result: "2" },
          ],
        },
        {
          title: "Give 2 to person 1",
          body: "`result[1] = 2`, and `6 − 2 = 4` candies are left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 0, 0],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "just gave", index: 1 }],
            },
            { kind: "calc", label: "candies left", left: "6", op: "−", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "candies", value: "4" }, { name: "next i", value: "2" }] },
          ],
        },
        {
          title: "i = 2: min(4, 3) = 3",
          body: "The third gift is 3 candies and 4 remain: `min(4, 3) = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "give = min(candies, i + 1)", left: "4", op: "min", right: "3", result: "3" },
          ],
        },
        {
          title: "Give 3 to person 2",
          body: "`result[2] = 3`, leaving `4 − 3 = 1` candy.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 0],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "just gave", index: 2 }],
            },
            { kind: "calc", label: "candies left", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "candies", value: "1" }, { name: "next i", value: "3" }] },
          ],
        },
        {
          title: "i = 3: min(1, 4) = 1 - the pile runs out",
          body:
            "The fourth gift should be 4 candies, but only 1 is left. `min(1, 4) = 1` - this is exactly the rule for the last person: take whatever remains.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "give = min(candies, i + 1)",
              left: "1",
              op: "min",
              right: "4",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 4 - give everything that is left",
            },
          ],
        },
        {
          title: "Give 1 to person 3 → pile empty",
          body:
            "`result[3] = 1` and `1 − 1 = 0`. The `while candies > 0` condition now fails, so the loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            { kind: "calc", label: "candies left", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "candies", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return [1, 2, 3, 1]",
          body:
            "Four gifts were handed out: 1 + 2 + 3 + 1 = 7, exactly the pile. The simulation is correct but does one loop iteration per gift - for a huge pile that is a lot of iterations.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result", values: [1, 2, 3, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[1, 2, 3, 1]", sub: "1 + 2 + 3 + 1 = 7" },
          ],
        },
      ],
    },
    {
      id: "binary-search-p",
      name: "Binary search the last gift",
      tagline: "After p gifts exactly p(p+1)/2 candies are gone - find the largest p that still fits, then lay out the rounds.",
      time: "O(n + log candies)",
      space: "O(n)",
      pseudocode: [
        "lo, hi = 1, candies",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if mid * (mid + 1) // 2 <= candies:",
        "        lo = mid + 1",
        "    else:",
        "        hi = mid - 1",
        "p = hi                 # last fully paid gift",
        "rounds, extra = divmod(p, num_people)",
        "remaining = candies - p * (p + 1) // 2",
        "result[i] = AP sum of the gifts person i received",
        "result[extra] += remaining",
        "return result",
      ],
      code: `def distribute_candies(candies, num_people):
    lo, hi = 1, candies
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * (mid + 1) // 2 <= candies:
            lo = mid + 1
        else:
            hi = mid - 1
    p = hi
    rounds, extra = divmod(p, num_people)
    remaining = candies - p * (p + 1) // 2
    result = [0] * num_people
    for i in range(num_people):
        k = rounds + 1 if i < extra else rounds
        result[i] = k * (i + 1) + num_people * k * (k - 1) // 2
    result[extra] += remaining
    return result`,
      steps: [
        {
          title: "The gift index p decides everything",
          body:
            "After `p` gifts, exactly `1 + 2 + ... + p = p(p+1)/2` candies have been given. So `p` - the last gift that was paid in full - is the largest integer with `p(p+1)/2 ≤ 7`.\n\nInstead of walking gifts one by one, binary search this `p` in `[1, 7]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "candies", value: "7" },
                { name: "lo", value: "1" },
                { name: "hi", value: "7" },
                { name: "wanted", value: "largest p with p(p+1)/2 ≤ 7" },
              ],
            },
          ],
        },
        {
          title: "Probe mid = 4: 4·5/2 = 10 > 7",
          body:
            "`mid = (1 + 7) // 2 = 4`. Four gifts would need `4 · 5 / 2 = 10` candies - more than the 7 we have.\n\nSo `p` must be smaller: `hi = mid − 1 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "mid", left: "(1 + 7)", op: "//", right: "2", result: "4" },
            {
              kind: "calc",
              label: "gifts 1..4 need",
              left: "4 × 5",
              op: "÷",
              right: "2",
              result: "10",
              verdict: "too-big",
              verdictText: "10 > 7 → hi = 3",
            },
            { kind: "vars", items: [{ name: "lo", value: "1" }, { name: "hi", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Probe mid = 2: 2·3/2 = 3 ≤ 7",
          body:
            "`mid = (1 + 3) // 2 = 2`. Two gifts need `2 · 3 / 2 = 3` candies - that fits easily.\n\nA larger `p` may still be possible: `lo = mid + 1 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "mid", left: "(1 + 3)", op: "//", right: "2", result: "2" },
            {
              kind: "calc",
              label: "gifts 1..2 need",
              left: "2 × 3",
              op: "÷",
              right: "2",
              result: "3",
              verdict: "too-small",
              verdictText: "3 ≤ 7 → lo = 3",
            },
            { kind: "vars", items: [{ name: "lo", value: "3", state: "active" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "Probe mid = 3: 3·4/2 = 6 ≤ 7",
          body:
            "`mid = (3 + 3) // 2 = 3`. Three gifts need `3 · 4 / 2 = 6` candies - still ≤ 7.\n\nSo `lo = 4`, and now `lo > hi`: the search is over.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "mid", left: "(3 + 3)", op: "//", right: "2", result: "3" },
            {
              kind: "calc",
              label: "gifts 1..3 need",
              left: "3 × 4",
              op: "÷",
              right: "2",
              result: "6",
              verdict: "too-small",
              verdictText: "6 ≤ 7 → lo = 4",
            },
            { kind: "vars", items: [{ name: "lo", value: "4", state: "active" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "p = hi = 3",
          body:
            "When the loop ends, `hi` is the largest gift index that fits: `p = 3`. Indeed 1 + 2 + 3 = 6 ≤ 7, while a 4th gift would need 10.\n\nExactly three gifts were paid in full; the rest is a partial gift.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "p", value: "3", state: "found" }, { name: "given so far", value: "1 + 2 + 3 = 6" }] },
          ],
        },
        {
          title: "Where do the 3 gifts land? 3 = 0·4 + 3",
          body:
            "`divmod(3, 4) = (0, 3)`: three gifts fill `0` complete rounds, and `3` people already received one extra gift in the current round.\n\nSo persons 0, 1, 2 get one gift each; person 3 gets none (yet).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "rounds", left: "3", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "extra", left: "3", op: "%", right: "4", result: "3" },
            { kind: "vars", items: [{ name: "rounds", value: "0" }, { name: "extra", value: "3" }] },
          ],
        },
        {
          title: "One candy is left over",
          body:
            "`remaining = candies − p(p+1)/2 = 7 − 6 = 1`. This is the partial gift that goes to person `p % 4 = 3` after the full gifts are laid out.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "remaining", left: "7", op: "−", right: "6", result: "1" },
            { kind: "vars", items: [{ name: "goes to person", value: "p % 4 = 3" }] },
          ],
        },
        {
          title: "Person 0: k = 1 gift, AP sum = 1",
          body:
            "Person `i` got `k = rounds + 1` gifts if `i < extra`, else `k = rounds`. For person 0: `k = 0 + 1 = 1`.\n\nTheir gifts are `i+1, i+1+n, ...` - an arithmetic progression - so the total is `k·(i+1) + n·k(k−1)/2 = 1·1 + 4·1·0/2 = 1`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 0, 0, 0],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "person 0 total", left: "1·1", op: "+", right: "4·1·0/2", result: "1" },
          ],
        },
        {
          title: "Persons 1, 2, 3 → [1, 2, 3, 0]",
          body:
            "Same formula: persons 1 and 2 have `k = 1` → 2 and 3; person 3 has `k = 0` → 0.\n\nNo loops over candies at all - four AP sums, done.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "result", values: [1, 2, 3, 0], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "vars",
              items: [
                { name: "k (person 1)", value: "1 → 2" },
                { name: "k (person 2)", value: "1 → 3" },
                { name: "k (person 3)", value: "0 → 0" },
              ],
            },
          ],
        },
        {
          title: "Hand the leftover to person 3",
          body:
            "`result[extra] += remaining` → `result[3] = 0 + 1 = 1`.\n\nFinal distribution: `[1, 2, 3, 1]`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "result[3]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "array", label: "result", values: [1, 2, 3, 1], states: { 0: "found", 1: "found", 2: "found", 3: "active" } },
          ],
        },
        {
          title: "Return [1, 2, 3, 1]",
          body:
            "Binary search found `p` in at most ⌈log₂ candies⌉ probes, and the layout costs one pass over the people - far cheaper than one iteration per gift when the pile is huge.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "array", label: "result", values: [1, 2, 3, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[1, 2, 3, 1]", sub: "O(n + log candies) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed form (integer sqrt)",
      tagline: "Solve p(p+1)/2 ≤ C with the quadratic formula, then sum each person's gifts as an arithmetic progression.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "p = (isqrt(8 * candies + 1) - 1) // 2",
        "remaining = candies - p * (p + 1) // 2",
        "rounds, extra = divmod(p, num_people)",
        "for i in range(num_people):",
        "    k = rounds + 1 if i < extra else rounds",
        "    result[i] = k * (i + 1) + num_people * k * (k - 1) // 2",
        "result[extra] += remaining",
        "return result",
      ],
      code: `from math import isqrt

def distribute_candies(candies, num_people):
    p = (isqrt(8 * candies + 1) - 1) // 2
    remaining = candies - p * (p + 1) // 2
    rounds, extra = divmod(p, num_people)
    result = [0] * num_people
    for i in range(num_people):
        k = rounds + 1 if i < extra else rounds
        result[i] = k * (i + 1) + num_people * k * (k - 1) // 2
    result[extra] += remaining
    return result`,
      steps: [
        {
          title: "Solve p(p+1)/2 ≤ 7 with a square root",
          body:
            "`p(p+1)/2 ≤ C` rearranges to `p² + p − 2C ≤ 0`, whose positive root is `p = (√(8C+1) − 1)/2`. Taking the floor gives the largest valid `p`.\n\n`8·7 + 1 = 57`, and `isqrt(57) = 7` since `7² = 49 ≤ 57 < 64 = 8²`. Then `(7 − 1) // 2 = 3`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "8C + 1", left: "8 × 7", op: "+", right: "1", result: "57" },
            { kind: "calc", label: "p = (√57 − 1) // 2", left: "(7 − 1)", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "p", value: "3", state: "found" }, { name: "check", value: "3·4/2 = 6 ≤ 7 < 10 = 4·5/2" }] },
          ],
        },
        {
          title: "What is left over: 7 − 6 = 1",
          body:
            "The three full gifts used `3 · 4 / 2 = 6` candies, so `remaining = 7 − 6 = 1`.\n\nThis one candy becomes the partial gift.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "full gifts used", left: "3 × 4", op: "÷", right: "2", result: "6" },
            { kind: "calc", label: "remaining", left: "7", op: "−", right: "6", result: "1" },
          ],
        },
        {
          title: "Split 3 gifts over 4 people: (0 rounds, 3 extra)",
          body:
            "`divmod(3, 4) = (0, 3)`: the gifts span 0 complete rounds, and 3 people got one extra gift.\n\nSo `k`, the number of gifts per person, is `rounds + 1 = 1` for persons 0-2 and `rounds = 0` for person 3.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "rounds", left: "3", op: "//", right: "4", result: "0" },
            { kind: "calc", label: "extra", left: "3", op: "%", right: "4", result: "3" },
            { kind: "vars", items: [{ name: "rounds", value: "0" }, { name: "extra", value: "3" }] },
          ],
        },
        {
          title: "Person 0: AP sum 1·1 + 4·1·0/2 = 1",
          body:
            "Person `i` receives `k` gifts forming an arithmetic progression: `(i+1), (i+1+n), ...`. Its sum is `k·(i+1) + n·k(k−1)/2`.\n\nFor person 0: `k = 1`, so `1·1 + 4·1·0/2 = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 0, 0, 0],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "person 0 total", left: "1·1", op: "+", right: "4·1·0/2", result: "1" },
          ],
        },
        {
          title: "Persons 1-3: 2, 3 and 0",
          body:
            "Person 1: `1·2 + 0 = 2`. Person 2: `1·3 + 0 = 3`. Person 3: `k = 0` → `0·4 + 0 = 0`.\n\nOne loop over the people, no candy-by-candy simulation.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "result", values: [1, 2, 3, 0], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "vars",
              items: [
                { name: "person 1", value: "1·2 + 4·1·0/2 = 2" },
                { name: "person 2", value: "1·3 + 4·1·0/2 = 3" },
                { name: "person 3", value: "k = 0 gifts → 0" },
              ],
            },
          ],
        },
        {
          title: "Add the leftover to person 3",
          body:
            "The partial gift goes to person `p % 4 = 3`: `result[3] = 0 + 1 = 1`.\n\nFinal distribution: `[1, 2, 3, 1]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "result[3]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "array", label: "result", values: [1, 2, 3, 1], states: { 0: "found", 1: "found", 2: "found", 3: "active" } },
          ],
        },
        {
          title: "Return [1, 2, 3, 1]",
          body:
            "`p` comes from one square root, and the layout is one AP sum per person: `O(n)` total work regardless of how big `candies` is.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "result", values: [1, 2, 3, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[1, 2, 3, 1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
