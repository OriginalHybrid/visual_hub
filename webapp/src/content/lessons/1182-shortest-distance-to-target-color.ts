import type { Lesson } from "../../lib/types";

export const shortestDistanceToTargetColor: Lesson = {
  question: 1182,
  statement:
    "You are given an array `colors` containing only the colors 1, 2 and 3, plus a list of `queries`. Each query is a pair `[i, c]`: return the shortest distance between index `i` and the nearest cell whose color is `c`, or `-1` if color `c` never appears.",
  example: {
    input: "colors = [1,1,2,1,3,2,2,3,3], queries = [[1,3],[2,2],[6,1]]",
    output: "[3, 0, 3]",
    explanation:
      "Query [1,3]: the nearest 3 is index 4, distance 3. Query [2,2]: index 2 is itself color 2, distance 0. Query [6,1]: the nearest 1 is index 3, distance 3.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "scan-every-index",
      name: "Scan every index",
      tagline: "For each query, walk the whole array and keep the smallest distance to an occurrence of the color.",
      time: "O(n·q)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i, c in queries:",
        "    best = -1",
        "    for j in range(len(colors)):",
        "        if colors[j] == c:",
        "            d = abs(j - i)",
        "            if best == -1 or d < best:",
        "                best = d",
        "    result.append(best)",
        "return result",
      ],
      code: `def shortest_distance(colors, queries):
    result = []
    for i, c in queries:
        best = -1
        for j, color in enumerate(colors):
            if color == c:
                d = abs(j - i)
                if best == -1 or d < best:
                    best = d
        result.append(best)
    return result`,
      steps: [
        {
          title: "Query [1, 3]: best = -1",
          body:
            "For one query `(i, c)` the literal plan is: look at **every** index `j`, and whenever `colors[j]` is the target color, measure the distance `|j - i|`. Keep the smallest one in `best`.\n\n`best` starts at `-1`, meaning 'no occurrence found yet'. Here `i = 1` and `c = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "3" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "j = 0: color 1 misses",
          body:
            "The first cell holds `1`, but we are looking for color `3`, so there is nothing to measure. The same happens at `j = 1, 2, 3` (colors 1, 2, 1) - the first candidate is index 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "j = 4: distance |4 - 1|",
          body:
            "`colors[4] = 3` matches, so compute the distance: `|4 - 1| = 3`. Because `j > i`, the absolute value is simply `4 - 1`. The arc connects the query index with the occurrence.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 1: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 4, label: "4 - 1", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "best was -1 → best = 3",
          body:
            "The condition is `best == -1 or d < best` - and `best` is still `-1`, so any distance wins: `best = 3`. From now on a candidate must be strictly smaller than 3 to replace it.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 4: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "j = 7, 8: distances 6 and 7",
          body:
            "The remaining 3s sit at indexes 7 and 8. Their distances from index 1: `|7 - 1| = 6` and `|8 - 1| = 7`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 4: "found", 7: "compare", 8: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 1, to: 7, label: "6", tone: "amber" },
                { from: 1, to: 8, label: "7", tone: "amber" },
              ],
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
          ],
        },
        {
          title: "6 < 3 and 7 < 3 are false",
          body:
            "Compare each distance with the current best: `6 < 3` is False, `7 < 3` is False. Neither replaces 3, so `best` stays 3 and query `[1, 3]` is finished.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 4: "found", 7: "out", 8: "out" },
            },
            { kind: "calc", left: "6", op: "<", right: "3", result: "False" },
            { kind: "calc", left: "7", op: "<", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Query [2, 2]: distance 0",
          body:
            "Next query: `i = 2`, target color 2. Index 2 itself is color 2, so `|2 - 2| = 0` - and no distance can be smaller than 0, so `best = 0` is final immediately.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "smallest possible distance",
            },
            { kind: "vars", items: [{ name: "best", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Query [6, 1]: every 1 is far away",
          body:
            "`i = 6`, target 1. The 1s live at indexes 0, 1 and 3, so the three distances are `|0 - 6| = 6`, `|1 - 6| = 5` and `|3 - 6| = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 0: "compare", 1: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 6 }],
              connectors: [
                { from: 0, to: 6, tone: "amber" },
                { from: 1, to: 6, tone: "amber" },
                { from: 3, to: 6, tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "|0 - 6|", value: "6" },
                { name: "|1 - 6|", value: "5" },
                { name: "|3 - 6|", value: "3" },
              ],
            },
          ],
        },
        {
          title: "best improves 6 → 5 → 3",
          body:
            "Scanning left to right: 6 becomes the best, then `5 < 6` is True so 5 replaces it, then `3 < 5` is True so 3 replaces it. Nothing smaller is possible for this query - the answer is 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "5", op: "<", right: "6", result: "True" },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return [3, 0, 3]",
          body:
            "One answer per query, in order: `[3, 0, 3]`. Correct - but every query rescanned all 9 cells, and with many queries that adds up.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "[3, 0, 3]", sub: "O(n·q) time · O(1) space" }],
        },
      ],
    },
    {
      id: "expand-outward",
      name: "Expand outward",
      tagline: "Check rings of growing distance around i and stop at the first ring that hits the color.",
      time: "O(n·q) worst case",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i, c in queries:",
        "    best = -1",
        "    d = 0",
        "    while best == -1 and d < n:",
        "        for k in (i - d, i + d):",
        "            if 0 <= k < n and colors[k] == c:",
        "                best = d",
        "        d += 1",
        "    result.append(best)",
        "return result",
      ],
      code: `def shortest_distance(colors, queries):
    n = len(colors)
    result = []
    for i, c in queries:
        best = -1
        d = 0
        while best == -1 and d < n:
            for k in (i - d, i + d):
                if 0 <= k < n and colors[k] == c:
                    best = d
            d += 1
        result.append(best)
    return result`,
      steps: [
        {
          title: "Query [1, 3]: rings around i",
          body:
            "The second idea: walk outward from `i` in rings `d = 0, 1, 2, ...`. Ring `d` only contains indexes `i - d` and `i + d`, so the first ring that hits color `c` gives the shortest distance - no need to scan everything.\n\nStart with `d = 0` and `best = -1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "3" },
                { name: "d", value: "0" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Ring d = 0: only index 1",
          body:
            "At distance 0 both probes are the same cell: `k = 1 - 0 = 1` and `k = 1 + 0 = 1`. It holds color 1, not 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "Ring d = 1: indexes 0 and 2",
          body:
            "One step out: `k = 0` holds 1 and `k = 2` holds 2. Neither equals the target 3, so this ring misses as well.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 0: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k = i - d", value: "0 → color 1" },
                { name: "k = i + d", value: "2 → color 2" },
              ],
            },
          ],
        },
        {
          title: "Ring d = 2: skip k = -1",
          body:
            "`k = i - d = -1` fails the guard `0 <= k`, so it is skipped. That guard matters in Python: `colors[-1]` would silently wrap to the last cell - a 3! - and produce a false match.\n\nThe other probe, `k = 3`, holds color 1.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Negative indexes wrap",
            text: "colors[-1] is the last element in Python, not an error. Always bound-check before indexing.",
          },
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k = i - d", value: "-1 → skipped", state: "muted" },
                { name: "k = i + d", value: "3 → color 1" },
              ],
            },
          ],
        },
        {
          title: "Ring d = 3: k = 4 matches",
          body:
            "`k = -2` is skipped again, but `k = 4` holds 3 - a match! The distance is exactly the ring number: `d = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 4: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "color 3 at ring d = 3",
            },
          ],
        },
        {
          title: "best = 3 → while ends",
          body:
            "`best = d = 3`, then `d` becomes 4 and the while condition `best == -1` is false - stop. Query `[1, 3]` answered after only 4 rings instead of 9 cells.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "found" },
                { name: "d", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Query [2, 2]: ring 0 hits",
          body:
            "`i = 2`, target 2. Ring 0 probes index 2 itself: it is color 2 - a match at distance 0. `best = 0`, which nothing can beat.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "ring d = 0",
            },
            { kind: "vars", items: [{ name: "best", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Query [6, 1]: rings 0-2 miss",
          body:
            "Probe values per ring: ring 0 → index 6 is 2; ring 1 → indexes 5 and 7 are 2 and 3; ring 2 → indexes 4 and 8 are both 3. None of them is 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 4: "compare", 5: "compare", 7: "compare", 8: "compare", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ring 0", value: "6 → 2" },
                { name: "ring 1", value: "5 → 2 · 7 → 3" },
                { name: "ring 2", value: "4 → 3 · 8 → 3" },
              ],
            },
          ],
        },
        {
          title: "Ring d = 3: k = 3 matches",
          body:
            "`k = 6 - 3 = 3` holds color 1 - a match, so `best = 3`. The right probe `k = 9` is out of bounds anyway.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "ring d = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return [3, 0, 3]",
          body:
            "Three queries, three answers: `[3, 0, 3]`. Each query only looked at rings up to its answer distance, which is often far fewer probes than a full scan.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[3, 0, 3]", sub: "stops at the nearest occurrence" }],
        },
      ],
    },
    {
      id: "two-pass-nearest",
      name: "Nearest arrays (two passes)",
      tagline: "Sweep left to right, then right to left, so every index knows its distance to each color.",
      time: "O(n + q)",
      space: "O(n)",
      pseudocode: [
        "n = len(colors)",
        "dist = [[n] * n for _ in range(4)]",
        "for c in (1, 2, 3):",
        "    d = n",
        "    for i in range(n):",
        "        d = 0 if colors[i] == c else min(d + 1, n)",
        "        dist[c][i] = d",
        "    for i in reversed(range(n)):",
        "        d = 0 if colors[i] == c else min(d + 1, n)",
        "        dist[c][i] = min(dist[c][i], d)",
        "return [dist[c][i] if dist[c][i] < n else -1 for i, c in queries]",
      ],
      code: `def shortest_distance(colors, queries):
    n = len(colors)
    dist = [[n] * n for _ in range(4)]
    for c in (1, 2, 3):
        d = n
        for i in range(n):
            d = 0 if colors[i] == c else min(d + 1, n)
            dist[c][i] = d
        for i in reversed(range(n)):
            d = 0 if colors[i] == c else min(d + 1, n)
            dist[c][i] = min(dist[c][i], d)
    return [dist[c][i] if dist[c][i] < n else -1 for i, c in queries]`,
      steps: [
        {
          title: "Precompute, then answer in O(1)",
          body:
            "Rescanning for every query is wasteful - there are only 9 indexes and 3 colors, so we can precompute everything. `dist[c][i]` will hold the distance from index `i` to the nearest cell of color `c`, with `n = 9` standing in for infinity when a color is missing.\n\nFor each color, two sweeps: left → right fills distances from occurrences on the left, right → left takes the min with occurrences on the right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
            },
            { kind: "vars", items: [{ name: "n", value: "9" }, { name: "c", value: "1, 2, 3" }] },
          ],
        },
        {
          title: "Color 3 · left → right",
          body:
            "`d` is the distance to the last 3 seen so far, starting at `n = 9` meaning 'none yet'. At `i = 0` the cell is 1, not 3, so `d` grows by one: `9 + 1 = 10`, clamped back to `n = 9` - still 'unreachable from the left'.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "1",
              result: "10",
              verdict: "too-big",
              verdictText: "clamped to n = 9 · no 3 seen yet",
            },
            { kind: "vars", items: [{ name: "d", value: "9" }] },
          ],
        },
        {
          title: "First 3 → d = 0",
          body:
            "Indexes 0-3 are 1, 1, 2, 1 - none is 3, so the left distance stays 9. At `i = 4` we hit a 3 and `d` resets to 0. From here the distance starts growing again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "dist to 3 (left → right, partial)",
              values: ["9", "9", "9", "9", "0", "·", "·", "·", "·"],
            },
          ],
        },
        {
          title: "Distance grows: 0 + 1 = 1",
          body:
            "At `i = 5` the cell is 2: `d = 0 + 1 = 1`. At `i = 6`: `1 + 1 = 2`. Then indexes 7 and 8 are both 3 again, so `d` resets to 0 twice.\n\nThe complete left row is `[9, 9, 9, 9, 0, 1, 2, 0, 0]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 5: "compare", 6: "compare", 7: "found", 8: "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "array", label: "dist to 3 (left → right)", values: [9, 9, 9, 9, 0, 1, 2, 0, 0] },
          ],
        },
        {
          title: "Right → left sweep",
          body:
            "The second sweep starts at the right end with `d = 9` again and walks backwards, so now `d` is the distance to the nearest 3 on the **right**. At `i = 1` the nearest 3 to the right is index 4, and `d` has grown to `2 + 1 = 3` from index 2's value 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "array",
              label: "dist to 3 (right → left)",
              values: [4, 3, 2, 1, 0, 2, 1, 0, 0],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Merge: min(9, 3) = 3",
          body:
            "At index 1 the left sweep knew 9 (no 3 to its left) and the right sweep knows 3. The nearest occurrence is whichever side is smaller, so take the minimum: 3.\n\nThat is exactly query `[1, 3]` → `3`, read straight from the table.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "from left", value: "9" },
                { name: "from right", value: "3" },
                { name: "min", value: "3", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "dist to 3 (merged)",
              values: [4, 3, 2, 1, 0, 1, 1, 0, 0],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Color 2 · dist[2][2] = 0",
          body:
            "The table answers the other queries instantly. For color 2 the merged row is `[2, 1, 0, 1, 1, 0, 0, 1, 2]`, so `dist[2][2] = 0` - index 2 is itself color 2.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 2: "found" },
            },
            { kind: "array", label: "dist to 2 (merged)", values: [2, 1, 0, 1, 1, 0, 0, 1, 2], states: { 2: "found" } },
            {
              kind: "vars",
              items: [
                { name: "query", value: "[2, 2]" },
                { name: "dist", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Color 1 · dist[1][6] = 3",
          body:
            "For color 1 the merged row is `[0, 0, 1, 0, 1, 2, 3, 4, 5]`. At index 6 the nearest 1 is index 3 - three cells away. (Left sweep gave 3, right sweep gave 9, min is 3.)",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: [1, 1, 2, 1, 3, 2, 2, 3, 3],
              states: { 3: "found", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
              connectors: [{ from: 3, to: 6, label: "3", tone: "mint" }],
            },
            { kind: "array", label: "dist to 1 (merged)", values: [0, 0, 1, 0, 1, 2, 3, 4, 5], states: { 6: "found" } },
            {
              kind: "vars",
              items: [
                { name: "query", value: "[6, 1]" },
                { name: "dist", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [3, 0, 3]",
          body:
            "All three queries answered by table lookups: `[3, 0, 3]`. The precompute costs 3 colors × 2 sweeps × 9 cells = 54 cheap updates, and every query after that is O(1).",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[3, 0, 3]", sub: "O(n + q) time · O(n) space" }],
        },
      ],
    },
  ],
};
