import type { Lesson } from "../../lib/types";

export const grumpyBookstoreOwner: Lesson = {
  question: 1052,
  statement:
    "A bookstore owner is open for `n` minutes. At minute `i`, `customers[i]` customers enter and leave at the end of that minute. When `grumpy[i] = 1` the owner is grumpy and those customers are not satisfied; otherwise they are. The owner can stay non-grumpy for `minutes` consecutive minutes, at most once. Return the maximum number of satisfied customers.",
  example: {
    input: "customers = [1,0,1,2,1,1,7,5], grumpy = [0,1,0,1,0,1,0,1], minutes = 3",
    output: "16",
    explanation:
      "The happy minutes alone satisfy 1+1+1+7 = 10 customers. Spending the technique on minutes 5-7 rescues 1+5 = 6 more, for 16.",
  },
  tags: ["Array", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "try-every-window",
      name: "Brute force",
      tagline: "Put the free minutes on every start and recount the whole day.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for start in range(n - minutes + 1):",
        "    total = 0",
        "    for i in range(n):",
        "        if grumpy[i] == 0 or start <= i < start + minutes:",
        "            total += customers[i]",
        "    best = max(best, total)",
        "return best",
      ],
      code: `def max_satisfied(customers, grumpy, minutes):
    n = len(customers)
    best = 0
    for start in range(n - minutes + 1):
        total = 0
        for i in range(n):
            if grumpy[i] == 0 or start <= i < start + minutes:
                total += customers[i]
        best = max(best, total)
    return best`,
      steps: [
        {
          title: "Six windows to simulate",
          body:
            "The technique lasts `minutes = 3` minutes and may start at minute 0 through minute 5 - that is `n - minutes + 1 = 6` windows.\n\nFor each start we replay the whole day: a minute counts when the owner is not grumpy **or** the minute is covered. `best` keeps the largest day seen so far.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "customers", values: [1, 0, 1, 2, 1, 1, 7, 5] },
            { kind: "array", label: "grumpy", values: [0, 1, 0, 1, 0, 1, 0, 1] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "minutes", value: "3" },
                { name: "windows", value: "6" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Window 0-2: total 10",
          body:
            "The window covers minutes 0, 1 and 2. The happy minutes 0, 2, 4 and 6 always give 1 + 1 + 1 + 7 = 10; inside the window only minute 1 is grumpy, worth 0 customers.\n\nSo the whole day sums to 10 + 0 = 10. The calc splits the sum exactly the way the inner loop adds it up.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 1: "active", 3: "muted", 5: "muted", 7: "muted" },
              window: { from: 0, to: 2 },
              caption: "active = grumpy but covered · muted = grumpy and uncovered",
            },
            { kind: "calc", label: "start = 0", left: "10", op: "+", right: "0", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10" }] },
          ],
        },
        {
          title: "Window 1-3: total 12",
          body:
            "Shift the window one minute right. Minutes 1 and 3 are now covered - both grumpy, worth 0 + 2 = 2 rescued customers.\n\nTotal: 10 + 2 = 12.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 1: "active", 3: "active", 5: "muted", 7: "muted" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "start = 1", left: "10", op: "+", right: "2", result: "12" },
            { kind: "vars", items: [{ name: "total", value: "12" }] },
          ],
        },
        {
          title: "12 beats 10 → best = 12",
          body:
            "Compare with the best day so far: 12 > 10, so `best` becomes 12.\n\nThe window at start = 2 also totals 12 - it rescues the same 2 customers - so nothing changes there.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "12", op: ">", right: "10", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Window 3-5: total 13",
          body:
            "Minutes 3 and 5 are grumpy, worth 2 + 1 = 3 rescued customers.\n\nTotal: 10 + 3 = 13. (start = 4 only rescues 1, so it cannot win.)",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 1: "muted", 3: "active", 5: "active", 7: "muted" },
              window: { from: 3, to: 5 },
            },
            { kind: "calc", label: "start = 3", left: "10", op: "+", right: "3", result: "13" },
            { kind: "vars", items: [{ name: "total", value: "13" }] },
          ],
        },
        {
          title: "13 beats 12 → best = 13",
          body: "Another improvement: `best = max(12, 13) = 13`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "13", op: ">", right: "12", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Window 5-7: total 16",
          body:
            "The last window covers minutes 5, 6 and 7 - and minutes 5 and 7 are grumpy with 1 + 5 = 6 customers.\n\nTotal: 10 + 6 = 16, the best window of the day.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 1: "muted", 3: "muted", 5: "active", 7: "active" },
              window: { from: 5, to: 7 },
            },
            { kind: "calc", label: "start = 5", left: "10", op: "+", right: "6", result: "16" },
            { kind: "vars", items: [{ name: "total", value: "16" }] },
          ],
        },
        {
          title: "16 beats 13 → best = 16",
          body: "The final comparison: `best = max(13, 16) = 16`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "16", op: ">", right: "13", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Return best = 16",
          body:
            "After all 6 windows, `best` is the answer. Correct - but each window rescanned all `n` minutes, so this is O(n²) work.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "The cost",
            text: "6 windows × 8 minutes here, but on n = 100,000 minutes the brute force checks ~10¹⁰ pairs. The next approaches reuse work instead.",
          },
          visual: [
            {
              kind: "array",
              label: "winning window",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 5: "found", 7: "found" },
              window: { from: 5, to: 7 },
            },
            { kind: "answer", label: "return", value: "16", sub: "10 always satisfied + 6 rescued" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "Add up the grumpy customers once, then read any window gain with one subtraction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "base = sum of customers[i] where grumpy[i] == 0",
        "pref[0] = 0",
        "for i in range(n):",
        "    pref[i + 1] = pref[i] + (customers[i] if grumpy[i] else 0)",
        "best_extra = 0",
        "for start in range(n - minutes + 1):",
        "    extra = pref[start + minutes] - pref[start]",
        "    best_extra = max(best_extra, extra)",
        "return base + best_extra",
      ],
      code: `def max_satisfied(customers, grumpy, minutes):
    n = len(customers)
    base = sum(c for c, g in zip(customers, grumpy) if g == 0)
    pref = [0] * (n + 1)
    for i in range(n):
        pref[i + 1] = pref[i] + (customers[i] if grumpy[i] else 0)
    best_extra = 0
    for start in range(n - minutes + 1):
        extra = pref[start + minutes] - pref[start]
        best_extra = max(best_extra, extra)
    return base + best_extra`,
      steps: [
        {
          title: "Split the day: base vs rescued",
          body:
            "Customers in non-grumpy minutes are satisfied wherever the window goes. Sum them once: 1 + 1 + 1 + 7 = 10.\n\nThe technique can only add customers from **grumpy** minutes inside its window - call that the window's `extra`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 1: "muted", 3: "muted", 5: "muted", 7: "muted" },
              caption: "muted = grumpy minutes, the only ones a window can rescue",
            },
            { kind: "vars", items: [{ name: "base", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Prefix sums over grumpy customers",
          body:
            "Build `gain`: `customers[i]` when minute `i` is grumpy, else 0. Then `pref[i]` is the sum of the first `i` gains, so `pref[i + 1] = pref[i] + gain[i]`.\n\nAny window sum becomes one subtraction: `extra = pref[start + minutes] - pref[start]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "gain", values: [0, 0, 0, 2, 0, 1, 0, 5] },
            {
              kind: "array",
              label: "pref",
              values: [0, 0, 0, 0, 2, 2, 3, 3, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              caption: "pref[i] = total gain of minutes 0..i-1",
            },
          ],
        },
        {
          title: "start = 0: pref[3] − pref[0]",
          body: "The window covers minutes 0-2, so its gain is `pref[3] - pref[0] = 0 - 0 = 0`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pref",
              values: [0, 0, 0, 0, 2, 2, 3, 3, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 3: "active" },
              pointers: [
                { name: "pref[start]", index: 0 },
                { name: "pref[start+3]", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "−", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "extra", value: "0" }] },
          ],
        },
        {
          title: "start = 1: pref[4] − pref[1]",
          body: "One minute right: `2 - 0 = 2` rescued customers (minutes 1 and 3).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pref",
              values: [0, 0, 0, 0, 2, 2, 3, 3, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "active", 4: "active" },
              pointers: [
                { name: "pref[start]", index: 1 },
                { name: "pref[start+3]", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "extra", value: "2" }] },
          ],
        },
        {
          title: "start = 3: pref[6] − pref[3]",
          body: "The window 3-5 holds the grumpy minutes 3 and 5: `3 - 0 = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pref",
              values: [0, 0, 0, 0, 2, 2, 3, 3, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 3: "active", 6: "active" },
              pointers: [
                { name: "pref[start]", index: 3 },
                { name: "pref[start+3]", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "extra", value: "3" }] },
          ],
        },
        {
          title: "start = 5: pref[8] − pref[5]",
          body:
            "The last window, 5-7: `8 - 2 = 6`. Both endpoints sit inside the prefix table - the subtraction alone knows how much was gained before minute 5.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pref",
              values: [0, 0, 0, 0, 2, 2, 3, 3, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 5: "active", 8: "active" },
              pointers: [
                { name: "pref[start]", index: 5 },
                { name: "pref[start+3]", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "extra", value: "6" }] },
          ],
        },
        {
          title: "Best window: 6 extra",
          body:
            "All six windows are O(1) subtractions: 0, 2, 2, 3, 1, 6. The largest is 6, rescued by the window on minutes 5-7.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 5: "found", 7: "found" },
              window: { from: 5, to: 7 },
            },
            {
              kind: "hash",
              label: "extra per start",
              entries: [
                { key: "start 0", value: "0" },
                { key: "start 1", value: "2" },
                { key: "start 2", value: "2" },
                { key: "start 3", value: "3" },
                { key: "start 4", value: "1" },
                { key: "start 5", value: "6", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "best_extra", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 10 + 6 = 16",
          body: "Add the base back: 10 always-satisfied customers plus 6 rescued during the chosen window.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "10", op: "+", right: "6", result: "16" },
            { kind: "answer", label: "return", value: "16", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Keep one window and update it: add the entering minute, drop the leaving one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "base = extra = best_extra = 0",
        "for i in range(n):",
        "    if grumpy[i] == 0: base += customers[i]",
        "    else: extra += customers[i]",
        "    if i >= minutes and grumpy[i - minutes]:",
        "        extra -= customers[i - minutes]",
        "    best_extra = max(best_extra, extra)",
        "return base + best_extra",
      ],
      code: `def max_satisfied(customers, grumpy, minutes):
    base, extra, best_extra = 0, 0, 0
    for i in range(len(customers)):
        if grumpy[i] == 0:
            base += customers[i]
        else:
            extra += customers[i]
        if i >= minutes and grumpy[i - minutes]:
            extra -= customers[i - minutes]
        best_extra = max(best_extra, extra)
    return base + best_extra`,
      steps: [
        {
          title: "One window that never restarts",
          body:
            "Instead of recomputing, keep the window ending at `i` and update it: add minute `i`, and once the window is wider than `minutes`, remove minute `i - minutes`.\n\n`base` counts always-satisfied customers, `extra` counts rescued grumpy customers inside the window, `best_extra` is the largest `extra` ever seen.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "customers", values: [1, 0, 1, 2, 1, 1, 7, 5] },
            { kind: "array", label: "grumpy", values: [0, 1, 0, 1, 0, 1, 0, 1] },
            {
              kind: "vars",
              items: [
                { name: "base", value: "0" },
                { name: "extra", value: "0" },
                { name: "best_extra", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0..2: fill the first window",
          body:
            "Minutes 0 and 2 are happy, so `base` grows to 1 + 1 = 2. Minute 1 is grumpy with 0 customers, so `extra` stays 0.\n\nAfter i = 2 the window is exactly [0..2] and `best_extra = max(0, 0) = 0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 1: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "base += customers[0] + customers[2]", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "base", value: "2" },
                { name: "extra", value: "0" },
                { name: "best_extra", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 3: extra 0 + 2 = 2",
          body:
            "Minute 3 is grumpy with 2 customers: `extra = 0 + 2 = 2`. The window would now be [0..3] - one too wide - so minute 0 leaves. It is not grumpy, so nothing is subtracted.\n\nThe active window is [1..3].",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 0: "out", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "extra += customers[3]", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "extra", value: "2" }] },
          ],
        },
        {
          title: "2 > 0 → best_extra = 2",
          body: "The window [1..3] rescues 2 customers, more than the 0 seen before.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "0", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best_extra", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 5: extra 2 + 1 = 3",
          body:
            "i = 4 was quiet: base grew to 3 and dropping minute 1 removed 0. At i = 5 minute 5 is grumpy with 1 customer: `extra = 2 + 1 = 3`. Minute 2 leaves, is not grumpy, so nothing is subtracted.\n\nWindow [3..5] rescues 2 + 1 = 3.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 3: "active", 5: "active" },
              window: { from: 3, to: 5 },
            },
            { kind: "calc", label: "extra += customers[5]", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "extra", value: "3" }] },
          ],
        },
        {
          title: "3 > 2 → best_extra = 3",
          body: "Another improvement: `best_extra = max(2, 3) = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best_extra", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 6: minute 3 leaves",
          body:
            "Minute 6 is happy, so `base = 3 + 7 = 10`. Meanwhile the window slides to [4..6] and minute 3 - grumpy, 2 customers - leaves it: `extra = 3 - 2 = 1`.\n\n`best_extra` stays 3 because 1 is smaller.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 3: "out", 5: "active" },
              window: { from: 4, to: 6 },
            },
            { kind: "calc", label: "base += customers[6]", left: "3", op: "+", right: "7", result: "10" },
            { kind: "calc", label: "extra -= customers[3]", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "base", value: "10" },
                { name: "extra", value: "1" },
                { name: "best_extra", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 7: extra 1 + 5 = 6",
          body:
            "Minute 7 is grumpy with 5 customers: `extra = 1 + 5 = 6`. Minute 4 leaves and is not grumpy, so nothing is subtracted.\n\nWindow [5..7] rescues 1 + 5 = 6, the best window of the day.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [1, 0, 1, 2, 1, 1, 7, 5],
              states: { 5: "active", 7: "active" },
              window: { from: 5, to: 7 },
            },
            { kind: "calc", label: "extra += customers[7]", left: "1", op: "+", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "extra", value: "6" }] },
          ],
        },
        {
          title: "6 > 3 → best_extra = 6",
          body: "The final window wins: `best_extra = max(3, 6) = 6`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "6", op: ">", right: "3", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best_extra", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 10 + 6 = 16",
          body:
            "One pass over the minutes, three counters, O(1) memory - the optimal approach. Every minute enters the window once and leaves once.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "10", op: "+", right: "6", result: "16" },
            { kind: "answer", label: "return", value: "16", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
