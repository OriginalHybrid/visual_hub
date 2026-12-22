import type { Lesson } from "../../lib/types";

export const advantageShuffle: Lesson = {
  question: 870,
  statement:
    "You are given two integer arrays `nums1` and `nums2` of equal length. A permutation of `nums1` has an advantage at index `i` when `perm[i] > nums2[i]`. Return any permutation of `nums1` that maximizes the number of indices with an advantage.",
  example: {
    input: "nums1 = [2,7,11,15], nums2 = [1,10,4,11]",
    output: "[2,11,7,15]",
    explanation: "Every index wins: 2 > 1, 11 > 10, 7 > 4, 15 > 11. Any permutation with 4 wins would be accepted.",
  },
  tags: ["Array", "Two Pointers", "Greedy", "Sorting"],
  approaches: [
    {
      id: "all-permutations",
      name: "Try every permutation",
      tagline: "Score every ordering of nums1 against nums2 and keep the best one.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "best, best_perm = -1, None",
        "for perm in all permutations of nums1:",
        "    wins = count of i where perm[i] > nums2[i]",
        "    if wins > best:",
        "        best, best_perm = wins, perm",
        "return best_perm",
      ],
      code: `from itertools import permutations

def advantage_count(nums1, nums2):
    best, best_perm = -1, None
    for perm in permutations(nums1):
        wins = sum(a > b for a, b in zip(perm, nums2))
        if wins > best:
            best, best_perm = wins, perm
    return list(best_perm)`,
      steps: [
        {
          title: "24 orders to score",
          body:
            "A permutation is judged position by position: it wins index `i` when `perm[i] > nums2[i]`. The score is the number of wins, and we want the permutation with the highest score.\n\nWith `n = 4` there are `4! = 24` permutations. `best` starts at −1 so even a score of 0 would take the lead.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums1 (values to place)", values: [2, 7, 11, 15] },
            { kind: "array", label: "nums2 (the bar at each index)", values: [1, 10, 4, 11] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "permutations", value: "24" },
                { name: "best", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "Score [2,7,11,15]: 3 wins",
          body:
            "Take the first permutation, which happens to be `nums1` unchanged. Compare each position independently: `2 > 1` wins, `7 > 10` loses, `11 > 4` wins, `15 > 11` wins.\n\nAdd the wins up: three out of four.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 7, 11, 15],
              states: { 0: "compare", 1: "muted", 2: "compare", 3: "compare" },
            },
            { kind: "array", label: "nums2", values: [1, 10, 4, 11], states: { 1: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "2 > 1", value: "win", state: "found" },
                { name: "7 > 10", value: "lose", state: "muted" },
                { name: "11 > 4", value: "win", state: "found" },
                { name: "15 > 11", value: "win", state: "found" },
                { name: "wins", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 > −1 → best = 3",
          body:
            "Compare the score with the stored best: `3 > −1`, so this permutation becomes the leader and both `best` and `best_perm` are overwritten.\n\nNothing is final yet - a later order could score 4.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "wins vs best",
              left: "3",
              op: ">",
              right: "−1",
              result: "True",
              verdict: "match",
              verdictText: "new best",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "found" },
                { name: "best_perm", value: "[2,7,11,15]" },
              ],
            },
          ],
        },
        {
          title: "Second order scores 2",
          body:
            "The next permutation is `[2,7,15,11]`. Position by position: `2 > 1` wins, `7 > 10` loses, `15 > 4` wins, `11 > 11` loses - only two wins.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 7, 15, 11],
              states: { 0: "compare", 1: "muted", 2: "compare", 3: "muted" },
            },
            { kind: "array", label: "nums2", values: [1, 10, 4, 11], states: { 1: "muted", 3: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "2 > 1", value: "win", state: "found" },
                { name: "7 > 10", value: "lose", state: "muted" },
                { name: "15 > 4", value: "win", state: "found" },
                { name: "11 > 11", value: "lose", state: "muted" },
                { name: "wins", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 > 3 is false → no update",
          body:
            "The new score does not beat the stored best, so `best` stays 3 and `best_perm` stays `[2,7,11,15]`. This candidate is discarded.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "wins vs best",
              left: "2",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "keep the old best",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3" },
                { name: "best_perm", value: "[2,7,11,15]" },
              ],
            },
          ],
        },
        {
          title: "Third order: 4 wins",
          body:
            "`[2,11,7,15]` comes next. Now every pair wins: `2 > 1`, `11 > 10`, `7 > 4`, `15 > 11` - the score is 4.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [2, 11, 7, 15],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            {
              kind: "array",
              label: "nums2",
              values: [1, 10, 4, 11],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "2 > 1", value: "win", state: "found" },
                { name: "11 > 10", value: "win", state: "found" },
                { name: "7 > 4", value: "win", state: "found" },
                { name: "15 > 11", value: "win", state: "found" },
                { name: "wins", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "4 > 3 → best = 4",
          body:
            "The new score is higher, so `best = 4` and `best_perm = [2,11,7,15]`.\n\nAnd 4 is the largest possible score - one win per position - so no later permutation can improve it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "wins vs best",
              left: "4",
              op: ">",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "maximum possible score",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4", state: "found" },
                { name: "best_perm", value: "[2,11,7,15]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the best order",
          body:
            "After all 24 permutations the best one is returned. The loop is exhaustive, so it is guaranteed optimal - and guaranteed slow: 24 scores here, but `n!` of them for larger `n`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result", values: [2, 11, 7, 15], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[2,11,7,15]", sub: "4 wins · every position" },
          ],
        },
      ],
    },
    {
      id: "binary-search-pool",
      name: "Binary search the pool",
      tagline: "For each bar in nums2 spend the smallest value that still beats it - or sacrifice the smallest if none can.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "pool = sorted(nums1)",
        "res = []",
        "for b in nums2:",
        "    i = first index in pool with pool[i] > b",
        "    if i < len(pool):",
        "        res.append(pool.pop(i))",
        "    else:",
        "        res.append(pool.pop(0))",
        "return res",
      ],
      code: `from bisect import bisect_right

def advantage_count(nums1, nums2):
    pool = sorted(nums1)
    res = []
    for b in nums2:
        i = bisect_right(pool, b)   # first a that beats b
        if i < len(pool):
            res.append(pool.pop(i))
        else:
            res.append(pool.pop(0))  # sacrifice the smallest
    return res`,
      steps: [
        {
          title: "Sort the pool once",
          body:
            "Instead of trying whole permutations, fill the positions of `nums2` one by one. For a bar `b`, the best value to spend is the **smallest unused `a` that still beats it** - a bigger value would be wasted on a small bar.\n\n`pool` is `nums1` sorted, so a binary search finds that value in `O(log n)`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "pool (sorted nums1)", values: [2, 7, 11, 15] },
            { kind: "array", label: "nums2 (bars, in order)", values: [1, 10, 4, 11], pointers: [{ name: "b", index: 0 }] },
            { kind: "vars", items: [{ name: "res", value: "[]" }] },
          ],
        },
        {
          title: "b = 1: first a > 1",
          body:
            "Binary search 1 in `[2,7,11,15]`: the first value greater than 1 sits at index 0. Compute the comparison before taking anything: `2 > 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [2, 7, 11, 15],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "nums2", values: [1, 10, 4, 11], pointers: [{ name: "b", index: 0 }] },
            {
              kind: "calc",
              label: "smallest candidate vs b",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "index 0 is the first winner",
            },
          ],
        },
        {
          title: "Spend 2 on b = 1",
          body:
            "`i = 0` is inside the pool, so pop it and append: `res = [2]`, `pool = [7,11,15]`.\n\nThe bar at index 0 is satisfied with the weakest possible winner.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "pool after pop", values: [7, 11, 15] },
            { kind: "array", label: "nums2", values: [1, 10, 4, 11], states: { 0: "found" }, pointers: [{ name: "b", index: 0 }] },
            { kind: "array", label: "res", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "b = 10: spend 11",
          body:
            "Binary search 10 in `[7,11,15]`: 7 is too small, so index 1 is the first winner. `11 > 10`, so pop it: `res = [2,11]`, `pool = [7,15]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pool at the start of this b",
              values: [7, 11, 15],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "nums2", values: [1, 10, 4, 11], states: { 0: "found" }, pointers: [{ name: "b", index: 1 }] },
            {
              kind: "calc",
              label: "smallest candidate vs b",
              left: "11",
              op: ">",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "take 11",
            },
            { kind: "array", label: "res after", values: [2, 11], states: { 1: "found" } },
          ],
        },
        {
          title: "b = 4: spend 7",
          body:
            "Binary search 4 in `[7,15]` returns index 0 - even the smallest value beats 4. Pop 7: `res = [2,11,7]`, `pool = [15]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pool at the start of this b",
              values: [7, 15],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "nums2", values: [1, 10, 4, 11], states: { 0: "found", 1: "found" }, pointers: [{ name: "b", index: 2 }] },
            {
              kind: "calc",
              label: "smallest candidate vs b",
              left: "7",
              op: ">",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "take 7",
            },
            { kind: "array", label: "res after", values: [2, 11, 7], states: { 2: "found" } },
          ],
        },
        {
          title: "b = 11: spend 15",
          body:
            "7 is gone, so the pool is just `[15]`. `15 > 11` → pop it: `res = [2,11,7,15]`, `pool = []`.\n\nHad `b` been 20, no `a` could beat it: `i = len(pool)` and we would sacrifice the smallest value instead - that position is lost either way.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pool at the start of this b",
              values: [15],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "nums2", values: [1, 10, 4, 11], states: { 0: "found", 1: "found", 2: "found" }, pointers: [{ name: "b", index: 3 }] },
            {
              kind: "calc",
              label: "smallest candidate vs b",
              left: "15",
              op: ">",
              right: "11",
              result: "True",
              verdict: "match",
              verdictText: "take 15",
            },
            { kind: "array", label: "res after", values: [2, 11, 7, 15], states: { 3: "found" } },
          ],
        },
        {
          title: "Return res",
          body:
            "All four bars were beaten, so the result is `[2,11,7,15]`. Each `b` only did one binary search plus one list removal - much better than scoring every permutation.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "res", values: [2, 11, 7, 15], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[2,11,7,15]", sub: "weakest winner for every bar" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort both arrays; leftovers that cannot beat the weakest bar are dumped on bars that are already lost.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "order = indices of nums2 sorted by value",
        "res = [0] * n; spare = []; j = 0",
        "for a in sorted(nums1):",
        "    if j < n and a > nums2[order[j]]:",
        "        res[order[j]] = a",
        "        j += 1",
        "    else:",
        "        spare.append(a)",
        "for i in order[j:]:",
        "    res[i] = spare.pop()",
        "return res",
      ],
      code: `def advantage_count(nums1, nums2):
    n = len(nums2)
    order = sorted(range(n), key=lambda i: nums2[i])
    res = [0] * n
    spare = []
    j = 0
    for a in sorted(nums1):
        if j < n and a > nums2[order[j]]:
            res[order[j]] = a
            j += 1
        else:
            spare.append(a)
    for i in order[j:]:
        res[i] = spare.pop()
    return res`,
      steps: [
        {
          title: "Sort A, order B by value",
          body:
            "Sort `nums1`, and process the bars of `nums2` from weakest to strongest. `order` stores the original index of each bar after sorting: for `[1,10,4,11]` that is `[0,2,1,3]`, because the sorted values are 1, 4, 10, 11.\n\nNow the weakest unmet bar is always `nums2[order[j]]`, and one pointer walk is enough.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "A sorted", values: [2, 7, 11, 15], pointers: [{ name: "a", index: 0 }] },
            {
              kind: "array",
              label: "B sorted",
              values: [1, 4, 10, 11],
              indexLabels: [0, 2, 1, 3],
              pointers: [{ name: "j", index: 0 }],
              caption: "small label under each cell = original index in nums2",
            },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[0,2,1,3]" },
                { name: "res", value: "[·,·,·,·]" },
              ],
            },
          ],
        },
        {
          title: "a = 2 vs weakest b = 1",
          body:
            "Compute the comparison first: `2 > 1` is true, so this `a` can win this position.\n\nNothing is assigned yet - the next step acts on this result.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "A sorted", values: [2, 7, 11, 15], states: { 0: "compare" }, pointers: [{ name: "a", index: 0 }] },
            { kind: "array", label: "B sorted", values: [1, 4, 10, 11], indexLabels: [0, 2, 1, 3], states: { 0: "compare" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "a can beat the weakest b" },
          ],
        },
        {
          title: "res[0] = 2, j = 1",
          body:
            "The condition held, so write `a` into the slot of that bar: `res[order[0]] = res[0] = 2`. Then advance `j` to the next weakest bar.\n\nThe weakest winner is spent on the weakest bar - no larger value is wasted.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "res", values: [2, "·", "·", "·"], states: { 0: "found" } },
            { kind: "array", label: "B sorted", values: [1, 4, 10, 11], indexLabels: [0, 2, 1, 3], states: { 0: "found" }, pointers: [{ name: "j", index: 1 }] },
            { kind: "vars", items: [{ name: "j", value: "1", state: "active" }] },
          ],
        },
        {
          title: "a = 7 vs b = 4",
          body:
            "Next `a` is 7 and the weakest unmet bar is 4. `7 > 4` → assign `res[2] = 7` and move `j` to 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "A sorted", values: [2, 7, 11, 15], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "a", index: 1 }] },
            { kind: "array", label: "B sorted", values: [1, 4, 10, 11], indexLabels: [0, 2, 1, 3], states: { 1: "compare" }, pointers: [{ name: "j", index: 1 }] },
            { kind: "calc", left: "7", op: ">", right: "4", result: "True", verdict: "match", verdictText: "assign res[2] = 7" },
            { kind: "array", label: "res after", values: [2, "·", 7, "·"], states: { 2: "found" } },
          ],
        },
        {
          title: "a = 11 vs b = 10",
          body:
            "`11 > 10` → assign `res[1] = 11` (original index 1) and move `j` to 3.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "A sorted", values: [2, 7, 11, 15], states: { 0: "visited", 1: "visited", 2: "compare" }, pointers: [{ name: "a", index: 2 }] },
            { kind: "array", label: "B sorted", values: [1, 4, 10, 11], indexLabels: [0, 2, 1, 3], states: { 2: "compare" }, pointers: [{ name: "j", index: 2 }] },
            { kind: "calc", left: "11", op: ">", right: "10", result: "True", verdict: "match", verdictText: "assign res[1] = 11" },
            { kind: "array", label: "res after", values: [2, 11, "·", "·"], states: { 1: "found" } },
          ],
        },
        {
          title: "a = 15 vs b = 11",
          body:
            "`15 > 11` → assign `res[3] = 15` and move `j` to 4. Every bar has now been beaten.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "A sorted", values: [2, 7, 11, 15], states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" }, pointers: [{ name: "a", index: 3 }] },
            { kind: "array", label: "B sorted", values: [1, 4, 10, 11], indexLabels: [0, 2, 1, 3], states: { 3: "compare" }, pointers: [{ name: "j", index: 3 }] },
            { kind: "calc", left: "15", op: ">", right: "11", result: "True", verdict: "match", verdictText: "assign res[3] = 15" },
            { kind: "array", label: "res after", values: [2, 11, 7, 15], states: { 3: "found" } },
          ],
        },
        {
          title: "No leftovers → return res",
          body:
            "`order[4:]` is empty and `spare` is empty, so the result is complete: `[2,11,7,15]`.\n\nIf an `a` had failed to beat the weakest bar it would go to `spare`, and the loop at the end would hand it to a bar nobody can beat - the sacrifice costs nothing because that position was lost anyway.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "res", values: [2, 11, 7, 15], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[2,11,7,15]", sub: "O(n log n) · sort once, sweep once" },
          ],
        },
      ],
    },
  ],
};
