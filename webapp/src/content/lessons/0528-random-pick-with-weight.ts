import type { Lesson } from "../../lib/types";

export const randomPickWithWeight: Lesson = {
  question: 528,
  statement:
    "You are given a 0-indexed array of positive integers `w`, where `w[i]` is the weight of index `i`. Implement `pickIndex()`, which returns an index at random with probability `w[i] / sum(w)` - heavier entries are picked more often.",
  example: {
    input: "w = [1, 3]",
    output: "pickIndex() → 0 with probability 1/4 · 1 with probability 3/4",
    explanation: "sum(w) = 4, so index 0 owns 1 unit of probability and index 1 owns 3.",
  },
  tags: ["Array", "Math", "Binary Search", "Prefix Sum", "Randomized"],
  approaches: [
    {
      id: "expanded-pool",
      name: "Expanded pool",
      tagline: "Write each index down w[i] times in a bag, then draw one slot uniformly.",
      time: "O(sum(w)) to build · O(1) per pick",
      space: "O(sum(w))",
      pseudocode: [
        "pool = []                       # index i appears w[i] times",
        "for i, weight in enumerate(w):",
        "    append i exactly weight times",
        "pickIndex: return random.choice(pool)",
      ],
      code: `import random
class Solution:
    def __init__(self, w):
        self.pool = [i for i, weight in enumerate(w) for _ in range(weight)]
    def pickIndex(self):
        return random.choice(self.pool)`,
      steps: [
        {
          title: "Index 0 gets one slot",
          body:
            "The required distribution is literally a bag: index `i` should appear `w[i]` times, because a uniform draw from the bag then hits it with probability `w[i] / sum(w)`.\n\nFor `i = 0`, `w[0] = 1`, so one `0` goes in.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "w",
              values: [1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "pool", values: [0], caption: "one slot per unit of weight" },
          ],
        },
        {
          title: "Index 1 gets three slots",
          body:
            "`i = 1` has weight 3, so three `1`s join the bag: `[0, 1, 1, 1]`. Every slot is one unit of probability.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "w",
              values: [1, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "pool", values: [0, 1, 1, 1] },
          ],
        },
        {
          title: "Draw one of 4 slots",
          body:
            "The bag has `1 + 3 = 4` slots and `random.choice` treats them all equally, so each slot has probability 1/4.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "slots in the bag", left: "1", op: "+", right: "3", result: "4" },
            { kind: "array", label: "pool", values: [0, 1, 1, 1], caption: "each slot is equally likely" },
          ],
        },
        {
          title: "Count the outcomes",
          body:
            "Index 0 owns 1 slot → 1/4. Index 1 owns 3 slots → 3/4. Exactly `w[i] / sum(w)`.\n\nThe catch: the bag size is `sum(w)`. For `w = [1000000, 1]` we would build a million slots just to pick once.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "probability per index",
              entries: [
                { key: "0", value: "1/4", state: "found" },
                { key: "1", value: "3/4", state: "found" },
              ],
            },
            { kind: "answer", label: "distribution", value: "P(0) = 1/4 · P(1) = 3/4" },
          ],
        },
      ],
    },
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Draw a target on the number line, then walk the weights until the running sum covers it.",
      time: "O(n) per pick",
      space: "O(1) extra",
      pseudocode: [
        "target = randint(0, sum(w) - 1)",
        "running = 0",
        "for i, weight in enumerate(w):",
        "    running += weight",
        "    if target < running: return i",
      ],
      code: `import random
class Solution:
    def __init__(self, w):
        self.w = w
    def pickIndex(self):
        target = random.randint(0, sum(self.w) - 1)
        running = 0
        for i, weight in enumerate(self.w):
            running += weight
            if target < running:
                return i`,
      steps: [
        {
          title: "Total 4 → target is 0..3",
          body:
            "Instead of materialising the bag, lay the weights end to end on a number line. `random.randint(0, total - 1)` draws one integer, and the odds of landing on index `i` become its stretch length.\n\nFirst compute the total: `1 + 3 = 4`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "array", label: "w", values: [1, 3] },
            { kind: "calc", label: "sum(w)", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "This draw: target = 2",
          body:
            "`randint(0, 3)` returns 2 this time. Every value 0..3 is equally likely - 2 just happens to sit inside index 1's stretch.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "possible targets",
              values: [0, 1, 2, 3],
              states: { 2: "active" },
              caption: "each value has probability 1/4",
            },
            { kind: "vars", items: [{ name: "target", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 0: running = 0 + 1",
          body:
            "Walk the weights left to right, adding each one to `running`. After index 0 the running sum is `0 + 1 = 1` - index 0 covers targets 0 up to 0.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "w",
              values: [1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "running += 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Is 2 < 1? No → skip 0",
          body:
            "The target is compared with the running sum. 2 is not below 1, so it did not fall inside index 0's stretch - index 0 is ruled out and the scan moves on.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "w",
              values: [1, 3],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "target is past index 0",
            },
          ],
        },
        {
          title: "i = 1: running = 1 + 3",
          body:
            "Add the next weight: `1 + 3 = 4`. Now the running sum covers targets 0..3 - the whole line.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "w",
              values: [1, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "running += 3", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "Is 2 < 4? Yes → return 1",
          body:
            "2 is below 4, so the target fell inside index 1's stretch `[1, 4)` - return 1.\n\nOver many draws, targets 1, 2 and 3 all return 1, and only target 0 returns 0: probabilities 3/4 and 1/4.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "w",
              values: [1, 3],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "i", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "target 2 lies in [1, 4)",
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) scan per pick · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "prefix-bisect",
      name: "Prefix sums + bisect",
      tagline: "Precompute where each index's stretch ends, then binary search for the target.",
      time: "O(n) to build · O(log n) per pick",
      space: "O(n)",
      pseudocode: [
        "prefix = w[:]",
        "for i in 1..n-1: prefix[i] += prefix[i-1]",
        "total = prefix[-1]",
        "target = randint(0, total - 1)",
        "i = bisect_right(prefix, target)   # first prefix[i] > target",
        "return i",
      ],
      code: `from bisect import bisect_right
import random
class Solution:
    def __init__(self, w):
        self.prefix = list(w)
        for i in range(1, len(w)):
            self.prefix[i] += self.prefix[i - 1]
    def pickIndex(self):
        target = random.randint(0, self.prefix[-1] - 1)
        return bisect_right(self.prefix, target)`,
      steps: [
        {
          title: "prefix starts as a copy of w",
          body:
            "The linear scan recomputes the running sum on every pick. Precompute it once: `prefix[i]` is the end of index `i`'s stretch on the number line.\n\nStart by copying the weights.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "w", values: [1, 3] },
            {
              kind: "array",
              label: "prefix",
              values: [1, 3],
              caption: "prefix[i] will be the end of index i's range",
            },
          ],
        },
        {
          title: "Accumulate: 3 + 1 = 4",
          body:
            "For `i = 1`: `prefix[1] = prefix[1] + prefix[0] = 3 + 1 = 4`. Now `prefix = [1, 4]`: index 0 ends at 1 and index 1 ends at 4.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 4],
              states: { 1: "active" },
              caption: "[0, 1) belongs to index 0 · [1, 4) to index 1",
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Total 4, draw target 2",
          body:
            "`prefix[-1] = 4` is the total weight, so the target is uniform in 0..3. Suppose this draw gives 2.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "possible targets",
              values: [0, 1, 2, 3],
              states: { 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4" },
                { name: "target", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Probe mid = (0 + 2) // 2 = 1",
          body:
            "`bisect_right` keeps the answer inside `[lo, hi) = [0, 2)`. The middle of that range is index 1, holding `prefix[1] = 4`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 4],
              states: { 1: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1, tone: "mint" },
              ],
              caption: "hi = 2 is one past the last element",
            },
            { kind: "calc", left: "(0 + 2)", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "4 > 2 → hi = 1",
          body:
            "`prefix[1] = 4` is greater than the target, so index 1's stretch ends too late: the answer is 1 or before it. Keep the left half, `hi = mid = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 4],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1, tone: "mint" },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "target is before 4 → hi = 1",
            },
          ],
        },
        {
          title: "Probe mid = (0 + 1) // 2 = 0",
          body:
            "The range is now `[0, 1)`, so the middle is index 0, holding `prefix[0] = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 4],
              states: { 0: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(0 + 1)", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: "1 ≤ 2 → lo = 1",
          body:
            "`prefix[0] = 1` does not exceed the target, so everything up to index 0 is too small. `lo = mid + 1 = 1` - and now `lo == hi == 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 4],
              states: { 0: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "too-small",
              verdictText: "1 ≤ 2 → lo = 1",
            },
          ],
        },
        {
          title: "Return index 1",
          body:
            "The search converged: `prefix[0] = 1 ≤ 2 < prefix[1] = 4`, so target 2 lands in index 1's stretch.\n\nAcross all draws, 1 of the 4 targets maps to index 0 and 3 map to index 1 - exactly 1/4 and 3/4. Each pick is now one binary search.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "target → index",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: ["idx 0", "idx 1", "idx 1", "idx 1"],
              caption: "1 target maps to 0, 3 targets map to 1",
            },
            { kind: "answer", label: "return", value: "1", sub: "O(log n) per pick after O(n) preprocessing" },
          ],
        },
      ],
    },
  ],
};
