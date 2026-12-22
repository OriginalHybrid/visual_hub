import type { Lesson } from "../../lib/types";

export const deleteAndEarn: Lesson = {
  question: 740,
  statement:
    "Given an integer array `nums`, you may delete elements and earn points: choosing a value `x` earns `x` points and deletes every element equal to `x - 1` or `x + 1`. Return the maximum points you can earn before the array is empty.",
  example: {
    input: "nums = [3, 4, 2]",
    output: "6",
    explanation: "Take 2 (earn 2, which deletes 3), then take 4 (earn 4). Total 6 - better than taking 3 alone.",
  },
  tags: ["Array", "Hash Table", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute force recursion",
      tagline: "Count the points per value, then try both futures - skip a value or take it - and keep the max.",
      time: "O(2^k)",
      space: "O(k)",
      pseudocode: [
        "points[x] += x for every x in nums",
        "values = sorted(points)",
        "best(i):",
        "    if i == len(values): return 0",
        "    skip = best(i + 1)",
        "    take = points[values[i]]",
        "    if i + 1 < len(values) and values[i+1] == values[i] + 1:",
        "        take += best(i + 2)",
        "    else:",
        "        take += best(i + 1)",
        "    return max(skip, take)",
        "return best(0)",
      ],
      code: `def delete_and_earn(nums):
    points = {}
    for x in nums:
        points[x] = points.get(x, 0) + x
    values = sorted(points)
    def best(i):
        if i == len(values):
            return 0
        skip = best(i + 1)
        take = points[values[i]]
        if i + 1 < len(values) and values[i + 1] == values[i] + 1:
            take += best(i + 2)
        else:
            take += best(i + 1)
        return max(skip, take)
    return best(0)`,
      steps: [
        {
          title: "Count points per value",
          body:
            "Deleting x removes x-1 and x+1, so all copies of one value are earned together or not at all. Add them up first: for `[3, 4, 2]` that gives 2 → 2, 3 → 3, 4 → 4.\n\nAfter this the array no longer matters - only the distinct values and their totals.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "points",
              entries: [
                { key: "2", value: "2", state: "new" },
                { key: "3", value: "3", state: "new" },
                { key: "4", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sorted values: [2, 3, 4] · call best(0)",
          body:
            "Sort the distinct values. `best(i)` answers: the most points obtainable from `values[i:]`.\n\nAt `i = 0` the value is 2, and its neighbour 3 also exists - so taking 2 forbids 3.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 3, 4],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best", args: "i=0", state: "active" }],
            },
          ],
        },
        {
          title: "best(0) branches: skip 2 or take 2",
          body:
            "Every value has two futures: **skip** it (then `best(1)` decides) or **take** it (earn 2, and because `3 == 2 + 1`, jump to `best(2)`).\n\nThe skip branch is explored first - the recursion dives in before the max can be decided.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i=1", state: "active" },
                { name: "best", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "skip 2 → best(1)", value: "?" },
                { name: "take 2 → 2 + best(2)", value: "?", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "best(1) dives into best(2)",
          body:
            "Inside `best(1)` the value is 3. The skip branch runs first: `skip = best(2)` - that is the frame now on top.\n\nWhen it returns, the take branch will notice that `4 == 3 + 1` and call `best(3)` instead of `best(2)`, because 3 and 4 cannot both be taken.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i=2", state: "active" },
                { name: "best", args: "i=1", state: "waiting" },
                { name: "best", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "skip 3 → best(2)", value: "?" },
                { name: "take 3 → 3 + best(3)", value: "?", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "best(2) = max(0, 4) = 4",
          body:
            "At `i = 2` (value 4): `skip = best(3) = 0` (the base case), and 5 is not present, so `take = 4 + best(3) = 4 + 0 = 4`.\n\nThe earned value is computed first, then compared with the skip branch: `max(0, 4) = 4`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i=2 → 4", state: "returning" },
                { name: "best", args: "i=1", state: "waiting" },
                { name: "best", args: "i=0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "take", left: "4", op: "+", right: "0", result: "4" },
            { kind: "calc", label: "take vs skip", left: "4", op: ">", right: "0", result: "True", verdictText: "take wins → 4" },
          ],
        },
        {
          title: "best(1) = max(4, 3) = 4",
          body:
            "Now `best(1)` can finish: `skip = best(2) = 4`, `take = 3 + best(3) = 3 + 0 = 3`.\n\n`max(4, 3) = 4` - keeping value 3 earns less than giving it up.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i=1 → 4", state: "returning" },
                { name: "best", args: "i=0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "take", left: "3", op: "+", right: "0", result: "3" },
            { kind: "calc", label: "take vs skip", left: "3", op: ">", right: "4", result: "False", verdictText: "skip wins → 4" },
          ],
        },
        {
          title: "best(0) = max(4, 6) = 6",
          body:
            "Back at the top: `skip = best(1) = 4`, `take = 2 + best(2) = 2 + 4 = 6`.\n\n`max(4, 6) = 6` - taking 2 and 4 beats taking 3.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best", args: "i=0 → 6", state: "returning" }],
            },
            { kind: "calc", label: "take", left: "2", op: "+", right: "4", result: "6" },
            { kind: "calc", label: "take vs skip", left: "6", op: ">", right: "4", result: "True", verdictText: "take wins → 6" },
          ],
        },
        {
          title: "Return best(0) = 6",
          body:
            "The recursion returns 6 - correct, but it recomputed `best(2)` once inside `best(1)` and again inside `best(0)`. Each extra value roughly doubles the number of calls for only `k + 1` distinct subproblems.",
          pseudoLine: 12,
          codeLine: 16,
          note: {
            kind: "warn",
            title: "Exponential without memory",
            text: "Two branches per value means up to 2^k calls for k distinct values. Caching each best(i) once would collapse that tree to k + 1 subproblems.",
          },
          visual: [
            {
              kind: "hash",
              label: "best(i) results",
              entries: [
                { key: "best(3)", value: "0" },
                { key: "best(2)", value: "4 (computed twice!)", state: "found" },
                { key: "best(1)", value: "4" },
                { key: "best(0)", value: "6", state: "new" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "exponential time · O(k) stack" },
          ],
        },
      ],
    },
    {
      id: "dp-over-points",
      name: "House robber DP on points",
      tagline: "Bucket the points by value, then it is the classic house robber: take a bucket or skip to the next.",
      time: "O(max(nums))",
      space: "O(max(nums))",
      pseudocode: [
        "m = max(nums)",
        "points[v] += v for every v in nums",
        "dp = [0] * (m + 1)",
        "dp[0] = points[0]",
        "for i in 1..m:",
        "    take = points[i] + (dp[i-2] if i >= 2 else 0)",
        "    dp[i] = max(dp[i-1], take)",
        "return dp[m]",
      ],
      code: `def delete_and_earn(nums):
    m = max(nums)
    points = [0] * (m + 1)
    for x in nums:
        points[x] += x
    dp = [0] * (m + 1)
    dp[0] = points[0]
    for i in range(1, m + 1):
        take = points[i] + (dp[i - 2] if i >= 2 else 0)
        dp[i] = max(dp[i - 1], take)
    return dp[m]`,
      steps: [
        {
          title: "Buckets: one per value",
          body:
            "Same counting as before, but into an array indexed by value: `points[v]` is what taking `v` earns. With `m = 4` there are buckets 0..4.\n\nThe conflict rule is now local: you can never take two adjacent buckets.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 2],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 2: "found", 3: "found", 4: "found" },
              caption: "index = value, cell = total points for that value",
            },
          ],
        },
        {
          title: "dp[0] = points[0] = 0",
          body:
            "`dp[i]` will be the best total using buckets 0..i. With only bucket 0 available there is no choice: `dp[0] = 0`.\n\nBodies of the loop start at i = 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 0: "muted" },
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0, 0],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "i = 1: take = 0 + 0 = 0",
          body:
            "For `i = 1` there is no `i - 2`, so the code adds 0: `take = points[1] + 0 = 0`. Skipping gives `dp[0] = 0` too, so `dp[1] = 0` either way.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 1: "active" },
            },
            { kind: "calc", label: "take", left: "0", op: "+", right: "0", result: "0" },
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0, 0],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "i = 2: take = 2 + dp[0] = 2",
          body:
            "Bucket 2 is worth 2. Taking it forbids bucket 1, so the rest must come from `dp[0] = 0`: the earned value is `2 + 0 = 2`.\n\nNothing is decided yet - first compare it with skipping.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 2: "active", 1: "muted" },
            },
            { kind: "calc", label: "take", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "dp[2] = max(0, 2) = 2",
          body:
            "Skipping bucket 2 gives `dp[1] = 0`; taking it gives 2. `2 > 0`, so bucket 2 is kept: `dp[2] = 2`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 2, 0, 0],
              states: { 1: "compare", 2: "found" },
            },
            { kind: "calc", label: "take vs skip", left: "2", op: ">", right: "0", result: "True", verdictText: "keep bucket 2" },
          ],
        },
        {
          title: "i = 3: take = 3 + dp[1] = 3",
          body:
            "Bucket 3 is worth 3; taking it forbids bucket 2, so add `dp[1] = 0`. The earned value is 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 3: "active", 2: "muted" },
            },
            { kind: "calc", label: "take", left: "3", op: "+", right: "0", result: "3" },
          ],
        },
        {
          title: "dp[3] = max(2, 3) = 3",
          body:
            "Skipping gives `dp[2] = 2`, taking gives 3. `3 > 2`, so `dp[3] = 3` - here the single bucket 3 beats 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 2, 3, 0],
              states: { 2: "compare", 3: "found" },
            },
            { kind: "calc", label: "take vs skip", left: "3", op: ">", right: "2", result: "True", verdictText: "keep bucket 3" },
          ],
        },
        {
          title: "i = 4: take = 4 + dp[2] = 6",
          body:
            "Bucket 4 is worth 4; taking it forbids bucket 3, but bucket 2 is still allowed: `dp[2] = 2`. The earned value is `4 + 2 = 6`.\n\nThis is why greedy fails: dropping 3 is fine because 2 comes back into play.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 4: "active", 3: "muted", 2: "found" },
            },
            { kind: "calc", label: "take", left: "4", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "dp[4] = max(3, 6) = 6",
          body:
            "Skipping gives `dp[3] = 3`, taking gives 6. The max is 6 - the same answer the recursion found, but every `dp[i]` was computed exactly once.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 2, 3, 6],
              states: { 3: "compare", 4: "found" },
            },
            { kind: "calc", label: "take vs skip", left: "6", op: ">", right: "3", result: "True", verdictText: "keep bucket 4" },
          ],
        },
        {
          title: "Return dp[4] = 6",
          body:
            "The last bucket holds the overall best. One pass over the value range: O(m) time and O(m) space, where m = max(nums).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 2, 3, 6],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(max(nums)) time · O(max(nums)) space" },
          ],
        },
      ],
    },
    {
      id: "two-variables",
      name: "Two rolling variables",
      tagline: "dp[i] only needs dp[i-1] and dp[i-2] - so two variables replace the whole array.",
      time: "O(max(nums))",
      space: "O(max(nums)) for points, O(1) extra",
      pseudocode: [
        "m = max(nums)",
        "points[v] += v for every v in nums",
        "prev2, prev1 = 0, 0",
        "for i in 0..m:",
        "    prev2, prev1 = prev1, max(prev1, points[i] + prev2)",
        "return prev1",
      ],
      code: `def delete_and_earn(nums):
    m = max(nums)
    points = [0] * (m + 1)
    for x in nums:
        points[x] += x
    prev2, prev1 = 0, 0
    for i in range(m + 1):
        prev2, prev1 = prev1, max(prev1, points[i] + prev2)
    return prev1`,
      steps: [
        {
          title: "Two variables instead of the array",
          body:
            "`dp[i]` only ever reads `dp[i-1]` and `dp[i-2]`, so two variables are enough: `prev1` plays `dp[i-1]` and `prev2` plays `dp[i-2]`. After each bucket they shift one place left.\n\nBoth start at 0, standing for the empty choices before bucket 0.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              caption: "index = value, cell = points earned",
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: take = 2 + 0 = 2",
          body:
            "Buckets 0 and 1 are worth 0, so after two updates `prev2 = prev1 = 0`. At bucket 2 the earned value is `2 + 0 = 2` - computed before any comparison.\n\nThe tuple assignment reads these old values on the right first, then writes both variables.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 2: "active" },
            },
            { kind: "calc", label: "earned", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "prev1 = max(0, 2) = 2 → shift",
          body:
            "`max(prev1, earned) = max(0, 2) = 2`, so `prev1` becomes 2 while `prev2` takes the old `prev1` (0).\n\nThe pair has shifted one bucket to the right.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 2: "active" },
            },
            { kind: "calc", label: "earned vs prev1", left: "2", op: ">", right: "0", result: "True", verdictText: "prev1 becomes 2" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: take = 3 + 0 = 3 → prev1 = 3",
          body:
            "Now `prev2 = 0` (the old `dp[1]`) and `prev1 = 2` (`dp[2]`). The earned value is `3 + 0 = 3`, and `max(2, 3) = 3`.\n\nAfter the shift `prev2 = 2` and `prev1 = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 3: "active", 2: "muted" },
            },
            { kind: "calc", label: "earned", left: "3", op: "+", right: "0", result: "3" },
            { kind: "calc", label: "earned vs prev1", left: "3", op: ">", right: "2", result: "True", verdictText: "prev1 becomes 3" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "2" },
                { name: "prev1", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4: take = 4 + 2 = 6 → prev1 = 6",
          body:
            "The last bucket: `prev2 = 2` (`dp[2]`, still allowed) and `prev1 = 3` (`dp[3]`). The earned value is `4 + 2 = 6`, and `max(3, 6) = 6`.\n\nThis is the final answer - no array of past results was ever needed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [0, 0, 2, 3, 4],
              states: { 4: "active", 3: "muted", 2: "found" },
            },
            { kind: "calc", label: "earned", left: "4", op: "+", right: "2", result: "6" },
            { kind: "calc", label: "earned vs prev1", left: "6", op: ">", right: "3", result: "True", verdictText: "prev1 becomes 6" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "3" },
                { name: "prev1", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return prev1 = 6",
          body:
            "After the last bucket `prev1` holds the best total. Same recurrence as the array version, but only two numbers are kept alive.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "O(max(nums)) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
