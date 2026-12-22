import type { Lesson } from "../../lib/types";

export const minimumSwapsToGroupAllOnesTogether: Lesson = {
  question: 1151,
  statement:
    "Given a binary array `data`, return the minimum number of swaps required to group all the 1's present in the array together at any location. A swap exchanges the values of any two positions.",
  example: {
    input: "data = [1,0,1,0,1]",
    output: "1",
    explanation:
      "The three 1s can become [1,1,1,0,0] with one swap. Other groupings need 1 or 2 swaps, so the minimum is 1.",
  },
  tags: ["Array", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "every-window",
      name: "Count zeros in every window",
      tagline: "The grouped 1s will occupy k cells - try all k-wide windows and keep the one with fewest zeros.",
      time: "O(n · k)",
      space: "O(1)",
      pseudocode: [
        "total = sum(data)                    # window size = number of 1s",
        "best = total",
        "for start in range(len(data) - total + 1):",
        "    zeros = 0",
        "    for i in range(start, start + total):",
        "        if data[i] == 0: zeros += 1",
        "    best = min(best, zeros)",
        "return best",
      ],
      code: `def min_swaps(data):
    total = sum(data)
    best = total
    for start in range(len(data) - total + 1):
        zeros = 0
        for i in range(start, start + total):
            if data[i] == 0:
                zeros += 1
        best = min(best, zeros)
    return best`,
      steps: [
        {
          title: "A window the size of the 1s",
          body:
            "Count the 1s first: there are 3. Wherever they end up grouped, they fill **3 consecutive cells** - so pick a 3-wide window as their final home.\n\nEvery 0 inside that window must be swapped with a 1 outside it, so `swaps = zeros in the window`. Try every window and keep the smallest zero count. `best` starts at `total`, the all-zeros worst case.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "data", values: [1, 0, 1, 0, 1] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3" },
                { name: "best", value: "3" },
                { name: "windows", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Window [0..2]: count the zeros",
          body:
            "Scan the first window: `data[0] = 1` is skipped, `data[1] = 0` adds one, `data[2] = 1` is skipped. One zero inside.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "compare", 2: "visited" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "zeros", value: "1", state: "active" }] },
          ],
        },
        {
          title: "min(3, 1) = 1 → best = 1",
          body:
            "Compare the window's zero count with the best so far: `1 < 3`, so one swap would be enough if this window wins.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "new best → best = 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Window [1..3]: count the zeros",
          body: "Slide one cell right: `data[1] = 0` and `data[3] = 0` are both inside, `data[2] = 1` is not. Two zeros.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              states: { 1: "compare", 2: "visited", 3: "compare" },
              window: { from: 1, to: 3 },
            },
            { kind: "vars", items: [{ name: "zeros", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 < 1? No → best stays 1",
          body: "This window needs two swaps - worse than the one we already have.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "not better → keep best = 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Window [2..4]: count the zeros",
          body: "The last window: `data[2] = 1`, `data[3] = 0`, `data[4] = 1` - again one zero.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              states: { 2: "visited", 3: "compare", 4: "visited" },
              window: { from: 2, to: 4 },
            },
            { kind: "vars", items: [{ name: "zeros", value: "1", state: "active" }] },
          ],
        },
        {
          title: "1 < 1? No → best stays 1",
          body: "A tie does not improve the answer. Every window has been tried.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "tie → keep best = 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "The minimum over all windows is 1: swap `data[1] = 0` with `data[4] = 1` and the array becomes `[1,1,1,0,0]`.\n\nThis is correct but slow - each window is counted from scratch, so the cost is n · k.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 1, 1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "1", sub: "one swap regroups all three 1s" },
          ],
        },
      ],
    },
    {
      id: "prefix-zeros",
      name: "Prefix sums of zeros",
      tagline: "Precompute a running zero count so each window costs one subtraction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "zeros = [0]",
        "for v in data:",
        "    zeros.append(zeros[-1] + (v == 0))",
        "total = sum(data)",
        "best = total",
        "for start in range(len(data) - total + 1):",
        "    count = zeros[start + total] - zeros[start]",
        "    best = min(best, count)",
        "return best",
      ],
      code: `def min_swaps(data):
    zeros = [0]
    for v in data:
        zeros.append(zeros[-1] + (1 if v == 0 else 0))
    total = sum(data)
    best = total
    for start in range(len(data) - total + 1):
        count = zeros[start + total] - zeros[start]
        best = min(best, count)
    return best`,
      steps: [
        {
          title: "Precompute a running zero count",
          body:
            "Counting each window from scratch repeats work: neighboring windows share almost all their cells. Instead build `zeros`, where `zeros[i]` is the number of 0s in `data[0:i]`.\n\nThen a window `[start, start + total)` has exactly `zeros[start + total] - zeros[start]` zeros - one subtraction, no matter how wide the window.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "data", values: [1, 0, 1, 0, 1] },
            {
              kind: "array",
              label: "zeros (prefix)",
              values: [0],
              indexLabels: [0],
              caption: "zeros[i] = count of 0s in data[0:i]",
            },
          ],
        },
        {
          title: "v = 0 at index 1 → append 1",
          body:
            "Walk `data` and append `zeros[-1] + (1 if v == 0 else 0)`. For `data[1] = 0`: `0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "v", index: 1 }],
            },
            { kind: "array", label: "zeros (prefix)", values: [0, 0, 1], indexLabels: [0, 1, 2] },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "The prefix is complete",
          body:
            "The remaining values add nothing for the 1s and one each for the 0s: `[0,0,1,1,2,2]`. Read it as: before index 3 there is 1 zero; before index 4 there are 2 zeros.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "data", values: [1, 0, 1, 0, 1] },
            {
              kind: "array",
              label: "zeros (prefix)",
              values: [0, 0, 1, 1, 2, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
          ],
        },
        {
          title: "total = 3, best = 3",
          body: "The window size is still the number of 1s, and the initial best is still the worst case.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "3" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Window [0..2]: zeros[3] − zeros[0] = 1",
          body: "The prefix difference counts the zeros inside the window without looking at its cells one by one: `1 - 0 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "zeros (prefix)",
              values: [0, 0, 1, 1, 2, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "compare", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "window", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "min(3, 1) = 1 → best = 1",
          body: "Same decision as before, now with an O(1) count: one swap suffices.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "new best → best = 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Window [1..3]: zeros[4] − zeros[1] = 2",
          body: "`2 - 0 = 2` zeros - the window needs two swaps.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "zeros (prefix)",
              values: [0, 0, 1, 1, 2, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "compare", 4: "compare" },
              connectors: [{ from: 1, to: 4, label: "window", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "2 < 1? No → best stays 1",
          body: "No improvement over the first window.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "not better → keep best = 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Window [2..4]: zeros[5] − zeros[2] = 1",
          body: "`2 - 1 = 1` - the last window ties with the best.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              window: { from: 2, to: 4 },
            },
            {
              kind: "array",
              label: "zeros (prefix)",
              values: [0, 0, 1, 1, 2, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "compare", 5: "compare" },
              connectors: [{ from: 2, to: 5, label: "window", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "1 < 1? No → return 1",
          body:
            "A tie leaves `best = 1`. Every window query was O(1) after the O(n) prefix build, so the whole algorithm is linear - at the price of an n-long helper array.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "tie → keep best = 1",
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Keep one window and update its zero count on the fly: add the entering cell, remove the leaving one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(data)",
        "zeros = 0",
        "for i in range(total):",
        "    if data[i] == 0: zeros += 1",
        "best = zeros",
        "for right in range(total, len(data)):",
        "    if data[right] == 0: zeros += 1",
        "    if data[right - total] == 0: zeros -= 1",
        "    best = min(best, zeros)",
        "return best",
      ],
      code: `def min_swaps(data):
    total = sum(data)
    zeros = 0
    for i in range(total):
        if data[i] == 0:
            zeros += 1
    best = zeros
    for right in range(total, len(data)):
        if data[right] == 0:
            zeros += 1
        if data[right - total] == 0:
            zeros -= 1
        best = min(best, zeros)
    return best`,
      steps: [
        {
          title: "Window size = number of 1s",
          body:
            "Again the target window is 3 cells wide, because there are three 1s. But instead of recounting each window, keep one window and update its zero count as it slides: one cell enters on the right, one leaves on the left.\n\nEach cell is examined a constant number of times - O(n) time and O(1) extra space.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "data", values: [1, 0, 1, 0, 1] },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Count the zeros in the first window [0..2]",
          body: "Initialize the window by counting `data[0..2]`: only `data[1] = 0`, so `zeros = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "compare", 2: "visited" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "zeros", value: "1", state: "active" }] },
          ],
        },
        {
          title: "best = zeros = 1",
          body: "The first window is the starting best. Now slide right and keep the count up to date.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "right = 3: enter data[3] = 0 → zeros = 2",
          body:
            "The window becomes `[1..3]`. The entering cell `data[3] = 0` is a zero, so the count rises: `1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              states: { 0: "out", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "zeros", value: "2", state: "active" }] },
          ],
        },
        {
          title: "leave data[0] = 1 → zeros stays 2",
          body: "The leaving cell is a 1, not a zero, so nothing is subtracted: `2 - 0 = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              states: { 0: "out", 1: "compare", 3: "visited" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "zeros", value: "2" }] },
          ],
        },
        {
          title: "2 < 1? No → best stays 1",
          body: "Two zeros would need two swaps - not better than the current best.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "not better → keep best = 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "right = 4: enter data[4] = 1 → zeros stays 2",
          body: "The entering cell is a 1: `2 + 0 = 2`. The window is now `[2..4]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              states: { 1: "out", 4: "active" },
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "zeros", value: "2" }] },
          ],
        },
        {
          title: "leave data[1] = 0 → zeros = 1",
          body: "The leaving cell is a zero, so subtract it: `2 - 1 = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 0, 1, 0, 1],
              states: { 1: "out", 2: "compare", 4: "visited" },
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "zeros", value: "1", state: "found" }] },
          ],
        },
        {
          title: "1 < 1? No → best stays 1",
          body: "A tie. The window has reached the end of the array, so the loop stops.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "tie → keep best = 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "One swap is enough, and no window ever had fewer than one zero. Same answer as the brute force, but each window cost O(1) instead of O(k).",
          pseudoLine: 10,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "Every cell enters and leaves the window at most once, so the total work is 2n updates - O(n) time with O(1) space.",
          },
          visual: [
            { kind: "array", label: "data", values: [1, 1, 1, 0, 0], states: { 0: "found", 1: "found", 2: "found" }, window: { from: 0, to: 2 } },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
