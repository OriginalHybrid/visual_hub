import type { Lesson } from "../../lib/types";

export const minimumSpeedToArriveOnTime: Lesson = {
  question: 1870,
  statement:
    "You are given an array `dist`, where `dist[i]` is the distance in kilometers of the i-th train, and a floating-point number `hour`. Trains leave in order, and every train except the last waits for the next whole hour before departing - so it takes `ceil(dist[i] / speed)` hours, while the last train takes exactly `dist[n-1] / speed`. Return the minimum positive integer `speed` that gets all the trains to the office within `hour` hours, or `-1` if it is impossible.",
  example: {
    input: "dist = [1, 3, 2], hour = 6",
    output: "1",
    explanation:
      "At speed 1 the legs take 1 + 3 + 2 = 6 hours, exactly the budget. Speed must be positive, so 1 is the minimum.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan on speed",
      tagline: "Try 1, 2, 3, ... km/h and stop at the first speed whose total time fits.",
      time: "O(n · maxSpeed)",
      space: "O(1)",
      pseudocode: [
        "if hour <= n - 1: return -1        # the last train needs extra time",
        "for speed from 1 upward:",
        "    total = 0",
        "    for each d in dist[:-1]:",
        "        total += ceil(d / speed)",
        "    total += dist[-1] / speed",
        "    if total <= hour:",
        "        return speed",
      ],
      code: `def min_speed_on_time(dist, hour):
    n = len(dist)
    if hour <= n - 1:
        return -1
    speed = 1
    while True:
        total = 0
        for d in dist[:-1]:
            total += (d + speed - 1) // speed
        total += dist[-1] / speed
        if total <= hour:
            return speed
        speed += 1`,
      steps: [
        {
          title: "Check the budget first",
          body:
            "The lesson example uses `hour = 6`, which is so loose that speed 1 already works. To watch the retry loop actually run, we trace the other official case: the same distances with `hour = 2.7`.\n\nBefore searching, a feasibility guard: the `n-1` waiting trains need at least one whole hour each, and the last train needs positive time. So if `hour <= n - 1` the answer is -1. Here `2.7 > 2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [1, 3, 2],
              states: { 2: "active" },
              caption: "only the last leg can be fractional",
            },
            {
              kind: "vars",
              items: [
                { name: "hour", value: "2.7" },
                { name: "n", value: "3" },
                { name: "n - 1", value: "2" },
                { name: "guard", value: "2.7 > 2 → search" },
              ],
            },
          ],
        },
        {
          title: "Start with speed = 1",
          body:
            "Speeds are tried from 1 upward. The first speed that fits is automatically the minimum, because every smaller one has already failed.\n\nAt `speed = 1` each waiting train costs `ceil(d / 1) = d` hours.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [1, 3, 2],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "speed", value: "1" },
                { name: "hour", value: "2.7" },
              ],
            },
          ],
        },
        {
          title: "Total at speed 1: 1 + 3 + 2",
          body:
            "`ceil(1/1) = 1`, `ceil(3/1) = 3`, and the last train does not wait: `2/1 = 2`.\n\nThat is `1 + 3 + 2 = 6` hours. Compute the sum first - the comparison is the next step.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "hours at speed 1",
              values: [1, 3, 2],
              indexLabels: [1, 3, 2],
              caption: "small label = distance",
            },
            {
              kind: "calc",
              left: "1 + 3",
              op: "+",
              right: "2",
              result: "6",
            },
          ],
        },
        {
          title: "6 > 2.7 → try speed 2",
          body:
            "Six hours is over the 2.7 budget, so speed 1 is rejected. The loop increments `speed` and recomputes the total from scratch.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "speed", value: "1" },
                { name: "total", value: "6" },
                { name: "hour", value: "2.7" },
                { name: "verdict", value: "6 > 2.7 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Total at speed 2: 1 + 2 + 1",
          body:
            "`ceil(1/2) = 1`, `ceil(3/2) = 2`, last leg `2/2 = 1`.\n\n`1 + 2 + 1 = 4` hours - better, but is it enough?",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "hours at speed 2",
              values: [1, 2, 1],
              indexLabels: [1, 3, 2],
              caption: "small label = distance",
            },
            {
              kind: "calc",
              left: "1 + 2",
              op: "+",
              right: "1",
              result: "4",
            },
          ],
        },
        {
          title: "4 > 2.7 → try speed 3",
          body: "Still over budget. Speed 2 is out too, so the loop moves on to 3.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "speed", value: "2" },
                { name: "total", value: "4" },
                { name: "hour", value: "2.7" },
                { name: "verdict", value: "4 > 2.7 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Total at speed 3: 1 + 1 + 0.667",
          body:
            "`ceil(1/3) = 1`, `ceil(3/3) = 1`, last leg `2/3 ≈ 0.667`.\n\n`1 + 1 + 0.667 = 2.667` hours.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "hours at speed 3",
              values: [1, 1, 0.667],
              indexLabels: [1, 3, 2],
              caption: "small label = distance",
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "0.667",
              result: "2.667",
            },
          ],
        },
        {
          title: "2.667 ≤ 2.7 → return 3",
          body:
            "The total finally fits. Since 1 and 2 already failed, 3 is the minimum speed - return it.\n\nThe price: one full pass over `dist` per speed. Had the answer been 10,000 km/h, that would be 10,000 passes.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "No shortcut, no upper bound",
            text: "The scan is O(n · answer) and never reuses work between speeds. Binary search will cut it to O(n log(maxSpeed)).",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "speed", value: "3", state: "found" },
                { name: "total", value: "2.667" },
                { name: "hour", value: "2.7" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "smallest speed with total ≤ 2.7",
            },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on speed",
      tagline: "Total time only shrinks as speed grows - binary search the smallest speed that fits.",
      time: "O(n log(maxSpeed))",
      space: "O(1)",
      pseudocode: [
        "if hour <= n - 1: return -1              # impossible",
        "hi = max(max(dist), ceil(dist[-1] / (hour - n + 1)))",
        "lo = 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    total = total_time(mid)",
        "    if total <= hour:",
        "        hi = mid - 1                    # mid works, look smaller",
        "    else:",
        "        lo = mid + 1                    # mid too slow, go bigger",
        "return lo",
      ],
      code: `import math

def min_speed_on_time(dist, hour):
    n = len(dist)
    if hour <= n - 1:
        return -1
    def total_time(speed):
        t = sum((d + speed - 1) // speed for d in dist[:-1])
        return t + dist[-1] / speed
    lo, hi = 1, max(max(dist), math.ceil(dist[-1] / (hour - n + 1)))
    while lo <= hi:
        mid = (lo + hi) // 2
        total = total_time(mid)
        if total <= hour:
            hi = mid - 1
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Fitting is monotone",
          body:
            "If a speed fits the budget, every faster speed fits too - total time never increases with speed. So the valid speeds form a suffix `✗ ✗ ✓ ✓ ✓` and the answer is its first element: binary search.\n\nFirst the guard: `hour = 6` and `n - 1 = 2` waiting trains, and `6 > 2`, so a solution exists.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "total hours at speeds 1..4",
              values: [6, 4, 2.667, 2.5],
              caption: "only ever decreasing - the predicate is monotone",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "hour", value: "6" },
                { name: "guard", value: "6 > 2 → keep going" },
              ],
            },
          ],
        },
        {
          title: "A safe hi = 3",
          body:
            "Any speed ≥ `max(dist) = 3` makes every waiting train take exactly 1 hour, so 2 hours are spent before the last train. It then has `hour - (n - 1) = 6 - 2 = 4` hours to cover 2 km, which needs only `ceil(2 / 4) = 1` km/h.\n\nSo `hi = max(3, 1) = 3` is guaranteed to fit - no need to search up to 10⁷.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "last-leg speed",
              left: "2",
              op: "÷",
              right: "4",
              result: "0.5",
            },
            {
              kind: "vars",
              items: [
                { name: "max(dist)", value: "3" },
                { name: "ceil(0.5)", value: "1" },
                { name: "hi", value: "max(3, 1) = 3", state: "active" },
                { name: "lo", value: "1" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 3) // 2 = 2",
          body:
            "Probe the middle of the range. `(1 + 3) // 2 = 2`.\n\nNow measure the total time at speed 2 - decide nothing before the number exists.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "mid",
              left: "(1 + 3)",
              op: "//",
              right: "2",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "3" },
                { name: "mid", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Time at speed 2: 1 + 2 + 1",
          body:
            "`ceil(1/2) = 1`, `ceil(3/2) = 2`, last leg `2/2 = 1`.\n\nTotal `1 + 2 + 1 = 4` hours.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "hours at speed 2",
              values: [1, 2, 1],
              indexLabels: [1, 3, 2],
              caption: "small label = distance",
            },
            {
              kind: "calc",
              left: "1 + 2",
              op: "+",
              right: "1",
              result: "4",
            },
          ],
        },
        {
          title: "4 ≤ 6 → hi = 1",
          body:
            "Speed 2 fits, so 2 stays a candidate - but something smaller might fit too. Discard everything ≥ 2: `hi = mid - 1 = 1`.\n\nThe range shrinks from `[1, 3]` to `[1, 1]`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "1", state: "active" },
                { name: "discarded", value: "2..3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 1) // 2 = 1",
          body: "`(1 + 1) // 2 = 1`. Probe the only speed left in the range.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "mid",
              left: "(1 + 1)",
              op: "//",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "1" },
                { name: "mid", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Time at speed 1: 1 + 3 + 2",
          body:
            "At speed 1 every waiting train takes its full distance and the last takes 2 hours.\n\n`1 + 3 + 2 = 6`, and `6 ≤ 6` - speed 1 fits as well.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "hours at speed 1",
              values: [1, 3, 2],
              indexLabels: [1, 3, 2],
              caption: "small label = distance",
            },
            {
              kind: "calc",
              left: "1 + 3",
              op: "+",
              right: "2",
              result: "6",
            },
          ],
        },
        {
          title: "6 ≤ 6 → hi = 0",
          body:
            "Speed 1 fits, so everything ≥ 1 is discarded: `hi = 0`. Now `lo = 1 > hi = 0` - the range is empty, and `lo` was never excluded.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "0", state: "active" },
                { name: "best known", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "return lo = 1",
          body:
            "The loop exits and returns `lo = 1` - the smallest speed that fits.\n\nWith `hour = 2.7` the same search rejects 2 (`4 > 2.7`), accepts 3 (`2.667 ≤ 2.7`) and returns 3 after just two checks, where the linear scan needed three full sums.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "O(n log(maxSpeed)) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
