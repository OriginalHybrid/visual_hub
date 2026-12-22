import type { Lesson } from "../../lib/types";

export const shortestSubarrayToBeRemovedToMakeArraySorted: Lesson = {
  question: 1574,
  statement:
    "Given an integer array `arr`, remove one contiguous subarray (possibly empty) so that the remaining elements are non-decreasing. Return the length of the shortest subarray that can be removed.",
  example: {
    input: "arr = [1, 2, 3, 10, 4, 2, 3, 5]",
    output: "3",
    explanation: "Removing [10, 4, 2] leaves [1, 2, 3, 3, 5], which is non-decreasing.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "try-every-removal",
      name: "Try every removal",
      tagline: "For each removal length and start, rebuild the survivors and check if they are sorted.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "for length in 0..n:",
        "    for start in 0..n-length:",
        "        rest = arr[:start] + arr[start+length:]",
        "        ok = True",
        "        for i in 0..len(rest)-2:",
        "            if rest[i] > rest[i+1]: ok = False; break",
        "        if ok: return length",
      ],
      code: `def find_length(arr):
    n = len(arr)
    for length in range(n + 1):
        for start in range(n - length + 1):
            rest = arr[:start] + arr[start + length:]
            ok = True
            for i in range(len(rest) - 1):
                if rest[i] > rest[i + 1]:
                    ok = False
                    break
            if ok:
                return length`,
      steps: [
        {
          title: "Try removals from shortest to longest",
          body:
            "If we remove `arr[start:start+length]`, the survivors are `rest`. Testing `length = 0, 1, 2, ...` in order means the first success is the shortest removal.\n\n`length = 0`: `rest` is the whole array - check whether it is already sorted.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "rest",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              caption: "nothing removed yet",
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "0" },
                { name: "start", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Check rest: 10 > 4 → not sorted",
          body:
            "Walk adjacent pairs: `1 ≤ 2`, `2 ≤ 3`, `3 ≤ 10` are all fine. But `rest[3] = 10 > rest[4] = 4` → `ok = False`, break.\n\nSo `length = 0` fails - something must be removed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rest",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "10", op: ">", right: "4", result: "True", verdictText: "dip → ok = False" },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "length = 1: removing 10 still has 4 > 2",
          body:
            "Every single removal is tried. For example removing 10 gives `rest = [1, 2, 3, 4, 2, 3, 5]` - and `4 > 2` breaks it again.\n\nNo length-1 removal works.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 3: "out" },
              caption: "remove index 3",
            },
            { kind: "array", label: "rest", values: [1, 2, 3, 4, 2, 3, 5], states: { 3: "compare", 4: "active" } },
            { kind: "vars", items: [{ name: "length", value: "1" }, { name: "ok", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "length = 2: removing [10, 4] still has 3 > 2",
          body:
            "Two elements at a time. Removing `[10, 4]` leaves `[1, 2, 3, 2, 3, 5]` and `3 > 2` breaks it. Removing `[4, 2]` instead leaves `[1, 2, 3, 10, 3, 5]` and `10 > 3` breaks it.\n\nStill nothing.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 3: "out", 4: "out" },
              caption: "remove indices 3..4",
            },
            { kind: "array", label: "rest", values: [1, 2, 3, 2, 3, 5], states: { 3: "compare", 4: "active" } },
            { kind: "vars", items: [{ name: "length", value: "2" }, { name: "ok", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "length = 3: remove [10, 4, 2] → sorted",
          body:
            "Removing indices 3..5 leaves `rest = [1, 2, 3, 3, 5]`. Every adjacent pair is in order (`1 ≤ 2 ≤ 3 ≤ 3 ≤ 5`), so `ok` stays `True`.\n\nReturn 3 - no shorter removal worked.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 3: "out", 4: "out", 5: "out" },
              caption: "remove indices 3..5",
            },
            {
              kind: "array",
              label: "rest",
              values: [1, 2, 3, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "sorted - 1 ≤ 2 ≤ 3 ≤ 3 ≤ 5",
            },
            { kind: "vars", items: [{ name: "ok", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The brute force tries every length and every start, rebuilding and rechecking `rest` each time - O(n³) in the worst case.\n\nIt is honest but wasteful: nearly every check redoes work we already know.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "shortest removal that sorts the rest" }],
        },
      ],
    },
    {
      id: "prefix-suffix-flags",
      name: "Prefix + suffix flags",
      tagline: "Precompute which prefixes and suffixes are sorted, then judge any removal window in O(1).",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "pre[i] = True iff arr[0..i] is non-decreasing",
        "suf[i] = True iff arr[i..n-1] is non-decreasing",
        "if pre[n-1]: return 0",
        "best = n",
        "for l in 0..n-1:",
        "    for r in l..n-1:",
        "        left_ok = l == 0 or pre[l-1]",
        "        right_ok = r == n-1 or suf[r+1]",
        "        join_ok = l == 0 or r == n-1 or arr[l-1] <= arr[r+1]",
        "        if left_ok and right_ok and join_ok:",
        "            best = min(best, r - l + 1)",
        "return best",
      ],
      code: `def find_length(arr):
    n = len(arr)
    pre = [True] * n
    for i in range(1, n):
        pre[i] = pre[i - 1] and arr[i - 1] <= arr[i]
    suf = [True] * n
    for i in range(n - 2, -1, -1):
        suf[i] = suf[i + 1] and arr[i] <= arr[i + 1]
    if pre[n - 1]:
        return 0
    best = n
    for l in range(n):
        for r in range(l, n):
            left_ok = l == 0 or pre[l - 1]
            right_ok = r == n - 1 or suf[r + 1]
            join_ok = l == 0 or r == n - 1 or arr[l - 1] <= arr[r + 1]
            if left_ok and right_ok and join_ok:
                best = min(best, r - l + 1)
    return best`,
      steps: [
        {
          title: "pre[i]: is arr[0..i] sorted?",
          body:
            "One left-to-right pass answers it for every `i`: `pre[i] = pre[i-1] and arr[i-1] <= arr[i]`.\n\nHere `pre = [T, T, T, T, F, F, F, F]` - the first break is `10 > 4` at index 4, and nothing after it can be sorted either.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 10, 4, 2, 3, 5] },
            {
              kind: "array",
              label: "pre",
              values: ["T", "T", "T", "T", "F", "F", "F", "F"],
              states: { 4: "compare" },
              caption: "pre[i] = arr[0..i] is non-decreasing",
            },
            { kind: "calc", left: "10", op: ">", right: "4", result: "True", verdictText: "pre[4] = False" },
          ],
        },
        {
          title: "suf[i]: is arr[i..n-1] sorted?",
          body:
            "Mirror pass from the right: `suf[i] = suf[i+1] and arr[i] <= arr[i+1]`.\n\n`suf = [F, F, F, F, F, T, T, T]` - the sorted tail starts at index 5.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 10, 4, 2, 3, 5] },
            {
              kind: "array",
              label: "suf",
              values: ["F", "F", "F", "F", "F", "T", "T", "T"],
              states: { 4: "compare" },
              caption: "suf[i] = arr[i..n-1] is non-decreasing",
            },
            { kind: "calc", left: "4", op: ">", right: "2", result: "True", verdictText: "suf[4] = False" },
          ],
        },
        {
          title: "pre[7] = F → not already sorted",
          body:
            "If the whole array were sorted the answer would be 0 - remove nothing. It is not, so start with `best = n = 8` (remove everything).\n\nNow every window `arr[l..r]` is a candidate: remove it, and the survivors are `arr[0..l-1] + arr[r+1..]`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "array", label: "arr", values: [1, 2, 3, 10, 4, 2, 3, 5] },
            { kind: "vars", items: [{ name: "best", value: "8" }, { name: "windows to try", value: "36" }] },
          ],
        },
        {
          title: "Window [3..5]: 3 ≤ 3 joins the sides",
          body:
            "Take `l = 3, r = 5` - exactly the dip. `left_ok = pre[2] = T` (the prefix is sorted), `right_ok = suf[6] = T` (the tail is sorted).\n\nThe only remaining question is the join: `arr[l-1] = arr[2] = 3` and `arr[r+1] = arr[6] = 3`, and `3 ≤ 3` holds.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out", 6: "found", 7: "found" },
              caption: "kept: indices 0..2 and 6..7",
            },
            {
              kind: "vars",
              items: [
                { name: "left_ok = pre[2]", value: "True" },
                { name: "right_ok = suf[6]", value: "True" },
              ],
            },
            { kind: "calc", left: "3", op: "<=", right: "3", result: "True", verdict: "match", verdictText: "join is sorted" },
          ],
        },
        {
          title: "best = 3",
          body: "All three conditions hold, so this window works: `best = min(8, 5 - 3 + 1) = 3`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 3: "out", 4: "out", 5: "out" },
            },
            { kind: "calc", left: "5 − 3 + 1", op: "=", right: "window size", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Shorter windows fail the join",
          body:
            "Try to beat it. `[3..4]` joins `arr[2] = 3` with `arr[5] = 2` → `3 ≤ 2` fails. `[4..5]` joins `arr[3] = 10` with `arr[6] = 3` → fails.\n\nNo length-2 window passes, so `best` stays 3.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "3", op: "<=", right: "2", result: "False", verdictText: "window [3..4] rejected" },
            { kind: "calc", left: "10", op: "<=", right: "3", result: "False", verdictText: "window [4..5] rejected" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every window was judged in O(1) using the flags, for O(n²) overall.\n\nCan we do better than trying every window?",
          pseudoLine: 12,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers from both ends",
      tagline: "Keep a sorted prefix and a sorted suffix, slide them together, and track the smallest gap.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "j = n - 1",
        "while j > 0 and arr[j-1] <= arr[j]:",
        "    j -= 1",
        "if j == 0: return 0",
        "best = j; i = 0",
        "while i < j:",
        "    while j < n and arr[i] > arr[j]:",
        "        j += 1",
        "    best = min(best, j - i - 1)",
        "    if arr[i] <= arr[i+1]: i += 1",
        "    else: break",
        "return best",
      ],
      code: `def find_length(arr):
    n = len(arr)
    j = n - 1
    while j > 0 and arr[j - 1] <= arr[j]:
        j -= 1
    if j == 0:
        return 0
    best = j
    i = 0
    while i < j:
        while j < n and arr[i] > arr[j]:
            j += 1
        best = min(best, j - i - 1)
        if i + 1 < n and arr[i] <= arr[i + 1]:
            i += 1
        else:
            break
    return best`,
      steps: [
        {
          title: "Grow the sorted suffix from the right",
          body:
            "Start `j = n - 1`. While `arr[j-1] <= arr[j]`, extend the sorted suffix left with `j -= 1`.\n\n`3 ≤ 5`, `2 ≤ 3`, then `4 ≤ 2` fails → the sorted suffix is `[2, 3, 5]`, starting at `j = 5`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 5: "found", 6: "found", 7: "found" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
              caption: "the sorted suffix arr[5..7]",
            },
            { kind: "calc", left: "4", op: "<=", right: "2", result: "False", verdictText: "suffix stops before 4" },
          ],
        },
        {
          title: "best = 5, i = 0",
          body:
            "Removing everything before the suffix (`arr[0..4]`) already sorts what remains, so `best = j = 5`. Now try to also keep a sorted prefix: `i = 0`.\n\nThe kept array will be `arr[0..i] + arr[j..]`, which is sorted exactly when `arr[i] <= arr[j]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 0: "active", 5: "found", 6: "found", 7: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "i = 0: 1 ≤ 2 → best = 4",
          body:
            "`arr[0] = 1` and `arr[5] = 2`: `1 > 2` is false, so `j` does not move. The removal `arr[1..4]` has length `j - i - 1 = 4`, so `best = 4`.\n\nThe prefix check `arr[0] <= arr[1]` holds, so `i` advances.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 0: "active", 5: "compare", 6: "found", 7: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "j - i - 1", left: "5 − 0 − 1", op: "=", right: "length", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "i = 1: 2 ≤ 2 → best = 3",
          body:
            "`arr[1] = 2` vs `arr[5] = 2`: not greater, so no move. Removal length `5 - 1 - 1 = 3` → `best = 3`.\n\n`2 ≤ 3`, so the prefix is still sorted and `i` advances.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 0: "found", 1: "active", 5: "compare", 6: "found", 7: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "j - i - 1", left: "5 − 1 − 1", op: "=", right: "length", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 2: 3 > 2 → slide j to 6",
          body:
            "Now `arr[2] = 3` is greater than `arr[5] = 2`, so the join would break: advance `j` until `arr[j] >= 3`. `arr[6] = 3` works → `j = 6`.\n\nRemoval length `6 - 2 - 1 = 3`, so `best` stays 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 0: "found", 1: "found", 2: "active", 5: "out", 6: "compare", 7: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdictText: "advance j" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 3: 10 > 3 → j slides to 8",
          body:
            "`arr[3] = 10` beats `arr[6] = 3` and `arr[7] = 5`, so `j` runs to 8 - past the end.\n\nRemoval length `8 - 3 - 1 = 4`, worse than 3, so `best` stays.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "out", 5: "out", 6: "out", 7: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "10", op: ">", right: "5", result: "True", verdictText: "j = 8, past the end" },
            { kind: "vars", items: [{ name: "j", value: "8" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "10 ≤ 4 fails → stop",
          body:
            "The outer loop may only continue while the prefix stays sorted: `arr[3] = 10 <= arr[4] = 4` is false, so we `break`.\n\nNo larger `i` can help - keeping 10 before 4 could never be sorted.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 3: "compare", 4: "active" },
            },
            { kind: "calc", left: "10", op: "<=", right: "4", result: "False", verdictText: "break" },
          ],
        },
        {
          title: "Return 3",
          body:
            "The two pointers touch each element at most once: O(n) time, O(1) space. The shortest removal is `arr[3..5] = [10, 4, 2]`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 10, 4, 2, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out", 6: "found", 7: "found" },
              caption: "keep [1, 2, 3] + [3, 5], remove [10, 4, 2]",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
