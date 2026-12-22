import type { Lesson } from "../../lib/types";

export const maximumConsecutiveValues: Lesson = {
  question: 1798,
  statement:
    "You are given an integer array `coins`. A value `x` is makeable if some subset of the coins adds up to `x`. Return the maximum number of consecutive integers starting from 0 that you can make.",
  example: {
    input: "coins = [1, 3]",
    output: "2",
    explanation: "0 (empty subset) and 1 (coin 1) are makeable, but 2 is not - so the run 0, 1 has length 2.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "all-subsets",
      name: "All subsets",
      tagline: "Enumerate every subset, collect its sum in a set, then count upward from 0.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "sums = set()",
        "for mask in range(1 << n):",
        "    total = 0",
        "    for i in range(n):",
        "        if mask & (1 << i): total += coins[i]",
        "    sums.add(total)",
        "best = 0",
        "while best in sums:",
        "    best += 1",
        "return best",
      ],
      code: `def get_maximum_consecutive(coins):
    n = len(coins)
    sums = set()
    for mask in range(1 << n):
        total = 0
        for i in range(n):
            if mask & (1 << i):
                total += coins[i]
        sums.add(total)
    best = 0
    while best in sums:
        best += 1
    return best`,
      steps: [
        {
          title: "2 coins → 4 subsets",
          body:
            "Every subset gives one sum, and there are exactly 2ⁿ subsets - each coin is either in or out. With `n = 2` that is masks `00`, `01`, `10`, `11`.\n\nWe collect every sum in a set first; counting the consecutive run comes afterwards.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "coins", values: [1, 3] },
            { kind: "hash", label: "sums", entries: [], emptyHint: "no sums yet" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "masks", value: "00 … 11" },
                { name: "subsets", value: "2² = 4" },
              ],
            },
          ],
        },
        {
          title: "mask 00 → total 0",
          body:
            "No bit is set, so the inner test never passes and no coin is added: `total = 0`. That is the empty subset - 0 is always makeable.\n\nInsert it: `sums = {0}`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "coins", values: [1, 3], states: { 0: "muted", 1: "muted" } },
            { kind: "vars", items: [{ name: "mask", value: "00" }, { name: "total", value: "0" }] },
            { kind: "hash", label: "sums", entries: [{ key: "0", value: "empty subset", state: "new" }] },
          ],
        },
        {
          title: "mask 01 → add coin 1",
          body:
            "Bit 0 is set, so `coins[0] = 1` is added: `total = 1`.\n\n`sums` becomes `{0, 1}`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "coins", values: [1, 3], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "mask", value: "01" }, { name: "total", value: "1" }] },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "0", value: "empty subset" },
                { key: "1", value: "coin 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 10 → add coin 3",
          body:
            "Only bit 1 is set now, so `coins[1] = 3` is added instead: `total = 3`.\n\n`sums` becomes `{0, 1, 3}`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "coins", values: [1, 3], states: { 0: "muted", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "vars", items: [{ name: "mask", value: "10" }, { name: "total", value: "3" }] },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "0", value: "empty subset" },
                { key: "1", value: "coin 1" },
                { key: "3", value: "coin 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 11 → 1 + 3",
          body:
            "Both bits are set, so both coins are added. Compute it: `1 + 3 = 4`.\n\n`sums` now holds every subset sum: `{0, 1, 3, 4}`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "coins",
              values: [1, 3],
              states: { 0: "active", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "1 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "0", value: "empty subset" },
                { key: "1", value: "coin 1" },
                { key: "3", value: "coin 3" },
                { key: "4", value: "1 + 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Check 0 in sums → yes",
          body:
            "Counting starts at 0 and walks upward while the value is present. `0` is in the set, so the run already covers `0`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "0", value: "empty subset", state: "found" },
                { key: "1", value: "coin 1" },
                { key: "3", value: "coin 3" },
                { key: "4", value: "1 + 3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "0 in sums?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best 0 → 1",
          body: "So `best += 1` and the next candidate is 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "0", value: "empty subset", state: "found" },
                { key: "1", value: "coin 1" },
                { key: "3", value: "coin 3" },
                { key: "4", value: "1 + 3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "new" },
                { name: "covered", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Check 1 in sums → yes",
          body: "`1` is also present, so `best` can move on to 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "0", value: "empty subset", state: "found" },
                { key: "1", value: "coin 1", state: "found" },
                { key: "3", value: "coin 3" },
                { key: "4", value: "1 + 3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "1 in sums?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best 1 → 2",
          body: "Now `best = 2`: both 0 and 1 are covered.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "0", value: "empty subset", state: "found" },
                { key: "1", value: "coin 1", state: "found" },
                { key: "3", value: "coin 3" },
                { key: "4", value: "1 + 3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2", state: "new" },
                { name: "covered", value: "0, 1" },
              ],
            },
          ],
        },
        {
          title: "Check 2 in sums → no",
          body:
            "`2` is missing - no subset of `{1, 3}` adds to 2. The while loop stops here, and the missing value is exactly `best`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "0", value: "empty subset", state: "found" },
                { key: "1", value: "coin 1", state: "found" },
                { key: "3", value: "coin 3", state: "muted" },
                { key: "4", value: "1 + 3", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2" },
                { name: "2 in sums?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The longest consecutive run starting at 0 is `0, 1`, so the answer is 2.\n\nThis approach checks all 2ⁿ subsets - fine for small inputs, hopeless for large ones.",
          pseudoLine: 10,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Exponential",
            text: "With 1000 coins there would be more subsets than atoms in the universe. We need to stop enumerating them.",
          },
          visual: [{ kind: "answer", label: "return", value: "2", sub: "0 and 1 are makeable · 2 is not" }],
        },
      ],
    },
    {
      id: "reachable-set",
      name: "Grow the reachable set",
      tagline: "Keep every sum you can already make; each new coin shifts that set by its value and merges it back in.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "reachable = {0}",
        "for c in coins:",
        "    new_sums = {s + c for s in reachable}",
        "    reachable |= new_sums",
        "best = 0",
        "while best in reachable:",
        "    best += 1",
        "return best",
      ],
      code: `def get_maximum_consecutive(coins):
    reachable = {0}
    for c in coins:
        new_sums = {s + c for s in reachable}
        reachable |= new_sums
    best = 0
    while best in reachable:
        best += 1
    return best`,
      steps: [
        {
          title: "Start: only 0 is reachable",
          body:
            "Instead of storing subsets, store just the sums they produce. Before any coin, the only sum is 0 - the empty subset.\n\nInvariant: `reachable` = every sum makeable with the coins processed so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "coins", values: [1, 3] },
            { kind: "hash", label: "reachable", entries: [{ key: "0", value: "empty subset" }] },
          ],
        },
        {
          title: "coin 1: shift 0 by 1",
          body:
            "Adding coin `c` to a sum that was already makeable gives a new makeable sum. Take a snapshot of the old set, then compute `0 + 1 = 1`.\n\nThe snapshot matters: sums created now must not be shifted again in the same round.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "coins", values: [1, 3], states: { 0: "active" }, pointers: [{ name: "c", index: 0 }] },
            { kind: "hash", label: "reachable (snapshot)", entries: [{ key: "0", value: "old sum", state: "muted" }] },
            { kind: "calc", label: "0 + c", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Merge: {0} ∪ {1}",
          body:
            "Union the shifted copy back in: `reachable = {0, 1}`. So far 0 and 1 are makeable - a consecutive run of length 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "reachable",
              entries: [
                { key: "0", value: "old" },
                { key: "1", value: "0 + 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "size", value: "2" }] },
          ],
        },
        {
          title: "coin 3: shift 0 and 1",
          body:
            "Next coin is 3. Shift every sum in the snapshot: `0 + 3 = 3` and `1 + 3 = 4`.\n\nBoth calculations use the same snapshot `{0, 1}` - not the set that is being extended.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "coins", values: [1, 3], states: { 0: "visited", 1: "active" }, pointers: [{ name: "c", index: 1 }] },
            { kind: "hash", label: "reachable (snapshot)", entries: [{ key: "0", value: "old sum" }, { key: "1", value: "old sum" }] },
            { kind: "calc", label: "0 + c", left: "0", op: "+", right: "3", result: "3" },
            { kind: "calc", label: "1 + c", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "Merge: {0, 1, 3, 4}",
          body:
            "Union gives `{0, 1, 3, 4}` - exactly the four subset sums. Notice 2 is missing: no combination of 1 and 3 reaches it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "reachable",
              entries: [
                { key: "0", value: "old" },
                { key: "1", value: "old" },
                { key: "3", value: "0 + 3", state: "new" },
                { key: "4", value: "1 + 3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "size", value: "4" }] },
          ],
        },
        {
          title: "The set can still explode",
          body:
            "This avoids recomputing sums from scratch, but the set can still hold up to 2ⁿ distinct values - one per subset. So memory can still blow up, even though the counting is simple.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Still exponential in the worst case",
            text: "Distinct coins produce distinct sums almost every time, so the set is as large as the powerset.",
          },
          visual: [
            { kind: "vars", label: "worst case", items: [{ name: "sums stored", value: "up to 2ⁿ" }, { name: "n", value: "2" }] },
          ],
        },
        {
          title: "Count: 0 ✓, 1 ✓ → best = 2",
          body:
            "Walk upward from 0: `0` and `1` are both in the set, so `best` ends at 2. The value 2 itself is the first gap.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "reachable",
              entries: [
                { key: "0", value: "yes", state: "found" },
                { key: "1", value: "yes", state: "found" },
                { key: "3", value: "gap at 2", state: "muted" },
                { key: "4", value: "gap at 2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Count: 2 missing → stop",
          body: "`2` is not reachable, so the while loop exits immediately with `best = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "reachable",
              entries: [
                { key: "0", value: "yes", state: "found" },
                { key: "1", value: "yes", state: "found" },
                { key: "3", value: "no 2", state: "muted" },
                { key: "4", value: "no 2", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2" },
                { name: "2 reachable?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body: "Same answer as before, but the sums were built incrementally instead of recomputed for each subset.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "0 and 1 are reachable · 2 is not" }],
        },
      ],
    },
    {
      id: "sort-greedy",
      name: "Sort + greedy",
      tagline: "Track the smallest value you cannot make; a sorted coin extends the run only if it is not past that gap.",
      time: "O(n log n)",
      space: "O(1) extra (sorting in place)",
      pseudocode: [
        "coins.sort()",
        "result = 1      # smallest value we cannot make",
        "for c in coins:",
        "    if c > result: break",
        "    result += c",
        "return result",
      ],
      code: `def get_maximum_consecutive(coins):
    coins.sort()
    result = 1
    for c in coins:
        if c > result:
            break
        result += c
    return result`,
      steps: [
        {
          title: "Sort: [1, 3]",
          body:
            "Process coins from smallest to largest, so each coin is the smallest one left. Small coins are the only ones that can fill a gap.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "coins (sorted)", values: [1, 3] },
          ],
        },
        {
          title: "result = 1: the first gap",
          body:
            "Invariant: every value `0 … result - 1` is makeable, and `result` is the smallest value that is not. We start at 1 because 0 is always makeable (empty subset).\n\nWhen we return, `result` is exactly the length of the consecutive run.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "makeable so far",
              values: [0],
              states: { 0: "found" },
              caption: "0 is makeable · 1 is the first gap",
            },
            { kind: "vars", items: [{ name: "result", value: "1" }] },
          ],
        },
        {
          title: "coin 1: compare 1 with 1",
          body:
            "Compute how far the coin reaches past the gap: `1 - 1 = 0`. No overshoot means the coin starts at or before the gap, so it can bridge it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "coins (sorted)", values: [1, 3], states: { 0: "active" }, pointers: [{ name: "c", index: 0 }] },
            {
              kind: "calc",
              label: "c − result",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "1 ≤ 1 → coin fits the gap",
            },
          ],
        },
        {
          title: "Extend: result 1 → 2",
          body:
            "Coin 1 can fill the gap at 1, and adding it to every makeable value produces 1 as well. The whole range 0…1 is now makeable: `result = 1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "makeable so far",
              values: [0, 1],
              states: { 0: "found", 1: "found" },
              caption: "0 and 1 are makeable · 2 is the new gap",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "coin 3: compare 3 with 2",
          body:
            "Next coin is 3 and the gap is 2. Compute the overshoot: `3 - 2 = 1`. The coin lies past the gap, so it cannot help fill it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "coins (sorted)", values: [1, 3], states: { 0: "visited", 1: "active" }, pointers: [{ name: "c", index: 1 }] },
            {
              kind: "calc",
              label: "c − result",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "too-big",
              verdictText: "3 > 2 → coin overshoots the gap",
            },
          ],
        },
        {
          title: "Break - the gap is permanent",
          body:
            "All remaining coins are at least 3, and every subset sum built from them is at least 3. Nothing can ever produce 2, so stop immediately.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why one break is enough",
            text: "Sorted order guarantees the rest are even larger - if the smallest coin cannot fill the gap, none can.",
          },
          visual: [
            { kind: "array", label: "coins (sorted)", values: [1, 3], states: { 0: "visited", 1: "out" }, pointers: [{ name: "c", index: 1 }] },
            { kind: "vars", items: [{ name: "result", value: "2" }, { name: "decision", value: "break", state: "muted" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Cross-check by hand: subset sums of `{1, 3}` are `{0, 1, 3, 4}`. Starting at 0 we get 0 and 1, then 2 is missing - 2 consecutive values.\n\nThe greedy answer matches, in one sorted pass.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "all subset sums",
              entries: [
                { key: "0", value: "✓", state: "found" },
                { key: "1", value: "✓", state: "found" },
                { key: "3", value: "after the gap", state: "muted" },
                { key: "4", value: "after the gap", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "longest run 0, 1 · O(n log n)" },
          ],
        },
      ],
    },
  ],
};
