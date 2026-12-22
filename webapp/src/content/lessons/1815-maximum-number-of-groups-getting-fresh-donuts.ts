import type { Lesson } from "../../lib/types";

export const maximumNumberOfGroupsGettingFreshDonuts: Lesson = {
  question: 1815,
  statement:
    "A donut shop bakes donuts in batches of `batchSize` and must serve a whole batch before opening the next one. Groups of sizes `groups[i]` arrive, and each customer eats exactly one donut. A group is happy when every customer in it gets a donut from a fresh batch - that is, when the number of donuts served before the group is a multiple of `batchSize`. Reorder the groups however you like and return the maximum number of happy groups.",
  example: {
    input: "batchSize = 3, groups = [1,2,3,4,5,6]",
    output: "4",
    explanation:
      "With the order [1, 2, 3, 4, 5, 6] the groups 1, 3, 4 and 6 each start at a multiple of 3 donuts. No ordering makes more than 4 groups happy.",
  },
  tags: ["Array", "Dynamic Programming", "Memoization", "Bitmask"],
  approaches: [
    {
      id: "try-all-orders",
      name: "Try every ordering",
      tagline: "Simulate all permutations of the groups and keep the happiest one.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for order in permutations(groups):",
        "    total, happy = 0, 0",
        "    for g in order:",
        "        if total % batchSize == 0: happy += 1",
        "        total += g",
        "    best = max(best, happy)",
        "return best",
      ],
      code: `from itertools import permutations

def maxHappyGroups(batchSize, groups):
    best = 0
    for order in permutations(groups):
        total, happy = 0, 0
        for g in order:
            if total % batchSize == 0:
                happy += 1
            total += g
        best = max(best, happy)
    return best`,
      steps: [
        {
          title: "Six groups, 720 orderings",
          body:
            "We may serve the groups in any order, so the brute force tries every permutation and simulates each one.\n\nWith `n = 6` there are `6! = 720` orderings - small enough to enumerate, far too many to do by hand. `best` starts at 0.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "groups", values: [1, 2, 3, 4, 5, 6] },
            {
              kind: "vars",
              items: [
                { name: "batchSize", value: "3" },
                { name: "orderings", value: "6! = 720" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Simulate [1, 2, 3, 4, 5, 6]",
          body:
            "Walk the order keeping the donuts served so far. A group is happy exactly when that running total is a multiple of 3 *before* it is served: totals 0, 3, 6 and 15 fit, so groups 1, 3, 4 and 6 are happy - four of them.\n\nThe row below stores the total seen by each group, and the highlighted cells are the multiples of 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "order", values: [1, 2, 3, 4, 5, 6] },
            {
              kind: "array",
              label: "donuts served before each group",
              values: [0, 1, 3, 6, 10, 15],
              states: { 0: "found", 2: "found", 3: "found", 5: "found" },
              caption: "highlighted = multiple of 3 → that group starts a fresh batch",
            },
            {
              kind: "calc",
              label: "total before the last group",
              left: "10",
              op: "+",
              right: "5",
              result: "15",
              verdict: "match",
              verdictText: "15 % 3 = 0 → group 6 is happy",
            },
            { kind: "vars", items: [{ name: "happy", value: "4", state: "found" }] },
          ],
        },
        {
          title: "best = max(0, 4) = 4",
          body:
            "The first ordering already gives 4 happy groups, so `best` becomes 4.\n\nEvery later ordering can only tie or lose against it.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "order", values: [1, 2, 3, 4, 5, 6] },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Another order: only 3 happy",
          body:
            "Take `[1, 3, 2, 4, 5, 6]`: the totals before each group are `0, 1, 4, 6, 10, 15`, and only 0, 6 and 15 are multiples of 3.\n\nThat is 3 happy groups - less than 4, so `best` does not change.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "order", values: [1, 3, 2, 4, 5, 6] },
            {
              kind: "array",
              label: "donuts served before each group",
              values: [0, 1, 4, 6, 10, 15],
              states: { 0: "found", 3: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "happy", value: "3" }, { name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Another order: ties with 4",
          body:
            "For `[2, 1, 3, 4, 5, 6]` the totals are `0, 2, 3, 6, 10, 15` - again four multiples of 3.\n\nA tie never replaces `best`, so after all 720 orderings it is still 4.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "order", values: [2, 1, 3, 4, 5, 6] },
            {
              kind: "array",
              label: "donuts served before each group",
              values: [0, 2, 3, 6, 10, 15],
              states: { 0: "found", 2: "found", 3: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "happy", value: "4" }, { name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "All 720 orderings were simulated and the best score was 4.\n\nThe answer is correct but the work explodes: 30 groups would need 30! orderings. The rest of the lesson avoids enumerating orders at all.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "best over all 720 orderings" }],
        },
      ],
    },
    {
      id: "memo-remainders",
      name: "Memoized remainder search",
      tagline: "Only remainders matter - search over counts of each remainder and cache every state.",
      time: "O(b · Π(cnt[r] + 1))",
      space: "O(Π(cnt[r] + 1))",
      pseudocode: [
        "cnt[r] = number of groups with size % batchSize == r",
        "happy = cnt[0]; cnt[0] = 0",
        "dfs(state, remain):            # memoized on (state, remain)",
        "    best = 0",
        "    for r in 1..batchSize-1 with state[r] > 0:",
        "        best = max(best, (remain == 0) + dfs(state - r, (remain + r) % batchSize))",
        "    return best",
        "return happy + dfs(cnt, 0)",
      ],
      code: `from functools import lru_cache

def maxHappyGroups(batchSize, groups):
    cnt = [0] * batchSize
    for g in groups:
        cnt[g % batchSize] += 1
    happy = cnt[0]
    cnt[0] = 0

    @lru_cache(None)
    def dfs(state, remain):
        best = 0
        for r in range(1, batchSize):
            if state[r]:
                nxt = list(state)
                nxt[r] -= 1
                best = max(best, (remain == 0) + dfs(tuple(nxt), (remain + r) % batchSize))
        return best

    return happy + dfs(tuple(cnt), 0)`,
      steps: [
        {
          title: "Only remainders matter",
          body:
            "What a group does to the running total depends only on `size % batchSize` - a group of 4 and a group of 1 behave identically. So count the groups per remainder: two groups of remainder 0, two of 1, two of 2.\n\nThe state of the search is just those counts plus the current remainder, not the original order.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "array", label: "groups", values: [1, 2, 3, 4, 5, 6] },
            {
              kind: "array",
              label: "size % 3",
              values: [1, 2, 0, 1, 2, 0],
              states: { 2: "found", 5: "found" },
              caption: "remainder 0 never changes the running total",
            },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "2" },
                { key: "2", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Remainder 0 = guaranteed happy groups",
          body:
            "A group whose size is a multiple of 3 leaves the remainder unchanged. Serve all of them back-to-back while the remainder is 0: each one starts a fresh batch, and the remainder is still 0 afterwards.\n\nSo `happy = cnt[0] = 2` and we can forget them - `cnt[0]` is set to 0.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "0", value: "2", state: "found" },
                { key: "1", value: "2" },
                { key: "2", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "happy", value: "2", state: "found" }] },
          ],
        },
        {
          title: "dfs((2,2), remain 0): first group is fresh",
          body:
            "Now search the remaining counts `(2 groups of 1, 2 groups of 2)` with remainder 0. Since `remain == 0`, whatever goes first is happy: `gain = 1`.\n\nTry `r = 2` first. The new remainder is `(0 + 2) % 3 = 2`, and the state becomes `(2,1)`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "state=(2,1) remain=2", state: "active" },
                { name: "dfs", args: "state=(2,2) remain=0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "new remain", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "gain", value: "1", state: "found" },
                { name: "remain", value: "2" },
              ],
            },
          ],
        },
        {
          title: "dfs((2,1), remain 2): pick r = 1",
          body:
            "The remainder is 2, so this group does **not** start a batch: `gain = 0`. Adding a group of size 1 gives `(2 + 1) % 3 = 0`, so the remainder returns to a batch boundary.\n\nState becomes `(1,1)`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "state=(1,1) remain=0", state: "active" },
                { name: "dfs", args: "state=(2,1) remain=2", state: "waiting" },
                { name: "dfs", args: "state=(2,2) remain=0", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "new remain",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 % 3 = 0 → next group is fresh",
            },
            { kind: "vars", items: [{ name: "gain", value: "0" }] },
          ],
        },
        {
          title: "dfs((1,1), remain 0): gain 1 again",
          body:
            "At the boundary, the next group is happy again: `gain = 1`. Pick `r = 1`: remainder becomes 1, state `(0,1)`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "state=(0,1) remain=1", state: "active" },
                { name: "dfs", args: "state=(1,1) remain=0", state: "waiting" },
                { name: "dfs", args: "state=(2,1) remain=2", state: "waiting" },
                { name: "dfs", args: "state=(2,2) remain=0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "new remain", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "gain", value: "1", state: "found" }] },
          ],
        },
        {
          title: "dfs((0,1), remain 1): last group",
          body:
            "Remainder 1, so no gain. The only group left has remainder 2: `(1 + 2) % 3 = 0` and the state becomes `(0,0)`.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "state=(0,0) remain=0", state: "active" },
                { name: "dfs", args: "state=(0,1) remain=1", state: "waiting" },
                { name: "dfs", args: "state=(1,1) remain=0", state: "waiting" },
                { name: "dfs", args: "state=(2,1) remain=2", state: "waiting" },
                { name: "dfs", args: "state=(2,2) remain=0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "new remain", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "gain", value: "0" }] },
          ],
        },
        {
          title: "Empty state → unwind the memo",
          body:
            "`dfs((0,0), 0)` has no groups left, so it returns 0. Each waiting frame adds its gain: `(0,1)` returns 0, `(1,1)` returns `1 + 0 = 1`, `(2,1)` returns `0 + 1 = 1`, and `(2,2)` returns `1 + 1 = 2`.\n\nEvery state is stored in the cache, so an order that reaches the same counts again is answered instantly. The other first choice `r = 1` also totals 2, so the search settles on 2.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "(0,0) remain 0 → return 0", state: "returning" },
                { name: "dfs", args: "(0,1) remain 1", state: "waiting" },
                { name: "dfs", args: "(1,1) remain 0", state: "waiting" },
                { name: "dfs", args: "(2,1) remain 2", state: "waiting" },
                { name: "dfs", args: "(2,2) remain 0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo · (state | remain) → best",
              entries: [
                { key: "(2,2) | 0", value: "2", state: "found" },
                { key: "(2,1) | 2", value: "1" },
                { key: "(1,1) | 0", value: "1" },
                { key: "(0,1) | 1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Total = 2 + 2 = 4",
          body:
            "Add the guaranteed groups and the search result: `2 + 2 = 4`.\n\nThe search never enumerates the 720 orders - it visits each distinct count state once, which is far fewer.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "happy groups" },
            { kind: "answer", label: "return", value: "4", sub: "memoized remainder search" },
          ],
        },
      ],
    },
    {
      id: "pair-and-memo",
      name: "Greedy pairs + memoized DP",
      tagline: "Complementary remainders always complete a batch - pair them away, then memoize what is left.",
      time: "O((b/2) · (n/(b/2) + 1)^(b/2))",
      space: "O((n/(b/2) + 1)^(b/2))",
      pseudocode: [
        "cnt[r] = number of groups with size % batchSize == r",
        "happy = cnt[0]                  # full-batch groups always fit",
        "for r in 1..batchSize//2:",
        "    o = batchSize - r           # pair r with its complement",
        "    k = pairs formable from cnt[r] and cnt[o]",
        "    happy += k; remove those groups from cnt",
        "dfs(state, remain):             # same memoized search on leftovers",
        "    best = 0",
        "    for r in 1..batchSize-1 with state[r] > 0:",
        "        best = max(best, (remain == 0) + dfs(state - r, (remain + r) % batchSize))",
        "    return best",
        "return happy + dfs(cnt, 0)",
      ],
      code: `from functools import lru_cache

def maxHappyGroups(batchSize, groups):
    cnt = [0] * batchSize
    for g in groups:
        cnt[g % batchSize] += 1
    happy, cnt[0] = cnt[0], 0
    for r in range(1, batchSize // 2 + 1):
        o = batchSize - r
        k = cnt[r] // 2 if r == o else min(cnt[r], cnt[o])
        happy += k
        cnt[r] -= k
        cnt[o] -= k

    @lru_cache(None)
    def dfs(state, remain):
        best = 0
        for r in range(1, batchSize):
            if state[r]:
                rest = list(state)
                rest[r] -= 1
                best = max(best, (remain == 0) + dfs(tuple(rest), (remain + r) % batchSize))
        return best

    return happy + dfs(tuple(cnt), 0)`,
      steps: [
        {
          title: "Count the remainders",
          body:
            "Same start as before: reduce every group to `size % batchSize` and count them. Here `cnt = [2, 2, 2]` - two groups for each remainder 0, 1 and 2.\n\nEverything that follows works on these counts only.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "array", label: "groups", values: [1, 2, 3, 4, 5, 6] },
            { kind: "array", label: "size % 3", values: [1, 2, 0, 1, 2, 0] },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "2" },
                { key: "2", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Remainder 0: two guaranteed happy groups",
          body:
            "A group of size 3 or 6 never moves the running remainder. Serve them all while the remainder is 0 and each one is happy.\n\n`happy = 2`, then `cnt[0]` is zeroed so the rest of the algorithm ignores them.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "0", value: "2", state: "found" },
                { key: "1", value: "2" },
                { key: "2", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "happy", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Why pair r with batchSize − r",
          body:
            "Take one group of remainder 1 and one of remainder 2. The first starts at a boundary and is happy; together they serve 3 donuts, so the batch closes and the remainder is back to 0.\n\nOne pair = one happy group + a fresh start. That is always at least as good as leaving them apart, so pairs can be counted immediately.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "order", values: [1, 2] },
            {
              kind: "array",
              label: "donuts served before each group",
              values: [0, 1],
              states: { 0: "found" },
              caption: "only the first group starts a batch",
            },
            { kind: "calc", label: "pair total", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "batch complete → remainder 0" },
          ],
        },
        {
          title: "k = min(2, 2) = 2 pairs",
          body:
            "Remainder 1 has 2 groups and remainder 2 has 2 groups, so at most `min(2, 2) = 2` complementary pairs can be formed.\n\nWhen `r == batchSize - r` (an even batch size) a group pairs with another of the same remainder, hence the `cnt[r] // 2` case in the code.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "2", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "min(2, 2) = 2", state: "found" }] },
          ],
        },
        {
          title: "happy = 2 + 2 = 4, leftovers empty",
          body:
            "Two pairs add two more happy groups: `happy = 2 + 2 = 4`. Both counts drop by 2, leaving `cnt = [0, 0, 0]`.\n\nThere is nothing left for the search to do.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "happy groups" },
            {
              kind: "hash",
              label: "cnt",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "dfs on empty leftovers → 0",
          body:
            "The memoized search runs on the leftovers exactly as in the previous approach. With an empty state it returns 0 immediately.",
          pseudoLine: 7,
          codeLine: 25,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "state=(0,0) remain=0 → return 0", state: "returning" }],
            },
          ],
        },
        {
          title: "Return 2 + 0 = 4",
          body:
            "Final answer: `happy + dfs(...) = 2 + 0 = 4`, matching the brute force.\n\nPairing shrank the search space from six leftover groups to none - on big inputs that is the difference between feasible and hopeless.",
          pseudoLine: 12,
          codeLine: 25,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "0", result: "4", verdict: "match", verdictText: "matches brute force" },
            { kind: "answer", label: "return", value: "4", sub: "pairing + memoized DP" },
          ],
        },
      ],
    },
  ],
};
