import type { Lesson } from "../../lib/types";

export const kokoEatingBananas: Lesson = {
  question: 875,
  statement:
    "Koko has `piles` of bananas and `h` hours. Each hour she picks one pile and eats up to `k` bananas from it: a pile of `p` takes `ceil(p / k)` hours, and if `p < k` she still spends the whole hour on it. Return the smallest `k` that lets her finish every pile within `h` hours.",
  example: {
    input: "piles = [3, 6, 7, 11], h = 8",
    output: "4",
    explanation: "At k = 4: 1 + 2 + 2 + 3 = 8 hours. At k = 3 it would take 10 hours, so 4 is the minimum.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-search",
      name: "Linear search on k",
      tagline: "Try every speed 1, 2, 3, ... and return the first one whose hour total fits.",
      time: "O(n · m)",
      space: "O(1)",
      pseudocode: [
        "for k from 1 to max(piles):",
        "    hours = sum(ceil(p / k) for p in piles)",
        "    if hours <= h:",
        "        return k",
        "return max(piles)",
      ],
      code: `def min_eating_speed(piles, h):
    for k in range(1, max(piles) + 1):
        hours = 0
        for p in piles:
            hours += (p + k - 1) // k
        if hours <= h:
            return k
    return max(piles)`,
      steps: [
        {
          title: "Try k = 1 upward",
          body:
            "We want the **smallest** speed `k` that clears every pile within `h = 8` hours. The literal idea is to test speeds in order - 1, 2, 3, ... - and stop at the first that fits.\n\n`max(piles) = 11` is a safe upper bound: at 11 every pile takes exactly one hour, so 11 always fits.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "bars", label: "piles", values: [3, 6, 7, 11] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "h", value: "8" },
                { name: "max(piles)", value: "11" },
              ],
            },
          ],
        },
        {
          title: "k = 1: hours = 3 + 6 + 7 + 11",
          body:
            "At one banana per hour each pile costs exactly its size: `ceil(3/1) = 3`, `ceil(6/1) = 6`, `ceil(7/1) = 7`, `ceil(11/1) = 11`.\n\nTotal: `3 + 6 + 7 + 11 = 27` hours. Compute the total first - the next step compares it.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "hours at k = 1",
              values: [3, 6, 7, 11],
              indexLabels: [3, 6, 7, 11],
              caption: "small label = pile size",
            },
            {
              kind: "vars",
              items: [
                { name: "hours", value: "27" },
                { name: "h", value: "8" },
              ],
            },
          ],
        },
        {
          title: "27 > 8 → next k",
          body:
            "27 hours is far over the limit, so `k = 1` is rejected and the loop moves to `k = 2`.\n\nThis is the weakness of the linear scan: every speed below the answer pays the full sum again.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "hours", value: "27" },
                { name: "h", value: "8" },
                { name: "verdict", value: "27 > 8 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 2: hours = 2 + 3 + 4 + 6",
          body:
            "Ceilings: `ceil(3/2) = 2`, `ceil(6/2) = 3`, `ceil(7/2) = 4`, `ceil(11/2) = 6`.\n\nTotal: `2 + 3 + 4 + 6 = 15` hours.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "hours at k = 2",
              values: [2, 3, 4, 6],
              indexLabels: [3, 6, 7, 11],
              caption: "small label = pile size",
            },
            {
              kind: "vars",
              items: [
                { name: "hours", value: "15" },
                { name: "h", value: "8" },
              ],
            },
          ],
        },
        {
          title: "15 > 8 → next k",
          body: "Still too slow, so `k = 2` is rejected. On to `k = 3`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "hours", value: "15" },
                { name: "h", value: "8" },
                { name: "verdict", value: "15 > 8 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 3: hours = 1 + 2 + 3 + 4",
          body:
            "Ceilings: `ceil(3/3) = 1`, `ceil(6/3) = 2`, `ceil(7/3) = 3`, `ceil(11/3) = 4`.\n\nTotal: `1 + 2 + 3 + 4 = 10` hours.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "hours at k = 3",
              values: [1, 2, 3, 4],
              indexLabels: [3, 6, 7, 11],
              caption: "small label = pile size",
            },
            {
              kind: "vars",
              items: [
                { name: "hours", value: "10" },
                { name: "h", value: "8" },
              ],
            },
          ],
        },
        {
          title: "10 > 8 → next k",
          body: "10 is still above 8, so `k = 3` fails too. The last speed left in the interesting range is `k = 4`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "hours", value: "10" },
                { name: "h", value: "8" },
                { name: "verdict", value: "10 > 8 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 4: hours = 1 + 2 + 2 + 3",
          body:
            "Ceilings: `ceil(3/4) = 1`, `ceil(6/4) = 2`, `ceil(7/4) = 2`, `ceil(11/4) = 3`.\n\nTotal: `1 + 2 + 2 + 3 = 8` hours - exactly the budget.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "hours at k = 4",
              values: [1, 2, 2, 3],
              indexLabels: [3, 6, 7, 11],
              caption: "small label = pile size",
            },
            {
              kind: "vars",
              items: [
                { name: "hours", value: "8" },
                { name: "h", value: "8" },
              ],
            },
          ],
        },
        {
          title: "8 ≤ 8 → return 4",
          body:
            "The first speed that fits is 4, and since 3 failed it is the minimum. Return it.\n\nBut note the price: the hour total was summed for four different speeds. Binary search will need far fewer checks.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "smallest k with hours ≤ 8" }],
        },
      ],
    },
    {
      id: "binary-search-speed",
      name: "Binary search on speed",
      tagline: "The hours needed only decrease as k grows - so binary search the smallest k that fits.",
      time: "O(n log m)",
      space: "O(1)",
      pseudocode: [
        "def hours_needed(k):",
        "    return sum(ceil(p / k) for p in piles)",
        "lo, hi = 1, max(piles)",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    hours = hours_needed(mid)",
        "    if hours <= h:",
        "        hi = mid - 1        # mid works, try smaller",
        "    else:",
        "        lo = mid + 1        # mid too slow, go bigger",
        "return lo",
      ],
      code: `def min_eating_speed(piles, h):
    def hours_needed(k):
        return sum((p - 1) // k + 1 for p in piles)
    lo, hi = 1, max(piles)
    while lo <= hi:
        mid = (lo + hi) // 2
        hours = hours_needed(mid)
        if hours <= h:
            hi = mid - 1
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "The predicate is monotone",
          body:
            "If speed `k` is fast enough, every larger speed is too - valid speeds form a suffix: `no no no yes yes`. That monotone shape is exactly what binary search needs.\n\nSearch range: `lo = 1` to `hi = max(piles) = 11`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "bars", label: "piles", values: [3, 6, 7, 11] },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "11" },
                { name: "h", value: "8" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 11) // 2 = 6",
          body:
            "Probe the middle of the range. Arithmetic first: `(1 + 11) // 2 = 12 // 2 = 6`.\n\nOnly then evaluate `hours_needed(6)` - never decide before the number is computed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mid", left: "(1 + 11)", op: "//", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "11" },
                { name: "mid", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "hours(6) = 1 + 1 + 2 + 2 = 6",
          body:
            "`ceil(3/6) = 1`, `ceil(6/6) = 1`, `ceil(7/6) = 2`, `ceil(11/6) = 2`.\n\nTotal 6 hours. Now compare: `6 ≤ 8`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "hours at k = 6",
              values: [1, 1, 2, 2],
              indexLabels: [3, 6, 7, 11],
              caption: "small label = pile size",
            },
            {
              kind: "vars",
              items: [
                { name: "hours", value: "6" },
                { name: "h", value: "8" },
              ],
            },
          ],
        },
        {
          title: "6 ≤ 8 → hi = 5",
          body:
            "6 works, so 6 is a candidate - but a smaller speed might work too. Everything `≥ 6` can be discarded: `hi = mid - 1 = 5`.\n\nThe range shrinks from `1..11` to `1..5`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "5", state: "active" },
                { name: "discarded", value: "6..11", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 5) // 2 = 3",
          body: "`(1 + 5) // 2 = 6 // 2 = 3`. Evaluate `hours_needed(3)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mid", left: "(1 + 5)", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "5" },
                { name: "mid", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "hours(3) = 1 + 2 + 3 + 4 = 10",
          body:
            "`ceil(3/3) = 1`, `ceil(6/3) = 2`, `ceil(7/3) = 3`, `ceil(11/3) = 4`.\n\nTotal 10 hours. Compare: `10 > 8`, so 3 is too slow.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "hours at k = 3",
              values: [1, 2, 3, 4],
              indexLabels: [3, 6, 7, 11],
              caption: "small label = pile size",
            },
            {
              kind: "vars",
              items: [
                { name: "hours", value: "10" },
                { name: "h", value: "8" },
              ],
            },
          ],
        },
        {
          title: "10 > 8 → lo = 4",
          body:
            "3 is too slow, and slower speeds are even worse, so everything `≤ 3` is discarded: `lo = mid + 1 = 4`.\n\nThe range is now `4..5`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4", state: "active" },
                { name: "hi", value: "5" },
                { name: "discarded", value: "1..3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = (4 + 5) // 2 = 4",
          body: "`(4 + 5) // 2 = 9 // 2 = 4`. Evaluate `hours_needed(4)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mid", left: "(4 + 5)", op: "//", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "hi", value: "5" },
                { name: "mid", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "hours(4) = 1 + 2 + 2 + 3 = 8",
          body:
            "`ceil(3/4) = 1`, `ceil(6/4) = 2`, `ceil(7/4) = 2`, `ceil(11/4) = 3`.\n\nTotal 8 hours - exactly the budget: `8 ≤ 8`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "hours at k = 4",
              values: [1, 2, 2, 3],
              indexLabels: [3, 6, 7, 11],
              caption: "small label = pile size",
            },
            {
              kind: "vars",
              items: [
                { name: "hours", value: "8" },
                { name: "h", value: "8" },
              ],
            },
          ],
        },
        {
          title: "8 ≤ 8 → hi = 3",
          body:
            "4 works, so keep it as a candidate and shrink from the right: `hi = 4 - 1 = 3`.\n\nNow `lo = 4` and `hi = 3` - the range is empty.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "hi", value: "3", state: "active" },
                { name: "answer so far", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "lo > hi → return 4",
          body:
            "`while lo <= hi` fails (4 > 3), so the loop stops. `lo` is the smallest speed that still works: 4.\n\nOnly 3 probes were needed (6, 3, 4) instead of scanning 1, 2, 3, 4 - and for huge piles the saving is enormous.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n log max(piles)) time · O(1) space" }],
        },
      ],
    },
  ],
};
