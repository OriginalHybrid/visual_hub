import type { Lesson } from "../../lib/types";

export const videoStitching: Lesson = {
  question: 1024,
  statement:
    "You are given a series of video clips from a sporting event that lasted `time` seconds. Each clip `clips[i] = [start_i, end_i]` covers the half-open interval `[start_i, end_i)` - every second from `start_i` up to, but not including, `end_i`. Clips may overlap, and you may pick any subset of them. Return the minimum number of clips needed to cover the whole event `[0, time]`, or `-1` if it cannot be covered.",
  example: {
    input: "clips = [[0,2],[4,6],[8,10],[1,9],[1,5],[5,9]], time = 10",
    output: "3",
    explanation: "Take [0,2], [1,9] and [8,10]: their union is [0,10], so every second of the event is covered.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy", "Sorting"],
  approaches: [
    {
      id: "every-subset",
      name: "Try every subset",
      tagline: "Enumerate subsets from smallest to largest and keep the first one that covers all of [0, time].",
      time: "O(2ⁿ · n · time)",
      space: "O(time)",
      pseudocode: [
        "for k in 1..len(clips):",
        "    for combo in combinations(clips, k):",
        "        covered = [False] * time",
        "        for left, right in combo:",
        "            for t in left..min(right, time)-1:",
        "                covered[t] = True",
        "        if all(covered): return k",
        "return -1",
      ],
      code: `from itertools import combinations

def video_stitching(clips, time):
    for k in range(1, len(clips) + 1):
        for combo in combinations(clips, k):
            covered = [False] * time
            for left, right in combo:
                for t in range(left, min(right, time)):
                    covered[t] = True
            if all(covered):
                return k
    return -1`,
      steps: [
        {
          title: "Smallest subsets first",
          body:
            "A subset works when its clips cover every second 0..time-1. Enumerating by size means the first working subset is automatically a minimum.\n\nWith 6 clips there are 2⁶ − 1 = 63 non-empty subsets to check.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "clips",
              values: ["[0, 2]", "[4, 6]", "[8, 10]", "[1, 9]", "[1, 5]", "[5, 9]"],
              caption: "input order - a subset is any selection of these",
            },
            { kind: "calc", label: "non-empty subsets", left: "2⁶", op: "−", right: "1", result: "63" },
            {
              kind: "vars",
              items: [
                { name: "time", value: "10" },
                { name: "k", value: "1 (smallest first)" },
              ],
            },
          ],
        },
        {
          title: "k = 1: [0,2] covers 2 seconds",
          body:
            "The first single clip is [0,2]. Marking `range(0, min(2, 10))` fills seconds 0 and 1 only.\n\n2 covered seconds is far from 10, so `all(covered)` is False and k = 1 is exhausted.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "covered seconds",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: {
                0: "found",
                1: "found",
                2: "out",
                3: "out",
                4: "out",
                5: "out",
                6: "out",
                7: "out",
                8: "out",
                9: "out",
              },
              caption: "each cell is the second [i, i+1)",
            },
            { kind: "array", label: "combo", values: ["[0, 2]"], states: { 0: "active" } },
            {
              kind: "calc",
              label: "covered < time",
              left: "2",
              op: "<",
              right: "10",
              result: "True",
              verdict: "too-small",
              verdictText: "2 of 10 seconds covered",
            },
          ],
        },
        {
          title: "k = 2: [0,2] + [4,6] leaves a hole",
          body:
            "Next pair: [0,2] and [4,6]. They mark seconds 0, 1, 4 and 5 - seconds 2 and 3 stay empty.\n\nA single hole makes `all(covered)` False, so this pair is rejected.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "covered seconds",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: {
                0: "found",
                1: "found",
                2: "compare",
                3: "compare",
                4: "found",
                5: "found",
                6: "out",
                7: "out",
                8: "out",
                9: "out",
              },
              caption: "the amber cells are the gap",
            },
            { kind: "array", label: "combo", values: ["[0, 2]", "[4, 6]"], states: { 0: "active", 1: "active" } },
            {
              kind: "calc",
              label: "covered < time",
              left: "4",
              op: "<",
              right: "10",
              result: "True",
              verdict: "too-small",
              verdictText: "4 of 10 seconds covered",
            },
          ],
        },
        {
          title: "k = 2: [0,2] + [1,9] covers 0-8",
          body:
            "Later in the same pass: [0,2] plus [1,9]. Their union is [0,9], so only second 9 is missing.\n\n9 < 10 - no pair covers all ten seconds, so k = 2 is exhausted too.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "covered seconds",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "compare",
              },
              caption: "only second 9 is missing",
            },
            { kind: "array", label: "combo", values: ["[0, 2]", "[1, 9]"], states: { 0: "active", 1: "active" } },
            {
              kind: "calc",
              label: "covered < time",
              left: "9",
              op: "<",
              right: "10",
              result: "True",
              verdict: "too-small",
              verdictText: "9 of 10 seconds covered",
            },
          ],
        },
        {
          title: "k = 3: [0,2] + [1,9] + [8,10]",
          body:
            "With k = 3 the subset [0,2], [1,9], [8,10] covers everything: [8,10] fills the last missing second, 9.\n\n`all(covered)` is True, so `return k` gives 3. Every smaller k failed first, so 3 is minimal.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "covered seconds",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
              },
              caption: "every second 0..9 covered",
            },
            {
              kind: "array",
              label: "combo",
              values: ["[0, 2]", "[1, 9]", "[8, 10]"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "the minimum number of clips" },
          ],
        },
      ],
    },
    {
      id: "dp-by-second",
      name: "DP over covered prefix",
      tagline: "dp[t] = fewest clips that cover [0, t]. Extend it second by second with any clip that straddles t.",
      time: "O(time · n)",
      space: "O(time)",
      pseudocode: [
        "dp = [∞] * (time + 1)",
        "dp[0] = 0",
        "for t in 1..time:",
        "    for left, right in clips:",
        "        if left < t <= right:",
        "            dp[t] = min(dp[t], dp[left] + 1)",
        "return dp[time] if dp[time] < ∞ else -1",
      ],
      code: `def video_stitching(clips, time):
    INF = float("inf")
    dp = [INF] * (time + 1)
    dp[0] = 0
    for t in range(1, time + 1):
        for left, right in clips:
            if left < t <= right:
                dp[t] = min(dp[t], dp[left] + 1)
    return dp[time] if dp[time] < INF else -1`,
      steps: [
        {
          title: "dp[t] = clips needed for [0, t]",
          body:
            "`dp[t]` is the minimum number of clips whose union covers the whole prefix [0, t]. Before using anything only the empty prefix is covered: `dp[0] = 0`, everything else is ∞.\n\nWe fill t = 1, 2, ... in order, so `dp[left]` is always settled before a clip needs it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "found" },
              caption: "index t = the prefix [0, t] is covered",
            },
            {
              kind: "array",
              label: "clips",
              values: ["[0, 2]", "[4, 6]", "[8, 10]", "[1, 9]", "[1, 5]", "[5, 9]"],
            },
          ],
        },
        {
          title: "t = 1: only [0,2] straddles it",
          body:
            "A clip can extend the prefix to t only if `left < t <= right`. For t = 1, [0,2] gives `0 < 1 <= 2` ✓ - every clip starting at 1 or later fails `left < 1`.\n\nSo `dp[1] = min(∞, dp[0] + 1) = min(∞, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "found", 1: "active" },
            },
            {
              kind: "array",
              label: "clips",
              values: ["[0, 2]", "[4, 6]", "[8, 10]", "[1, 9]", "[1, 5]", "[5, 9]"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "calc", label: "dp[0] + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "dp[1]", value: "min(∞, 1) = 1", state: "new" }] },
          ],
        },
        {
          title: "t = 2: three clips straddle it",
          body:
            "For t = 2 the clips with `left < 2 <= right` are [0,2], [1,5] and [1,9]. Each offers `dp[left] + 1`: 1, 2 and 2.\n\n`dp[2] = min(1, 2, 2) = 1` - the single clip [0,2] already covers [0,2].",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "1", "∞", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            {
              kind: "array",
              label: "clips",
              values: ["[0, 2]", "[4, 6]", "[8, 10]", "[1, 9]", "[1, 5]", "[5, 9]"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active", 4: "active", 5: "muted" },
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "[0,2]", value: "dp[0]+1 = 1" },
                { key: "[1,5]", value: "dp[1]+1 = 2" },
                { key: "[1,9]", value: "dp[1]+1 = 2" },
              ],
            },
            { kind: "vars", items: [{ name: "dp[2]", value: "min(1, 2, 2) = 1", state: "new" }] },
          ],
        },
        {
          title: "t = 6: candidates stay at 2",
          body:
            "Straddling t = 6: [1,9] (1 < 6 <= 9), [4,6] (4 < 6 <= 6) and [5,9] (5 < 6 <= 9). Earlier work already settled `dp[1] = 1`, `dp[4] = 2`, `dp[5] = 2`.\n\nCandidates are 2, 3 and 3 - `dp[6] = min(2, 3, 3) = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "1", "2", "2", "2", "2", "∞", "∞", "∞", "∞"],
              states: { 1: "compare", 4: "compare", 5: "compare", 6: "active" },
            },
            {
              kind: "array",
              label: "clips",
              values: ["[0, 2]", "[4, 6]", "[8, 10]", "[1, 9]", "[1, 5]", "[5, 9]"],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "active", 4: "muted", 5: "active" },
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "[1,9]", value: "dp[1]+1 = 2" },
                { key: "[4,6]", value: "dp[4]+1 = 3" },
                { key: "[5,9]", value: "dp[5]+1 = 3" },
              ],
            },
            { kind: "vars", items: [{ name: "dp[6]", value: "min(2, 3, 3) = 2", state: "new" }] },
          ],
        },
        {
          title: "t = 10: only [8,10] straddles it",
          body:
            "At the last second, t = 10, the only clip with `left < 10 <= right` is [8,10]. It offers `dp[8] + 1 = 2 + 1 = 3`.\n\n`dp[10] = min(∞, 3) = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "1", "2", "2", "2", "2", "2", "2", "2", "3"],
              states: { 8: "compare", 10: "active" },
            },
            {
              kind: "array",
              label: "clips",
              values: ["[0, 2]", "[4, 6]", "[8, 10]", "[1, 9]", "[1, 5]", "[5, 9]"],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "calc", label: "dp[8] + 1", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "dp[10]", value: "min(∞, 3) = 3", state: "new" }] },
          ],
        },
        {
          title: "Return dp[10] = 3",
          body:
            "`dp[time] = 3 < ∞`, so return 3. If the last entry had stayed ∞ the code would return -1 - that happens exactly when some second cannot be covered by any clip.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "1", "2", "2", "2", "2", "2", "2", "2", "3"],
              states: { 10: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(time · n) time · O(time) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-coverage",
      name: "Greedy layer sweep",
      tagline: "Sort by start and grow the covered prefix one layer at a time - each layer costs exactly one clip.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "if time == 0: return 0",
        "clips.sort()",
        "count, reach, curr = 1, 0, 0",
        "for left, right in clips:",
        "    if left > reach: break",
        "    if left > curr: curr, count = reach, count + 1",
        "    reach = max(reach, right)",
        "    if reach >= time: return count",
        "return -1",
      ],
      code: `def video_stitching(clips, time):
    if time == 0:
        return 0
    clips.sort()
    count, reach, curr = 1, 0, 0
    for left, right in clips:
        if left > reach:
            break
        if left > curr:
            curr, count = reach, count + 1
        reach = max(reach, right)
        if reach >= time:
            return count
    return -1`,
      steps: [
        {
          title: "Sort by start, set up the layers",
          body:
            "`reach` is the farthest second coverable with `count` clips, and `curr` is the farthest with `count - 1` - the boundary where the current layer began. Starting with one clip, both are 0.\n\nAfter sorting, clips arrive in increasing start order, which is exactly what the sweep needs.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              caption: "same six clips, ordered by start",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "reach", value: "0" },
                { name: "curr", value: "0" },
                { name: "time", value: "10" },
              ],
            },
          ],
        },
        {
          title: "[0,2]: tests fail, reach = 2",
          body:
            "Clip [0,2] starts at 0. Compute both comparisons first: `0 > reach = 0` is False (no gap in the coverage), and `0 > curr = 0` is False (no new layer needed).\n\nSo the clip joins layer 1 and extends it: `max(0, 2) = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "active" },
              pointers: [{ name: "clip", index: 0 }],
            },
            { kind: "calc", label: "left > reach", left: "0", op: ">", right: "0", result: "False" },
            { kind: "calc", label: "left > curr", left: "0", op: ">", right: "0", result: "False" },
            { kind: "calc", label: "right > reach", left: "2", op: ">", right: "0", result: "True", verdict: "match", verdictText: "reach becomes 2" },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "2", state: "new" },
                { name: "count", value: "1" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "[1,5]: 1 > 2 fails, 1 > 0 passes",
          body:
            "Next clip [1,5] starts at 1. Against `reach = 2`: `1 > 2` is False - the coverage is continuous. Against `curr = 0`: `1 > 0` is True!\n\n`curr` is where the current layer began: a clip starting after it can only be paid for with one more clip. So layer 1 is finalized at 2 and a second clip is unavoidable.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "clip", index: 1 }],
            },
            { kind: "calc", label: "left > reach", left: "1", op: ">", right: "2", result: "False" },
            { kind: "calc", label: "left > curr", left: "1", op: ">", right: "0", result: "True", verdict: "match", verdictText: "starts past the old layer" },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "2" },
                { name: "count", value: "1" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pay for clip 2: curr = 2, count = 2",
          body:
            "`curr` takes the layer's final reach, 2, and `count` grows to 2: two clips are now committed.\n\n`curr` now marks the boundary of the new layer - any later clip starting past 2 will trigger another increment.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "clip", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "2", state: "new" },
                { name: "count", value: "2", state: "new" },
                { name: "reach", value: "2" },
              ],
            },
          ],
        },
        {
          title: "[1,5] pushes reach to 5",
          body:
            "The layer test already passed for [1,5], so now it extends the layer: `max(2, 5) = 5`.\n\n`reach = 5 < time = 10`, so the sweep continues.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "clip", index: 1 }],
            },
            { kind: "calc", label: "right > reach", left: "5", op: ">", right: "2", result: "True", verdict: "match", verdictText: "reach becomes 5" },
            { kind: "vars", items: [{ name: "reach", value: "5", state: "new" }, { name: "count", value: "2" }, { name: "curr", value: "2" }] },
          ],
        },
        {
          title: "[1,9]: same layer, reach jumps to 9",
          body:
            "Clip [1,9] starts at 1: `1 > 5` is False and `1 > 2` is False, so no new layer. It just extends: `max(5, 9) = 9`.\n\nOne more second and the event would be covered.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "clip", index: 2 }],
            },
            { kind: "calc", label: "left > reach", left: "1", op: ">", right: "5", result: "False" },
            { kind: "calc", label: "left > curr", left: "1", op: ">", right: "2", result: "False" },
            { kind: "calc", label: "right > reach", left: "9", op: ">", right: "5", result: "True", verdict: "match", verdictText: "reach becomes 9" },
            { kind: "vars", items: [{ name: "reach", value: "9", state: "new" }] },
          ],
        },
        {
          title: "[4,6]: 4 > 9 fails, 4 > 2 passes",
          body:
            "Clip [4,6] starts at 4. `4 > 9` is False, but `4 > 2` is True - the clip starts past the boundary of layer 2.\n\nLayer 2 is final at 9, so a third clip must be spent.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "clip", index: 3 }],
            },
            { kind: "calc", label: "left > reach", left: "4", op: ">", right: "9", result: "False" },
            { kind: "calc", label: "left > curr", left: "4", op: ">", right: "2", result: "True", verdict: "match", verdictText: "layer 2 is final" },
          ],
        },
        {
          title: "Pay for clip 3: curr = 9, count = 3",
          body:
            "`curr` becomes 9 and `count` becomes 3. Then the clip extends the new layer: `max(9, 6) = 9` - [4,6] ends at 6, shorter than 9, so `reach` does not move.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "clip", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "9", state: "new" },
                { name: "count", value: "3", state: "new" },
                { name: "reach", value: "max(9, 6) = 9 (kept)" },
              ],
            },
          ],
        },
        {
          title: "[5,9] changes nothing",
          body:
            "Clip [5,9]: `5 > 9` is False for both tests, so it stays in layer 3. Its end is 9, `max(9, 9) = 9` - no extension either.\n\nSome clips are simply redundant.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "clip", index: 4 }],
            },
            { kind: "calc", label: "left > curr", left: "5", op: ">", right: "9", result: "False" },
            { kind: "calc", label: "right > reach", left: "9", op: ">", right: "9", result: "False", verdict: "too-small", verdictText: "9 is not > 9 → no extension" },
            { kind: "vars", items: [{ name: "reach", value: "9 (unchanged)" }] },
          ],
        },
        {
          title: "[8,10] finally reaches 10",
          body:
            "Last clip [8,10]: `8 > 9` is False for both tests - no gap, no new layer. Then `max(9, 10) = 10`.\n\n`reach = 10` is the whole event, so the next check will succeed.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "clip", index: 5 }],
            },
            { kind: "calc", label: "right > reach", left: "10", op: ">", right: "9", result: "True", verdict: "match", verdictText: "reach becomes 10" },
            { kind: "vars", items: [{ name: "reach", value: "10", state: "new" }, { name: "count", value: "3" }, { name: "curr", value: "9" }] },
          ],
        },
        {
          title: "10 >= 10 → return 3",
          body:
            "Compute the final check: `reach >= time` is `10 >= 10`, which is True, so `return count` returns 3.\n\nThe sweep touched each clip once after an O(n log n) sort - that is the optimal approach.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "clips (sorted)",
              values: ["[0, 2]", "[1, 5]", "[1, 9]", "[4, 6]", "[5, 9]", "[8, 10]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", label: "reach >= time", left: "10", op: "≥", right: "10", result: "True", verdict: "match", verdictText: "the event is covered" },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
