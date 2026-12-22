import type { Lesson } from "../../lib/types";

export const minimumPossibleIntegerAfterAtMostKAdjacentSwapsOnDigits: Lesson = {
  question: 1505,
  statement:
    "You are given a string `num` of digits and an integer `k`. You may swap two adjacent digits at most `k` times. Return the minimum possible integer (as a string) you can obtain.",
  example: {
    input: 'num = "4321", k = 4',
    output: '"1342"',
    explanation: "Move 1 left three times: 4321 → 4312 → 4132 → 1432, then 3 left once: 1432 → 1342. Exactly 4 swaps.",
  },
  tags: ["String", "Greedy", "Binary Indexed Tree"],
  approaches: [
    {
      id: "bfs-all-strings",
      name: "Try every reachable string",
      tagline: "Explore every string you can reach with up to k adjacent swaps and keep the smallest.",
      time: "O(n! · n)",
      space: "O(n! · n)",
      pseudocode: [
        "best = num; seen = {num}; frontier = [num]",
        "repeat k times:",
        "    next = []",
        "    for cur in frontier:",
        "        for each adjacent pair i, i+1:",
        "            nxt = cur with the pair swapped",
        "            if nxt not in seen:",
        "                seen.add(nxt); next.append(nxt)",
        "    frontier = next",
        "    best = min(best, min(frontier))",
        "return best",
      ],
      code: `def min_integer(num, k):
    best = num
    seen = {num}
    frontier = [num]
    for _ in range(k):
        nxt_frontier = []
        for cur in frontier:
            for i in range(len(cur) - 1):
                nxt = cur[:i] + cur[i + 1] + cur[i] + cur[i + 2:]
                if nxt not in seen:
                    seen.add(nxt)
                    nxt_frontier.append(nxt)
        frontier = nxt_frontier
        if not frontier:
            break
        best = min(best, min(frontier))
    return best`,
      steps: [
        {
          title: "Start from the given string",
          body:
            "The simplest idea: a swap never changes which digits exist, only their order. So enumerate **every string reachable with at most k swaps** and return the smallest.\n\n`frontier` holds the strings reachable with exactly the current number of swaps; `seen` stops us from exploring a string twice.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["4", "3", "2", "1"],
            },
            { kind: "vars", items: [{ name: "best", value: "4321" }, { name: "swaps used", value: "0" }] },
          ],
        },
        {
          title: "One swap: three neighbors",
          body:
            "Swap each adjacent pair of `4321` exactly once: `(4,3)` → 3421, `(3,2)` → 4231, `(2,1)` → 4312.\n\nThose three strings form the frontier after 1 swap.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["4", "3", "2", "1"],
              connectors: [
                { from: 0, to: 1, tone: "amber" },
                { from: 1, to: 2, tone: "amber" },
                { from: 2, to: 3, tone: "amber" },
              ],
            },
            {
              kind: "array",
              label: "frontier after 1 swap",
              values: ["3421", "4231", "4312"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
          ],
        },
        {
          title: "best = 3421",
          body:
            "Take the smallest string in the frontier and compare it with `best`: `min(4321, 3421) = 3421`.\n\nThe best answer can only improve as the frontier grows.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "frontier after 1 swap",
              values: ["3421", "4231", "4312"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "best", value: "3421", state: "new" }] },
          ],
        },
        {
          title: "Two swaps: five strings",
          body:
            "Expand every string of the frontier by one more swap and drop duplicates. From 3421: 3241, 3412. From 4231: 2431, 4213. From 4312: 4132.\n\nThe frontier now has 5 strings.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "frontier after 2 swaps",
              values: ["3241", "3412", "2431", "4213", "4132"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
            },
            { kind: "vars", items: [{ name: "frontier size", value: "5" }] },
          ],
        },
        {
          title: "best = 2431",
          body:
            "The smallest new string is `2431`, which beats `3421`: `best = 2431`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "frontier after 2 swaps",
              values: ["3241", "3412", "2431", "4213", "4132"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "best", value: "2431", state: "new" }] },
          ],
        },
        {
          title: "Three swaps: six strings",
          body:
            "Expand again: 2341, 3214, 3142, 2413, 4123, 1432.\n\nAlready visible: `1432` starts with 1 - the smallest leading digit reachable so far.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "frontier after 3 swaps",
              values: ["2341", "3214", "3142", "2413", "4123", "1432"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare", 5: "compare" },
            },
            { kind: "vars", items: [{ name: "frontier size", value: "6" }] },
          ],
        },
        {
          title: "best = 1432",
          body: "`min(2431, 1432) = 1432` - a new best.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "frontier after 3 swaps",
              values: ["2341", "3214", "3142", "2413", "4123", "1432"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "1432", state: "new" }] },
          ],
        },
        {
          title: "Four swaps: k exhausted",
          body:
            "The last level is 2314, 3124, 1342, 2143, 1423. Since `k = 4`, no further swaps are allowed.\n\nThe smallest is `1342`, beating `1432`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "frontier after 4 swaps",
              values: ["2314", "3124", "1342", "2143", "1423"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
            },
            { kind: "vars", items: [{ name: "swaps used", value: "4 = k" }] },
          ],
        },
        {
          title: "Return the smallest",
          body:
            "`best = min(1432, 1342) = 1342`. All strings within 4 swaps were considered, so this is the minimum possible integer.\n\nThe approach is exact but the frontier explodes factorially - the next approaches avoid the full search.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: '"1342"', sub: "smallest of every string within k swaps" }],
        },
      ],
    },
    {
      id: "greedy-bubble",
      name: "Greedy scan + bubble",
      tagline: "At each position, find the smallest digit you can afford to bring there and bubble it left.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "digits = list(num); i = 0",
        "while i < n and k > 0:",
        "    best = i",
        "    scan j in i+1 .. i+k (while j < n):",
        "        if digits[j] < digits[best]: best = j",
        "    bubble digits[best] left to i",
        "    k -= best - i",
        "    i += 1",
        'return "".join(digits)',
      ],
      code: `def min_integer(num, k):
    digits = list(num)
    n = len(digits)
    i = 0
    while i < n and k > 0:
        best = i
        j = i + 1
        while j < n and j - i <= k:
            if digits[j] < digits[best]:
                best = j
            j += 1
        for p in range(best, i, -1):
            digits[p], digits[p - 1] = digits[p - 1], digits[p]
        k -= best - i
        i += 1
    return "".join(digits)`,
      steps: [
        {
          title: "The leftmost digit matters most",
          body:
            "Among two strings of equal length, the one with the smaller **first** digit is smaller - no matter what follows. So fix position `i = 0` first, then 1, and so on.\n\nA digit at index `j` can be pulled to `i` for exactly `j - i` swaps, so the search window is `i .. i + k`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["4", "3", "2", "1"],
              window: { from: 0, to: 3 },
              pointers: [{ name: "i", index: 0 }],
              caption: "window = every index reachable with k = 4",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "k", value: "4" }] },
          ],
        },
        {
          title: "Smallest digit in the window",
          body:
            "Scan `j = 1, 2, 3`: `3 < 4` → best 1; `2 < 3` → best 2; `1 < 2` → best 3.\n\nThe winner is `1` at index 3. Ties keep the leftmost occurrence, because a strict `<` is required to move `best` - and the leftmost is always cheaper to move.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["4", "3", "2", "1"],
              window: { from: 0, to: 3 },
              states: { 1: "compare", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "best", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "digits[best]", value: "1" }] },
          ],
        },
        {
          title: "Bubble 1 to the front",
          body:
            "Move the chosen digit left with adjacent swaps: 4321 → 4312 → 4132 → 1432. That is `best - i = 3` swaps, so `k = 4 - 3 = 1` remains.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "digits after bubbling",
              chars: true,
              values: ["1", "4", "3", "2"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "k -= best − i", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "i = 1: window narrows",
          body:
            "Now `i = 1` and `k = 1`, so only `j = 2` is reachable. Compare `3 < 4` → `best = 2`.\n\nIndex 3 is out of budget - pulling it to position 1 would cost 2 swaps.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "4", "3", "2"],
              window: { from: 1, to: 2 },
              pointers: [
                { name: "i", index: 1 },
                { name: "best", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "Bubble 3 left once",
          body:
            "Swap `digits[2]` and `digits[1]`: 1432 → 1342. `k = 1 - 1 = 0`, so the loop stops - no budget is left.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "3", "4", "2"],
              states: { 1: "found" },
            },
            { kind: "calc", label: "k -= best − i", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Return the digits",
          body:
            "Every position was settled greedily with the smallest affordable digit, so `1342` is optimal.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "3", "4", "2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"1342"', sub: "greedy left to right" },
          ],
        },
      ],
    },
    {
      id: "fenwick-positions",
      name: "Digit queues + Fenwick tree",
      tagline: "Keep each digit's original positions; a Fenwick tree counts removed indices so the move cost is a prefix sum.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "pos[d] = original positions of digit d, in order",
        "bit = Fenwick tree over removed indices (all 0)",
        "out = []",
        "repeat n times:",
        "    for d from 0 to 9:",
        "        p = first unused position of digit d",
        "        removed = number of removed indices before p",
        "        cost = p - removed",
        "        if cost <= k:",
        "            out.append(d); k -= cost; mark p removed; break",
        'return "".join(out)',
      ],
      code: `def min_integer(num, k):
    n = len(num)
    bit = [0] * (n + 1)              # 1 at every removed index
    pos = [[] for _ in range(10)]
    for i, ch in enumerate(num):
        pos[int(ch)].append(i)
    out = []
    for _ in range(n):
        for d in range(10):
            if not pos[d]:
                continue
            p = pos[d][0]
            j, removed = p, 0
            while j > 0:            # how many indices < p were removed
                removed += bit[j]
                j -= j & -j
            if p - removed > k:
                continue
            out.append(str(d))
            k -= p - removed
            pos[d].pop(0)
            j = p + 1
            while j <= n:           # mark p as removed
                bit[j] += 1
                j += j & -j
            break
    return "".join(out)`,
      steps: [
        {
          title: "Where does each digit live?",
          body:
            "The greedy needs the smallest digit you can afford at each slot. Store, per digit, the sorted list of original indices - its first entry is always the cheapest occurrence of that digit.\n\nArray cell `i` is original index `i`: `4 3 2 1`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num by original index",
              chars: true,
              values: ["4", "3", "2", "1"],
              caption: "cell index = original position",
            },
            {
              kind: "hash",
              label: "pos[d]",
              entries: [
                { key: "0", value: "[]", state: "muted" },
                { key: "1", value: "[3]", state: "active" },
                { key: "2", value: "[2]" },
                { key: "3", value: "[1]" },
                { key: "4", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Cost = position − removed before it",
          body:
            "Pulling a digit from position `p` to the front costs one swap per digit still sitting to its left. Removed digits (already output) no longer count.\n\nFor `p = 3` with nothing removed: `cost = 3 - 0 = 3`. The Fenwick tree answers \"how many removed before p?\" in `O(log n)`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "num by original index",
              chars: true,
              values: ["4", "3", "2", "1"],
              states: { 3: "active" },
            },
            { kind: "vars", items: [{ name: "p", value: "3" }, { name: "removed", value: "0" }, { name: "cost", value: "3" }] },
          ],
        },
        {
          title: "Take 1: 3 ≤ 4",
          body:
            "Try digits in increasing order. Digit 1 at `p = 3` costs 3, which fits in `k = 4` - so it becomes the first output digit.\n\n`k` drops to 1 and index 3 is marked removed.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "num by original index",
              chars: true,
              values: ["4", "3", "2", "1"],
              states: { 3: "out" },
            },
            {
              kind: "hash",
              label: "pos[d]",
              entries: [
                { key: "1", value: "[]", state: "muted" },
                { key: "2", value: "[2]" },
                { key: "3", value: "[1]" },
                { key: "4", value: "[0]" },
              ],
            },
            { kind: "calc", label: "k -= cost", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "out", value: '"1"' }] },
          ],
        },
        {
          title: "2 is too far, take 3",
          body:
            "Digit 2 sits at `p = 2` with nothing removed before it: cost 2 > 1 → skip. Digit 3 at `p = 1` costs 1 ≤ 1 → take it.\n\n`out = \"13\"` and `k = 0`; index 1 is marked removed.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "num by original index",
              chars: true,
              values: ["4", "3", "2", "1"],
              states: { 1: "out", 3: "out" },
            },
            { kind: "vars", items: [{ name: "digit 2", value: "cost 2 > 1" }, { name: "digit 3", value: "cost 1 ≤ 1" }] },
            { kind: "calc", label: "k -= cost", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "No budget left, but 4 is free",
          body:
            "Digit 2 at `p = 2` now has one removed index (1) before it: cost `2 - 1 = 1` > 0 → skip. Digit 4 at `p = 0` has nothing before it: cost 0 ≤ 0 → take it.\n\n`out = \"134\"`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "num by original index",
              chars: true,
              values: ["4", "3", "2", "1"],
              states: { 0: "out", 1: "out", 3: "out" },
            },
            { kind: "vars", items: [{ name: "digit 2", value: "cost 1 > 0" }, { name: "digit 4", value: "cost 0 ≤ 0" }, { name: "out", value: '"134"' }] },
          ],
        },
        {
          title: "The leftover 2",
          body:
            "Digit 2 at `p = 2` has two removed indices (0 and 1) before it: cost `2 - 2 = 0` → take it. `out = \"1342\"`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "num by original index",
              chars: true,
              values: ["4", "3", "2", "1"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: '"1342"', sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
