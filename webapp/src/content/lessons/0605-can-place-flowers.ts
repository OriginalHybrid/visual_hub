import type { Lesson } from "../../lib/types";

export const canPlaceFlowers: Lesson = {
  question: 605,
  statement:
    "You have a long flowerbed where `flowerbed[i] = 1` means a plot already holds a flower and `0` means it is empty. Flowers cannot be planted in adjacent plots. Given the flowerbed and an integer `n`, return `true` if `n` new flowers can be planted without breaking that rule.",
  example: {
    input: "flowerbed = [1,0,0,0,1], n = 1",
    output: "true",
    explanation: "Plant at index 2 → [1,0,1,0,1]. With n = 2 the answer is false - only index 2 is plantable.",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "The most literal solver: try to plant at each plot, undo the plant when the branch fails.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "search(i, need):",
        "    if need == 0: return True",
        "    if i is past the end: return False",
        "    left_ok = i is 0 or flowerbed[i-1] is 0",
        "    right_ok = i is last or flowerbed[i+1] is 0",
        "    if flowerbed[i] is 0 and left_ok and right_ok:",
        "        plant at i",
        "        if search(i+2, need-1): return True",
        "        unplant i                    # that branch failed",
        "    return search(i+1, need)",
        "return search(0, n)",
      ],
      code: `def can_place_flowers(flowerbed, n):
    def search(i, need):
        if need == 0:
            return True
        if i >= len(flowerbed):
            return False
        left_ok = i == 0 or flowerbed[i-1] == 0
        right_ok = i == len(flowerbed)-1 or flowerbed[i+1] == 0
        if flowerbed[i] == 0 and left_ok and right_ok:
            flowerbed[i] = 1
            if search(i + 2, need - 1):
                return True
            flowerbed[i] = 0
        return search(i + 1, need)
    return search(0, n)`,
      steps: [
        {
          title: "search(0, 1): plot 0 is taken",
          body:
            "The brute-force solver tries a plant at every plot and **undoes** it if that branch fails. `need` counts the flowers still missing - when it reaches 0 we are done.\n\nAt `i = 0`: `need = 1`, the index is in range, and `left_ok` / `right_ok` are true (the edges count as free), but `flowerbed[0] = 1` is not empty. The plant branch is skipped and the call becomes `search(1, 1)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "flowerbed",
              values: [1, 0, 0, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "1 = flower, 0 = empty",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "search(0, 1)", args: "need = 1", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "empty?", value: "False", state: "muted" },
                { name: "left_ok", value: "True" },
                { name: "right_ok", value: "True" },
              ],
            },
          ],
        },
        {
          title: "search(1, 1): left neighbor blocks",
          body:
            "Plot 1 is empty and the right neighbor is free, but `flowerbed[0] = 1` - a flower sits right next door, so `left_ok` is false.\n\nThe branch cannot plant; `search(2, 1)` goes on top of the stack and `search(1, 1)` waits for its result.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "flowerbed",
              values: [1, 0, 0, 0, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search(1, 1)", args: "need = 1", state: "active" },
                { name: "search(0, 1)", args: "waiting on search(1, 1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "empty?", value: "True" },
                { name: "left_ok", value: "False", state: "muted" },
                { name: "right_ok", value: "True" },
              ],
            },
          ],
        },
        {
          title: "search(2, 1): every check passes",
          body:
            "Now the three checks all succeed: `flowerbed[2] = 0`, the left neighbor `flowerbed[1] = 0`, the right neighbor `flowerbed[3] = 0`.\n\nThe condition is true - so the next thing the code does is plant, not skip.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "flowerbed",
              values: [1, 0, 0, 0, 1],
              states: { 1: "compare", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search(2, 1)", args: "need = 1", state: "active" },
                { name: "search(1, 1)", state: "waiting" },
                { name: "search(0, 1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "empty?", value: "True", state: "found" },
                { name: "left_ok", value: "True", state: "found" },
                { name: "right_ok", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Plant at 2, then need = 0",
          body:
            "Write the flower: `flowerbed[2] = 1`. The recursive call is `search(4, 0)` - it jumps two plots ahead because index 3 is now blocked - and `need` drops from 1 to 0.\n\nThe flower is tentative: if the deeper call returned false, the next line would set it back to 0.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "flowerbed (planted)",
              values: [1, 0, 1, 0, 1],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              caption: "the new flower at index 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search(4, 0)", args: "need = 0", state: "active" },
                { name: "search(2, 1)", args: "planted 2", state: "waiting" },
                { name: "search(1, 1)", state: "waiting" },
                { name: "search(0, 1)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "need - 1", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "need == 0 → return True",
          body:
            "The newest call hits the base case on its first line: no flowers left to place, so `search(4, 0)` returns `True` immediately - it does not even look at index 4.\n\nEach waiting frame receives that `True` through its `if search(...)` test.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search(4, 0)", args: "need = 0 → True", state: "returning" },
                { name: "search(2, 1)", state: "waiting" },
                { name: "search(1, 1)", state: "waiting" },
                { name: "search(0, 1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "return", value: "True", state: "found" }] },
          ],
        },
        {
          title: "True unwinds to the answer",
          body:
            "In `search(2, 1)` the call returned true, so `return True`. The same line repeats in `search(1, 1)` and `search(0, 1)` - the tentative flower is never removed.\n\nWorst case, though, the solver explores exponentially many plant/skip combinations. The greedy scan next does it in a single pass.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "flowerbed (final)",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 2: "found", 4: "visited" },
            },
            { kind: "answer", label: "return", value: "True", sub: "one flower fits at index 2" },
          ],
        },
      ],
    },
    {
      id: "zero-runs",
      name: "Count zero runs",
      tagline: "A stretch of L empty plots between flowers fits (L - 1) // 2 flowers. Add sentinels and count.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "padded = [0] + flowerbed + [0, 1]",
        "total, run = 0, 0",
        "for plot in padded:",
        "    if plot == 0:",
        "        run += 1",
        "    else:",
        "        total += (run - 1) // 2",
        "        run = 0",
        "return total >= n",
      ],
      code: `def can_place_flowers(flowerbed, n):
    padded = [0] + flowerbed + [0, 1]   # sentinels; the final 1 closes the last run
    total, run = 0, 0
    for plot in padded:
        if plot == 0:
            run += 1
        else:
            total += (run - 1) // 2
            run = 0
    return total >= n`,
      steps: [
        {
          title: "Pad the bed with sentinels",
          body:
            "Flip the question: instead of checking plots one by one, count how many flowers each **stretch of zeros** can hold. A run of `L` zeros between two flowers fits `(L - 1) // 2` flowers - the two end zeros are blocked, the rest alternate.\n\nEdges behave like interiors if we wrap the bed in zeros, and one extra 1 at the very end closes the last run: `padded = [0, 1, 0, 0, 0, 1, 0, 1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "padded",
              values: [0, 1, 0, 0, 0, 1, 0, 1],
              indexLabels: ["pad", 0, 1, 2, 3, 4, "pad", "pad"],
              caption: "small labels are original bed indices; pad = sentinel",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "total", value: "0" },
                { name: "run", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First run: run = 1",
          body:
            "Scan from the left. The first plot is a 0, so the current zero-run grows to 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "padded",
              values: [0, 1, 0, 0, 0, 1, 0, 1],
              indexLabels: ["pad", 0, 1, 2, 3, 4, "pad", "pad"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1", state: "active" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "A 1 closes the run: total += 0",
          body:
            "The next plot is a flower, so the run ends. Capacity: `(1 - 1) // 2 = 0` - one zero at the edge, right next to a flower, fits nothing. `total` stays 0 and `run` resets for the next stretch.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "padded",
              values: [0, 1, 0, 0, 0, 1, 0, 1],
              indexLabels: ["pad", 0, 1, 2, 3, 4, "pad", "pad"],
              states: { 0: "muted", 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "(1 − 1)", op: "//", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "run", value: "0 (reset)" },
              ],
            },
          ],
        },
        {
          title: "Middle run: three zeros",
          body: "Plots 2, 3 and 4 are all zeros, so the run keeps growing: `run = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "padded",
              values: [0, 1, 0, 0, 0, 1, 0, 1],
              indexLabels: ["pad", 0, 1, 2, 3, 4, "pad", "pad"],
              states: { 2: "active", 3: "active", 4: "active" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "3", state: "active" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Close it: (3 − 1) // 2 = 1",
          body:
            "The flower at index 5 ends the run. `(3 - 1) // 2 = 1` - exactly one flower fits in that gap. `total` becomes 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "padded",
              values: [0, 1, 0, 0, 0, 1, 0, 1],
              indexLabels: ["pad", 0, 1, 2, 3, 4, "pad", "pad"],
              states: { 2: "muted", 3: "muted", 4: "muted", 5: "active" },
              window: { from: 2, to: 5 },
            },
            { kind: "calc", left: "(3 − 1)", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1", state: "found" },
                { name: "run", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Trailing run contributes 0",
          body:
            "The trailing sentinel is a single zero; the appended 1 closes it: `(1 - 1) // 2 = 0`. No flower fits after index 5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "padded",
              values: [0, 1, 0, 0, 0, 1, 0, 1],
              indexLabels: ["pad", 0, 1, 2, 3, 4, "pad", "pad"],
              states: { 6: "active", 7: "compare" },
              window: { from: 6, to: 7 },
            },
            { kind: "calc", left: "(1 − 1)", op: "//", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "total = 1 >= n = 1 → true",
          body:
            "The bed can hold one flower in total, and one was requested: `1 >= 1` → `True`.\n\nFor `n = 2` the same count gives `1 >= 2` → `False`. The bed is scanned once - O(n) time, and O(n) space for the padded copy.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "padded (final)",
              values: [0, 1, 0, 0, 0, 1, 0, 1],
              indexLabels: ["pad", 0, 1, 2, 3, 4, "pad", "pad"],
              states: { 0: "muted", 1: "visited", 2: "found", 3: "found", 4: "found", 5: "visited", 6: "muted", 7: "muted" },
            },
            { kind: "answer", label: "return", value: "True", sub: "capacity 1 ≥ n = 1" },
          ],
        },
      ],
    },
    {
      id: "greedy-scan",
      name: "Greedy scan",
      tagline: "One left-to-right pass: plant whenever the plot and both neighbors are empty.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in range(len(flowerbed)):",
        "    empty = flowerbed[i] is 0",
        "    left_ok = i is 0 or flowerbed[i-1] is 0",
        "    right_ok = i is last or flowerbed[i+1] is 0",
        "    if empty and left_ok and right_ok:",
        "        plant at i",
        "        n -= 1",
        "return n <= 0",
      ],
      code: `def can_place_flowers(flowerbed, n):
    for i in range(len(flowerbed)):
        empty = flowerbed[i] == 0
        left_ok = i == 0 or flowerbed[i-1] == 0
        right_ok = i == len(flowerbed)-1 or flowerbed[i+1] == 0
        if empty and left_ok and right_ok:
            flowerbed[i] = 1
            n -= 1
    return n <= 0`,
      steps: [
        {
          title: "i = 0: already a flower",
          body:
            "The greedy rule: walk left to right and plant whenever the plot and **both** neighbors are empty. Planting as early as possible never hurts - a flower only blocks the plots next to it, and a later plot is never a better spot than the current one.\n\nAt `i = 0`, `empty = (flowerbed[0] == 0)` is `False` because the plot holds a 1, so the `if` fails and nothing is planted.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "flowerbed",
              values: [1, 0, 0, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "empty", value: "False", state: "muted" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: left neighbor is a flower",
          body:
            "Plot 1 is empty (`empty = True`), but `left_ok = (flowerbed[0] == 0)` is `False` - index 0 holds a flower.\n\nThe `and` already fails, so the plot stays empty and `i` advances.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "flowerbed",
              values: [1, 0, 0, 0, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "empty", value: "True" },
                { name: "left_ok", value: "False", state: "muted" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: left neighbor is free",
          body:
            "Plot 2 is empty and `flowerbed[1] = 0`, so `left_ok = True`. One neighbor down - the right side decides the plant.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "flowerbed",
              values: [1, 0, 0, 0, 1],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "empty", value: "True" },
                { name: "left_ok", value: "True", state: "found" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: right neighbor is free too",
          body:
            "`flowerbed[3] = 0`, so `right_ok = True`. All three conditions hold: `empty and left_ok and right_ok` is `True`.\n\nIndex 4 being a flower does not matter - only direct neighbors count.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "flowerbed",
              values: [1, 0, 0, 0, 1],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "empty", value: "True", state: "found" },
                { name: "left_ok", value: "True", state: "found" },
                { name: "right_ok", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Plant at 2",
          body:
            "The condition was true, so write the flower: `flowerbed[2] = 1`. The bed becomes `[1, 0, 1, 0, 1]` - and index 3 is blocked from now on.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why planting early is safe",
            text: "A flower only conflicts with its two direct neighbors, so filling the leftmost possible plot leaves the most room to the right. Skipping it can never allow more flowers later.",
          },
          visual: [
            {
              kind: "array",
              label: "flowerbed (planted)",
              values: [1, 0, 1, 0, 1],
              states: { 2: "found", 3: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "flowerbed[2]", value: "1", state: "new" }] },
          ],
        },
        {
          title: "One flower used: n = 0",
          body: "Decrement the counter - one of the requested flowers is now in the bed: `1 - 1 = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "flowerbed",
              values: [1, 0, 1, 0, 1],
              states: { 2: "found" },
            },
            { kind: "calc", label: "n after planting", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "n", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Loop ends: return n <= 0",
          body:
            "At `i = 3` the left check now fails (index 2 is a flower) and `i = 4` is occupied, so nothing else is planted. The final line checks the counter: `0 <= 0` → `True`.\n\nWith `n = 2` the same scan plants only that one flower and ends with `n = 1` → `False`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "flowerbed (final)",
              values: [1, 0, 1, 0, 1],
              states: { 0: "visited", 1: "out", 2: "found", 3: "out", 4: "visited" },
            },
            { kind: "answer", label: "return", value: "True", sub: "n = 1 · the same scan returns False for n = 2" },
          ],
        },
      ],
    },
  ],
};
