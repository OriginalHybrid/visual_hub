import type { Lesson } from "../../lib/types";

export const maximumAverageSubarrayII: Lesson = {
  question: 644,
  statement:
    "You are given an integer array `nums` and an integer `k`. Find a contiguous subarray whose length is at least `k` that has the maximum average value, and return that value. Any answer within 10⁻⁵ of the exact value is accepted.",
  example: {
    input: "nums = [1, 12, -5, -6, 50, 3], k = 4",
    output: "12.75",
    explanation:
      "The window [12, -5, -6, 50] has average (12 − 5 − 6 + 50) / 4 = 51 / 4 = 12.75 - the largest among all windows of length ≥ 4.",
  },
  tags: ["Array", "Binary Search", "Prefix Sum"],
  approaches: [
    {
      id: "all-windows",
      name: "Every window",
      tagline: "For each start, extend the end and average every window once it reaches length k.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -inf",
        "for i in 0..n-1:",
        "    total = 0",
        "    for j in i..n-1:",
        "        total += nums[j]",
        "        if j - i + 1 >= k:",
        "            best = max(best, total / (j - i + 1))",
        "return best",
      ],
      code: `def find_max_average(nums, k):
    best = float("-inf")
    n = len(nums)
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += nums[j]
            if j - i + 1 >= k:
                best = max(best, total / (j - i + 1))
    return best`,
      steps: [
        {
          title: "Pin i = 0, let j grow",
          body:
            "Every subarray is a start `i` plus an end `j ≥ i`. For a fixed start, extend `j` one cell at a time while a running `total` accumulates the sum - no resumming.\n\nWith `k = 4`, only windows where `j − i + 1 ≥ 4` are candidates.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "k", value: "4" }, { name: "best", value: "−∞" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "j = 3: total = 8 + (−6)",
          body:
            "The window grew through 1, 12 and −5 with a running total of `1 + 12 − 5 = 8`. Now add the fourth cell: `8 + (−6) = 2`.\n\nThe length is `3 − 0 + 1 = 4` - exactly `k`, so this is the first average worth computing.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "running total", left: "8", op: "+", right: "(−6)", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "active" }, { name: "length", value: "4" }] },
          ],
        },
        {
          title: "Length 4 ≥ k → continue",
          body:
            "Before averaging, the `if` checks the length: `j − i + 1 = 4` and `k = 4`, so `4 ≥ 4` is true.\n\nOnly now does the code compute `total / length`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "length check", left: "4", op: "≥", right: "4", result: "True", verdict: "match", verdictText: "long enough" },
          ],
        },
        {
          title: "Average 2 ÷ 4 = 0.5 → best",
          body:
            "Average = `total ÷ length = 2 ÷ 4 = 0.5`. Compare with `best = −∞` and store it - the first candidate always wins.\n\n`best` now remembers the best average seen so far.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "average", left: "2", op: "÷", right: "4", result: "0.5" },
            { kind: "vars", items: [{ name: "best", value: "0.5", state: "found" }] },
          ],
        },
        {
          title: "j = 4: 52 ÷ 5 = 10.4",
          body:
            "Extend with 50: `total = 2 + 50 = 52` over 5 cells. The average `52 ÷ 5 = 10.4` beats 0.5, so `best` becomes 10.4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "running total", left: "2", op: "+", right: "50", result: "52" },
            { kind: "calc", label: "average", left: "52", op: "÷", right: "5", result: "10.4", verdict: "match", verdictText: "10.4 > 0.5 → new best" },
            { kind: "vars", items: [{ name: "best", value: "10.4", state: "found" }] },
          ],
        },
        {
          title: "j = 5: 55 ÷ 6 ≈ 9.17 - no gain",
          body:
            "One more cell: `52 + 3 = 55` over 6 cells, average `55 ÷ 6 ≈ 9.1667`. That is below 10.4, so `best` stays put.\n\nStart `i = 0` is finished - every window beginning at 0 has been averaged.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            { kind: "calc", label: "average", left: "55", op: "÷", right: "6", result: "≈ 9.1667", verdict: "too-small", verdictText: "below 10.4 → keep best" },
            { kind: "vars", items: [{ name: "best", value: "10.4" }] },
          ],
        },
        {
          title: "i = 1: 12 − 5 − 6 + 50 = 51",
          body:
            "Reset `total = 0` and restart the end at `j = 1`. Four cells later: `12 − 5 = 7`, `7 − 6 = 1`, `1 + 50 = 51`.\n\nLength 4 again - the accumulator did all the work.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 4, tone: "mint" }],
              window: { from: 1, to: 4 },
            },
            { kind: "calc", label: "running total", left: "1", op: "+", right: "50", result: "51" },
            { kind: "vars", items: [{ name: "total", value: "51", state: "active" }] },
          ],
        },
        {
          title: "51 ÷ 4 = 12.75 → new best",
          body:
            "Compare with `best = 10.4`: 12.75 is larger, so `best = 12.75`.\n\nExtending to 3 gives `54 ÷ 5 = 10.8` - worse. Long windows dilute the average when the extra values are small.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found", 5: "muted" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 4 },
            },
            { kind: "calc", label: "average", left: "51", op: "÷", right: "4", result: "12.75", verdict: "match", verdictText: "12.75 > 10.4 → new best" },
            { kind: "vars", items: [{ name: "best", value: "12.75", state: "found" }] },
          ],
        },
        {
          title: "Nothing left can beat 12.75",
          body:
            "`i = 2` averages `42 ÷ 4 = 10.5` at best, and `i = 3` has no window of length 4 at all. Every candidate has been checked.\n\nReturn 12.75. This approach performs roughly `n²/2` additions - the next one avoids listing windows entirely.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "answer", label: "return", value: "12.75", sub: "[12, −5, −6, 50] · O(n²) time" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on the average",
      tagline: "Guess the average, then ask a cheap question: does any window of length ≥ k reach it?",
      time: "O(n log(range / ε))",
      space: "O(n)",
      pseudocode: [
        "lo, hi = min(nums), max(nums)",
        "while hi - lo > 1e-5:",
        "    mid = (lo + hi) / 2",
        "    prefix = running sums of (nums - mid)",
        "    min_pref, feasible = 0, False",
        "    for end in k..n:",
        "        min_pref = min(min_pref, prefix[end - k])",
        "        if prefix[end] - min_pref >= 0:",
        "            feasible = True; break",
        "    if feasible: lo = mid",
        "    else: hi = mid",
        "return lo",
      ],
      code: `def find_max_average(nums, k):
    lo, hi = min(nums), max(nums)
    while hi - lo > 1e-5:
        mid = (lo + hi) / 2
        prefix = [0.0]
        for x in nums:
            prefix.append(prefix[-1] + x - mid)
        min_pref = 0.0
        feasible = False
        for end in range(k, len(nums) + 1):
            min_pref = min(min_pref, prefix[end - k])
            if prefix[end] - min_pref >= 0:
                feasible = True
                break
        if feasible:
            lo = mid
        else:
            hi = mid
    return lo`,
      steps: [
        {
          title: "The answer lies in [−6, 50]",
          body:
            "Any subarray average lies between the smallest and largest element, so `lo = min(nums) = −6` and `hi = max(nums) = 50` bracket the answer.\n\nInvariant: the true average stays inside `[lo, hi]` after every update. Each pass tests the middle and discards half of the range.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 2: "active", 4: "active" },
              pointers: [{ name: "lo", index: 2 }, { name: "hi", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "lo", value: "−6" }, { name: "hi", value: "50" }, { name: "span", value: "56" }] },
          ],
        },
        {
          title: "mid = (−6 + 50) ÷ 2 = 22",
          body:
            "Test the midpoint: can some window of length ≥ k average 22 or more?\n\nTrick: subtract 22 from every element. A window averages ≥ 22 exactly when its shifted sum is ≥ 0, and sums are easy.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums − 22",
              values: [-21, -10, -27, -28, 28, -19],
            },
            { kind: "calc", label: "mid", left: "(−6 + 50)", op: "÷", right: "2", result: "22" },
          ],
        },
        {
          title: "Prefix sums of the shifted array",
          body:
            "`prefix[i]` is the sum of the first `i` shifted values, so `prefix[0] = 0`. Add left to right: `−21`, `−31`, `−58`, `−86`, `−58`, `−77`.\n\nA window `[j..end−1]` has shifted sum `prefix[end] − prefix[j]`. So a window with sum ≥ 0 exists exactly when some `prefix[end]` is at least the smallest `prefix[j]` with `j ≤ end − k`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix = sums of (nums − 22)",
              values: [0, -21, -31, -58, -86, -58, -77],
            },
          ],
        },
        {
          title: "Check every end: max window sum is −37",
          body:
            "Slide `end` and keep the minimum prefix seen so far:\n\nend = 4: min 0 → `−86 − 0 = −86`.\nend = 5: min(0, −21) = −21 → `−58 − (−21) = −37`.\nend = 6: min(−21, −31) = −31 → `−77 − (−31) = −46`.\n\nThe best window sum is −37, still negative.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -21, -31, -58, -86, -58, -77],
              states: { 2: "active", 5: "compare" },
            },
            { kind: "calc", label: "best at end = 5", left: "−58", op: "−", right: "(−21)", result: "−37", verdict: "too-big", verdictText: "no window reaches 0 → 22 is too high" },
            { kind: "vars", items: [{ name: "min_pref", value: "−21" }] },
          ],
        },
        {
          title: "Infeasible → hi = 22",
          body:
            "No window averages 22 or more, so the answer is below 22 and the upper bound moves down. The span shrinks from 56 to 28.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 2: "muted" },
            },
            { kind: "vars", items: [{ name: "lo", value: "−6" }, { name: "hi", value: "22", state: "active" }, { name: "mid", value: "22 discarded", state: "muted" }] },
          ],
        },
        {
          title: "mid = (−6 + 22) ÷ 2 = 8",
          body:
            "Halve again. Shift by 8: `[−7, 4, −13, −14, 42, −5]` and prefix `[0, −7, −3, −16, −30, 12, 7]`.\n\nThe best window last time was near the middle - watch where the minimum prefix sits this time.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums − 8", values: [-7, 4, -13, -14, 42, -5] },
            { kind: "array", label: "prefix", values: [0, -7, -3, -16, -30, 12, 7] },
            { kind: "calc", label: "mid", left: "(−6 + 22)", op: "÷", right: "2", result: "8" },
          ],
        },
        {
          title: "end = 5: 12 − (−7) = 19 ≥ 0",
          body:
            "end = 4: min 0 → `−30 < 0`. end = 5: `prefix[1] = −7` is the new minimum, and `12 − (−7) = 19 ≥ 0`.\n\nThe window [1..4] = [12, −5, −6, 50] has average 12.75 ≥ 8 - so 8 is achievable.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "calc", label: "end = 5", left: "12", op: "−", right: "(−7)", result: "19", verdict: "match", verdictText: "window [1..4] reaches 0 → 8 is achievable" },
            { kind: "vars", items: [{ name: "min_pref", value: "−7", state: "active" }] },
          ],
        },
        {
          title: "Feasible → lo = 8",
          body:
            "Because 8 is achievable, the lower bound rises to 8. Now the answer is known to be inside [8, 22].",
          pseudoLine: 10,
          codeLine: 16,
          visual: [{ kind: "vars", items: [{ name: "lo", value: "8", state: "active" }, { name: "hi", value: "22" }] }],
        },
        {
          title: "mid = (8 + 22) ÷ 2 = 15 → −9",
          body:
            "Shift by 15: `[−14, −3, −20, −21, 35, −12]`, prefix `[0, −14, −17, −37, −58, −23, −35]`.\n\nThe best window is [1..4]: `−23 − (−14) = −9 < 0`. No window is non-negative, so 15 is too high and `hi = 15`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "prefix", values: [0, -14, -17, -37, -58, -23, -35] },
            { kind: "calc", left: "−23", op: "−", right: "(−14)", result: "−9", verdict: "too-big", verdictText: "still negative → hi = 15" },
          ],
        },
        {
          title: "mid = (8 + 15) ÷ 2 = 11.5 → 5",
          body:
            "Shift by 11.5: `[−10.5, 0.5, −16.5, −17.5, 38.5, −8.5]`, prefix `[0, −10.5, −10, −26.5, −44, −5.5, −14]`.\n\nAt end = 5 the minimum is −10.5 and `−5.5 − (−10.5) = 5 ≥ 0` → feasible, `lo = 11.5`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "−5.5", op: "−", right: "(−10.5)", result: "5", verdict: "match", verdictText: "window reaches 0 → lo = 11.5" },
            { kind: "vars", items: [{ name: "lo", value: "11.5", state: "active" }, { name: "hi", value: "15" }] },
          ],
        },
        {
          title: "Converged: return 12.75",
          body:
            "Each pass halves the interval: after about 23 passes `hi − lo ≤ 1e−5` and the loop stops. Every feasible mid pushed `lo` up, every infeasible one pulled `hi` down - both ends squeeze onto 12.75.\n\nO(n) work per pass, O(log(range / ε)) passes - and O(n) space for the prefix array.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "answer", label: "return", value: "12.75", sub: "≈ 23 passes × O(n) · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "jump-to-excess",
      name: "Jump to the best excess",
      tagline: "Measure how much the best window beats the current guess, then jump the guess up by exactly that much.",
      time: "O(n) per pass",
      space: "O(n)",
      pseudocode: [
        "avg = min(nums), delta = inf",
        "while delta > 1e-5:",
        "    prefix = running sums of (nums - avg)",
        "    min_pos, delta = 0, 0",
        "    for end in k..n:",
        "        min_pos = argmin of prefix[0..end-k]",
        "        gain = prefix[end] - prefix[min_pos]",
        "        if gain > 0:",
        "            delta = max(delta, gain / (end - min_pos))",
        "    avg += delta",
        "return avg",
      ],
      code: `def find_max_average(nums, k):
    avg = min(nums)
    delta = float("inf")
    while delta > 1e-5:
        prefix = [0.0]
        for x in nums:
            prefix.append(prefix[-1] + x - avg)
        min_pos, delta = 0, 0.0
        for end in range(k, len(nums) + 1):
            if prefix[end - k] < prefix[min_pos]:
                min_pos = end - k
            gain = prefix[end] - prefix[min_pos]
            if gain > 0:
                delta = max(delta, gain / (end - min_pos))
        avg += delta
    return avg`,
      steps: [
        {
          title: "Guess avg = min = −6",
          body:
            "The best average is at least the smallest element, so start with a safe low guess. `delta` measures how far the best window is above the guess - at the start we know nothing, so it is infinite and the loop must run.\n\nEach pass finds the window with the largest excess over `avg` and jumps `avg` by that excess.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 12, -5, -6, 50, 3], states: { 2: "active" }, pointers: [{ name: "min", index: 2 }] },
            { kind: "vars", items: [{ name: "avg", value: "−6", state: "active" }, { name: "delta", value: "∞" }] },
          ],
        },
        {
          title: "Shift by the guess: [7, 18, 1, 0, 56, 9]",
          body:
            "Subtract `avg = −6` from every element (adding 6). A window's average beats the guess exactly when its shifted sum is positive.\n\nPrefix sums turn every window sum into one subtraction.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums − avg", values: [7, 18, 1, 0, 56, 9] },
            { kind: "array", label: "prefix", values: [0, 7, 25, 26, 26, 82, 91] },
          ],
        },
        {
          title: "end = 4: 26 ÷ 4 = 6.5",
          body:
            "The smallest prefix before this end is `prefix[0] = 0`, so the best window ending at index 3 has shifted sum `26 − 0 = 26` over 4 cells.\n\nIts average beats the guess by `26 ÷ 4 = 6.5` - that becomes `delta`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 7, 25, 26, 26, 82, 91],
              states: { 0: "active", 4: "compare" },
            },
            { kind: "calc", left: "26", op: "÷", right: "4", result: "6.5" },
            { kind: "vars", items: [{ name: "delta", value: "6.5", state: "active" }] },
          ],
        },
        {
          title: "end = 5: 82 ÷ 5 = 16.4 wins",
          body:
            "`prefix[1] = 7` is not smaller than `prefix[0] = 0`, so `min_pos` stays 0 and the window is [0..4] with sum 82.\n\n`82 ÷ 5 = 16.4 > 6.5`, so `delta` improves to 16.4.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 7, 25, 26, 26, 82, 91],
              states: { 0: "active", 5: "compare" },
            },
            { kind: "calc", left: "82", op: "÷", right: "5", result: "16.4", verdict: "match", verdictText: "16.4 > 6.5" },
            { kind: "vars", items: [{ name: "delta", value: "16.4", state: "found" }] },
          ],
        },
        {
          title: "end = 6: 91 ÷ 6 ≈ 15.17 - no gain",
          body:
            "The whole array gives `91 ÷ 6 ≈ 15.17`, smaller than 16.4 - the long window is diluted by the small values.\n\n`delta` stays 16.4, so `avg` jumps to `−6 + 16.4 = 10.4`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "91", op: "÷", right: "6", result: "≈ 15.17", verdict: "too-small", verdictText: "below 16.4 → keep delta" },
            { kind: "calc", label: "jump", left: "−6", op: "+", right: "16.4", result: "10.4" },
            { kind: "vars", items: [{ name: "avg", value: "10.4", state: "active" }] },
          ],
        },
        {
          title: "Next pass: min prefix jumps to index 1",
          body:
            "Shift by 10.4: `[−9.4, 1.6, −15.4, −16.4, 39.6, −7.4]`, prefix `[0, −9.4, −7.8, −23.2, −39.6, 0, −7.4]`.\n\nAt end = 5, `prefix[1] = −9.4 < 0` so `min_pos = 1`; the window [1..4] has gain `0 − (−9.4) = 9.4`, giving `delta = 9.4 ÷ 4 = 2.35`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -9.4, -7.8, -23.2, -39.6, 0, -7.4],
              states: { 1: "active", 5: "compare" },
            },
            { kind: "calc", left: "0", op: "−", right: "(−9.4)", result: "9.4" },
            { kind: "calc", left: "9.4", op: "÷", right: "4", result: "2.35" },
            { kind: "vars", items: [{ name: "delta", value: "2.35", state: "found" }] },
          ],
        },
        {
          title: "avg = 10.4 + 2.35 = 12.75",
          body:
            "One jump lands exactly on the best average: 12.75 is the average of [12, −5, −6, 50].\n\nOne more pass confirms it: shifted by 12.75 the prefix is `[0, −11.75, −12.5, −30.25, −49, −11.75, −21.5]`, and the best gains are 0 and −9 - nothing positive.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "10.4", op: "+", right: "2.35", result: "12.75" },
            { kind: "vars", items: [{ name: "avg", value: "12.75", state: "found" }] },
          ],
        },
        {
          title: "delta = 0 → return 12.75",
          body:
            "No window beats the guess anymore, so `delta ≤ 1e−5` and the loop exits with the maximum average.\n\nEach pass is O(n); this instance needed three. Binary search always needs ~23 passes - this jump version usually needs only a handful, because each jump uses the real excess instead of blindly halving.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 12, -5, -6, 50, 3],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "answer", label: "return", value: "12.75", sub: "O(n) per pass · O(n) space" },
          ],
        },
      ],
    },
  ],
};
