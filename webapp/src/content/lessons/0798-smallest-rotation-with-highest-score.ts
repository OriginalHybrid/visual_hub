import type { Lesson } from "../../lib/types";

export const smallestRotationWithHighestScore: Lesson = {
  question: 798,
  statement:
    "You may rotate `nums` by `k` (0 ≤ k < n): the array becomes `[nums[k], ..., nums[n-1], nums[0], ..., nums[k-1]]`. Index `i` is good when the value that lands there is `<= i`, and the score of `k` is the number of good indices. Return the smallest `k` that has the highest score.",
  example: {
    input: "nums = [2, 3, 1, 4, 0]",
    output: "3",
    explanation: "Scores for k = 0..4 are 2, 3, 3, 4, 3 - the maximum 4 first appears at k = 3.",
  },
  tags: ["Array", "Greedy", "Prefix Sum"],
  approaches: [
    {
      id: "brute-rotate",
      name: "Brute force rotations",
      tagline: "Build all n rotations and count the good indices of each one. Literal, correct, slow.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "best_k, best_score = 0, -1",
        "for k in range(n):",
        "    rotated = nums[k:] + nums[:k]",
        "    score = 0",
        "    for i, v in enumerate(rotated):",
        "        if v <= i:",
        "            score += 1",
        "    if score > best_score:",
        "        best_k, best_score = k, score",
        "return best_k",
      ],
      code: `def best_rotation(nums):
    n = len(nums)
    best_k, best_score = 0, -1
    for k in range(n):
        rotated = nums[k:] + nums[:k]
        score = 0
        for i, v in enumerate(rotated):
            if v <= i:
                score += 1
        if score > best_score:
            best_k, best_score = k, score
    return best_k`,
      steps: [
        {
          title: "k = 0: the array as given",
          body:
            "Rotating by `k` means `rotated = nums[k:] + nums[:k]`. For `k = 0` that is the original array `[2, 3, 1, 4, 0]`.\n\nIndex `i` is good when `rotated[i] <= i` - the value must not exceed its position.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "rotated (k = 0)", values: [2, 3, 1, 4, 0], caption: "value above, position i below" },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "k", value: "0" }] },
          ],
        },
        {
          title: "k = 0: count → score 2",
          body:
            "Compare each value with its index: `2 <= 0` no, `3 <= 1` no, `1 <= 2` yes, `4 <= 3` no, `0 <= 4` yes.\n\nTwo good indices (2 and 4) → `score = 2`. Since `2 > -1`, this becomes the best so far: `best_k = 0`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rotated (k = 0)",
              values: [2, 3, 1, 4, 0],
              states: { 0: "out", 1: "out", 2: "found", 3: "out", 4: "found" },
              caption: "found = value <= position · out = value > position",
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "2", state: "active" },
                { name: "vs best", value: "2 > −1 → best_k = 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "k = 1: rotate once → score 3",
          body:
            "`[2, 3, 1, 4, 0]` rotated by 1 is `[3, 1, 4, 0, 2]`. Compare: `3 <= 0` no, `1 <= 1` yes, `4 <= 2` no, `0 <= 3` yes, `2 <= 4` yes → `score = 3`.\n\n`3 > 2`, so `best_k = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rotated (k = 1)",
              values: [3, 1, 4, 0, 2],
              states: { 0: "out", 1: "found", 2: "out", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "3", state: "active" },
                { name: "vs best", value: "3 > 2 → best_k = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "k = 2: score 3, no improvement",
          body:
            "Rotation 2 is `[1, 4, 0, 2, 3]`: `1 <= 0` no, `4 <= 1` no, `0 <= 2` yes, `2 <= 3` yes, `3 <= 4` yes → `score = 3`.\n\n`3 > 3` is false - only a **strictly** better score replaces `best_k`, which keeps the smallest k on ties.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rotated (k = 2)",
              values: [1, 4, 0, 2, 3],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "3", state: "active" },
                { name: "vs best", value: "3 > 3? no → keep best_k = 1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 3: score 4 - new best",
          body:
            "Rotation 3 is `[4, 0, 2, 3, 1]`: `4 <= 0` no, `0 <= 1` yes, `2 <= 2` yes, `3 <= 3` yes, `1 <= 4` yes → `score = 4`.\n\n`4 > 3` → `best_k = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rotated (k = 3)",
              values: [4, 0, 2, 3, 1],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "4", state: "active" },
                { name: "vs best", value: "4 > 3 → best_k = 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "k = 4: last rotation, score 3",
          body:
            "`[0, 2, 3, 1, 4]`: `0 <= 0` yes, `2 <= 1` no, `3 <= 2` no, `1 <= 3` yes, `4 <= 4` yes → `score = 3`.\n\nNo improvement; the loop is over.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rotated (k = 4)",
              values: [0, 2, 3, 1, 4],
              states: { 0: "found", 1: "out", 2: "out", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "3", state: "active" },
                { name: "vs best", value: "3 > 4? no → keep best_k = 3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The five scores were 2, 3, 3, 4, 3 - the maximum is 4 and it first appears at `k = 3`.\n\nEvery k rebuilt and recounted the whole array: O(n²). The next approaches avoid the rescan.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "score per k",
              values: [2, 3, 3, 4, 3],
              states: { 3: "found" },
              pointers: [{ name: "best", index: 3 }],
            },
            { kind: "answer", label: "return", value: "3", sub: "scores 2, 3, 3, 4, 3 · max 4 at k = 3" },
          ],
        },
      ],
    },
    {
      id: "score-delta",
      name: "Incremental score",
      tagline: "Keep one score and update it per rotation: elements shift left, and a histogram says how many lose their point.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "lose = [0] * n",
        "for i, v in enumerate(nums):",
        "    lose[(i - v) % n] += 1",
        "score = count of i with nums[i] <= i",
        "best_k, best_score = 0, score",
        "for k in range(n - 1):",
        "    score += 1 - lose[k]",
        "    if score > best_score:",
        "        best_k, best_score = k + 1, score",
        "return best_k",
      ],
      code: `def best_rotation(nums):
    n = len(nums)
    lose = [0] * n
    for i, v in enumerate(nums):
        lose[(i - v) % n] += 1
    score = sum(1 for i, v in enumerate(nums) if v <= i)
    best_k, best_score = 0, score
    for k in range(n - 1):
        score += 1 - lose[k]
        if score > best_score:
            best_k, best_score = k + 1, score
    return best_k`,
      steps: [
        {
          title: "Start from score(0) = 2",
          body:
            "Instead of recomputing every rotation, start with `k = 0` and update the score as the rotation advances.\n\nAt `k = 0`: indices 2 and 4 are good → `score = 2`, `best = 2`, `best_k = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (k = 0)",
              values: [2, 3, 1, 4, 0],
              states: { 2: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "score", value: "2" }, { name: "best", value: "2" }, { name: "best_k", value: "0" }] },
          ],
        },
        {
          title: "What one shift changes",
          body:
            "Going from k to k+1 shifts every element one position left: something at position `p` moves to `p - 1`. The front element wraps from position 0 to `n - 1`.\n\nAn element sitting exactly on its value (`v == p`) was good only because `v <= p` - after the shift it is bad: one loss. The wrapped element gains a point when `v > 0` (and when it is 0, its counted loss and its missing gain cancel). In every case `delta = 1 - lose[k]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "rotation k", values: [2, 3, 1, 4, 0], states: { 0: "active" }, caption: "front element 2" },
            { kind: "array", label: "rotation k+1", values: [3, 1, 4, 0, 2], states: { 4: "found" }, caption: "same element, wrapped to the end" },
          ],
        },
        {
          title: "Count losses: (i − v) mod 5",
          body:
            "Element `i` with value `v` is at position `(i - k) mod n`. It sits on its value exactly when `k = (i - v) mod n`.\n\nCompute all five keys: `(0−2)%5 = 3`, `(1−3)%5 = 3`, `(2−1)%5 = 1`, `(3−4)%5 = 4`, `(4−0)%5 = 4` → `lose = {3: 2, 1: 1, 4: 2}`. `lose[k]` is how many elements drop at rotation k.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "i → (i − v) % 5",
              entries: [
                { key: "i = 0", value: "(0 − 2) % 5 = 3" },
                { key: "i = 1", value: "(1 − 3) % 5 = 3" },
                { key: "i = 2", value: "(2 − 1) % 5 = 1" },
                { key: "i = 3", value: "(3 − 4) % 5 = 4" },
                { key: "i = 4", value: "(4 − 0) % 5 = 4" },
              ],
            },
            {
              kind: "hash",
              label: "lose",
              entries: [
                { key: "3", value: "2", state: "active" },
                { key: "1", value: "1", state: "active" },
                { key: "4", value: "2", state: "active" },
              ],
            },
            { kind: "array", label: "lose as an array", values: [0, 1, 0, 2, 1] },
          ],
        },
        {
          title: "k = 0: delta = 1 − 0 = 1",
          body:
            "`lose[0] = 0`, so nobody drops and the wrapped `nums[0] = 2` gains a point: `delta = 1`.\n\n`score = 2 + 1 = 3`. Compare: `3 > 2` → `best_k = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "delta = 1 − lose[0]", left: "1", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "score", value: "2 + 1 = 3", state: "active" }, { name: "vs best", value: "3 > 2 → best_k = 1", state: "found" }] },
          ],
        },
        {
          title: "k = 1: delta = 1 − 1 = 0",
          body:
            "`lose[1] = 1`: one element sits on its value at rotation 1. The gain of the wrapped `nums[1] = 3` exactly cancels it.\n\n`score = 3`, not `> best = 3` → `best_k` stays 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "delta = 1 − lose[1]", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "score", value: "3 + 0 = 3", state: "active" }, { name: "vs best", value: "3 > 3? no → keep 1", state: "muted" }] },
          ],
        },
        {
          title: "k = 2: delta = 1 − 0 = 1",
          body: "`lose[2] = 0`, so `score = 3 + 1 = 4` - a new maximum → `best_k = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "delta = 1 − lose[2]", left: "1", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "score", value: "3 + 1 = 4", state: "active" }, { name: "vs best", value: "4 > 3 → best_k = 3", state: "found" }] },
          ],
        },
        {
          title: "k = 3: delta = 1 − 2 = −1",
          body:
            "`lose[3] = 2`: two elements sit on their values. `score = 4 − 1 = 3` - still not below the best, so nothing changes.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "delta = 1 − lose[3]", left: "1", op: "−", right: "2", result: "−1" },
            { kind: "vars", items: [{ name: "score", value: "4 − 1 = 3", state: "active" }, { name: "vs best", value: "3 > 4? no → keep 3", state: "muted" }] },
          ],
        },
        {
          title: "Return best_k = 3",
          body:
            "Every rotation was scored with O(1) work after the initial count - O(n) time in total, with O(n) memory for the histogram.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "score per k",
              values: [2, 3, 3, 4, 3],
              states: { 3: "found" },
              pointers: [{ name: "best", index: 3 }],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "interval-diff",
      name: "Interval difference array",
      tagline: "Each element is bad on one circular range of k. Range-add those ranges, then sweep once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "bad_at = [0] * n",
        "for i, v in enumerate(nums):",
        "    start = (i - v + 1) % n",
        "    bad_at[start] += 1",
        "    bad_at[(start + v) % n] -= 1",
        "bad = count of i with nums[i] > i",
        "best_k, best_bad = 0, bad",
        "for k in range(1, n):",
        "    bad += bad_at[k]",
        "    if bad < best_bad:",
        "        best_bad, best_k = bad, k",
        "return best_k",
      ],
      code: `def best_rotation(nums):
    n = len(nums)
    bad_at = [0] * n
    for i, v in enumerate(nums):
        if v > 0:
            start = (i - v + 1) % n
            bad_at[start] += 1
            bad_at[(start + v) % n] -= 1
    bad = sum(1 for i, v in enumerate(nums) if v > i)
    best_k, best_bad = 0, bad
    for k in range(1, n):
        bad += bad_at[k]
        if bad < best_bad:
            best_bad, best_k = bad, k
    return best_k`,
      steps: [
        {
          title: "When is element 0 bad?",
          body:
            "Element `0` has value `2` and sits at position `(0 - k) mod 5`: k = 0 → 0, 1 → 4, 2 → 3, 3 → 2, 4 → 1. It is **bad** when that position is `< 2`.\n\nThat happens at `k = 0` and `k = 4` - one circular block of length `v = 2` starting at `(i - v + 1) mod n = 4`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "position of nums[0] at rotation k",
              entries: [
                { key: "k = 0", value: "pos 0", state: "found" },
                { key: "k = 1", value: "pos 4" },
                { key: "k = 2", value: "pos 3" },
                { key: "k = 3", value: "pos 2" },
                { key: "k = 4", value: "pos 1", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "k",
              values: [0, 1, 2, 3, 4],
              states: { 0: "out", 4: "out" },
              caption: "out = element 0 is bad (position < 2)",
            },
          ],
        },
        {
          title: "One block = two point updates",
          body:
            "Instead of adding 1 to every k inside the block, record only where it starts and ends: `bad_at[4] += 1`, and `bad_at[(4 + 2) % 5] -= 1` (that is `bad_at[1] -= 1`).\n\nA prefix sum over `bad_at` later turns these two marks into the whole block.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "start", value: "(0 − 2 + 1) % 5 = 4" }, { name: "end", value: "(4 + 2) % 5 = 1" }] },
            {
              kind: "array",
              label: "bad_at",
              values: [0, -1, 0, 0, 1],
              states: { 1: "compare", 4: "found" },
              caption: "+1 opens the block at 4 · −1 closes it at 1 (circularly)",
            },
          ],
        },
        {
          title: "The other four elements",
          body:
            "Repeat for every element with `start = (i - v + 1) % n`.\n\n`i = 1, v = 3` → 4 · `i = 2, v = 1` → 2 · `i = 3, v = 4` → 0 · `i = 4, v = 0` → skipped (never bad). Final `bad_at = [1, -1, 0, -1, 1]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "start per element",
              entries: [
                { key: "i = 0", value: "4" },
                { key: "i = 1", value: "4" },
                { key: "i = 2", value: "2" },
                { key: "i = 3", value: "0" },
                { key: "i = 4", value: "skipped (v = 0)" },
              ],
            },
            { kind: "array", label: "bad_at", values: [1, -1, 0, -1, 1], states: { 0: "found", 1: "compare", 3: "compare", 4: "found" } },
          ],
        },
        {
          title: "Baseline: bad count at k = 0",
          body:
            "At k = 0, element i is bad when `nums[i] > i`: `2 > 0`, `3 > 1`, `4 > 3` → `bad = 3`, so `score = 5 - 3 = 2`.\n\nTrack the **minimum** bad count instead of the maximum score - the same k wins. `bad_at[0]` is never applied: it would describe the step from k = 4 back to 0, and we start at k = 0 directly.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 1, 4, 0],
              states: { 0: "out", 1: "out", 3: "out" },
              caption: "out = bad (value > index)",
            },
            { kind: "vars", items: [{ name: "bad", value: "3", state: "active" }, { name: "best_bad", value: "3" }, { name: "best_k", value: "0" }] },
          ],
        },
        {
          title: "k = 1: bad = 3 + (−1) = 2",
          body:
            "Add `bad_at[1] = -1`: `bad = 2`. Since `2 < 3`, this k is better: `best_k = 1`, `best_bad = 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "bad += bad_at[1]", left: "3", op: "+", right: "−1", result: "2" },
            { kind: "vars", items: [{ name: "2 < 3", value: "yes → best_k = 1", state: "found" }] },
          ],
        },
        {
          title: "k = 2: bad = 2 + 0 = 2",
          body:
            "`bad_at[2] = 0`, so `bad` stays 2. `2 < 2` is false - the tie keeps the **smaller** k, `best_k = 1`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "bad += bad_at[2]", left: "2", op: "+", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "2 < 2", value: "no → keep best_k = 1", state: "muted" }] },
          ],
        },
        {
          title: "k = 3: bad = 2 + (−1) = 1",
          body: "`bad_at[3] = -1` → `bad = 1`, the minimum so far → `best_k = 3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "bad += bad_at[3]", left: "2", op: "+", right: "−1", result: "1" },
            { kind: "vars", items: [{ name: "1 < 2", value: "yes → best_k = 3", state: "found" }] },
          ],
        },
        {
          title: "k = 4: bad = 1 + 1 = 2",
          body: "`bad_at[4] = 1` → `bad = 2`. The sweep is over.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "bad += bad_at[4]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "2 < 1", value: "no → keep best_k = 3", state: "muted" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Bad counts for k = 0..4 were 3, 2, 2, 1, 2, so scores (`5 - bad`) are 2, 3, 3, 4, 3. The maximum 4 first appears at `k = 3`.\n\nEach element caused two O(1) updates and the sweep is O(n) - the whole solution is linear.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "bars",
              label: "score per k",
              values: [2, 3, 3, 4, 3],
              states: { 3: "found" },
              pointers: [{ name: "best", index: 3 }],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
