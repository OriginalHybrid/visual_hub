import type { Lesson } from "../../lib/types";

export const maximumSumOf3NonOverlappingSubarrays: Lesson = {
  question: 689,
  statement:
    "Given an integer array `nums` and an integer `k`, find three non-overlapping subarrays of length `k` with the maximum total sum and return the starting index of each. Non-overlapping subarrays occupy disjoint positions. If several triples tie, return the lexicographically smallest one.",
  example: {
    input: "nums = [1,2,1,2,6,7,5,1], k = 2",
    output: "[0,3,5]",
    explanation:
      "The windows starting at 0, 3 and 5 sum to (1+2) + (2+6) + (7+5) = 3 + 8 + 12 = 23. [1,3,5] also totals 23, but [0,3,5] is lexicographically smaller.",
  },
  tags: ["Array", "Dynamic Programming", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force triples",
      tagline: "Precompute every window sum, then try every triple of windows that does not overlap.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "window[w] = sum(nums[w .. w+k-1])",
        "best = 0",
        "for i in 0 .. m-1:",
        "    for j in i+k .. m-1:",
        "        for l in j+k .. m-1:",
        "            total = window[i] + window[j] + window[l]",
        "            if total > best:",
        "                best = total",
        "                answer = [i, j, l]",
        "return answer",
      ],
      code: `def max_sum_of_three_subarrays(nums, k):
    n = len(nums)
    window = [sum(nums[i:i + k]) for i in range(n - k + 1)]
    best_sum, best = 0, []
    for i in range(len(window)):
        for j in range(i + k, len(window)):
            for l in range(j + k, len(window)):
                total = window[i] + window[j] + window[l]
                if total > best_sum:
                    best_sum, best = total, [i, j, l]
    return best`,
      steps: [
        {
          title: "First, every window sum",
          body:
            "A length-`k` window starting at `w` covers `nums[w..w+k-1]`. Before comparing any triple, compute every window sum once - with `k = 2` each window is two neighbouring cells.\n\nThere are `n - k + 1 = 7` windows. Every later step just adds three of these numbers, so the sums are never recomputed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 2, 6, 7, 5, 1],
              window: { from: 0, to: 1 },
              caption: "k = 2, so the first window covers indices 0..1",
            },
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "active" },
              caption: "window[w] = nums[w] + nums[w + 1]",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "7 windows" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First triple: 3 + 3 + 13",
          body:
            "The loops start at the smallest legal starts: `i = 0`, `j = i + k = 2`, `l = j + k = 4`. Windows 0, 2 and 4 cover `[0..1]`, `[2..3]` and `[4..5]` - no cell is shared.\n\nCompute the total before touching `best`: `3 + 3 + 13 = 19`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "active", 2: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
                { name: "l", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3 + 3", op: "+", right: "13", result: "19" },
          ],
        },
        {
          title: "19 > 0 → new best",
          body:
            "`19` beats the current `best = 0`, so both variables are replaced: `best = 19` and `answer = [0, 2, 4]`.\n\nThe three cells turn green to mark the triple currently winning.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "19", state: "found" },
                { name: "answer", value: "[0, 2, 4]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Next triple: 3 + 8 + 12",
          body:
            "`l` has no further windows, so `j` advances to 3 and `l` restarts at `j + k = 5`, with `i` still 0. The windows are `[0..1]`, `[3..4]`, `[5..6]` - still disjoint.\n\nCompute: `3 + 8 + 12 = 23`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "active", 3: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
                { name: "l", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3 + 8", op: "+", right: "12", result: "23" },
          ],
        },
        {
          title: "23 > 19 → best becomes 23",
          body:
            "The new total is larger, so both values are overwritten: `best = 23` and `answer = [0, 3, 5]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "found", 3: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "23", state: "found" },
                { name: "answer", value: "[0, 3, 5]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Try i = 1: 3 + 8 + 12",
          body:
            "Now the outer loop moves to `i = 1`, and the inner loops find `j = 3`, `l = 5`. Windows 1, 3 and 5 cover `[1..2]`, `[3..4]`, `[5..6]`.\n\nCompute: `3 + 8 + 12 = 23` - the same total as the current best.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 1: "active", 3: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
                { name: "l", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3 + 8", op: "+", right: "12", result: "23" },
          ],
        },
        {
          title: "Tie: 23 is not > 23",
          body:
            "The check is a strict `>`, so an equal total changes nothing: `answer` stays `[0, 3, 5]`.\n\nThat rule is exactly what guarantees the lexicographically smallest result - the first triple to reach a total keeps it, and triples are tried in lexicographic order.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "23" },
                { name: "new total", value: "23", state: "muted" },
                { name: "answer", value: "[0, 3, 5]" },
              ],
            },
          ],
        },
        {
          title: "Return [0, 3, 5]",
          body:
            "Every triple of non-overlapping windows has been tried and no total beat 23.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "[0, 3, 5]", sub: "3 + 8 + 12 = 23" },
          ],
        },
      ],
    },
    {
      id: "scan-around-middle",
      name: "Best left and right by scanning",
      tagline: "Fix the middle window, then scan the left and right ranges for their best window.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "window[w] = sum(nums[w .. w+k-1])",
        "for each middle j from k to m-k-1:",
        "    left = argmax(window[0 .. j-k])",
        "    right = argmax(window[j+k .. m-1])",
        "    total = window[left] + window[j] + window[right]",
        "    if total > best:",
        "        best = total",
        "        answer = [left, j, right]",
        "return answer",
      ],
      code: `def max_sum_of_three_subarrays(nums, k):
    n = len(nums)
    window = [sum(nums[i:i + k]) for i in range(n - k + 1)]
    m = len(window)
    best_sum, best = 0, []
    for j in range(k, m - k):
        left = max(range(j - k + 1), key=lambda i: window[i])
        right = max(range(j + k, m), key=lambda i: window[i])
        total = window[left] + window[j] + window[right]
        if total > best_sum:
            best_sum, best = total, [left, j, right]
    return best`,
      steps: [
        {
          title: "Same window sums, new plan",
          body:
            "Instead of fixing all three windows at once, fix only the **middle** window `j`. Then the left window must end before `j` (start `<= j - k`) and the right one must start after `j` (start `>= j + k`).\n\nIf we can find the best left and right window for each `j`, the best triple is just the best `j`. The window sums are the same seven numbers as before.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              caption: "window[w] = sum of the k cells starting at w",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "m", value: "7 windows" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 2: best left window",
          body:
            "For `j = 2` the left window may start anywhere in `0..j-k = 0..0` - only index 0. So `left = 0` with sum 3.\n\n`max` returns the **first** index that reaches the maximum, which keeps the answer lexicographically small.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left range", value: "0..0" },
                { name: "left", value: "0 (sum 3)" },
              ],
            },
          ],
        },
        {
          title: "j = 2: best right window",
          body:
            "The right window may start in `j+k = 4 .. 6`. Compare the three sums: 13 at 4, 12 at 5, 6 at 6 - the largest is 13, at index 4.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 2: "active", 4: "found", 5: "muted", 6: "muted" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "right range", value: "4..6" },
                { name: "right", value: "4 (sum 13)" },
              ],
            },
          ],
        },
        {
          title: "j = 2 total: 3 + 3 + 13",
          body:
            "Add the three chosen windows: left 0, middle 2, right 4.\n\n`3 + 3 + 13 = 19`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "found", 2: "found", 4: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "j", index: 2 },
                { name: "right", index: 4 },
              ],
            },
            { kind: "calc", left: "3 + 3", op: "+", right: "13", result: "19" },
          ],
        },
        {
          title: "19 > 0 → best = 19",
          body: "The first middle produces a total, so it becomes the best triple so far: `answer = [0, 2, 4]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "19", state: "found" },
                { name: "answer", value: "[0, 2, 4]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 3: scan left 0..1",
          body:
            "Now `j = 3`, so the left range grows to `0..1`. Both windows sum to 3 - a tie - and `max` keeps the earlier index. `left` stays 0.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "found", 1: "compare", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "window[0]", value: "3" },
                { name: "window[1]", value: "3" },
                { name: "left", value: "0 (tie keeps first)" },
              ],
            },
          ],
        },
        {
          title: "j = 3: scan right 5..6",
          body: "The right range shrinks to `5..6`: sums 12 and 6. `right = 5` with sum 12.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 3: "active", 5: "found", 6: "muted" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "right range", value: "5..6" },
                { name: "right", value: "5 (sum 12)" },
              ],
            },
          ],
        },
        {
          title: "j = 3 total: 3 + 8 + 12",
          body: "Left 0, middle 3, right 5 - all disjoint.\n\n`3 + 8 + 12 = 23`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "found", 3: "found", 5: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "j", index: 3 },
                { name: "right", index: 5 },
              ],
            },
            { kind: "calc", left: "3 + 8", op: "+", right: "12", result: "23" },
          ],
        },
        {
          title: "23 > 19 → best = 23",
          body: "Bigger than 19, so the answer is replaced: `[0, 3, 5]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "23", state: "found" },
                { name: "answer", value: "[0, 3, 5]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 4 total: 3 + 13 + 6",
          body:
            "Last middle: `left` is still 0 (max of 3, 3, 3) and `right` can only be 6. Compute `3 + 13 + 6 = 22`.\n\n22 does not beat 23, so nothing changes.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "found", 4: "active", 6: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "j", index: 4 },
                { name: "right", index: 6 },
              ],
            },
            {
              kind: "calc",
              left: "3 + 13",
              op: "+",
              right: "6",
              result: "22",
              verdict: "too-small",
              verdictText: "22 < best 23",
            },
          ],
        },
        {
          title: "Return [0, 3, 5]",
          body:
            "All middle positions are done. The scanning per middle made this `O(n²)` - the next approach removes the scans.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "[0, 3, 5]", sub: "best = 23" },
          ],
        },
      ],
    },
    {
      id: "left-right-best",
      name: "Precomputed left/right best",
      tagline: "Store the best left window for every index and the best right window for every index, then test each middle in O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "window = every length-k sum",
        "left[i] = best start in 0..i",
        "right[i] = best start in i..m-1",
        "for each middle mid from k to m-k-1:",
        "    total = window[left[mid-k]] + window[mid] + window[right[mid+k]]",
        "    if total > best:",
        "        best = total",
        "        answer = [left[mid-k], mid, right[mid+k]]",
        "return answer",
      ],
      code: `def max_sum_of_three_subarrays(nums, k):
    n = len(nums)
    window = [sum(nums[:k])]
    for i in range(k, n):
        window.append(window[-1] + nums[i] - nums[i - k])
    m = len(window)
    left = [0] * m
    for i in range(1, m):
        left[i] = i if window[i] > window[left[i - 1]] else left[i - 1]
    right = [m - 1] * m
    for i in range(m - 2, -1, -1):
        right[i] = i if window[i] >= window[right[i + 1]] else right[i + 1]
    best_sum, best = 0, []
    for mid in range(k, m - k):
        total = window[left[mid - k]] + window[mid] + window[right[mid + k]]
        if total > best_sum:
            best_sum, best = total, [left[mid - k], mid, right[mid + k]]
    return best`,
      steps: [
        {
          title: "Slide to get every window sum",
          body:
            "Start with the first window (1 + 2 = 3). Each next window is the previous sum plus the entering cell minus the leaving cell: `+1-1`, `+2-2`, `+6-1`, `+7-2`, `+5-6`, `+1-7`.\n\nThat is `O(n)` instead of re-adding `k` cells each time.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 2, 6, 7, 5, 1],
              window: { from: 6, to: 7 },
              caption: "the last update (i = 7) adds nums[7] and drops nums[5] to reach window 6",
            },
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 6: "active" },
              caption: "window[w] = sum of nums[w..w+k-1]",
            },
          ],
        },
        {
          title: "left[i]: best start so far",
          body:
            "Sweep left to right. `left[i]` is either `i` (the window at `i` is strictly better) or `left[i-1]` (inherit). Strict `>` keeps the earliest index on ties.\n\nAt `i = 3`: 8 > 3, so `left[3] = 3`. At `i = 4`: 13 > 8, so `left[4] = 4`. After that 12 and 6 lose to 13.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "muted", 6: "muted" },
            },
            {
              kind: "array",
              label: "left",
              values: [0, 0, 0, 3, 4, 4, 4],
              states: { 3: "active", 4: "active" },
              caption: "left[i] = start of the best window in 0..i",
            },
            {
              kind: "vars",
              items: [
                { name: "window[3]", value: "8 > 3" },
                { name: "window[4]", value: "13 > 8" },
              ],
            },
          ],
        },
        {
          title: "right[i]: best start from i on",
          body:
            "Sweep right to left. At `i = 5`: 12 >= 6, so `right[5] = 5`. At `i = 4`: 13 >= 12, so `right[4] = 4`. At `i = 3`: 8 >= 13 fails, so inherit `right[3] = 4`.\n\nHere `>=` is deliberate: on a tie the earlier index wins, which keeps the answer lexicographically smallest.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 3: "compare", 4: "found", 5: "found", 6: "muted" },
            },
            {
              kind: "array",
              label: "right",
              values: [4, 4, 4, 4, 4, 5, 6],
              states: { 3: "active", 4: "active", 5: "active" },
              caption: "right[i] = start of the best window in i..m-1",
            },
          ],
        },
        {
          title: "mid = 2: 3 + 3 + 13",
          body:
            "Now every middle takes one lookup per side: `left[mid-k] = left[0] = 0`, `right[mid+k] = right[4] = 4`.\n\n`3 + 3 + 13 = 19`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "found", 2: "active", 4: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 4 },
              ],
            },
            { kind: "calc", left: "3 + 3", op: "+", right: "13", result: "19" },
          ],
        },
        {
          title: "19 > 0 → best = [0, 2, 4]",
          body: "The first candidate becomes the best.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "19", state: "found" },
                { name: "answer", value: "[0, 2, 4]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = 3: 3 + 8 + 12",
          body:
            "`left[1] = 0` and `right[5] = 5`.\n\n`3 + 8 + 12 = 23`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "found", 3: "active", 5: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 3 },
                { name: "right", index: 5 },
              ],
            },
            { kind: "calc", left: "3 + 8", op: "+", right: "12", result: "23" },
          ],
        },
        {
          title: "23 > 19 → best = [0, 3, 5]",
          body: "A new maximum, so the stored triple is replaced.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "23", state: "found" },
                { name: "answer", value: "[0, 3, 5]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = 4: 3 + 13 + 6",
          body:
            "`left[2] = 0` and `right[6] = 6`.\n\n`3 + 13 + 6 = 22` is below 23, so the best stays `[0, 3, 5]`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "window",
              values: [3, 3, 3, 8, 13, 12, 6],
              states: { 0: "found", 4: "active", 6: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 4 },
                { name: "right", index: 6 },
              ],
            },
            {
              kind: "calc",
              left: "3 + 13",
              op: "+",
              right: "6",
              result: "22",
              verdict: "too-small",
              verdictText: "22 < best 23",
            },
          ],
        },
        {
          title: "Return [0, 3, 5]",
          body:
            "Each middle was tested in constant time after two linear sweeps - `O(n)` overall.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "[0, 3, 5]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
