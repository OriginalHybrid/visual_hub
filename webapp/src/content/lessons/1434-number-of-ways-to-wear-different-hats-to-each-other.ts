import type { Lesson } from "../../lib/types";

export const numberOfWaysToWearDifferentHats: Lesson = {
  question: 1434,
  statement:
    "There are `n` people and 40 different hats, numbered 1 to 40. `hats[i]` lists the hats the i-th person likes. Return the number of ways to give every person exactly one hat they like, with no hat worn by two people, modulo 10⁹ + 7.",
  example: {
    input: "hats = [[3, 4], [4, 5], [5]]",
    output: "1",
    explanation:
      "The only valid assignment is person 0 → 3, person 1 → 4, person 2 → 5. If person 0 takes 4, person 1 is forced to 5 and person 2 has nothing left.",
  },
  tags: ["Array", "Dynamic Programming", "Bitmask", "Backtracking"],
  approaches: [
    {
      id: "brute-force-backtracking",
      name: "Brute force",
      tagline: "Try every hat for every person, undo the choice, and count the complete assignments.",
      time: "O(40ⁿ)",
      space: "O(n)",
      pseudocode: [
        "assign(person, used):",
        "    if person == n: count += 1; return",
        "    for hat in hats[person]:",
        "        if hat not in used:",
        "            used.add(hat)",
        "            assign(person + 1, used)",
        "            used.remove(hat)",
        "assign(0, set())",
        "return count mod (10^9 + 7)",
      ],
      code: `def number_ways(hats):
    count = 0
    def assign(person, used):
        nonlocal count
        if person == len(hats):
            count += 1
            return
        for hat in hats[person]:
            if hat not in used:
                used.add(hat)
                assign(person + 1, used)
                used.remove(hat)
    assign(0, set())
    return count % (10**9 + 7)`,
      steps: [
        {
          title: "Start: assign(0, {})",
          body:
            "Backtracking dresses the people one at a time. `assign(person, used)` tries every hat the current person likes that is not taken yet, recurses, then takes the hat back. `used` is the set of hats already worn.\n\nThe running example is `hats = [[3, 4], [4, 5], [5]]`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "hats · liked hats per person",
              rows: [
                ["p0", 3, 4, "-"],
                ["p1", 4, 5, "-"],
                ["p2", 5, "-", "-"],
              ],
              caption: "each row is one person",
            },
            { kind: "hash", label: "used", entries: [], emptyHint: "no hat taken yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "assign", args: "person=0", state: "active" }],
            },
          ],
        },
        {
          title: "Person 0 takes hat 3",
          body:
            "Hat 3 is free, so it goes into `used` and the search descends to person 1.\n\nNothing is decided yet - this branch may still turn out to be a dead end, in which case the hat will be removed again.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "hats",
              rows: [
                ["p0", 3, 4, "-"],
                ["p1", 4, 5, "-"],
                ["p2", 5, "-", "-"],
              ],
              states: { "0,1": "active" },
            },
            {
              kind: "hash",
              label: "used",
              entries: [{ key: "3", value: "by p0", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "person=1 · used={3}", state: "active" },
                { name: "assign", args: "person=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Person 1 takes hat 4",
          body:
            "Person 1 likes 4 and 5; hat 4 is free, so the path grows: `used = {3, 4}` and the search moves on to person 2.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "hats",
              rows: [
                ["p0", 3, 4, "-"],
                ["p1", 4, 5, "-"],
                ["p2", 5, "-", "-"],
              ],
              states: { "0,1": "visited", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "3", value: "by p0" },
                { key: "4", value: "by p1", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "person=2 · used={3,4}", state: "active" },
                { name: "assign", args: "person=1", state: "waiting" },
                { name: "assign", args: "person=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Person 2 takes 5 → count = 1",
          body:
            "Person 2's only hat 5 is free, so `assign(3, ...)` is called and hits the base case: `person == 3` means everyone is dressed. `count` becomes 1.\n\nThe calls now return one by one, each undoing its choice.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "person=3 · base", state: "returning" },
                { name: "assign", args: "person=2 · used={3,4}", state: "waiting" },
                { name: "assign", args: "person=1", state: "waiting" },
                { name: "assign", args: "person=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "3", value: "by p0" },
                { key: "4", value: "by p1" },
                { key: "5", value: "by p2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "5 is already taken",
          body:
            "Person 2 returns, its hat 5 is removed, and person 1 tries its other hat: 5. Now `assign(2, {3,5})` runs: person 2 wants 5, but 5 is in `used` - the `if` is false, nothing recurses, and this branch dies.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "3", value: "by p0" },
                { key: "5", value: "by p1", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "person=2 · wants 5", state: "active" },
                { name: "assign", args: "person=1", state: "waiting" },
                { name: "assign", args: "person=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "5 in used?", value: "yes → dead end", state: "muted" }],
            },
          ],
        },
        {
          title: "Backtrack, person 0 tries 4",
          body:
            "Person 1 has no hats left, so it returns; person 0 removes hat 3 and takes its other option, hat 4.\n\nRemoving the hat is what makes the search complete: the same hat 3 can be reused by a different branch later.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [{ key: "4", value: "by p0", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "person=1 · used={4}", state: "active" },
                { name: "assign", args: "person=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Every branch is dead",
          body:
            "From `{4}`: person 1's hat 4 is taken, and hat 5 leads to `assign(2, {4,5})` where person 2's only hat 5 is taken too.\n\nAll branches have been explored and exactly one assignment survived.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "4", value: "by p0" },
                { key: "5", value: "by p1", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "person=2 · wants 5", state: "active" },
                { name: "assign", args: "person=1", state: "waiting" },
                { name: "assign", args: "person=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "5 in used?", value: "yes → dead end", state: "muted" }],
            },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "The search is exhausted: `count = 1`. Correct, but exponential - each person re-explores hats that other branches already examined.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "only p0 → 3, p1 → 4, p2 → 5" },
          ],
        },
      ],
    },
    {
      id: "memoized-dfs",
      name: "Memoized DFS",
      tagline: "Same recursion, but every (person, used hats) state is solved once and cached.",
      time: "O(S · n), S = distinct states",
      space: "O(S · n)",
      pseudocode: [
        "dfs(person, used):",
        "    if person == n: return 1",
        "    if (person, used) in memo: return memo[(person, used)]",
        "    total = 0",
        "    for hat in hats[person]:",
        "        if hat not in used:",
        "            total += dfs(person + 1, used | {hat})",
        "    memo[(person, used)] = total % MOD",
        "    return memo[(person, used)]",
      ],
      code: `from functools import lru_cache

def number_ways(hats):
    MOD = 10**9 + 7
    @lru_cache(maxsize=None)
    def dfs(person, used):
        if person == len(hats):
            return 1
        total = 0
        for hat in hats[person]:
            if hat not in used:
                total += dfs(person + 1, used | {hat})
        return total % MOD
    return dfs(0, frozenset())`,
      steps: [
        {
          title: "dfs(0, {}) - cache miss",
          body:
            "The memoized version puts a cache in front of the same recursion. The key is the pair `(person, used)`: the same person with the same set of taken hats always has the same answer, no matter how the hats were assigned.\n\nAt the first call the cache is empty, so the work starts as usual.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "person=0 · used={}", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "Leaf: dfs(3, {3,4,5}) = 1",
          body:
            "Following person 0 → 3, person 1 → 4, person 2 → 5 reaches `person == n`: everybody is dressed, so the base case returns 1.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "person=3 · base → 1", state: "returning" },
                { name: "dfs", args: "person=2 · used={3,4}", state: "waiting" },
                { name: "dfs", args: "person=1", state: "waiting" },
                { name: "dfs", args: "person=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "3", value: "p0" },
                { key: "4", value: "p1" },
                { key: "5", value: "p2" },
              ],
            },
          ],
        },
        {
          title: "Cache (2, {3,4}) = 1",
          body:
            "On the way back, `dfs(2, {3,4})` has `total = 1` and stores it: the next time this exact state appears, the answer is a single lookup.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(2, {3,4})", value: "1", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "person=2 → 1", state: "returning" },
                { name: "dfs", args: "person=1", state: "waiting" },
                { name: "dfs", args: "person=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, {3,5}): 5 is taken → 0",
          body:
            "Person 1 also tries hat 5, so `dfs(2, {3,5})` runs: person 2 likes only hat 5, and it is already used. The loop adds nothing, so the call returns 0 - and 0 is cached as well.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "3", value: "p0" },
                { key: "5", value: "p1", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(2, {3,5})", value: "0", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "person=2 · wants 5", state: "active" },
                { name: "dfs", args: "person=1", state: "waiting" },
                { name: "dfs", args: "person=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Cache (1, {3}) = 1 + 0 = 1",
          body:
            "Back in `dfs(1, {3})`: `total = 1` (via hat 4) + `0` (via hat 5) = 1. Stored as `memo[(1, {3})] = 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "dfs(1, {3})", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, {3})", value: "1", state: "new" },
                { key: "(2, {3,4})", value: "1" },
                { key: "(2, {3,5})", value: "0" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, {4}): both hats blocked → 0",
          body:
            "Person 0 took hat 4 instead: `dfs(1, {4})` finds 4 used, tries 5, and `dfs(2, {4,5})` finds 5 used as well. The result 0 is cached too.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "person=2 · used={4,5}", state: "active" },
                { name: "dfs", args: "person=1 · used={4}", state: "waiting" },
                { name: "dfs", args: "person=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "4", value: "p0" },
                { key: "5", value: "p1" },
              ],
            },
          ],
        },
        {
          title: "dfs(0, {}) = 1 + 0 = 1",
          body:
            "The top call adds its two branches: 1 + 0 = 1.\n\nNo state repeated in this tiny example, but in general many orderings reach the same `(person, used)` pair: for `hats = [[1,2],[1,2],[3]]` the state `(2, {1,2})` is reached both after 0→1, 1→2 and after 0→2, 1→1 - the second visit is a cache hit.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "dfs(0, {})", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, {})", value: "1", state: "found" },
                { key: "(1, {3})", value: "1" },
                { key: "(1, {4})", value: "0" },
                { key: "(2, {3,4})", value: "1" },
                { key: "(2, {3,5})", value: "0" },
                { key: "(2, {4,5})", value: "0" },
              ],
            },
            { kind: "answer", label: "return", value: "1" },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp-over-hats",
      name: "Bitmask DP by hat",
      tagline: "Flip the state: a mask over the n people is tiny, so let hats be the outer loop.",
      time: "O(40 · n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "hat_to_people = hat -> people who like it",
        "dp = [0] * (1 << n); dp[0] = 1",
        "for hat in 1..40:",
        "    for mask from (1 << n) - 1 down to 0:",
        "        if dp[mask] == 0: continue",
        "        for person in hat_to_people[hat]:",
        "            if mask has no bit for person:",
        "                dp[mask | (1 << person)] += dp[mask]",
        "return dp[(1 << n) - 1]",
      ],
      code: `def number_ways(hats):
    MOD = 10**9 + 7
    n = len(hats)
    hat_to_people = [[] for _ in range(41)]
    for person, liked in enumerate(hats):
        for hat in liked:
            hat_to_people[hat].append(person)
    dp = [0] * (1 << n)
    dp[0] = 1
    for hat in range(1, 41):
        for mask in range((1 << n) - 1, -1, -1):
            if dp[mask] == 0:
                continue
            for person in hat_to_people[hat]:
                if mask & (1 << person):
                    continue
                dp[mask | (1 << person)] += dp[mask]
                dp[mask | (1 << person)] %= MOD
    return dp[(1 << n) - 1]`,
      steps: [
        {
          title: "Hat → people table, dp[0] = 1",
          body:
            "The mask lists the people who already wear a hat. Since n ≤ 10 there are at most 2¹⁰ = 1024 masks - tiny - while hats are 40. So index the DP by people and let hats be the outer loop.\n\n`dp[mask]` = ways to dress exactly the people in `mask` using the hats processed so far. Start with `dp[0] = 1` (one way to dress nobody).",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "hat_to_people",
              entries: [
                { key: "3", value: "person 0", state: "active" },
                { key: "4", value: "person 0, 1", state: "active" },
                { key: "5", value: "person 1, 2", state: "active" },
              ],
              emptyHint: "hats 1, 2 and 6-40 are liked by nobody",
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 0: "found" },
              caption: "index = mask in binary · bit p = person p is dressed",
            },
          ],
        },
        {
          title: "hat 3: person 0 wears it",
          body:
            "Hat 3 is only liked by person 0. From mask 0 (nobody dressed) person 0 is free, so the ways to reach mask 1 grow by `dp[0]`.\n\n`dp[1] = 0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0, 0, 0, 0, 0, 0],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 1: "active", 0: "found" },
            },
            {
              kind: "calc",
              label: "dp[001] += dp[000]",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "hat 4: person 1 from mask 1",
          body:
            "Hat 4 is liked by persons 0 and 1. Masks are processed from high to low, so mask 1 (person 0 dressed) is visited before mask 0: person 1 is free there.\n\n`dp[3] = 0 + dp[1] = 1` - one way to dress both with hats 3 and 4.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0, 1, 0, 0, 0, 0],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 3: "active", 1: "found" },
            },
            {
              kind: "calc",
              label: "dp[011] += dp[001]",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "hat 4: mask 0 feeds dp[1] and dp[2]",
          body:
            "Later in the same hat, mask 0 is processed: person 0 can take hat 4 (`dp[1] = 1 + 1 = 2`) and person 1 can take it too (`dp[2] = 0 + 1 = 1`).\n\nSame hat, different people - each update adds the new hat to a person who does not have one yet.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 1, 1, 0, 0, 0, 0],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 1: "active", 2: "active", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "dp[1]", value: "1 + 1 = 2", state: "new" },
                { name: "dp[2]", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "hat 5: person 2 completes mask 3",
          body:
            "Hat 5 is liked by persons 1 and 2. At mask 3 (persons 0 and 1 dressed) person 1 is busy but person 2 is free.\n\n`dp[7] = 0 + dp[3] = 1` - the first complete assignment appears.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 1, 1, 0, 0, 0, 1],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 7: "active", 3: "found" },
            },
            {
              kind: "calc",
              label: "dp[111] += dp[011]",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "hat 5: person 1 from mask 1",
          body:
            "Still hat 5, now mask 1 (only person 0 dressed): persons 1 and 2 are both free.\n\n`dp[3] = 1 + 2 = 3` and `dp[5] = 0 + 2 = 2`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 1, 3, 0, 2, 1, 1],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 3: "active", 5: "found", 1: "visited", 7: "visited" },
            },
            {
              kind: "calc",
              label: "dp[011] += dp[001]",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
            },
          ],
        },
        {
          title: "Why masks run backwards",
          body:
            "Every update writes to `mask | bit`, which is always **larger** than `mask`. Iterating masks from high to low means a value written for this hat is never read again for the same hat - so one hat can dress at most one person.\n\nForward order would let a single hat be used twice in a row.",
          pseudoLine: 4,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "One hat per pass",
            text: "The descending mask order is the whole trick: it turns \"add this hat\" into an in-place update with no copy of dp.",
          },
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 1, 3, 0, 2, 1, 1],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              pointers: [
                { name: "read", index: 1, tone: "accent" },
                { name: "write", index: 3, tone: "mint" },
              ],
              caption: "updates only ever move right, so a right-to-left sweep is safe",
            },
          ],
        },
        {
          title: "Return dp[111] = 1",
          body:
            "After all 40 hats, `dp[111]` counts the ways to dress all three people. The final table is `[1, 2, 2, 3, 1, 2, 1, 1]`, and the full mask holds 1.\n\nO(40 · n · 2ⁿ) time and O(2ⁿ) space - the reference solution.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 2, 3, 1, 2, 1, 1],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 7: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "dp[111] · O(40 · n · 2ⁿ) time" },
          ],
        },
      ],
    },
  ],
};
