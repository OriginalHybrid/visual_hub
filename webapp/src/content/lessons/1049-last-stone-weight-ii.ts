import type { Lesson } from "../../lib/types";

export const lastStoneWeightII: Lesson = {
  question: 1049,
  statement:
    "You are given stone weights `stones`. Repeatedly smash any two stones x <= y: if they are equal both vanish, otherwise the smaller is destroyed and the larger becomes y - x. Return the minimum possible weight of the last remaining stone (0 if none remain).",
  example: {
    input: "stones = [2,7,4,1,8,1]",
    output: "1",
    explanation:
      "One optimal play: 7 and 4 → 3, 8 and 2 → 6, 6 and 3 → 3, 3 and 1 → 2, 2 and 1 → 1. The total weight 23 is odd, so a leftover of 0 is impossible.",
  },
  tags: ["Array", "Dynamic Programming", "Knapsack"],
  approaches: [
    {
      id: "enumerate-subsets",
      name: "Enumerate every subset",
      tagline: "Give each stone a sign and try all 2ⁿ splits - the most literal reading of the game.",
      time: "O(2ⁿ)",
      space: "O(1) extra",
      pseudocode: [
        "total = sum(stones)",
        "best = inf",
        "for mask in 0 .. 2^n - 1:",
        "    s = 0",
        "    for i, w in enumerate(stones):",
        "        if bit i of mask is set: s += w",
        "    candidate = |total - 2*s|",
        "    best = min(best, candidate)",
        "return best",
      ],
      code: `def last_stone_weight_ii(stones):
    total = sum(stones)
    best = float("inf")
    for mask in range(1 << len(stones)):
        s = 0
        for i, w in enumerate(stones):
            if mask >> i & 1:
                s += w
        candidate = abs(total - 2 * s)
        best = min(best, candidate)
    return best`,
      steps: [
        {
          title: "Smashing = splitting in two",
          body:
            "A smash replaces two stones `x <= y` by one stone `y - x` - exactly subtracting the smaller from the larger. Give each stone a sign: `+` if it lands in group A, `-` if in group B; the last stone weighs `|sum(A) - sum(B)|`.\n\nSo the game is a partition problem. With `[2,7,4,1,8,1]` the total is 23: if group A sums to `s`, group B sums to `23 - s`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" } },
            { kind: "vars", items: [{ name: "total", value: "23" }] },
          ],
        },
        {
          title: "Mask 0 selects nothing",
          body:
            "A bitmask enumerates every subset: bit `i` set means stone `i` joins group A. There are `2^6 = 64` masks.\n\nMask 0 has no bits set, so group A is empty and `s = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" } },
            { kind: "vars", items: [{ name: "mask", value: "000000" }, { name: "s", value: "0" }] },
          ],
        },
        {
          title: "Mask 0: candidate 23",
          body:
            "Group A is 0, so group B is `23 - 0 = 23`. The candidate is `|23 - 2·0| = 23`.\n\n`best` starts at infinity, so it becomes 23 - no real improvement yet.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "candidate", left: "23", op: "−", right: "0", result: "23" },
            { kind: "vars", items: [{ name: "best", value: "min(∞, 23) = 23" }] },
          ],
        },
        {
          title: "Mask 6 picks 7 and 4",
          body:
            "Mask 6 is `000110` in binary - only the stones at indexes 1 and 2 are selected.\n\nSum the selected stones: `7 + 4 = 11`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 0: "muted", 1: "active", 2: "active", 3: "muted", 4: "muted", 5: "muted" } },
            { kind: "calc", left: "7", op: "+", right: "4", result: "11" },
            { kind: "vars", items: [{ name: "mask", value: "000110" }] },
          ],
        },
        {
          title: "Candidate: 23 - 22 = 1",
          body:
            "First `2·11 = 22`, then `23 - 22 = 1`. Group A is 11 and group B is `23 - 11 = 12`, so the leftover stone would weigh `|12 - 11| = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "twice the group", left: "2", op: "×", right: "11", result: "22" },
            { kind: "calc", label: "candidate", left: "23", op: "−", right: "22", result: "1" },
            { kind: "vars", items: [{ name: "s", value: "11" }, { name: "other group", value: "23 - 11 = 12" }] },
          ],
        },
        {
          title: "New best: 1",
          body:
            "1 is smaller than 23, so `best` drops to 1. This split is `7 + 4 = 11` against `2 + 1 + 8 + 1 = 12`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "best", value: "min(23, 1) = 1", state: "found" }] },
          ],
        },
        {
          title: "Mask 63: every stone",
          body:
            "The opposite extreme: all six stones in group A. `s` becomes the whole total: `2 + 7 + 4 + 1 + 8 + 1 = 23`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" } },
            { kind: "vars", items: [{ name: "mask", value: "111111" }, { name: "s", value: "23" }] },
          ],
        },
        {
          title: "Mask 63: 23 - 46 = -23",
          body:
            "`2·23 = 46`, then `23 - 46 = -23`, and `|-23| = 23`. That is far worse than 1, so `best` stays 1.\n\nThe two groups are as unbalanced as possible here - all the weight on one side.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "twice the group", left: "2", op: "×", right: "23", result: "46" },
            { kind: "calc", label: "candidate", left: "23", op: "−", right: "46", result: "−23" },
            { kind: "vars", items: [{ name: "|candidate|", value: "23" }, { name: "best", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "After all 64 masks the smallest candidate is 1. It is also the true minimum: the total 23 is odd and every smash keeps the total's parity, so 0 is impossible.\n\n64 masks is a lot - the next approaches share work between masks.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(2ⁿ) time · O(1) extra space" }],
        },
      ],
    },
    {
      id: "reachable-sums",
      name: "Reachable sums set",
      tagline: "Track every sum a group can make; each stone doubles the possibilities but duplicates collapse.",
      time: "O(n · S) where S = sum(stones)",
      space: "O(S)",
      pseudocode: [
        "reachable = {0}",
        "for stone in stones:",
        "    reachable = reachable ∪ {stone + s for s in reachable}",
        "total = sum(stones)",
        "return min(|s - (total - s)| for s in reachable)",
      ],
      code: `def last_stone_weight_ii(stones):
    reachable = {0}
    for stone in stones:
        reachable |= {stone + s for s in reachable}
    total = sum(stones)
    return min(abs(s - (total - s)) for s in reachable)`,
      steps: [
        {
          title: "Keep only the sums",
          body:
            "Instead of 64 masks, store the set of sums some subset can already make. Start with the empty group: `reachable = {0}`.\n\nEach stone is either added to a reachable sum or not - the set does the bookkeeping for us.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1] },
            { kind: "hash", label: "reachable", entries: [{ key: "0", value: "empty group" }] },
          ],
        },
        {
          title: "Stone 2: 2 + 0 = 2",
          body:
            "For every old sum, adding the stone gives a new sum: `2 + 0 = 2`. Union it in: `{0} ∪ {2} = {0, 2}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 0: "active" } },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "hash",
              label: "reachable",
              entries: [
                { key: "0", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Stone 7: 7 + 0 and 7 + 2",
          body:
            "Now `reachable = {0, 2}`: `7 + 0 = 7` and `7 + 2 = 9`. The set becomes `{0, 2, 7, 9}` - 4 sums from just 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 1: "active" } },
            { kind: "calc", left: "7", op: "+", right: "0", result: "7" },
            { kind: "calc", left: "7", op: "+", right: "2", result: "9" },
            {
              kind: "hash",
              label: "reachable",
              entries: [
                { key: "0", value: "✓" },
                { key: "2", value: "✓" },
                { key: "7", value: "✓", state: "new" },
                { key: "9", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Stone 4: 4 + 7 = 11 appears",
          body:
            "Add 4 to every sum in `{0, 2, 7, 9}`: that gives `4, 6, 11, 13`. Notice `4 + 7 = 11` - already close to half of 23.\n\nThe set now has 8 entries.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 2: "active" } },
            { kind: "calc", left: "4", op: "+", right: "7", result: "11" },
            {
              kind: "hash",
              label: "reachable",
              entries: [
                { key: "0", value: "✓" },
                { key: "2", value: "✓" },
                { key: "4", value: "✓", state: "new" },
                { key: "6", value: "✓", state: "new" },
                { key: "7", value: "✓" },
                { key: "9", value: "✓" },
                { key: "11", value: "✓", state: "found" },
                { key: "13", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Stone 1: duplicates collapse",
          body:
            "`1 + 6 = 7` is already in the set, so the union keeps a single 7 - that is why a set is used instead of a list. After this stone the set is every number from 0 to 14.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 3: "active" } },
            { kind: "calc", left: "1", op: "+", right: "6", result: "7" },
            {
              kind: "hash",
              label: "reachable",
              entries: [
                { key: "0", value: "✓" },
                { key: "7", value: "duplicate", state: "muted" },
                { key: "11", value: "✓" },
                { key: "14", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Remaining 8 and 1 fill 0 to 23",
          body:
            "Adding 8 shifts the set to `{8..22}`, which overlaps `0..14` and merges into `0..22`. The final 1 pushes it to every sum `0..23`.\n\nAll 24 possible sums are reachable.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1], states: { 4: "visited", 5: "visited" } },
            { kind: "hash", label: "reachable", entries: [{ key: "0 … 23", value: "24 sums", state: "new" }] },
          ],
        },
        {
          title: "total = 23",
          body:
            "The sum of all stones is 23. For a split with group A = `s`, the groups are `s` and `23 - s`, and the leftover is their difference.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "total", value: "23" }, { name: "reachable", value: "{0, 1, …, 23}" }] },
          ],
        },
        {
          title: "s = 11: groups 11 and 12",
          body:
            "Take `s = 11` (for example `7 + 4`): the other group is `23 - 11 = 12` (`2 + 1 + 8 + 1`), so the difference is `12 - 11 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "other group", left: "23", op: "−", right: "11", result: "12" },
            { kind: "calc", label: "difference", left: "12", op: "−", right: "11", result: "1" },
            { kind: "hash", label: "reachable", entries: [{ key: "11", value: "|11 - 12| = 1", state: "found" }] },
          ],
        },
        {
          title: "s = 7 is worse",
          body:
            "For comparison, `s = 7`: the other group is 16 and the difference is `16 - 7 = 9`. The minimum is taken over every reachable s, and nothing beats 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "other group", left: "23", op: "−", right: "7", result: "16" },
            { kind: "calc", label: "difference", left: "16", op: "−", right: "7", result: "9" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "The set version computes the same answer while touching each reachable sum once per stone: `O(n · S)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n · S) time · O(S) space" }],
        },
      ],
    },
    {
      id: "subset-sum-half",
      name: "Subset-sum up to half",
      tagline: "Only sums up to ⌊total/2⌋ matter - one boolean array, filled backwards so each stone is used once.",
      time: "O(n · S/2)",
      space: "O(S/2)",
      pseudocode: [
        "total = sum(stones)",
        "half = total // 2",
        "dp = [False] * (half + 1); dp[0] = True",
        "for stone in stones:",
        "    for s from half down to stone:",
        "        dp[s] = dp[s] or dp[s - stone]",
        "best = largest s with dp[s]",
        "return total - 2 * best",
      ],
      code: `def last_stone_weight_ii(stones):
    total = sum(stones)
    half = total // 2
    dp = [False] * (half + 1)
    dp[0] = True
    for stone in stones:
        for s in range(half, stone - 1, -1):
            dp[s] = dp[s] or dp[s - stone]
    best = max(s for s in range(half + 1) if dp[s])
    return total - 2 * best`,
      steps: [
        {
          title: "Only sums up to half matter",
          body:
            "In any split one group is at most half the total: `23 // 2 = 11`. If that group sums to `s`, the other is `23 - s` and the leftover is `23 - 2s` - so minimizing the difference only needs the small side.\n\nOne boolean array of size 12 replaces the whole set.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "stones", values: [2, 7, 4, 1, 8, 1] },
            { kind: "calc", label: "half", left: "23", op: "//", right: "2", result: "11" },
            { kind: "vars", items: [{ name: "total", value: "23" }] },
          ],
        },
        {
          title: "dp[0] = True",
          body:
            "`dp[s]` means: some subset sums exactly to `s`. The empty subset gives `dp[0] = True`; every other entry starts False.\n\nIndexes run from 0 to 11.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Stone 2: 2 - 2 = 0",
          body:
            "For each target `s` from 11 down to 2: `dp[s] = dp[s] or dp[s - 2]`. At `s = 2`: `2 - 2 = 0` and `dp[0]` is True, so `dp[2]` becomes True.\n\nNo other s has `dp[s - 2]` True yet.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "found", 2: "active" },
            },
          ],
        },
        {
          title: "Stone 7: 7 - 7 = 0, 9 - 7 = 2",
          body:
            "`s = 7` reads `dp[0]` → True; `s = 9` reads `dp[2]` → True. So dp gains 7 and 9.\n\n`s = 8` would read `dp[1]`, which is False - nothing to copy there.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "7", op: "−", right: "7", result: "0" },
            { kind: "calc", left: "9", op: "−", right: "7", result: "2" },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "T", "F", "F", "F", "T", "F", "T", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "found", 2: "found", 7: "active", 9: "active" },
            },
          ],
        },
        {
          title: "Stone 4: 11 - 4 = 7",
          body:
            "At `s = 11`: `11 - 4 = 7` and `dp[7]` is already True (from stone 7), so `dp[11] = True` - the first sum that reaches half.\n\nThe loop runs downwards exactly so `dp[7]` still belongs to the previous stones; reading a value this same stone just wrote would reuse 4 twice.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "11", op: "−", right: "4", result: "7" },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "T", "F", "T", "F", "T", "T", "F", "T", "F", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 7: "found", 11: "active" },
            },
          ],
        },
        {
          title: "Stone 1: dp[10] and dp[8]",
          body:
            "`s = 10` reads `dp[9]` → True; `s = 8` reads `dp[7]` → True. After this stone every index 0..11 is True.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "1", result: "9" },
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
            {
              kind: "array",
              label: "dp",
              values: ["T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 9: "found", 10: "active", 7: "found", 8: "active" },
            },
          ],
        },
        {
          title: "Stones 8 and 1 change nothing",
          body:
            "`s = 11`: `11 - 8 = 3`, but `dp[11]` is already True. In fact every `dp[s - 8]` is already True, so no write changes anything - same for the last 1.\n\nAll sums 0..11 are reachable.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "11", op: "−", right: "8", result: "3" },
            {
              kind: "array",
              label: "dp",
              values: ["T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 3: "found", 11: "found" },
            },
            { kind: "vars", items: [{ name: "new sums", value: "none" }] },
          ],
        },
        {
          title: "best = 11",
          body:
            "Scan from 11 down: the first True index is 11, so the best small-side sum is 11.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 11: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Return 23 - 22 = 1",
          body:
            "`2 · 11 = 22`, then `23 - 22 = 1`. Same answer as before, but each stone is processed in half the range: `O(n · S/2)`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "11", result: "22" },
            { kind: "calc", left: "23", op: "−", right: "22", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n · S/2) time · O(S/2) space" },
          ],
        },
      ],
    },
  ],
};
