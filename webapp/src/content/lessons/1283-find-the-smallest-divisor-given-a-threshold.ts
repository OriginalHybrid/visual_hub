import type { Lesson } from "../../lib/types";

export const findTheSmallestDivisor: Lesson = {
  question: 1283,
  statement:
    "Given an array of integers `nums` and an integer `threshold`, pick a positive divisor `d`. Every number becomes `ceil(num / d)` and the results are summed. Return the smallest `d` for which that sum is at most `threshold`.",
  example: {
    input: "nums = [1, 2, 5, 9], threshold = 6",
    output: "5",
    explanation:
      "At d = 5 the sum is 1 + 1 + 1 + 2 = 5 ≤ 6. At d = 4 it is 1 + 1 + 2 + 3 = 7 > 6, so 5 is the smallest divisor that fits.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan over divisors",
      tagline: "Try d = 1, 2, 3, ... and return the first divisor whose rounded-up sum fits.",
      time: "O(n · max(nums))",
      space: "O(1)",
      pseudocode: [
        "for d from 1 to max(nums):",
        "    total = sum(ceil(x / d) for x in nums)",
        "    if total <= threshold:",
        "        return d",
        "return max(nums)   # never reached: d = max(nums) fits",
      ],
      code: `def smallest_divisor(nums, threshold):
    for d in range(1, max(nums) + 1):
        total = 0
        for x in nums:
            total += (x - 1) // d + 1
        if total <= threshold:
            return d
    return max(nums)`,
      steps: [
        {
          title: "Try divisors from 1 upward",
          body:
            "The divisor is a knob: a bigger `d` can only shrink each `ceil(x / d)`, so the sum can only go down. We want the **smallest** `d` that brings the sum to `threshold = 6` or below.\n\nThe most literal plan is to test `d = 1, 2, 3, ...` in order and stop at the first one that fits.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 5, 9] },
            {
              kind: "vars",
              items: [
                { name: "threshold", value: "6" },
                { name: "max(nums)", value: "9" },
              ],
            },
          ],
        },
        {
          title: "d = 1: total = 1+2+5+9",
          body:
            "Dividing by 1 changes nothing, so each `ceil(x / 1)` is just `x`. Sum them: `1 + 2 + 5 + 9 = 17`.\n\nCompute the whole total first - the comparison with the threshold comes in the next step.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ceil(x / 1)",
              values: [1, 2, 5, 9],
              indexLabels: [1, 2, 5, 9],
              caption: "small label = nums value",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "17" },
                { name: "threshold", value: "6" },
              ],
            },
          ],
        },
        {
          title: "17 > 6 → reject d = 1",
          body:
            "The sum overshoots the threshold, so `d = 1` is too small. The loop moves on to the next divisor.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "total", value: "17" },
                { name: "threshold", value: "6" },
                { name: "verdict", value: "17 > 6 → next d", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "d = 2: total = 1+1+3+5",
          body:
            "`ceil(1/2) = 1`, `ceil(2/2) = 1`, `ceil(5/2) = 3`, `ceil(9/2) = 5`.\n\nTotal: `1 + 1 + 3 + 5 = 10`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ceil(x / 2)",
              values: [1, 1, 3, 5],
              indexLabels: [1, 2, 5, 9],
              caption: "small label = nums value",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "10" },
                { name: "threshold", value: "6" },
              ],
            },
          ],
        },
        {
          title: "10 > 6 → reject d = 2",
          body:
            "Still above 6. The sum dropped from 17 to 10 - a bigger divisor helps, but not enough yet.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "total", value: "10" },
                { name: "threshold", value: "6" },
                { name: "verdict", value: "10 > 6 → next d", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "d = 3: total = 1+1+2+3",
          body:
            "`ceil(1/3) = 1`, `ceil(2/3) = 1`, `ceil(5/3) = 2`, `ceil(9/3) = 3`.\n\nTotal: `1 + 1 + 2 + 3 = 7`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ceil(x / 3)",
              values: [1, 1, 2, 3],
              indexLabels: [1, 2, 5, 9],
              caption: "small label = nums value",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "7" },
                { name: "threshold", value: "6" },
              ],
            },
          ],
        },
        {
          title: "7 > 6 → reject d = 3",
          body:
            "So close - but 7 is still one over the threshold, so `d = 3` fails too.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "3" },
                { name: "total", value: "7" },
                { name: "threshold", value: "6" },
                { name: "verdict", value: "7 > 6 → next d", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "d = 4: total = 1+1+2+3",
          body:
            "`ceil(1/4) = 1`, `ceil(2/4) = 1`, `ceil(5/4) = 2`, `ceil(9/4) = 3`.\n\nThe total is 7 again - exactly the same as at `d = 3`. Between divisors the ceiling sum can stay flat, so never assume each step improves.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ceil(x / 4)",
              values: [1, 1, 2, 3],
              indexLabels: [1, 2, 5, 9],
              caption: "small label = nums value",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "7" },
                { name: "previous total", value: "7", state: "muted" },
                { name: "threshold", value: "6" },
              ],
            },
          ],
        },
        {
          title: "7 > 6 → reject d = 4",
          body: "Same verdict as before: reject and continue.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "4" },
                { name: "total", value: "7" },
                { name: "threshold", value: "6" },
                { name: "verdict", value: "7 > 6 → next d", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "d = 5: total = 1+1+1+2",
          body:
            "`ceil(1/5) = 1`, `ceil(2/5) = 1`, `ceil(5/5) = 1`, `ceil(9/5) = 2`.\n\nTotal: `1 + 1 + 1 + 2 = 5`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ceil(x / 5)",
              values: [1, 1, 1, 2],
              indexLabels: [1, 2, 5, 9],
              caption: "small label = nums value",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "5" },
                { name: "threshold", value: "6" },
              ],
            },
          ],
        },
        {
          title: "5 ≤ 6 → return 5",
          body:
            "The first divisor that fits is 5, and every smaller one failed - so 5 is the minimum. Return it.\n\nCost: 5 divisors × 4 elements = 20 divisions. Binary search will get there in far fewer probes.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 5, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "answer", label: "return", value: "5", sub: "smallest d with sum ≤ 6" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on the divisor",
      tagline: "The rounded-up sum only shrinks as d grows, so binary search the first d that fits.",
      time: "O(n log max(nums))",
      space: "O(1)",
      pseudocode: [
        "def total(d): return sum(ceil(x / d) for x in nums)",
        "lo, hi = 1, max(nums)",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    s = total(mid)",
        "    if s <= threshold:",
        "        hi = mid - 1      # mid works, try smaller",
        "    else:",
        "        lo = mid + 1      # too big, go larger",
        "return lo",
      ],
      code: `def smallest_divisor(nums, threshold):
    def total(d):
        return sum((x - 1) // d + 1 for x in nums)

    lo, hi = 1, max(nums)
    while lo <= hi:
        mid = (lo + hi) // 2
        s = total(mid)
        if s <= threshold:
            hi = mid - 1
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "The predicate is monotone",
          body:
            "If `total(d) <= threshold`, then every divisor larger than `d` also fits - the sum only shrinks as `d` grows. Valid divisors therefore form a suffix: `no no no yes yes yes`.\n\nThat shape is exactly what binary search needs. Search space: `lo = 1` to `hi = max(nums) = 9`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 5, 9] },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "9" },
                { name: "threshold", value: "6" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 9) // 2 = 5",
          body:
            "Probe the middle of the current range. Arithmetic first: `(1 + 9) // 2 = 10 // 2 = 5`.\n\nNow evaluate `total(5)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid", left: "(1 + 9)", op: "//", right: "2", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "9" },
                { name: "mid", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "total(5) = 1+1+1+2 = 5",
          body:
            "`ceil(1/5) = 1`, `ceil(2/5) = 1`, `ceil(5/5) = 1`, `ceil(9/5) = 2`.\n\nTotal 5. Compare it with the threshold in the next step.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ceil(x / 5)",
              values: [1, 1, 1, 2],
              indexLabels: [1, 2, 5, 9],
              caption: "small label = nums value",
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "5" },
                { name: "threshold", value: "6" },
              ],
            },
          ],
        },
        {
          title: "5 ≤ 6 → hi = 4",
          body:
            "5 fits, so `d = 5` is a candidate - but something smaller might fit too. Discard everything `≥ 5`: `hi = mid - 1 = 4`.\n\nThe range shrinks from `1..9` to `1..4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "4", state: "active" },
                { name: "answer so far", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 4) // 2 = 2",
          body: "`(1 + 4) // 2 = 5 // 2 = 2`. Evaluate `total(2)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid", left: "(1 + 4)", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "4" },
                { name: "mid", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "total(2) = 1+1+3+5 = 10",
          body:
            "`ceil(1/2) = 1`, `ceil(2/2) = 1`, `ceil(5/2) = 3`, `ceil(9/2) = 5`.\n\nTotal 10 - well above 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ceil(x / 2)",
              values: [1, 1, 3, 5],
              indexLabels: [1, 2, 5, 9],
              caption: "small label = nums value",
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "10" },
                { name: "threshold", value: "6" },
              ],
            },
          ],
        },
        {
          title: "10 > 6 → lo = 3",
          body:
            "2 is too small: the sum is over the limit, and smaller divisors would be even worse. Discard everything `≤ 2`: `lo = mid + 1 = 3`.\n\nThe range is now `3..4`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "active" },
                { name: "hi", value: "4" },
                { name: "answer so far", value: "5", state: "found" },
                { name: "discarded", value: "1..2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = (3 + 4) // 2 = 3",
          body: "`(3 + 4) // 2 = 7 // 2 = 3`. Evaluate `total(3)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid", left: "(3 + 4)", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "4" },
                { name: "mid", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "total(3) = 1+1+2+3 = 7",
          body:
            "`ceil(1/3) = 1`, `ceil(2/3) = 1`, `ceil(5/3) = 2`, `ceil(9/3) = 3`.\n\nTotal 7 - one over the threshold.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ceil(x / 3)",
              values: [1, 1, 2, 3],
              indexLabels: [1, 2, 5, 9],
              caption: "small label = nums value",
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "7" },
                { name: "threshold", value: "6" },
              ],
            },
          ],
        },
        {
          title: "7 > 6 → lo = 4",
          body:
            "3 fails, so everything up to 3 is discarded: `lo = mid + 1 = 4`.\n\nOnly the single value `4..4` remains.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "hi", value: "4" },
                { name: "answer so far", value: "5", state: "found" },
                { name: "discarded", value: "1..3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = (4 + 4) // 2 = 4",
          body: "`(4 + 4) // 2 = 4`. Evaluate `total(4)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid", left: "(4 + 4)", op: "//", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "hi", value: "4" },
                { name: "mid", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "total(4) = 7 > 6 → return 5",
          body:
            "`ceil(1/4) = 1`, `ceil(2/4) = 1`, `ceil(5/4) = 2`, `ceil(9/4) = 3`, so `total(4) = 7` - too big. `lo` becomes 5, which is past `hi = 4`, so the loop ends and `lo = 5` is returned.\n\nOnly four probes (5, 2, 3, 4) instead of scanning every divisor.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ceil(x / 4)",
              values: [1, 1, 2, 3],
              indexLabels: [1, 2, 5, 9],
              caption: "small label = nums value",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "5", state: "active" },
                { name: "hi", value: "4", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n log max(nums)) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
