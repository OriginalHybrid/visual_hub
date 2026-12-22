import type { Lesson } from "../../lib/types";

export const makeArrayStrictlyIncreasing: Lesson = {
  question: 1187,
  statement:
    "You are given two integer arrays `arr1` and `arr2`. In one operation you may replace any element of `arr1` with any element of `arr2`. Return the minimum number of operations needed to make `arr1` strictly increasing, or `-1` if it is impossible.",
  example: {
    input: "arr1 = [1,5,3,6,7], arr2 = [1,3,2,4]",
    output: "1",
    explanation: "Replace 5 with 2 → [1,2,3,6,7], which is strictly increasing.",
  },
  tags: ["Array", "Binary Search", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "try-everything",
      name: "Try everything",
      tagline: "At each position either keep the element or replace it with every value of arr2, and recurse.",
      time: "O(mⁿ)",
      space: "O(n)",
      pseudocode: [
        "def dfs(i, prev):",
        "    if i == n: return 0",
        "    best = inf",
        "    if arr1[i] > prev:                 # keep it",
        "        best = dfs(i+1, arr1[i])",
        "    for x in arr2:                    # or replace it",
        "        if x > prev:",
        "            best = min(best, 1 + dfs(i+1, x))",
        "    return best",
        "answer = dfs(0, -1)",
        "return -1 if answer == inf else answer",
      ],
      code: `def make_array_increasing(arr1, arr2):
    def dfs(i, prev):
        if i == len(arr1):
            return 0
        best = float("inf")
        if arr1[i] > prev:                   # keep arr1[i]
            best = dfs(i + 1, arr1[i])
        for x in arr2:                      # or replace it with x
            if x > prev:
                best = min(best, 1 + dfs(i + 1, x))
        return best

    ans = dfs(0, -1)
    return -1 if ans == float("inf") else ans`,
      steps: [
        {
          title: "dfs(0, −1): 1 > −1 → keep",
          body:
            "The recursion fixes arr1 left to right, remembering the last value placed as `prev`. At `i = 0` nothing is placed yet, so `prev = −1` - a sentinel smaller than every element.\n\n`1 > −1` is true, so keeping 1 is legal: follow `dfs(1, 1)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "arr2 (unsorted on purpose)", values: [1, 3, 2, 4] },
            { kind: "calc", left: "1", op: ">", right: "−1", result: "True", verdict: "match", verdictText: "keep is allowed" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, −1)", args: "prev = −1", state: "active" }] },
          ],
        },
        {
          title: "dfs(1, 1): 5 > 1 → keep",
          body:
            "Inside `dfs(1, 1)` the next element is 5 and `prev = 1`. Again the keep branch is legal: `5 > 1`, so we dive into `dfs(2, 5)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "5", op: ">", right: "1", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "prev = 1", state: "active" },
                { name: "dfs(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 5): 3 < 5, keep blocked",
          body:
            "Now `prev = 5` but `arr1[2] = 3`. Equal or smaller values are not allowed in a strictly increasing array, so the keep branch is skipped - the only hope is a replacement.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: ">", right: "5", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 5)", args: "prev = 5", state: "active" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "No x > 5 → dead end",
          body:
            "The loop scans arr2 = [1, 3, 2, 4] in order. Even its largest value, 4, is not greater than 5, so no replacement is valid either.\n\n`dfs(2, 5)` returns ∞ - this whole branch is hopeless.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr2",
              values: [1, 3, 2, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 5)", args: "returns ∞", state: "returning" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in dfs(1, 1): replace 5 with 3",
          body:
            "The keep branch returned ∞, so only replacements remain. `x = 1` fails `x > 1`; `x = 3` passes, so explore `1 + dfs(2, 3)`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 3, 2, 4],
              states: { 0: "out", 1: "active", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: "3", op: ">", right: "1", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 3)", args: "prev = 3 · cost 1", state: "active" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 3): 3 is not > 3",
          body:
            "Keeping 3 after 3 would tie, not increase. The only value of arr2 greater than 3 is 4, so `dfs(3, 4)` is tried with a second operation.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False" },
            { kind: "array", label: "arr2", values: [1, 3, 2, 4], states: { 3: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 4)", args: "prev = 4 · cost 2", state: "active" },
                { name: "dfs(2, 3)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3, 4): 6 > 4 and 7 > 6 → 0",
          body:
            "From here everything fits: `6 > 4` → `dfs(4, 6)`, then `7 > 6` → `dfs(5, 7)`, where `i == len(arr1)` and the base case returns 0.\n\nSo the branch that replaced 5 and 3 costs 2 operations and succeeds.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, 7)", args: "i == n → 0", state: "returning" },
                { name: "dfs(4, 6)", args: "returns 0", state: "returning" },
                { name: "dfs(3, 4)", args: "returns 0", state: "returning" },
                { name: "dfs(2, 3)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Try 2 instead of 3 → cheaper",
          body:
            "The loop at `dfs(1, 1)` continues: `x = 2` also passes `x > 1`. Inside `dfs(2, 2)` we get `3 > 2` → keep, then 6 and 7 are already increasing.\n\nThis branch costs only 1 operation - the best so far.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 3, 2, 4],
              states: { 1: "visited", 2: "active", 3: "muted" },
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "prev = 2 · cost 1", state: "active" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 1) = min(∞, 2, 1, ∞) = 1",
          body:
            "Collect the four branches: keep → ∞, replace with 3 → 1 + 1 = 2, replace with 2 → 1 + 0 = 1, replace with 4 → ∞. The minimum is 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "keep", value: "∞", state: "muted" },
                { name: "x = 3", value: "1 + 1 = 2" },
                { name: "x = 2", value: "1 + 0 = 1", state: "found" },
                { name: "x = 4", value: "∞", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "returns 1", state: "returning" },
                { name: "dfs(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "At the root, keeping 1 leads to `dfs(1, 1) = 1`; replacing 1 with 1 costs `1 + 1 = 2`, and every other replacement hits a dead end. `min(1, 2, …) = 1`.\n\nOne replacement is enough - but this search re-explored the same states over and over.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "replace 5 with 2" }],
        },
      ],
    },
    {
      id: "memoized-dp",
      name: "Memoized DP",
      tagline: "Same recursion, but remember each (i, prev) and only ever replace with the smallest usable arr2 value.",
      time: "O(n·(n+m)·log m)",
      space: "O(n·(n+m))",
      pseudocode: [
        "arr2 = sorted(set(arr2))",
        "def dp(i, prev):",
        "    if i == n: return 0",
        "    best = inf",
        "    if arr1[i] > prev:                       # keep",
        "        best = dp(i+1, arr1[i])",
        "    j = first index in arr2 with arr2[j] > prev",
        "    if j < len(arr2):                        # replace with the smallest",
        "        best = min(best, 1 + dp(i+1, arr2[j]))",
        "    return best",
        "answer = dp(0, -1)",
        "return -1 if answer == inf else answer",
      ],
      code: `from bisect import bisect_right
from functools import cache

def make_array_increasing(arr1, arr2):
    arr2 = sorted(set(arr2))

    @cache
    def dp(i, prev):
        if i == len(arr1):
            return 0
        best = float("inf")
        if arr1[i] > prev:                    # keep
            best = dp(i + 1, arr1[i])
        j = bisect_right(arr2, prev)          # smallest usable value
        if j < len(arr2):
            best = min(best, 1 + dp(i + 1, arr2[j]))
        return best

    ans = dp(0, -1)
    return -1 if ans == float("inf") else ans`,
      steps: [
        {
          title: "arr2 = [1, 2, 3, 4]",
          body:
            "Duplicates in arr2 are useless and sorted order lets `bisect_right` jump straight to the smallest usable value. After sorting and deduping, arr2 = [1, 2, 3, 4].\n\n`dp(i, prev)` returns the minimum operations for the suffix starting at `i` given the last placed value `prev`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "arr2 (sorted, deduped)", values: [1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "dp(0, −1): 1 > −1 → keep",
          body:
            "At the root `prev = −1`. `1 > −1` is true, so the keep branch is explored first: `dp(1, 1)`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: ">", right: "−1", result: "True" },
            { kind: "frames", label: "call stack", frames: [{ name: "dp(0, −1)", args: "prev = −1", state: "active" }] },
          ],
        },
        {
          title: "dp(1, 1): 5 > 1 → dp(2, 5)",
          body: "5 still fits after 1, so follow the keep branch again.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "5", op: ">", right: "1", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(1, 1)", args: "prev = 1", state: "active" },
                { name: "dp(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dp(2, 5): 3 < 5 and bisect = 4 → ∞",
          body:
            "`3 > 5` is false, so keep is out. Compute `bisect_right([1,2,3,4], 5) = 4` - an index past the end, meaning no arr2 value is greater than 5. Both branches fail: `dp(2, 5) = ∞`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: ">", right: "5", result: "False" },
            { kind: "array", label: "arr2", values: [1, 2, 3, 4], states: { 0: "out", 1: "out", 2: "out", 3: "out" } },
            { kind: "vars", items: [{ name: "j", value: "bisect_right(arr2, 5) = 4" }, { name: "dp(2, 5)", value: "∞", state: "muted" }] },
          ],
        },
        {
          title: "Back in dp(1, 1): bisect → 2",
          body:
            "The keep branch returned ∞. For the replacement branch compute `bisect_right([1,2,3,4], 1) = 1`: index 0 holds 1, which is not greater than 1, so the first usable value is arr2[1] = 2.\n\nExplore `1 + dp(2, 2)`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "arr2", values: [1, 2, 3, 4], states: { 0: "out", 1: "active" } },
            { kind: "vars", items: [{ name: "j", value: "1" }, { name: "arr2[j]", value: "2", state: "found" }] },
          ],
        },
        {
          title: "dp(2, 2): 3 > 2 → dp(3, 3)",
          body: "With prev = 2 the element 3 can be kept - the array already increases here.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(2, 2)", args: "prev = 2", state: "active" },
                { name: "dp(1, 1)", args: "waiting", state: "waiting" },
                { name: "dp(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dp(3, 3): 6 > 3 → dp(4, 6) → 0",
          body:
            "6 fits after 3, and then 7 fits after 6. At `i = 4` the base case `i == len(arr1)` returns 0 - the suffix needs no more operations.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 3: "active", 4: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(4, 6)", args: "prev = 6", state: "active" },
                { name: "dp(3, 3)", args: "waiting", state: "waiting" },
                { name: "dp(2, 2)", args: "waiting", state: "waiting" },
                { name: "dp(1, 1)", args: "waiting", state: "waiting" },
                { name: "dp(0, −1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind dp(3, 3) = min(0, 1) = 0",
          body:
            "Keep gave 0. Replacement: `bisect_right(arr2, 3) = 3` → arr2[3] = 4, so `1 + dp(4, 4) = 1 + 0 = 1`. `min(0, 1) = 0` - no operation is ever needed after 3.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "keep", value: "dp(4, 6) = 0", state: "found" },
                { name: "replace", value: "1 + dp(4, 4) = 1" },
                { name: "dp(3, 3)", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind dp(2, 2) = min(0, 1) = 0",
          body:
            "Keep gave `dp(3, 3) = 0`. Replacement: `bisect_right(arr2, 2) = 2` → arr2[2] = 3, so `1 + dp(3, 3) = 1`. The minimum stays 0.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "keep", value: "dp(3, 3) = 0", state: "found" },
                { name: "replace", value: "1 + dp(3, 3) = 1" },
                { name: "dp(2, 2)", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind dp(1, 1) = min(∞, 1) = 1",
          body:
            "Keep was ∞ (nothing after 5 worked). Replacement with 2 costs `1 + dp(2, 2) = 1 + 0 = 1`. So `dp(1, 1) = 1`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "keep", value: "dp(2, 5) = ∞", state: "muted" },
                { name: "replace", value: "1 + dp(2, 2) = 1", state: "found" },
                { name: "dp(1, 1)", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root dp(0, −1) = min(1, 2) = 1",
          body:
            "Keep 1 → `dp(1, 1) = 1`. Replace 1 with arr2[0] = 1 → `1 + dp(1, 1) = 2`. `min(1, 2) = 1`.\n\nThanks to `@cache` each state is computed once - the repeated subtrees of the brute force are gone.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "keep", value: "dp(1, 1) = 1", state: "found" },
                { name: "replace", value: "1 + dp(1, 1) = 2" },
                { name: "answer", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "replace 5 with 2" },
          ],
        },
      ],
    },
    {
      id: "dp-cost-binary-search",
      name: "DP by cost + binary search",
      tagline: "Track, for each operation count, the smallest value arr1 could end with - then push it forward with bisect.",
      time: "O(n² log m)",
      space: "O(n)",
      pseudocode: [
        "arr2 = sorted(set(arr2))",
        "dp = {0: -1}                  # cost -> smallest ending value",
        "for a in arr1:",
        "    nxt = {}",
        "    for cost, last in dp:",
        "        if last < a:                        # keep a",
        "            nxt[cost] = min(nxt[cost], a)",
        "        j = bisect_right(arr2, last)",
        "        if j < len(arr2):                   # replace a",
        "            nxt[cost+1] = min(nxt[cost+1], arr2[j])",
        "    dp = nxt",
        "    if dp is empty: return -1",
        "return min(dp)",
      ],
      code: `from bisect import bisect_right

def make_array_increasing(arr1, arr2):
    arr2 = sorted(set(arr2))
    dp = {0: -1}                       # cost -> smallest ending value
    for a in arr1:
        nxt = {}
        for cost, last in dp.items():
            if last < a:                             # keep a
                nxt[cost] = min(nxt.get(cost, float("inf")), a)
            j = bisect_right(arr2, last)
            if j < len(arr2):                        # replace a
                nxt[cost+1] = min(nxt.get(cost+1, float("inf")), arr2[j])
        dp = nxt
        if not dp:
            return -1
    return min(dp)`,
      steps: [
        {
          title: "dp = {0: −1}",
          body:
            "The dictionary maps **operations spent** to the **smallest last value** reachable with that cost. A smaller last value is always at least as good for the future, so one entry per cost is enough.\n\nBefore any element: cost 0, last value −1 (sentinel).",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "arr2 (sorted, deduped)", values: [1, 2, 3, 4] },
            { kind: "hash", label: "dp", entries: [{ key: "0", value: "−1" }] },
          ],
        },
        {
          title: "a = 1: −1 < 1 → keep",
          body:
            "For the entry (cost 0, last −1) first compute `last < a`: `−1 < 1` is true, so keeping 1 is allowed and writes `nxt[0] = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "last < a", left: "−1", op: "<", right: "1", result: "True" },
            { kind: "hash", label: "dp", entries: [{ key: "0", value: "−1" }] },
            { kind: "hash", label: "nxt", entries: [{ key: "0", value: "1", state: "new" }] },
          ],
        },
        {
          title: "a = 1: bisect → replace with 1",
          body:
            "Then compute `j = bisect_right([1,2,3,4], −1) = 0`: the smallest value greater than −1 is arr2[0] = 1. Replacing 1 with 1 writes `nxt[1] = 1`.\n\nAfter a = 1: dp = {0: 1, 1: 1}.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr2",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "j", value: "bisect_right(arr2, −1) = 0" }, { name: "arr2[j]", value: "1", state: "found" }] },
            {
              kind: "hash",
              label: "dp after a = 1",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "a = 5, cost 0: keep → 5",
          body:
            "`last = 1 < 5` → keep: `nxt[0] = 5`. The cost-0 run now ends at 5.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "last < a", left: "1", op: "<", right: "5", result: "True" },
            { kind: "hash", label: "dp", entries: [{ key: "0", value: "1" }, { key: "1", value: "1" }] },
            { kind: "hash", label: "nxt", entries: [{ key: "0", value: "5", state: "new" }] },
          ],
        },
        {
          title: "a = 5, cost 0: bisect → 2",
          body:
            "`bisect_right([1,2,3,4], 1) = 1` → arr2[1] = 2. Replacing 5 with 2 costs one operation: `nxt[1] = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "arr2", values: [1, 2, 3, 4], states: { 0: "out", 1: "active" } },
            { kind: "vars", items: [{ name: "j", value: "bisect_right(arr2, 1) = 1" }, { name: "arr2[j]", value: "2", state: "found" }] },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "0", value: "5" },
                { key: "1", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "a = 5, cost 1: replace → 2",
          body:
            "The next entry (cost 1, last 1) is processed too. Keeping 5 would try `nxt[1] = min(2, 5) = 2` - no change - while the replacement computes `bisect_right(arr2, 1) = 1` → arr2[1] = 2 and writes `nxt[2] = 2`.\n\nAfter a = 5: dp = {0: 5, 1: 2, 2: 2}. Paying one operation to end at 2 dominates ending at 5, so the cost-0 entry is already doomed.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [{ name: "nxt[1]", value: "min(2, 5) = 2" }, { name: "j", value: "bisect_right(arr2, 1) = 1" }],
            },
            {
              kind: "hash",
              label: "dp after a = 5",
              entries: [
                { key: "0", value: "5" },
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "a = 3, cost 0: this branch dies",
          body:
            "`last = 5`, and `5 < 3` is false - no keep. For the replacement, `bisect_right([1,2,3,4], 5) = 4` is past the end - no value greater than 5 exists. The cost-0 entry disappears.\n\nThis is the key pruning: a state ending too high with too little budget is simply dropped.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "5", op: "<", right: "3", result: "False" },
            { kind: "array", label: "arr2", values: [1, 2, 3, 4], states: { 0: "out", 1: "out", 2: "out", 3: "out" } },
            { kind: "hash", label: "dp", entries: [{ key: "0", value: "5", state: "muted" }, { key: "1", value: "2" }, { key: "2", value: "2" }] },
          ],
        },
        {
          title: "a = 3, cost 1: keep → 3",
          body:
            "Next entry (cost 1, last 2): `2 < 3` is true, so `nxt[1] = 3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "last < a", left: "2", op: "<", right: "3", result: "True" },
            { kind: "hash", label: "dp", entries: [{ key: "1", value: "2" }, { key: "2", value: "2" }] },
            { kind: "hash", label: "nxt", entries: [{ key: "1", value: "3", state: "new" }] },
          ],
        },
        {
          title: "a = 3: replacement → 3 at cost 2",
          body:
            "`bisect_right(arr2, 2) = 2` → arr2[2] = 3, so `nxt[2] = 3`. The cost-2 entry (last also 2) does the same: keep or replace both give 3, writing `nxt[2] = 3` and `nxt[3] = 3`.\n\nAfter a = 3: dp = {1: 3, 2: 3, 3: 3}.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "arr2", values: [1, 2, 3, 4], states: { 2: "active" } },
            { kind: "vars", items: [{ name: "j", value: "bisect_right(arr2, 2) = 2" }, { name: "arr2[j]", value: "3", state: "found" }] },
            {
              kind: "hash",
              label: "dp after a = 3",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "3", state: "new" },
                { key: "3", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "a = 6, cost 1: keep 6, replace 4",
          body:
            "For (cost 1, last 3): `3 < 6` → `nxt[1] = 6`. And `bisect_right(arr2, 3) = 3` → arr2[3] = 4 → `nxt[2] = 4`.\n\nThe other entries repeat this with last = 3, so after a = 6: dp = {1: 6, 2: 4, 3: 4, 4: 4}. Notice how paying one more operation keeps lowering the ending value.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 5, 3, 6, 7],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "array", label: "arr2", values: [1, 2, 3, 4], states: { 3: "active" } },
            {
              kind: "hash",
              label: "dp after a = 6",
              entries: [
                { key: "1", value: "6" },
                { key: "2", value: "4", state: "new" },
                { key: "3", value: "4", state: "new" },
                { key: "4", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "a = 7: every state just keeps",
          body:
            "For every entry `last ≤ 6 < 7`, so keep writes 7 and `bisect_right(arr2, last) = 4` offers no replacements. dp = {1: 7, 2: 7, 3: 7, 4: 7}.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "last < a", left: "6", op: "<", right: "7", result: "True" },
            {
              kind: "hash",
              label: "dp after a = 7",
              entries: [
                { key: "1", value: "7", state: "found" },
                { key: "2", value: "7" },
                { key: "3", value: "7" },
                { key: "4", value: "7" },
              ],
            },
          ],
        },
        {
          title: "min(dp) = 1",
          body:
            "Every entry ends at a valid strictly increasing array; the cheapest one used 1 operation. `min(dp) = 1`.\n\nEach element keeps at most n + 1 cost entries, and each lookup is a binary search - O(n² log m) time, O(n) space.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "final dp",
              entries: [
                { key: "1", value: "7", state: "found" },
                { key: "2", value: "7" },
                { key: "3", value: "7" },
                { key: "4", value: "7" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "minimum cost = min(dp)" },
          ],
        },
      ],
    },
  ],
};
