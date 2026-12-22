import type { Lesson } from "../../lib/types";

export const minimumSpaceWastedFromPackaging: Lesson = {
  question: 1889,
  statement:
    "You are given `packages`, the sizes of the items to ship, and `boxes`, where `boxes[i]` lists the box sizes offered by supplier `i`. Choose exactly one supplier: every package goes into its own box that is at least as large as the package. Return the minimum total wasted space (box size minus package size) modulo 10⁹+7, or `-1` if no supplier can ship everything.",
  example: {
    input: "packages = [2, 3, 5], boxes = [[4, 8], [2, 8]]",
    output: "6",
    explanation:
      "Supplier 0: 2→4, 3→4, 5→8 wastes 2 + 1 + 3 = 6. Supplier 1: 2→2, 3→8, 5→8 wastes 0 + 5 + 3 = 8. Minimum is 6.",
  },
  tags: ["Array", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "For every package, scan the supplier's boxes for the first one that fits.",
      time: "O(m · n · k)",
      space: "O(1)",
      pseudocode: [
        "sort packages",
        "best = INF",
        "for box in boxes:",
        "    sort box",
        "    if box[-1] < packages[-1]: continue",
        "    waste = 0",
        "    for p in packages:",
        "        find smallest b in box with b >= p",
        "        waste += b - p",
        "    best = min(best, waste)",
        "return -1 if best == INF else best % MOD",
      ],
      code: `def min_wasted(packages, boxes):
    packages.sort()
    best = float("inf")
    for box in boxes:
        box.sort()
        if box[-1] < packages[-1]:
            continue
        waste = 0
        for p in packages:
            for b in box:
                if b >= p:
                    waste += b - p
                    break
        best = min(best, waste)
    return -1 if best == float("inf") else best % (10**9 + 7)`,
      steps: [
        {
          title: "Sort the packages",
          body:
            "Sorting `packages` puts the hardest item - the largest - at the end, so one check against it tells us whether a supplier can possibly work.\n\n`best` starts at infinity: no supplier has been evaluated yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5] },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Supplier 0: boxes [4, 8]",
          body:
            "Sort this supplier's boxes, then compare its largest box with the largest package: `8 >= 5`, so supplier 0 can ship everything.\n\nIf the largest box were smaller, the whole supplier would be skipped immediately.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "box (sorted)",
              values: [4, 8],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "largest box", value: "8" },
                { name: "largest package", value: "5" },
              ],
            },
          ],
        },
        {
          title: "p = 2 → 4 fits → +2",
          body:
            "Scan the boxes for the first one `>= 2`: it is 4. That box is used, so add the waste `4 - 2 = 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "box",
              values: [4, 8],
              states: { 0: "found" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "waste", value: "2" }] },
          ],
        },
        {
          title: "p = 3 → 4 fits → +1",
          body:
            "The next package is 3; 4 is still the first box that fits. Add `4 - 3 = 1`, so `waste = 3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "box",
              values: [4, 8],
              states: { 0: "found" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "waste", value: "3" }] },
          ],
        },
        {
          title: "p = 5 → skip 4, use 8 → +3",
          body:
            "For 5 the scan checks 4 first - `4 < 5`, too small - then reaches 8. Add `8 - 5 = 3`, so `waste = 6`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "box",
              values: [4, 8],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "b", index: 1 }],
            },
            { kind: "calc", left: "8", op: "−", right: "5", result: "3" },
            { kind: "vars", items: [{ name: "waste", value: "6" }] },
          ],
        },
        {
          title: "Supplier 0 total 6 → best = 6",
          body:
            "All packages are placed with supplier 0 for a total waste of 6. `best = min(∞, 6) = 6`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "supplier 0 waste", value: "6" }, { name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Supplier 1: p = 2 fits the 2",
          body:
            "Supplier 1 offers `[2, 8]`. Package 2 fits exactly in box 2, so the waste is `2 - 2 = 0`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "box",
              values: [2, 8],
              states: { 0: "found" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "waste", value: "0" }] },
          ],
        },
        {
          title: "Supplier 1: p = 3 → 8 → +5",
          body:
            "The box 2 is too small for 3, so the scan lands on 8: `8 - 3 = 5`. Running waste: 5.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "box",
              values: [2, 8],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "b", index: 1 }],
            },
            { kind: "calc", left: "8", op: "−", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "waste", value: "5" }] },
          ],
        },
        {
          title: "p = 5 → 8 → +3 → supplier total 8",
          body:
            "`8 - 5 = 3`, so supplier 1 totals `0 + 5 + 3 = 8`. That is worse than 6, so `best` stays 6.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "5", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "supplier 1 waste", value: "8" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Minimum waste = 6",
          body:
            "Every supplier was tried and supplier 0 wins with 6. Return `6 % (10**9 + 7) = 6`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "supplier 0 · 2 + 1 + 3" }],
        },
      ],
    },
    {
      id: "binary-search-per-package",
      name: "Binary search per package",
      tagline: "Sort each supplier's boxes, then bisect for every package instead of scanning.",
      time: "O(m·k log k + m·n log k)",
      space: "O(1)",
      pseudocode: [
        "sort packages",
        "best = INF",
        "for box in boxes:",
        "    sort box",
        "    if box[-1] < packages[-1]: continue",
        "    waste = 0",
        "    for p in packages:",
        "        i = bisect_left(box, p)",
        "        waste += box[i] - p",
        "    best = min(best, waste)",
        "return -1 if best == INF else best % MOD",
      ],
      code: `import bisect

def min_wasted(packages, boxes):
    packages.sort()
    best = float("inf")
    for box in boxes:
        box.sort()
        if box[-1] < packages[-1]:
            continue
        waste = 0
        for p in packages:
            i = bisect.bisect_left(box, p)
            waste += box[i] - p
        best = min(best, waste)
    return -1 if best == float("inf") else best % (10**9 + 7)`,
      steps: [
        {
          title: "Sort the packages",
          body:
            "The package order never changes, so sort once up front: `[2, 3, 5]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5] },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Supplier 0: [4, 8] passes the check",
          body:
            "After sorting the boxes, `box[-1] = 8` and `packages[-1] = 5` - since `8 >= 5` this supplier is viable.\n\nOnly the largest box matters for this feasibility test.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5], states: { 2: "active" } },
            { kind: "array", label: "box", values: [4, 8], states: { 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "box[-1]", value: "8" },
                { name: "packages[-1]", value: "5" },
              ],
            },
          ],
        },
        {
          title: "p = 2 → i = 0 → 4 → +2",
          body:
            "`bisect_left([4, 8], 2)` returns 0: index 0 is the first box that can hold 2. Add `4 - 2 = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5], states: { 0: "active" } },
            {
              kind: "array",
              label: "box",
              values: [4, 8],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "waste", value: "2" }] },
          ],
        },
        {
          title: "p = 3 → i = 0 → 4 → +1",
          body:
            "`bisect_left([4, 8], 3)` is still 0. Add `4 - 3 = 1`: `waste = 3`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5], states: { 1: "active" } },
            {
              kind: "array",
              label: "box",
              values: [4, 8],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "waste", value: "3" }] },
          ],
        },
        {
          title: "p = 5 → i = 1 → 8 → +3",
          body:
            "Now `bisect_left([4, 8], 5)` skips 4 and returns 1. Add `8 - 5 = 3`: `waste = 6`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5], states: { 2: "active" } },
            {
              kind: "array",
              label: "box",
              values: [4, 8],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "8", op: "−", right: "5", result: "3" },
            { kind: "vars", items: [{ name: "waste", value: "6" }] },
          ],
        },
        {
          title: "Supplier 0 total 6 → best = 6",
          body: "Three binary searches, total waste 6. `best = 6`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "supplier 0 waste", value: "6" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Supplier 1: p = 2 → i = 0 → +0",
          body:
            "Boxes `[2, 8]`: `bisect_left([2, 8], 2)` returns 0, and `2 - 2 = 0`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5], states: { 0: "active" } },
            {
              kind: "array",
              label: "box",
              values: [2, 8],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "waste", value: "0" }] },
          ],
        },
        {
          title: "p = 3 → i = 1 → 8 → +5",
          body:
            "`bisect_left([2, 8], 3)` returns 1 - box 2 is too small. Add `8 - 3 = 5`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5], states: { 1: "active" } },
            {
              kind: "array",
              label: "box",
              values: [2, 8],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "8", op: "−", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "waste", value: "5" }] },
          ],
        },
        {
          title: "p = 5 → i = 1 → +3 → 8",
          body:
            "`8 - 5 = 3`, so supplier 1 totals 8. `best = min(6, 8) = 6`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "5", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "supplier 1 waste", value: "8" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Minimum waste = 6",
          body: "Return 6 modulo 10⁹+7 - which is still 6.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "supplier 0 · 2 + 1 + 3" }],
        },
      ],
    },
    {
      id: "box-sweep",
      name: "Box sweep with bisect",
      tagline: "Sort packages once, walk each supplier's boxes left to right, and charge each box for the packages it covers.",
      time: "O(n log n + m·k log k + m·(n + k log n))",
      space: "O(1)",
      pseudocode: [
        "sort packages",
        "best = INF",
        "for box in boxes:",
        "    sort box",
        "    if box[-1] < packages[-1]: continue",
        "    wasted = left = 0",
        "    for b in box:",
        "        right = bisect_right(packages, b, left)",
        "        wasted += b * (right - left)",
        "        left = right",
        "    best = min(best, wasted)",
        "return -1 if best == INF else (best - sum(packages)) % MOD",
      ],
      code: `import bisect

def min_wasted(packages, boxes):
    MOD = 10**9 + 7
    packages.sort()
    total = sum(packages)
    best = float("inf")
    for box in boxes:
        box.sort()
        if box[-1] < packages[-1]:
            continue
        wasted = left = 0
        for b in box:
            right = bisect.bisect_right(packages, b, left)
            wasted += b * (right - left)
            left = right
        best = min(best, wasted)
    return -1 if best == float("inf") else (best - total) % MOD`,
      steps: [
        {
          title: "Sort the packages",
          body:
            "`packages = [2, 3, 5]` and `total = 10`.\n\nSorted order is what makes the left-to-right sweep work: once a box is too small for a package, it is too small for every package after it.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "10" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Supplier 0: [4, 8] passes the check",
          body:
            "`8 >= 5`, so supplier 0 can cover every package. Start with `wasted = 0` and `left = 0` - nothing assigned yet.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "packages", values: [2, 3, 5], states: { 2: "active" } },
            { kind: "array", label: "box", values: [4, 8], states: { 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "wasted", value: "0" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "b = 4 → right = 2",
          body:
            "For box size 4, `bisect_right(packages, 4, left=0)` returns 2: packages at indices 0 and 1 (2 and 3) fit, index 2 (5) does not.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 0: "found", 1: "found", 2: "muted" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "array", label: "box", values: [4, 8], states: { 0: "active" } },
          ],
        },
        {
          title: "Capacity: 4 × 2 = 8",
          body:
            "Box 4 serves 2 packages, so it contributes `4 × 2 = 8` to the capacity total. Advance `left` to 2.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "2", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "wasted", value: "8" },
                { name: "left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "b = 8 → right = 3",
          body:
            "From `left = 2`, `bisect_right(packages, 8, 2)` returns 3 - the last package, 5, also fits.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [
                { name: "left", index: 2 },
              ],
              caption: "right = 3 (bisect_right - one past the end)",
            },
            { kind: "array", label: "box", values: [4, 8], states: { 1: "active" } },
          ],
        },
        {
          title: "Capacity: 8 × 1 = 8 → total 16",
          body:
            "Box 8 serves 1 package: `8 × 1 = 8`. Supplier 0's capacity total is `8 + 8 = 16`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "8", op: "×", right: "1", result: "8" },
            { kind: "vars", items: [{ name: "wasted", value: "16" }] },
          ],
        },
        {
          title: "Supplier 0: 16 − 10 = 6",
          body:
            "`wasted` counted the space the boxes provide; the packages themselves take 10 of it. Real waste: `16 - 10 = 6`.\n\n`best` keeps 16 for now - the subtraction happens once at the end.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "16", op: "−", right: "10", result: "6" },
            { kind: "vars", items: [{ name: "best (capacity)", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Supplier 1: b = 2 → right = 1",
          body:
            "Boxes `[2, 8]`, starting at `left = 0`. Only package 2 fits in box 2, so `right = 1` and the capacity is `2 × 1 = 2`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 0: "found", 1: "muted", 2: "muted" },
              pointers: [{ name: "right", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "wasted", value: "2" }] },
          ],
        },
        {
          title: "b = 8 → right = 3 → +16",
          body:
            "From `left = 1`, box 8 covers packages 3 and 5: `right = 3`, capacity `8 × 2 = 16`.\nSupplier 1's capacity total: `2 + 16 = 18`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "packages",
              values: [2, 3, 5],
              states: { 0: "out", 1: "found", 2: "found" },
              caption: "right = 3 (bisect_right - one past the end)",
            },
            { kind: "calc", left: "8", op: "×", right: "2", result: "16" },
            { kind: "vars", items: [{ name: "wasted", value: "18" }] },
          ],
        },
        {
          title: "18 − 10 = 8 > 6 → best stays 16",
          body:
            "Supplier 1 would waste `18 - 10 = 8`, worse than supplier 0's 6, so `best` is unchanged.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "18", op: "−", right: "10", result: "8", verdict: "too-big", verdictText: "8 > 6 · keep supplier 0" },
            { kind: "vars", items: [{ name: "best (capacity)", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Minimum waste = 6",
          body:
            "`(16 - 10) % (10⁹ + 7) = 6`. `left` only moves forward, so the sweep is linear per supplier after sorting.",
          pseudoLine: 12,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why subtract at the end",
            text: "Summing b × (right − left) counts the full box capacity. Subtracting total package size once turns it into wasted space, avoiding a per-box prefix lookup.",
          },
          visual: [{ kind: "answer", label: "return", value: "6", sub: "(16 − 10) mod 10⁹+7" }],
        },
      ],
    },
  ],
};
