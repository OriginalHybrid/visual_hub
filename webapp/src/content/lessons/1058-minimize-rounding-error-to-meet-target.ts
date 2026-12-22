import type { Lesson } from "../../lib/types";

export const minimizeRoundingError: Lesson = {
  question: 1058,
  statement:
    "Each price is a decimal string with exactly 3 digits after the dot. Round every price either down (floor) or up (ceil) so the rounded values sum to exactly `target`, and minimize the total rounding error - the sum of absolute differences between each price and its rounded value. Return the minimum error as a string with exactly 3 decimals, or `\"-1\"` if no rounding can hit the target.",
  example: {
    input: 'prices = ["0.700","2.800","4.900"], target = 8',
    output: '"1.000"',
    explanation:
      "Round to [0, 3, 5]: 0 + 3 + 5 = 8 and the error is 0.7 + 0.2 + 0.1 = 1.0.",
  },
  tags: ["Array", "Math", "String", "Greedy", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Try every rounding",
      tagline: "Each price goes up or down - enumerate all 2^n combinations and keep the cheapest one that hits the target.",
      time: "O(n · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "def minimize_error(prices, target):",
        "    ps = [float(p) for p in prices]",
        "    best = infinity",
        "    for mask in range(2^n):",
        "        chosen = [ceil(p) if bit i else floor(p)]",
        "        total = sum(chosen)",
        "        if total == target:",
        "            error = sum(|chosen[i] - ps[i]|)",
        "            best = min(best, error)",
        '    return "-1" if best == infinity else f"{best:.3f}"',
      ],
      code: `import math

def minimize_error(prices, target):
    ps = [float(p) for p in prices]
    best = float("inf")
    for mask in range(1 << len(ps)):
        chosen = [math.ceil(p) if mask >> i & 1 else math.floor(p) for i, p in enumerate(ps)]
        total = sum(chosen)
        if total == target:
            error = sum(abs(c - p) for c, p in zip(chosen, ps))
            best = min(best, error)
    return "-1" if best == float("inf") else f"{best:.3f}"`,
      steps: [
        {
          title: "Each price offers two choices",
          body:
            "A price is a string like `0.700`; parse it to `0.7`. Rounding can only send it to `floor = 0` or `ceil = 1` - never anywhere else.\n\nThe same split gives the overall bounds: all floors sum to `0 + 2 + 4 = 6`, all ceils to `1 + 3 + 5 = 9`, so only targets in `[6, 9]` are reachable at all.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: ["0.700", "2.800", "4.900"],
              caption: "strings, parsed to floats",
            },
            {
              kind: "hash",
              label: "floor / ceil per price",
              entries: [
                { key: "0.700", value: "floor 0 · ceil 1" },
                { key: "2.800", value: "floor 2 · ceil 3" },
                { key: "4.900", value: "floor 4 · ceil 5" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "8" }] },
          ],
        },
        {
          title: "2³ = 8 roundings to try",
          body:
            "Each of the 3 prices independently rounds down or up, so there are `2^3 = 8` complete roundings. Bit `i` of a mask says: round price `i` up.\n\nBrute force tries every mask, keeps those whose rounded sum equals `target`, and remembers the smallest error.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: ["0.700", "2.800", "4.900"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", label: "masks", left: "2", op: "^", right: "3", result: "8" },
            { kind: "vars", items: [{ name: "mask range", value: "000₂ … 111₂" }] },
          ],
        },
        {
          title: "Mask 000₂: all floors → 6",
          body:
            "All bits are 0, so `chosen = [floor(0.7), floor(2.8), floor(4.9)] = [0, 2, 4]`.\n\nCompute the total first: `0 + 2 + 4 = 6`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: [0, 2, 4],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "floor of each price",
            },
            { kind: "calc", label: "total", left: "0 + 2", op: "+", right: "4", result: "6" },
          ],
        },
        {
          title: "6 ≠ 8 → skip this mask",
          body:
            "Compare the computed total with the target: `6 == 8` is false. The `if` fails, so `error` is never computed and `best` stays ∞.\n\nRounding everything down can never reach 8.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "==",
              right: "8",
              result: "false",
              verdict: "too-small",
              verdictText: "6 < 8 → skip this mask",
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Mask 110₂: two ceils → 8",
          body:
            "Round price 0 down (0), price 1 up (3) and price 2 up (5): `chosen = [0, 3, 5]`.\n\nThe total is `0 + 3 + 5 = 8` - exactly the target, so the `if` passes and this mask becomes a candidate.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: [0, 3, 5],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "found", 2: "found" },
              caption: "down, up, up",
            },
            {
              kind: "calc",
              label: "total",
              left: "0 + 3",
              op: "+",
              right: "5",
              result: "8",
              verdict: "match",
              verdictText: "equals target 8",
            },
          ],
        },
        {
          title: "Error of mask 110₂: 0.7 + 0.2 + 0.1",
          body:
            "For each price take the distance between rounded and original: `|0 - 0.7| = 0.7`, `|3 - 2.8| = 0.2`, `|5 - 4.9| = 0.1`.\n\nSum them: `0.7 + 0.2 + 0.1 = 1.0`, so `best = min(∞, 1.0) = 1.0`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: ["0.700", "2.800", "4.900"],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "rounded to 0, 3, 5",
            },
            {
              kind: "calc",
              label: "error",
              left: "0.7 + 0.2",
              op: "+",
              right: "0.1",
              result: "1.000",
              verdict: "match",
              verdictText: "first candidate → best = 1.000",
            },
            { kind: "vars", items: [{ name: "best", value: "1.000", state: "found" }] },
          ],
        },
        {
          title: "Mask 101₂: also 8, error 1.2",
          body:
            "Round price 0 up (1), price 1 down (2), price 2 up (5): the total is `1 + 2 + 5 = 8` again.\n\nBut the error is `0.3 + 0.8 + 0.1 = 1.2`, and `1.2 > 1.0` - `best` keeps its old value.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: [1, 2, 5],
              indexLabels: [0, 1, 2],
              states: { 0: "found", 1: "active", 2: "found" },
              caption: "up, down, up",
            },
            {
              kind: "calc",
              label: "error",
              left: "1.2",
              op: ">",
              right: "1.0",
              result: "true",
              verdictText: "worse → best stays 1.000",
            },
            { kind: "vars", items: [{ name: "best", value: "1.000" }] },
          ],
        },
        {
          title: "Mask 011₂: also 8, error 1.4",
          body:
            "Round price 0 up (1), price 1 up (3), price 2 down (4): total `1 + 3 + 4 = 8`, error `0.3 + 0.2 + 0.9 = 1.4`.\n\nStill worse than 1.0, so `best` does not move.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: [1, 3, 4],
              indexLabels: [0, 1, 2],
              states: { 0: "found", 1: "found", 2: "active" },
              caption: "up, up, down",
            },
            {
              kind: "calc",
              label: "error",
              left: "1.4",
              op: ">",
              right: "1.0",
              result: "true",
              verdictText: "worse → best stays 1.000",
            },
            { kind: "vars", items: [{ name: "best", value: "1.000" }] },
          ],
        },
        {
          title: "Return best, formatted",
          body:
            "The remaining masks total 7 (exactly one ceil) or 9 (all ceils), so they never match 8. The winner is mask 110₂ with error 1.0.\n\nFormat to exactly 3 decimals: `\"1.000\"`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: ["0.700", "2.800", "4.900"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"1.000"', sub: "mask 110₂ · rounded to [0, 3, 5]" },
          ],
        },
      ],
    },
    {
      id: "sort-greedy",
      name: "Sort fractions + greedy",
      tagline: "Start with all floors, then upgrade the prices with the largest fractions to ceils - each upgrade is cheapest there.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def minimize_error(prices, target):",
        "    ps = [float(p) for p in prices]",
        "    lower = sum(floor(p))",
        "    upper = sum(ceil(p))",
        '    if target < lower or target > upper: return "-1"',
        "    need = target - lower            # prices to round up",
        "    fracs = sorted fractions, largest first",
        "    error = sum(1 - f for f in fracs[:need])",
        "    error += sum(f for f in fracs[need:])",
        '    return f"{error:.3f}"',
      ],
      code: `import math

def minimize_error(prices, target):
    ps = [float(p) for p in prices]
    lower = sum(math.floor(p) for p in ps)
    upper = sum(math.ceil(p) for p in ps)
    if target < lower or target > upper:
        return "-1"
    need = target - lower
    fracs = sorted((p - math.floor(p) for p in ps), reverse=True)
    error = sum(1 - f for f in fracs[:need])
    error += sum(f for f in fracs[need:])
    return f"{error:.3f}"`,
      steps: [
        {
          title: "Floors: lower bound 6",
          body:
            "Rounding every price down gives the smallest possible sum: `floor(0.7) + floor(2.8) + floor(4.9) = 0 + 2 + 4 = 6`.\n\nNo rounding can go below `lower = 6`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "floors",
              values: [0, 2, 4],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", label: "lower", left: "0 + 2", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "target", value: "8" }] },
          ],
        },
        {
          title: "Ceils: upper bound 9",
          body:
            "Rounding everything up gives the largest sum: `1 + 3 + 5 = 9`.\n\nSo the target must satisfy `6 ≤ target ≤ 9`; anything outside is impossible.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ceils",
              values: [1, 3, 5],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", label: "upper", left: "1 + 3", op: "+", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "target", value: "8" }] },
          ],
        },
        {
          title: "8 is inside [6, 9]",
          body:
            "Check both inequalities: `6 ≤ 8` is true and `8 ≤ 9` is true, so we do not return `\"-1\"`.\n\nFor contrast, `target = 10` would fail the second test.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "≤",
              right: "8",
              result: "true",
              verdict: "match",
              verdictText: "and 8 ≤ 9 → feasible",
            },
          ],
        },
        {
          title: "Exactly 2 prices must round up",
          body:
            "Start from the all-floor sum 6. Switching a non-integer price to its ceil adds exactly 1, so the number of round-ups is forced: `need = target - lower = 8 - 6 = 2`.\n\nWith 3 prices that means 2 up and 1 down.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "6", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "need", value: "2 round up", state: "found" },
                { name: "so", value: "1 rounds down" },
              ],
            },
          ],
        },
        {
          title: "Fractions, largest first: 0.9, 0.8, 0.7",
          body:
            "Rounding a price up costs `1 - frac`, rounding it down costs `frac` - and the two costs add to 1. So the **largest fractions** are the cheapest to round up.\n\nSort descending: `[0.9, 0.8, 0.7]` - these belong to prices 2, 1 and 0.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "fracs (sorted desc)",
              values: [0.9, 0.8, 0.7],
              indexLabels: [2, 1, 0],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "the small label under each cell is the original price index",
            },
            { kind: "vars", items: [{ name: "need", value: "2" }] },
          ],
        },
        {
          title: "Cost of each ceil: 0.1, 0.2, 0.3",
          body:
            "Compute `1 - f` for every fraction: `1 - 0.9 = 0.1`, `1 - 0.8 = 0.2`, `1 - 0.7 = 0.3`.\n\nThe first `need = 2` are the cheapest upgrades - 0.9 and 0.8 - so those round up and 0.7 rounds down.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "fracs",
              values: [0.9, 0.8, 0.7],
              indexLabels: [2, 1, 0],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "up #1", index: 0 }, { name: "up #2", index: 1, tone: "mint" }, { name: "down", index: 2, tone: "muted" }],
            },
            { kind: "calc", left: "1", op: "−", right: "0.9", result: "0.1" },
            {
              kind: "vars",
              items: [
                { name: "ceil 0.8 costs", value: "0.2" },
                { name: "ceil 0.7 costs", value: "0.3" },
              ],
            },
          ],
        },
        {
          title: "Error = 0.3 + 0.7 = 1.000",
          body:
            "The two round-ups cost `0.1 + 0.2 = 0.3`; the remaining price 0.7 rounds down and costs `0.7`.\n\nTotal `0.3 + 0.7 = 1.0` - and the rounded values `0 + 3 + 5` still sum to 8.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "error", left: "0.3", op: "+", right: "0.7", result: "1.000" },
            { kind: "vars", items: [{ name: "rounded", value: "0 + 3 + 5 = 8", state: "found" }] },
          ],
        },
        {
          title: 'Return "1.000"',
          body:
            "Format to three decimals and return. One sort is all the work: `O(n log n)` time, `O(n)` space.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: '"1.000"', sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "quickselect",
      name: "Quickselect",
      tagline: "Only the k smallest fractions matter - partition around a pivot until exactly those sit at the front. No full sort.",
      time: "O(n) on average",
      space: "O(n)",
      pseudocode: [
        "def minimize_error(prices, target):",
        "    ps = floats; lower = Σ floor; upper = Σ ceil",
        '    if not lower <= target <= upper: return "-1"',
        "    k = upper - target            # prices that round down",
        "    fracs = fractional parts of non-integer prices",
        "    partition fracs around a pivot (smaller to the left)",
        "    if pivot index == k: the k smallest are in front",
        "    if pivot index > k: continue on the left half",
        "    else: continue on the right half",
        "    error = Σ fracs[:k] + Σ (1 - f) for the rest",
        '    return f"{error:.3f}"',
      ],
      code: `import math, random

def minimize_error(prices, target):
    ps = [float(p) for p in prices]
    lower = sum(math.floor(p) for p in ps)
    upper = sum(math.ceil(p) for p in ps)
    if not lower <= target <= upper:
        return "-1"
    k = upper - target
    fracs = [p - math.floor(p) for p in ps if p != math.floor(p)]
    random.shuffle(fracs)
    lo, hi = 0, len(fracs) - 1
    while lo <= hi:
        pivot, store = fracs[hi], lo
        for i in range(lo, hi):
            if fracs[i] < pivot:
                fracs[store], fracs[i] = fracs[i], fracs[store]
                store += 1
        fracs[store], fracs[hi] = fracs[hi], fracs[store]
        if store == k: break
        lo, hi = (lo, store - 1) if store > k else (store + 1, hi)
    error = sum(fracs[:k]) + sum(1 - f for f in fracs[k:])
    return f"{error:.3f}"`,
      steps: [
        {
          title: "Floors: lower bound 6",
          body:
            "Add the floors: `0 + 2 + 4 = 6`. That is the smallest sum any rounding can produce.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "floors", values: [0, 2, 4], indexLabels: [0, 1, 2] },
            { kind: "calc", label: "lower", left: "0 + 2", op: "+", right: "4", result: "6" },
          ],
        },
        {
          title: "Ceils: upper bound 9",
          body: "And the ceils: `1 + 3 + 5 = 9` - the largest possible sum.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "ceils", values: [1, 3, 5], indexLabels: [0, 1, 2] },
            { kind: "calc", label: "upper", left: "1 + 3", op: "+", right: "5", result: "9" },
          ],
        },
        {
          title: "8 is inside [6, 9]",
          body:
            "`6 ≤ 8` and `8 ≤ 9` both hold, so a valid rounding exists and we do not return `\"-1\"`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "≤",
              right: "8",
              result: "true",
              verdict: "match",
              verdictText: "and 8 ≤ 9 → feasible",
            },
          ],
        },
        {
          title: "k = 9 − 8 = 1 price rounds down",
          body:
            "Count from the top: `k = upper - target = 9 - 8 = 1` price must round **down** (equivalently 2 round up).\n\nWe need the `k` **smallest** fractions at the front - those are cheapest to round down. A full sort is overkill: quickselect finds exactly them in linear time on average.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "8", result: "1" },
            { kind: "vars", items: [{ name: "k", value: "1 rounds down", state: "found" }, { name: "equivalently", value: "2 round up" }] },
          ],
        },
        {
          title: "Fractions: 0.7, 0.8, 0.9",
          body:
            "Only non-integer prices contribute a fraction: `[0.7, 0.8, 0.9]`. Right after building the list it is shuffled so pivots are random - suppose the shuffle gives `[0.9, 0.7, 0.8]`.\n\nThe working range is `lo = 0` … `hi = 2`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "fracs (after shuffle)",
              values: [0.9, 0.7, 0.8],
              indexLabels: [2, 0, 1],
              caption: "cell → fraction · label → original price index",
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "Pivot = 0.8, store = 0",
          body:
            "Partition around the last element: `pivot = fracs[hi] = 0.8`. `store` is where the next smaller element will go, starting at `lo = 0`.\n\nNothing has been compared yet - the next two steps scan `i = 0` and `i = 1`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "fracs",
              values: [0.9, 0.7, 0.8],
              indexLabels: [2, 0, 1],
              pointers: [
                { name: "i", index: 0 },
                { name: "store", index: 0, tone: "mint" },
                { name: "pivot", index: 2 },
              ],
            },
            { kind: "vars", items: [{ name: "pivot", value: "0.8" }, { name: "store", value: "0" }] },
          ],
        },
        {
          title: "i = 0: is 0.9 < 0.8?",
          body:
            "Compare the current element with the pivot: `0.9 < 0.8` is false.\n\nSo 0.9 stays put and `store` does not move.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "fracs",
              values: [0.9, 0.7, 0.8],
              indexLabels: [2, 0, 1],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "store", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "0.9", op: "<", right: "0.8", result: "false", verdictText: "no swap" },
          ],
        },
        {
          title: "i = 1: is 0.7 < 0.8? → swap",
          body:
            "`0.7 < 0.8` is true, so swap `fracs[store]` and `fracs[i]`: positions 0 and 1 exchange → `[0.7, 0.9, 0.8]`, and `store` becomes 1.\n\nOne small element has been pushed to the front.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "fracs",
              values: [0.7, 0.9, 0.8],
              indexLabels: [0, 2, 1],
              states: { 0: "found", 1: "active", 2: "active" },
              pointers: [{ name: "store", index: 0, tone: "mint" }, { name: "i", index: 1 }],
            },
            { kind: "calc", left: "0.7", op: "<", right: "0.8", result: "true", verdict: "match", verdictText: "swap → store = 1" },
          ],
        },
        {
          title: "Put the pivot at store",
          body:
            "After the scan, swap `fracs[store]` with `fracs[hi]`: positions 1 and 2 exchange → `[0.7, 0.8, 0.9]`.\n\nEverything left of index 1 is smaller than 0.8; everything right is larger.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "fracs",
              values: [0.7, 0.8, 0.9],
              indexLabels: [0, 1, 2],
              states: { 0: "found", 1: "active", 2: "visited" },
            },
          ],
        },
        {
          title: "store = 1 = k → done",
          body:
            "The pivot landed exactly at index `k = 1`, so the first `k` cells are the k smallest fractions: `[0.7]`.\n\nNo need to touch the right half - that is the entire saving over sorting.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "fracs",
              values: [0.7, 0.8, 0.9],
              indexLabels: [0, 1, 2],
              window: { from: 0, to: 0 },
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "store", value: "1" }, { name: "k", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Error = 0.7 + 0.2 + 0.1",
          body:
            "The k smallest round down and cost their fraction: `0.7`. The rest round up and cost `1 - f`: `1 - 0.8 = 0.2` and `1 - 0.9 = 0.1`.\n\nSum: `0.7 + 0.2 + 0.1 = 1.0`.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "fracs",
              values: [0.7, 0.8, 0.9],
              states: { 0: "found", 1: "active", 2: "active" },
              caption: "down · up · up",
            },
            { kind: "calc", label: "error", left: "0.7 + 0.2", op: "+", right: "0.1", result: "1.000" },
          ],
        },
        {
          title: 'Return "1.000"',
          body:
            "Format to three decimals: `\"1.000\"`. Quickselect is `O(n)` on average (the shuffle makes bad pivots unlikely) and `O(n)` space - the same answer as sorting, without the sort.",
          pseudoLine: 11,
          codeLine: 23,
          visual: [{ kind: "answer", label: "return", value: '"1.000"', sub: "O(n) average time · O(n) space" }],
        },
      ],
    },
  ],
};
