import type { Lesson } from "../../lib/types";

export const maximumEarningsFromTaxi: Lesson = {
  question: 2008,
  statement:
    "There are `n` points on a road, labeled 1 to `n`. Each ride `[start, end, tip]` pays `end - start + tip` dollars, and you can carry at most one passenger at a time - though you may drop off and pick up at the same point. Return the maximum dollars you can earn driving from point 1 to point n.",
  example: {
    input: "n = 20, rides = [[1,6,1],[3,10,2],[10,12,3],[11,12,2],[12,15,2],[13,18,1]]",
    output: "20",
    explanation: "Take [3,10,2] → [10,12,3] → [13,18,1]: (10 − 3 + 2) + (12 − 10 + 3) + (18 − 13 + 1) = 9 + 5 + 6 = 20.",
  },
  tags: ["Array", "Dynamic Programming", "Sorting", "Binary Search"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every chain of rides and keep the richest one.",
      time: "Exponential",
      space: "O(m)",
      pseudocode: [
        "def best(pos):                  # best dollars from point pos on",
        "    result = 0",
        "    for start, end, tip in rides:",
        "        if start >= pos:        # this passenger is reachable",
        "            earn = end - start + tip",
        "            result = max(result, earn + best(end))",
        "    return result",
        "return best(1)",
      ],
      code: `def max_taxi_earnings(n, rides):
    def best(pos):
        result = 0
        for start, end, tip in rides:
            if start >= pos:
                earn = end - start + tip
                result = max(result, earn + best(end))
        return result
    return best(1)`,
      steps: [
        {
          title: "A chain of rides, recursively",
          body:
            "Standing at point `pos`, every ride with `start >= pos` can be your next pickup - and it drops you at its `end`. So the best you can do from `pos` is the best over all of them: `earn + best(end)`.\n\nThe fare of a ride is `end - start + tip`, already computed in the last column of the table.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "matrix",
              label: "rides",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              caption: "earn = end − start + tip",
            },
            { kind: "vars", items: [{ name: "n", value: "20" }] },
          ],
        },
        {
          title: "best(1) tries ride 0",
          body:
            "At `pos = 1` all six rides are reachable. Take ride 0 `[1,6,1]`: compute its fare first - `(6 - 1) + 1 = 6`.\n\nThen jump to point 6 and ask the same question recursively: `best(6)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "rides",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active", "1,3": "active", "1,4": "active" },
            },
            {
              kind: "calc",
              label: "earn = (end − start) + tip",
              left: "(6 − 1)",
              op: "+",
              right: "1",
              result: "6",
            },
            {
              kind: "frames",
              frames: [
                { name: "best", args: "pos = 6", state: "active" },
                { name: "best", args: "pos = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Sub-call best(12) = 6",
          body:
            "From 6 the recursion reaches point 12, where only rides 4 and 5 can start. Ride 4 pays `5 + best(15) = 5` and ride 5 pays `6 + best(18) = 6` - nothing starts after 15 or 18, so both tails are 0.\n\n`best(12) = 6`, thanks to ride 5.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rides",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "5,4": "compare", "6,4": "active" },
            },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "0",
              result: "6",
              verdict: "match",
              verdictText: "ride 5 beats ride 4 (5 + 0)",
            },
            {
              kind: "vars",
              items: [
                { name: "best(15)", value: "0" },
                { name: "best(18)", value: "0" },
                { name: "best(12)", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best(6): ride 2 returns 11",
          body:
            "Back at point 6, four rides are reachable. Ride 2 `[10,12,3]` pays `5 + best(12) = 5 + 6 = 11`; ride 3 gives `3 + 6 = 9`, ride 4 gives 5 and ride 5 gives 6.\n\nSo `best(6) = 11` - ride 2 first, then ride 5.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rides",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "3,4": "active", "4,4": "compare", "5,4": "compare", "6,4": "compare" },
            },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "6",
              result: "11",
              verdict: "match",
              verdictText: "best from point 6",
            },
            {
              kind: "vars",
              items: [
                { name: "ride 3", value: "3 + 6 = 9" },
                { name: "ride 4", value: "5" },
                { name: "ride 5", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Ride 0 total: 6 + 11 = 17",
          body:
            "The recursive call returns 11, so starting with ride 0 earns `6 + 11 = 17`. That chain is `[1,6,1] → [10,12,3] → [13,18,1]`.\n\nBut `best(1)` is not done - it still tries the other five rides.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rides",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found", "1,3": "found", "1,4": "found" },
            },
            { kind: "calc", left: "6", op: "+", right: "11", result: "17" },
            { kind: "vars", items: [{ name: "best so far", value: "17", state: "active" }] },
          ],
        },
        {
          title: "Ride 1 total: 9 + 11 = 20",
          body:
            "Ride 1 `[3,10,2]` pays 9 and lands at point 10, where the best continuation is again 11. Compute the total: `9 + 11 = 20`.\n\nThat beats 17, so the running best becomes 20.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rides",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "1,4": "muted", "2,0": "found", "2,1": "found", "2,2": "found", "2,3": "found", "2,4": "found" },
            },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "11",
              result: "20",
              verdict: "match",
              verdictText: "beats the current best 17",
            },
            { kind: "vars", items: [{ name: "best so far", value: "20", state: "found" }] },
          ],
        },
        {
          title: "The other first rides are smaller",
          body:
            "From point 1: ride 2 gives `5 + 6 = 11`, ride 3 gives `3 + 6 = 9`, ride 4 gives 5 and ride 5 gives 6. None of them reaches 20.\n\nEvery chain has now been tried, so 20 is optimal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rides",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "3,4": "muted", "4,4": "muted", "5,4": "muted", "6,4": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "ride 2", value: "11" },
                { name: "ride 3", value: "9" },
                { name: "ride 4", value: "5" },
                { name: "ride 5", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Answer: 20",
          body:
            "`best(1)` returns 20. The recursion is correct, but it re-solves the same suffixes over and over - with up to 30,000 rides that tree explodes.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why this is only the warm-up",
            text: "best(6) and best(10) compute exactly the same value from the same rides. Caching each pos once is the whole DP idea.",
          },
          visual: [{ kind: "answer", label: "return", value: "20", sub: "9 + 5 + 6 from rides 1 → 2 → 5" }],
        },
      ],
    },
    {
      id: "dp-over-points",
      name: "DP over points",
      tagline: "Sweep the road once: dp[p] is the best wallet at point p, and every ride pushes its fare to its drop-off.",
      time: "O(n + m log m)",
      space: "O(n)",
      pseudocode: [
        "rides.sort()                        # by pickup point",
        "dp = [0] * (n + 1)                   # dp[p] = best $ by point p",
        "j = 0",
        "for p in 1..n:",
        "    dp[p] = max(dp[p], dp[p - 1])    # idle drive: keep the best",
        "    while j < len(rides) and rides[j][0] == p:",
        "        start, end, tip = rides[j]",
        "        earn = end - start + tip",
        "        dp[end] = max(dp[end], dp[p] + earn)",
        "        j += 1",
        "return dp[n]",
      ],
      code: `def max_taxi_earnings(n, rides):
    rides.sort()
    dp = [0] * (n + 1)
    j = 0
    for p in range(1, n + 1):
        dp[p] = max(dp[p], dp[p - 1])
        while j < len(rides) and rides[j][0] == p:
            start, end, tip = rides[j]
            earn = end - start + tip
            dp[end] = max(dp[end], dp[p] + earn)
            j += 1
    return dp[n]`,
      steps: [
        {
          title: "Sort by pickup, one dp per point",
          body:
            "`dp[p]` = the most money in your pocket when you stand at point `p`. All zeros at first; the sweep fills it left to right.\n\nSorting the rides by `start` lets a single pointer `j` feed each point its rides in order.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Overlap rule",
            text: "A ride ending at e and another starting at e are compatible - you may drop off and pick up at the same point. So the next ride only needs start >= e.",
          },
          visual: [
            {
              kind: "matrix",
              label: "rides (sorted)",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              caption: "earn = end − start + tip",
            },
            { kind: "vars", items: [{ name: "n", value: "20" }, { name: "dp length", value: "21" }] },
          ],
        },
        {
          title: "p = 1 · ride [1,6,1] pays 6",
          body:
            "At point 1 the only ride starting there is `[1,6,1]`, whose earn column shows `6 = (6 - 1) + 1`.\n\nWe reached point 1 with 0 dollars, so finishing this ride would leave `0 + 6 = 6` at point 6.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rides (sorted)",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active", "1,3": "active", "1,4": "active" },
            },
            { kind: "calc", label: "dp[1] + earn", left: "0", op: "+", right: "6", result: "6" },
          ],
        },
        {
          title: "dp[6] = 0 + 6 = 6",
          body:
            "Write it down: `dp[6] = max(0, dp[1] + 6) = 6`. The table tracks the points that rides have written to; everything else stays 0 until a ride lands there.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "dp (ride updates)", entries: [{ key: "6", value: "6", state: "new" }] },
            { kind: "vars", items: [{ name: "dp[1]", value: "0" }, { name: "dp[6]", value: "6", state: "found" }] },
          ],
        },
        {
          title: "p = 3 · ride [3,10,2] pays 9",
          body:
            "Point 3: ride `[3,10,2]` pays `(10 - 3) + 2 = 9`, and `dp[3] = 0` because nothing has reached point 3 yet.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rides (sorted)",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active", "2,3": "active", "2,4": "active" },
            },
            { kind: "calc", label: "dp[3] + earn", left: "0", op: "+", right: "9", result: "9" },
          ],
        },
        {
          title: "dp[10] = 0 + 9 = 9",
          body:
            "`dp[10] = max(0, dp[3] + 9) = 9`. Two rides are now banked: 6 at point 6 and 9 at point 10.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp (ride updates)",
              entries: [
                { key: "6", value: "6" },
                { key: "10", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "p = 10 · carry the best forward",
          body:
            "Before using rides, the sweep lets you idle: `dp[p] = max(dp[p], dp[p - 1])`. By point 9 the wallet holds 6 (carried from point 6), while `dp[10]` is already 9.\n\nSo `dp[10] = max(9, 6) = 9` - idling never beats what you already banked.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp[6..10]",
              values: [6, 6, 6, 6, 9],
              indexLabels: [6, 7, 8, 9, 10],
              states: { 4: "active" },
              pointers: [{ name: "p", index: 4 }],
              caption: "carried values are flat between ride updates",
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "10" },
                { name: "dp[9]", value: "6" },
                { name: "dp[10]", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "p = 10 · ride [10,12,3] → dp[12] = 14",
          body:
            "Ride 2 starts at 10, so it can spend `dp[10] = 9`: its fare is 5, giving `9 + 5 = 14` at point 12.\n\nThat is the best chain so far: rides 1 → 2 for 9 + 5.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "rides (sorted)",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "3,0": "active", "3,4": "active" },
            },
            { kind: "calc", label: "dp[10] + earn", left: "9", op: "+", right: "5", result: "14" },
            {
              kind: "hash",
              label: "dp (ride updates)",
              entries: [
                { key: "6", value: "6" },
                { key: "10", value: "9" },
                { key: "12", value: "14", state: "new" },
              ],
            },
          ],
        },
        {
          title: "p = 11 · ride [11,12,2] loses",
          body:
            "At point 11 the wallet holds `dp[11] = 9`. Ride 3 would add its fare 3, reaching `9 + 3 = 12` at point 12.\n\nBut `dp[12]` is already 14, so the max keeps 14 - this ride is skipped.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "rides (sorted)",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "4,0": "active", "4,4": "active" },
            },
            {
              kind: "calc",
              label: "dp[11] + earn",
              left: "9",
              op: "+",
              right: "3",
              result: "12",
              verdict: "too-small",
              verdictText: "12 < 14 · dp[12] stays 14",
            },
            {
              kind: "hash",
              label: "dp (ride updates)",
              entries: [
                { key: "6", value: "6" },
                { key: "10", value: "9" },
                { key: "12", value: "14", state: "found" },
              ],
            },
          ],
        },
        {
          title: "p = 12 · ride [12,15,2] → dp[15] = 19",
          body:
            "`dp[12] = 14`, and ride 4 pays `(15 - 12) + 2 = 5`: `14 + 5 = 19` at point 15.\n\nNotice the ride starts exactly where the previous one ended - that is allowed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "rides (sorted)",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "5,0": "active", "5,4": "active" },
            },
            { kind: "calc", label: "dp[12] + earn", left: "14", op: "+", right: "5", result: "19" },
            {
              kind: "hash",
              label: "dp (ride updates)",
              entries: [
                { key: "6", value: "6" },
                { key: "10", value: "9" },
                { key: "12", value: "14" },
                { key: "15", value: "19", state: "new" },
              ],
            },
          ],
        },
        {
          title: "p = 13 · ride [13,18,1] → dp[18] = 20",
          body:
            "`dp[13] = 14` (carried from point 12), and ride 5 pays `(18 - 13) + 1 = 6`: `14 + 6 = 20` at point 18.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "rides (sorted)",
              rows: [
                ["ride", "start", "end", "tip", "earn"],
                ["0", 1, 6, 1, 6],
                ["1", 3, 10, 2, 9],
                ["2", 10, 12, 3, 5],
                ["3", 11, 12, 2, 3],
                ["4", 12, 15, 2, 5],
                ["5", 13, 18, 1, 6],
              ],
              states: { "6,0": "active", "6,4": "active" },
            },
            { kind: "calc", label: "dp[13] + earn", left: "14", op: "+", right: "6", result: "20" },
            {
              kind: "hash",
              label: "dp (ride updates)",
              entries: [
                { key: "6", value: "6" },
                { key: "10", value: "9" },
                { key: "12", value: "14" },
                { key: "15", value: "19" },
                { key: "18", value: "20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Answer: dp[20] = 20",
          body:
            "From point 18 to 20 nothing else starts, so 20 is carried all the way to `dp[20]`.\n\nOne sweep over the points and each ride handled once: `O(n + m log m)`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp[15..20]",
              values: [19, 19, 19, 20, 20, 20],
              indexLabels: [15, 16, 17, 18, 19, 20],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "p", index: 5 }],
              caption: "20 carried to the end of the road",
            },
            { kind: "answer", label: "return", value: "20", sub: "dp[n] after the sweep" },
          ],
        },
      ],
    },
    {
      id: "sort-binary-search",
      name: "Sort + binary search DP",
      tagline: "Weighted interval scheduling: sort rides by drop-off, then binary-search the last ride that already finished.",
      time: "O(m log m)",
      space: "O(m)",
      pseudocode: [
        "rides.sort(key=end)                  # by drop-off point",
        "ends = [end for each ride]           # sorted end points",
        "dp = [0] * (len(rides) + 1)           # dp[i] = best using first i rides",
        "for i, (start, end, tip) in enumerate(rides, 1):",
        "    j = bisect_right(ends, start)     # rides finishing by start",
        "    earn = end - start + tip",
        "    dp[i] = max(dp[i - 1], dp[j] + earn)",
        "return dp[-1]",
      ],
      code: `from bisect import bisect_right

def max_taxi_earnings(n, rides):
    rides.sort(key=lambda r: r[1])
    ends = [end for _, end, _ in rides]
    dp = [0] * (len(rides) + 1)
    for i, (start, end, tip) in enumerate(rides, 1):
        j = bisect_right(ends, start)
        earn = end - start + tip
        dp[i] = max(dp[i - 1], dp[j] + earn)
    return dp[-1]`,
      steps: [
        {
          title: "Index the DP by rides",
          body:
            "Instead of one dp value per road point, keep one per ride. Sort the rides by `end`, then `dp[i]` = the best earnings using only the first `i` rides.\n\nFor ride `i` the only question is which earlier rides are compatible - and those are exactly the rides finishing by `start`, a prefix found with binary search.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rides (sorted by end)",
              rows: [
                ["i", "start", "end", "tip", "earn"],
                [1, 1, 6, 1, 6],
                [2, 3, 10, 2, 9],
                [3, 10, 12, 3, 5],
                [4, 11, 12, 2, 3],
                [5, 12, 15, 2, 5],
                [6, 13, 18, 1, 6],
              ],
              caption: "this example is already sorted by end",
            },
            { kind: "array", label: "ends", values: [6, 10, 12, 12, 15, 18] },
            { kind: "vars", items: [{ name: "m", value: "6" }, { name: "dp", value: "[0, 0, 0, 0, 0, 0, 0]" }] },
          ],
        },
        {
          title: "bisect_right finds j = 2",
          body:
            "`ends` is sorted, so `bisect_right(ends, start)` returns how many rides finish at or before `start`. For `start = 10` that is 2: rides 1 and 2 (ends 6 and 10) are compatible.\n\nThose are exactly indices `0..j-1`, and `dp[j]` already holds their best combination.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why bisect_right and not bisect_left",
            text: "A ride ending exactly at start is allowed - drop off, then pick up. bisect_right counts it, bisect_left would not.",
          },
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [6, 10, 12, 12, 15, 18],
              states: { 0: "found", 1: "found", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "j", index: 2 }],
              caption: "2 rides end at or before start = 10",
            },
            { kind: "vars", items: [{ name: "start", value: "10" }, { name: "j", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1 · ride [1,6,1]",
          body:
            "`j = bisect_right(ends, 1) = 0` - no earlier ride fits. Take it or leave it: `dp[1] = max(dp[0], dp[0] + 6) = max(0, 6) = 6`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [6, 10, 12, 12, 15, 18],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "array", label: "dp (filled so far)", values: [0, 6] },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "6",
              result: "6",
              verdict: "match",
              verdictText: "max(0, 6) = 6",
            },
          ],
        },
        {
          title: "i = 2 · ride [3,10,2]",
          body:
            "`j = bisect_right(ends, 3) = 0` again. The candidate is `0 + 9 = 9`, which beats `dp[1] = 6`, so `dp[2] = 9`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [6, 10, 12, 12, 15, 18],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "array", label: "dp (filled so far)", values: [0, 6, 9] },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "9",
              result: "9",
              verdict: "match",
              verdictText: "9 > 6 → take the ride",
            },
          ],
        },
        {
          title: "i = 3 · ride [10,12,3]",
          body:
            "Now `j = 2`: rides 1 and 2 finish by point 10, and their best is `dp[2] = 9`. Ride 3 pays 5, so the candidate is `9 + 5 = 14`, beating `dp[2] = 9`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [6, 10, 12, 12, 15, 18],
              states: { 0: "found", 1: "found", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "array", label: "dp (filled so far)", values: [0, 6, 9, 14] },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "5",
              result: "14",
              verdict: "match",
              verdictText: "14 > 9 → take the ride",
            },
          ],
        },
        {
          title: "i = 4 · ride [11,12,2] loses",
          body:
            "`j = 2` again, but ride 4 pays only 3: `9 + 3 = 12`, which does not beat `dp[3] = 14`.\n\nSo `dp[4] = 14` - the same chain as before, kept.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [6, 10, 12, 12, 15, 18],
              states: { 0: "found", 1: "found", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "array", label: "dp (filled so far)", values: [0, 6, 9, 14, 14] },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "3",
              result: "12",
              verdict: "too-small",
              verdictText: "12 < 14 → keep 14",
            },
          ],
        },
        {
          title: "i = 5 · ride [12,15,2]",
          body:
            "`j = bisect_right(ends, 12) = 4`: rides 1-4 all finish by point 12, and `dp[4] = 14`. Ride 5 pays 5, so `14 + 5 = 19`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [6, 10, 12, 12, 15, 18],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active", 5: "muted" },
              window: { from: 0, to: 3 },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "array", label: "dp (filled so far)", values: [0, 6, 9, 14, 14, 19] },
            { kind: "calc", left: "14", op: "+", right: "5", result: "19", verdict: "match", verdictText: "19 > 14 → take" },
          ],
        },
        {
          title: "i = 6 · ride [13,18,1]",
          body:
            "`j = 4` again: `dp[4] = 14`, ride 6 pays 6, so `14 + 6 = 20`. That beats `dp[5] = 19` - the winning chain is rides 2 → 3 → 6 (indexed from 1).",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [6, 10, 12, 12, 15, 18],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active", 5: "muted" },
              window: { from: 0, to: 3 },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "array", label: "dp (filled so far)", values: [0, 6, 9, 14, 14, 19, 20] },
            { kind: "calc", left: "14", op: "+", right: "6", result: "20", verdict: "match", verdictText: "20 > 19 → take" },
          ],
        },
        {
          title: "Answer: dp[6] = 20",
          body:
            "Every ride was considered once and every compatibility lookup was a binary search: `O(m log m)` time and `O(m)` space - it does not care how long the road is.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 6, 9, 14, 14, 19, 20],
              states: { 6: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
            { kind: "answer", label: "return", value: "20", sub: "O(m log m) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
