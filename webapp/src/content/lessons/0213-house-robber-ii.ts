import type { Lesson } from "../../lib/types";

export const houseRobberII: Lesson = {
  question: 213,
  statement:
    "You are a robber in a neighbourhood arranged in a circle: house `i` holds `nums[i]` dollars, and house `0` is next door to house `n-1`. Adjacent houses share an alarm system, so you cannot rob two neighbours in the same night - return the maximum amount you can rob.",
  example: {
    input: "nums = [2, 3, 2]",
    output: "3",
    explanation:
      "Robbing houses 0 and 2 would give 2 + 2 = 4, but in the circle they are neighbours. The best legal night is house 1 alone: 3. For [1, 2, 3, 1] the answer is 4 (houses 0 and 2).",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "every-subset",
      name: "Try every subset",
      tagline: "Enumerate all 2^n sets of houses, drop the ones with neighbouring houses, keep the richest.",
      time: "O(2^n · n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for mask in range(1 << n):",
        "    total, ok = 0, True",
        "    for i in range(n):",
        "        if mask >> i & 1:",
        "            if mask >> ((i + 1) % n) & 1:",
        "                ok = False",
        "                break",
        "            total += nums[i]",
        "    if ok:",
        "        best = max(best, total)",
        "return best",
      ],
      code: `def rob(nums):
    n = len(nums)
    if n == 1:
        return nums[0]
    best = 0
    for mask in range(1 << n):
        total, ok = 0, True
        for i in range(n):
            if mask >> i & 1:
                if mask >> ((i + 1) % n) & 1:
                    ok = False
                    break
                total += nums[i]
        if ok:
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "A circle of 3 houses → 8 masks",
          body:
            "Every subset of houses is one bitmask: bit `i` set means house `i` is robbed. With `n = 3` that is `2^3 = 8` masks, from `000` to `111`.\n\nA mask is legal only if no two chosen houses are neighbours - and in the circle house `n-1` is also next to house `0`, which the check `(i + 1) % n` handles.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              connectors: [{ from: 2, to: 0, label: "circle edge", tone: "muted" }],
              caption: "house 0 and house 2 are neighbours only because of the circle",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "masks", value: "2^3 = 8" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask 001: house 0 is free",
          body:
            "Mask `001` selects only house 0. At `i = 0` the neighbour is `(0 + 1) % 3 = 1` - bit 1 of the mask is 0, so there is no clash and the house is added: `total = 0 + 2 = 2`.\n\nThe `ok` flag stays True, so this mask may update the best.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "neighbour of 0", left: "(0 + 1)", op: "%", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "001" },
                { name: "mask bit 1", value: "0 → free", state: "found" },
              ],
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "best = max(0, 2) = 2",
          body:
            "The mask is legal, so `best = max(best, total) = max(0, 2) = 2`. House 0 alone is the best plan so far.\n\nNext mask: `010`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 0: "visited" },
            },
            { kind: "vars", items: [{ name: "best", value: "max(0, 2) = 2", state: "found" }] },
          ],
        },
        {
          title: "mask 010: house 1 is free",
          body:
            "Mask `010` selects house 1. Its neighbour is `(1 + 1) % 3 = 2`, and bit 2 is 0 - no clash. Add it: `total = 0 + 3 = 3`.\n\nThat is already bigger than the current best of 2.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "neighbour of 1", left: "(1 + 1)", op: "%", right: "3", result: "2" },
            { kind: "calc", label: "total", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "010" },
                { name: "total", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best = max(2, 3) = 3",
          body:
            "Update: `best = 3`. House 1 alone is the best legal night so far.\n\nThe remaining masks are `011`, `100`, `101`, `110` and `111` - time for the interesting one.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 1: "visited" },
            },
            { kind: "vars", items: [{ name: "best", value: "max(2, 3) = 3", state: "found" }] },
          ],
        },
        {
          title: "mask 101: houses 0 and 2 clash",
          body:
            "Mask `101` picks houses 0 and 2. At `i = 0` the neighbour 1 is empty, so `total` becomes 2. At `i = 2` the neighbour is `(2 + 1) % 3 = 0` - and bit 0 **is** set in this mask.\n\nSo `ok = False` and the loop breaks. Without the `% n` wrap this pair would look legal - it is the circle edge that kills it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 0: "compare", 2: "active" },
              connectors: [{ from: 2, to: 0, label: "neighbours", tone: "amber" }],
            },
            { kind: "calc", label: "neighbour of 2", left: "(2 + 1)", op: "%", right: "3", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "mask bit 0", value: "1 → clash", state: "found" },
                { name: "ok", value: "False", state: "muted" },
                { name: "total so far", value: "2 (house 0)" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The last masks change nothing: `011` and `110` contain adjacent pairs, `111` has all three houses, and `100` alone is worth only 2. The maximum legal total is 3.\n\nEnumerating every subset is correct but exponential - the next approaches reuse structure instead.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 0: "muted", 1: "found", 2: "muted" },
              caption: "house 1 alone gives 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(2^n · n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "two-rows",
      name: "Two-row DP",
      tagline: "Condition on house 0: keep one dp row for \"house 0 robbed\" and one for \"house 0 skipped\".",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if n == 1: return nums[0]",
        "take0 = [0] * n          # best if house 0 is robbed",
        "skip0 = [0] * n          # best if house 0 is not robbed",
        "take0[0], skip0[0] = nums[0], 0",
        "take0[1], skip0[1] = nums[0], nums[1]",
        "for i in range(2, n):",
        "    take0[i] = max(take0[i-1], take0[i-2] + nums[i])",
        "    skip0[i] = max(skip0[i-1], skip0[i-2] + nums[i])",
        "return max(take0[n-2], skip0[n-1])",
      ],
      code: `def rob(nums):
    n = len(nums)
    if n == 1:
        return nums[0]
    take0, skip0 = [0] * n, [0] * n
    take0[0], skip0[0] = nums[0], 0
    take0[1], skip0[1] = nums[0], nums[1]
    for i in range(2, n):
        take0[i] = max(take0[i - 1], take0[i - 2] + nums[i])
        skip0[i] = max(skip0[i - 1], skip0[i - 2] + nums[i])
    return max(take0[n - 2], skip0[n - 1])`,
      steps: [
        {
          title: "The circle is one extra edge",
          body:
            "A line of houses is easy; the circle only adds the edge between house `0` and house `n-1`. So condition on house 0: either it is robbed or it is not, and each case is a plain line.\n\nKeep two rows: `take0[i]` is the best loot from houses `0..i` **if house 0 was robbed**, `skip0[i]` the same **if house 0 was not robbed**.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              connectors: [{ from: 2, to: 0, label: "circle edge", tone: "muted" }],
            },
            { kind: "array", label: "take0", values: ["?", "?", "?"], caption: "house 0 robbed" },
            { kind: "array", label: "skip0", values: ["?", "?", "?"], caption: "house 0 skipped" },
          ],
        },
        {
          title: "Seeds at house 0",
          body:
            "`take0[0] = nums[0] = 2` (house 0 is robbed) and `skip0[0] = 0` (it is not).\n\nThese are the only seeds the recurrence needs.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "take0", values: ["2", "?", "?"], states: { 0: "found" } },
            { kind: "array", label: "skip0", values: ["0", "?", "?"], states: { 0: "found" } },
          ],
        },
        {
          title: "Seeds at house 1",
          body:
            "If house 0 is in the plan, house 1 is off-limits: `take0[1] = nums[0] = 2`. If house 0 is out, house 1 can be taken: `skip0[1] = nums[1] = 3`.\n\nNow the loop fills the rest.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "take0", values: ["2", "2", "?"], states: { 1: "found" } },
            { kind: "array", label: "skip0", values: ["0", "3", "?"], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2, take0: 2 + 2 = 4",
          body:
            "For the take0 row, the take option is `take0[i-2] + nums[i] = 2 + 2`. Compute it **before** comparing: 4.\n\nThe skip option is `take0[i-1] = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "take0",
              values: ["2", "2", "?"],
              states: { 0: "compare", 1: "visited" },
              pointers: [
                { name: "i-2", index: 0 },
                { name: "i-1", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "max(2, 4) = 4 → take0[2] = 4",
          body:
            "Taking house 2 on top of house 0 wins: `take0[2] = 4`. But look at what that plan robs: houses 0 and 2 - neighbours in the circle!\n\nThe row does not know about the circle edge; the final return has to discard `take0[n-1]` because of it.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "This 4 is a trap",
            text: "take0[n-1] may rob both house 0 and house n-1, so only take0[n-2] is a legal candidate at the end.",
          },
          visual: [
            {
              kind: "array",
              label: "take0",
              values: ["2", "2", "4"],
              states: { 2: "found" },
              connectors: [{ from: 0, to: 2, label: "illegal in circle", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "take0[2]", value: "4 (discarded later)", state: "muted" }] },
          ],
        },
        {
          title: "i = 2, skip0: 0 + 2 = 2",
          body:
            "Same recurrence for the row where house 0 is untouched: take = `skip0[0] + nums[2] = 0 + 2 = 2`, skip = `skip0[1] = 3`.\n\nCompute first: 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "skip0",
              values: ["0", "3", "?"],
              states: { 0: "compare", 1: "visited" },
              pointers: [
                { name: "i-2", index: 0 },
                { name: "i-1", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "max(3, 2) = 3 → return 3",
          body:
            "`skip0[2] = max(3, 2) = 3`. The guard at the end picks `max(take0[n-2], skip0[n-1]) = max(take0[1], skip0[2]) = max(2, 3) = 3`.\n\n`take0[2] = 4` is deliberately ignored - it robs both ends of the circle. (For [1, 2, 3, 1]: take0 = [1, 1, 4, 4], skip0 = [0, 2, 3, 3] → max(4, 3) = 4.)",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "take0",
              values: ["2", "2", "4"],
              states: { 2: "muted" },
            },
            {
              kind: "array",
              label: "skip0",
              values: ["0", "3", "3"],
              states: { 2: "found" },
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "match", verdictText: "skip0[2] = 3" },
            {
              kind: "vars",
              items: [
                { name: "take0[n-2]", value: "take0[1] = 2" },
                { name: "skip0[n-1]", value: "skip0[2] = 3" },
                { name: "return", value: "max(2, 3) = 3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "split-two-lines",
      name: "Split into two lines",
      tagline: "Rob houses 0..n-2 or 1..n-1 - whichever line pays more - using two rolling variables.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if n == 1: return nums[0]",
        "def rob_range(start, end):        # houses start .. end-1",
        "    prev2 = prev1 = 0",
        "    for i in range(start, end):",
        "        rob = max(prev1, prev2 + nums[i])",
        "        prev2, prev1 = prev1, rob",
        "    return prev1",
        "return max(rob_range(0, n - 1), rob_range(1, n))",
      ],
      code: `def rob(nums):
    if len(nums) == 1:
        return nums[0]

    def rob_range(start, end):
        prev2 = prev1 = 0
        for i in range(start, end):
            rob = max(prev1, prev2 + nums[i])
            prev2, prev1 = prev1, rob
        return prev1

    return max(rob_range(0, len(nums) - 1), rob_range(1, len(nums)))`,
      steps: [
        {
          title: "Either house 0 or house n-1",
          body:
            "In the circle the two ends are neighbours, so **at most one** of them can be robbed. That gives exactly two cases: house 0 is robbed → solve the line `0..n-2`; house 0 is not → solve the line `1..n-1`.\n\n`rob_range` is the ordinary House Robber pass with two variables, and the answer is the larger of the two runs.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              connectors: [{ from: 2, to: 0, label: "circle edge", tone: "muted" }],
            },
            {
              kind: "array",
              label: "case A · rob_range(0, 2)",
              values: [2, 3],
              indexLabels: [0, 1],
              caption: "house 2 excluded",
            },
            {
              kind: "array",
              label: "case B · rob_range(1, 3)",
              values: [3, 2],
              indexLabels: [1, 2],
              caption: "house 0 excluded",
            },
          ],
        },
        {
          title: "Case A, house 0: 0 + 2 = 2",
          body:
            "`rob_range(0, 2)` starts with `prev2 = prev1 = 0`. At house 0 the take option is `prev2 + nums[0] = 0 + 2`. Compute it first: 2.\n\nSkip is `prev1 = 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "case A",
              values: [2, 3],
              indexLabels: [0, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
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
          title: "max(0, 2) = 2 → slide",
          body:
            "`rob = max(prev1, 2) = max(0, 2) = 2`, then `prev2, prev1 = prev1, rob = 0, 2`.\n\n`prev1` now holds the best loot from houses 0..0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "case A",
              values: [2, 3],
              indexLabels: [0, 1],
              states: { 0: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Case A, house 1: 0 + 3 = 3",
          body:
            "Next house: take = `prev2 + nums[1] = 0 + 3`. Note that `prev2` is the value from **two** houses back - that is what enforces the no-adjacent rule.\n\nCompute: 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "case A",
              values: [2, 3],
              indexLabels: [0, 1],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "2" },
              ],
            },
          ],
        },
        {
          title: "max(2, 3) = 3 → case A = 3",
          body:
            "`rob = max(2, 3) = 3`; slide to `prev2, prev1 = 2, 3`. The range ends, so `rob_range(0, 2)` returns `prev1 = 3`.\n\nNow the second run on `[3, 2]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "case A",
              values: [2, 3],
              indexLabels: [0, 1],
              states: { 0: "muted", 1: "found" },
            },
            { kind: "vars", items: [{ name: "case A", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Case B, house 1: 0 + 3 = 3",
          body:
            "`rob_range(1, 3)` restarts the variables at `prev2 = prev1 = 0`. First house of this range is house 1: take = `0 + 3`. Compute: 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "case B",
              values: [3, 2],
              indexLabels: [1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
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
          title: "max(0, 3) = 3 → slide",
          body: "`rob = 3`; `prev2, prev1 = 0, 3`. One house done in the second range.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "case B",
              values: [3, 2],
              indexLabels: [1, 2],
              states: { 0: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Case B, house 2: 0 + 2 = 2",
          body:
            "Last house: take = `prev2 + nums[2] = 0 + 2`. Compute: 2. Skip stays `prev1 = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "case B",
              values: [3, 2],
              indexLabels: [1, 2],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "3" },
              ],
            },
          ],
        },
        {
          title: "max(3, 2) = 3 → case B = 3",
          body:
            "`3` beats `2`, so the slide keeps `prev1 = 3`: `rob_range(1, 3)` returns 3 as well.\n\nBoth cases agree - the circle did not cost us anything here.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "case B",
              values: [3, 2],
              indexLabels: [1, 2],
              states: { 0: "muted", 1: "found" },
            },
            { kind: "vars", items: [{ name: "case B", value: "3", state: "found" }] },
          ],
        },
        {
          title: "max(3, 3) = 3 → return 3",
          body:
            "The final line takes the better of the two runs: `max(3, 3) = 3`.\n\nSanity check with [1, 2, 3, 1]: case A on [1, 2, 3] gives 4, case B on [2, 3, 1] gives 3 → 4. Two linear passes, O(1) extra space - optimal.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "case A", value: "3" },
                { name: "case B", value: "3" },
                { name: "return", value: "max(3, 3) = 3", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 2],
              states: { 1: "found", 0: "muted", 2: "muted" },
              caption: "robbing house 1 alone is optimal",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
