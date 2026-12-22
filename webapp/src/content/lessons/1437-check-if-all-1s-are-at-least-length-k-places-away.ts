import type { Lesson } from "../../lib/types";

export const kLengthApart: Lesson = {
  question: 1437,
  statement:
    "Given a binary array `nums` and an integer `k`, return `true` if all `1`s are at least `k` places away from each other - that is, every two neighbouring `1`s have at least `k` zeros between them - and `false` otherwise.",
  example: {
    input: "nums = [1,0,0,0,1,0,0,1], k = 2",
    output: "true",
    explanation: "The 1s sit at indices 0, 4 and 7: 3 zeros between 0 and 4, and 2 zeros between 4 and 7 - both at least k = 2.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "For every 1, scan right until the next 1 and count the zeros in between.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n):",
        "    if nums[i] == 0: continue",
        "    for j in range(i + 1, n):",
        "        if nums[j] == 0: continue",
        "        if j - i - 1 < k: return False",
        "        break        # only the next 1 matters",
        "return True",
      ],
      code: `def k_length_apart(nums, k):
    n = len(nums)
    for i in range(n):
        if nums[i] == 0:
            continue
        for j in range(i + 1, n):
            if nums[j] == 0:
                continue
            if j - i - 1 < k:
                return False
            break
    return True`,
      steps: [
        {
          title: "i = 0: a 1, look right",
          body:
            "The rule only concerns pairs of `1`s. So for each `1` at index `i`, find the **next** `1` to its right and count the zeros between them.\n\n`nums[0] = 1`, so we enter the inner scan with `i = 0`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "nums[i]", value: "1" }] },
          ],
        },
        {
          title: "j skips the zeros",
          body:
            "The inner loop starts at `j = i + 1`. Every cell it meets here is `0`, so `continue` just moves `j` right: `j = 1, 2, 3` are all skipped.\n\nNothing is compared yet - we are only looking for the next `1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
              caption: "j = 1..3: every cell is 0, so keep moving",
            },
          ],
        },
        {
          title: "j = 4 is a 1 → gap = 3",
          body:
            "`nums[4] = 1`, so this is the next `1`. Count the zeros between the two ones: `j - i - 1 = 4 - 0 - 1 = 3`.\n\nThat is exactly the number of cells strictly between index 0 and index 4.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "3 zeros", tone: "amber" }],
            },
            { kind: "calc", label: "gap = j − i − 1", left: "4 − 0", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "3 ≥ k → break, i moves on",
          body:
            "Is `3 < k = 2`? No - the pair is far enough apart, so we `break` out of the inner loop and let `i` advance.\n\nWe never need to compare with a later `1`: if the closest one is far enough, all the others are farther.",
          pseudoLine: 6,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Only neighbours matter",
            text: "The gap to the next 1 is the smallest gap this 1 can have. Checking every pair would be wasted work.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "found", 4: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "3 < 2", value: "False → ok" }, { name: "action", value: "break" }] },
          ],
        },
        {
          title: "i = 4: the next 1",
          body:
            "Indices 1 to 3 are zeros, so the outer loop skipped them. Now `nums[4] = 1` and the inner scan starts again from `j = 5`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "visited", 1: "out", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "nums[i]", value: "1" }] },
          ],
        },
        {
          title: "j = 7 → gap = 2",
          body:
            "`j = 5, 6` are zeros, then `nums[7] = 1`. Compute the gap: `7 - 4 - 1 = 2`.\n\nNow `2 < k = 2` is still false, so this pair is fine as well.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "visited", 4: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 7, label: "2 zeros", tone: "amber" }],
            },
            { kind: "calc", label: "gap = j − i − 1", left: "7 − 4", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "2 ≥ k → break again",
          body: "`2 < 2` is false, so we break once more. The two remaining ones are exactly `k` places apart - the boundary case still passes.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "visited", 4: "found", 7: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "2 < 2", value: "False → ok" }, { name: "action", value: "break" }] },
          ],
        },
        {
          title: "i = 7: no 1 to the right",
          body:
            "The last cell is a `1`, but the inner loop `range(8, 8)` is empty - there is no next `1` to compare with. Nothing to check.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "visited", 4: "visited", 5: "out", 6: "out", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "vars", items: [{ name: "inner range", value: "empty" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "Every pair of neighbouring `1`s passed the check, so the loop ends and we return `True`.\n\nWorst case (a dense array) the inner scan makes this quadratic - hence the next approaches.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "found", 4: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "all neighbouring 1s are at least k apart" },
          ],
        },
      ],
    },
    {
      id: "positions",
      name: "Collect positions",
      tagline: "Write down the index of every 1 once, then check only the gaps between neighbours.",
      time: "O(n)",
      space: "O(number of 1s)",
      pseudocode: [
        "ones = every index i where nums[i] == 1",
        "for each neighbouring pair (a, b) in ones:",
        "    if b - a - 1 < k:",
        "        return False",
        "return True",
      ],
      code: `def k_length_apart(nums, k):
    ones = [i for i, x in enumerate(nums) if x == 1]
    for a, b in zip(ones, ones[1:]):
        if b - a - 1 < k:
            return False
    return True`,
      steps: [
        {
          title: "Sweep and collect the 1s",
          body:
            "Instead of rescanning the array for every `1`, make one pass and store the indices of the ones: `ones = [0]` after the first cell.\n\nA list comprehension does exactly that.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "ones", value: "[0]" }] },
          ],
        },
        {
          title: "Keep the next one: 4",
          body: "Continuing the sweep, the next `1` is at index 4: `ones = [0, 4]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "found", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "ones", value: "[0, 4]" }] },
          ],
        },
        {
          title: "And 7 → ones = [0, 4, 7]",
          body:
            "The sweep ends with `ones = [0, 4, 7]`. Three ones, so only two gaps need checking - far less work than the brute force.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "found", 4: "found", 7: "found" },
            },
            {
              kind: "array",
              label: "ones",
              values: [0, 4, 7],
              indexLabels: ["1st", "2nd", "3rd"],
            },
          ],
        },
        {
          title: "Pair (0, 4): gap = 3",
          body:
            "`zip(ones, ones[1:])` yields the neighbouring pairs: first `(0, 4)`. Count the zeros: `4 - 0 - 1 = 3`.\n\n`3 < 2` is false, so this pair is fine.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ones",
              values: [0, 4, 7],
              indexLabels: ["1st", "2nd", "3rd"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "gap = b − a − 1", left: "4 − 0", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "3 < k (2)", value: "False" }] },
          ],
        },
        {
          title: "Pair (4, 7): gap = 2",
          body:
            "Next pair: `(4, 7)`. The gap is `7 - 4 - 1 = 2`.\n\n`2 < 2` is false again - the boundary case passes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ones",
              values: [0, 4, 7],
              indexLabels: ["1st", "2nd", "3rd"],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "gap = b − a − 1", left: "7 − 4", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "2 < k (2)", value: "False" }] },
          ],
        },
        {
          title: "No pair failed → return True",
          body:
            "No pair ever returned `False`, so we return `True`.\n\nOne pass to collect, one pass over the ones: `O(n)` time and space proportional to the number of ones.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ones",
              values: [0, 4, 7],
              indexLabels: ["1st", "2nd", "3rd"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "True", sub: "every neighbouring gap ≥ k" },
          ],
        },
      ],
    },
    {
      id: "single-pass",
      name: "One pass with prev",
      tagline: "Remember only the last 1 and check the gap the moment the next 1 appears.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev = -1                   # index of the last 1 seen",
        "for i, x in enumerate(nums):",
        "    if x == 0: continue",
        "    if prev != -1 and i - prev - 1 < k:",
        "        return False",
        "    prev = i",
        "return True",
      ],
      code: `def k_length_apart(nums, k):
    prev = -1
    for i, x in enumerate(nums):
        if x == 0:
            continue
        if prev != -1 and i - prev - 1 < k:
            return False
        prev = i
    return True`,
      steps: [
        {
          title: "prev = -1: no 1 seen yet",
          body:
            "The collected list from the previous approach is not actually needed - only the **most recent** `1` matters.\n\n`prev = -1` is a sentinel meaning \"no previous 1\".",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              caption: "nothing scanned yet",
            },
            { kind: "vars", items: [{ name: "prev", value: "-1" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "i = 0: x = 1",
          body:
            "`nums[0] = 1`, so it is not a zero and we do **not** `continue`. A `1` needs checking against the previous one.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "x", value: "1" }, { name: "prev", value: "-1" }] },
          ],
        },
        {
          title: "prev is -1 → no gap check",
          body:
            "The condition `prev != -1 and ...` is false because there is no earlier `1` to compare with. So we just record this one: `prev = 0`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "prev", value: "0", state: "found" }] },
          ],
        },
        {
          title: "i = 4: another 1",
          body:
            "Indices 1 to 3 are zeros, skipped by `continue`. At `i = 4` we hit the second `1`, so a real gap check happens now.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "x", value: "1" }, { name: "prev", value: "0" }] },
          ],
        },
        {
          title: "gap = 4 − 0 − 1 = 3",
          body:
            "Compute the zeros between `prev` and `i`: `i - prev - 1 = 4 - 0 - 1 = 3`.\n\nThis is the same arithmetic as before, done on the fly.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "i", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "3 zeros", tone: "amber" }],
            },
            { kind: "calc", label: "gap = i − prev − 1", left: "4 − 0", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "3 ≥ k → keep 4 as prev",
          body:
            "`3 < 2` is false, so we do not return `False`. Update `prev = 4` and continue the scan.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "prev", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 7: the last 1",
          body: "Zeros at 5 and 6 are skipped; `nums[7] = 1` triggers one last gap check.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "visited", 4: "found", 5: "out", 6: "out", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "vars", items: [{ name: "x", value: "1" }, { name: "prev", value: "4" }] },
          ],
        },
        {
          title: "gap = 7 − 4 − 1 = 2",
          body:
            "`7 - 4 - 1 = 2` zeros between them.\n\n`2 < 2` is false, so the pair passes - exactly `k` zeros is allowed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "visited", 4: "active", 7: "compare" },
              pointers: [
                { name: "prev", index: 4 },
                { name: "i", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 7, label: "2 zeros", tone: "amber" }],
            },
            { kind: "calc", label: "gap = i − prev − 1", left: "7 − 4", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Loop ends → return True",
          body:
            "`prev = 7`, the array is exhausted, and no gap ever failed. Return `True`.\n\nOne pass, one integer of memory: `O(n)` time and `O(1)` space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 0, 1, 0, 0, 1],
              states: { 0: "visited", 4: "visited", 7: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
