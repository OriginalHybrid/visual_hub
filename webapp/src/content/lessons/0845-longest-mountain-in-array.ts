import type { Lesson } from "../../lib/types";

export const longestMountainInArray: Lesson = {
  question: 845,
  statement:
    "Given an integer array `arr`, return the length of its longest mountain. A mountain is a contiguous subarray that strictly increases up to a peak and then strictly decreases, with at least three elements. Return `0` if no mountain exists.",
  example: {
    input: "arr = [2, 1, 4, 7, 3, 2, 5]",
    output: "5",
    explanation: "The mountain is [1, 4, 7, 3, 2] - it climbs 1 → 4 → 7 and falls 7 → 3 → 2.",
  },
  tags: ["Array", "Two Pointers", "Dynamic Programming"],
  approaches: [
    {
      id: "expand-every-center",
      name: "Expand from every center",
      tagline: "Treat every index as a possible peak: walk up on the left and down on the right.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0 .. n-1:",
        "    left = i",
        "    while left > 0 and arr[left-1] < arr[left]:",
        "        left -= 1",
        "    right = i",
        "    while right < n-1 and arr[right+1] < arr[right]:",
        "        right += 1",
        "    if left < i and i < right:",
        "        best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def longest_mountain(arr):
    best = 0
    for i in range(len(arr)):
        left = i
        while left > 0 and arr[left - 1] < arr[left]:
            left -= 1
        right = i
        while right < len(arr) - 1 and arr[right + 1] < arr[right]:
            right += 1
        if left < i and i < right:
            best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Try every index as a peak",
          body:
            "The literal idea: for each center `i`, walk left while the values still climb toward `i`, then walk right while they fall away from it. If both walks moved at least once, `arr[left..right]` is a mountain.\n\nIndexes 0, 1 and 2 fail instantly (one side has no slope), so the first center worth tracing is `i = 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Left: 4 < 7 → move to 2",
          body:
            "Start `left` at the center. The value at index 2 is smaller than at index 3, so the climb continues: `left = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "left", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "check", value: "4 < 7 → True" },
                { name: "left", value: "3 → 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Left: 1 < 4 → move to 1",
          body: "`arr[1] = 1 < arr[2] = 4`, so the slope keeps climbing: `left = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "compare", 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "check", value: "1 < 4 → True" },
                { name: "left", value: "2 → 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Left: 2 < 1 → stop at 1",
          body:
            "`arr[0] = 2` is not smaller than `arr[1] = 1` - the slope ends here. `left` stays 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 0: "compare", 1: "active", 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "check", value: "2 < 1 → False", state: "muted" },
                { name: "left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Right: 3 < 7 → move to 4",
          body:
            "Now the falling side, starting from `right = i = 3`. `arr[4] = 3 < arr[3] = 7`, so the descent continues: `right = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "right", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "check", value: "3 < 7 → True" },
                { name: "right", value: "3 → 4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Right: 2 < 3 → move to 5",
          body: "`arr[5] = 2 < arr[4] = 3`, so the descent keeps going: `right = 5`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "visited", 3: "active", 4: "visited", 5: "compare" },
              pointers: [{ name: "right", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "check", value: "2 < 3 → True" },
                { name: "right", value: "4 → 5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Right: 5 < 2 → stop at 5",
          body: "At `right = 5`, `arr[6] = 5 < arr[5] = 2` → False, so the descent ends at index 5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "visited", 3: "active", 4: "visited", 5: "active", 6: "compare" },
              pointers: [{ name: "right", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "check", value: "5 < 2 → False", state: "muted" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Both sides exist → measure",
          body:
            "The guard `left < i and i < right` is `1 < 3 and 3 < 5` → True, so this center really is a peak with slopes on both sides.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "visited", 2: "visited", 3: "found", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [{ name: "left < i < right", value: "1 < 3 < 5 → True", state: "found" }],
            },
          ],
        },
        {
          title: "Length = 5 − 1 + 1 = 5",
          body: "The mountain spans indexes 1 through 5, so `right - left + 1 = 5`. `best` grows from 0 to 5.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "out" },
            },
            { kind: "calc", left: "5 − 1", op: "+", right: "1", result: "5", verdictText: "right − left + 1" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "The remaining centers (4, 5, 6) find nothing longer, and the loop ends. The answer is 5.\n\nIn the worst case - one long ascent - every index inside it re-walks the whole slope to its left, which is why this approach is O(n²).",
          pseudoLine: 11,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Why O(n²)",
            text: "A center near the top of a long ascending run walks all the way back to the start, and nearly every index repeats that same walk.",
          },
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "mountain [1, 4, 7, 3, 2]" },
          ],
        },
      ],
    },
    {
      id: "up-down-runs",
      name: "Up/down run lengths",
      tagline: "Precompute the climb into each index and the descent out of it, then combine.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(arr)",
        "up = [0] * n",
        "down = [0] * n",
        "for i in 1 .. n-1:",
        "    if arr[i-1] < arr[i]: up[i] = up[i-1] + 1",
        "for i in n-2 .. 0:",
        "    if arr[i] > arr[i+1]: down[i] = down[i+1] + 1",
        "best = 0",
        "for i in 0 .. n-1:",
        "    if up[i] and down[i]:",
        "        best = max(best, up[i] + down[i] + 1)",
        "return best",
      ],
      code: `def longest_mountain(arr):
    n = len(arr)
    up = [0] * n
    down = [0] * n
    for i in range(1, n):
        if arr[i - 1] < arr[i]:
            up[i] = up[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if arr[i] > arr[i + 1]:
            down[i] = down[i + 1] + 1
    best = 0
    for i in range(n):
        if up[i] and down[i]:
            best = max(best, up[i] + down[i] + 1)
    return best`,
      steps: [
        {
          title: "Precompute both halves",
          body:
            "Instead of growing a mountain from each peak, precompute the two halves for every index: `up[i]` is how many steps you can climb to reach `i`, `down[i]` how many you can descend from it. Any index with both positive is a peak with a ready-made mountain.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "bars", label: "arr", values: [2, 1, 4, 7, 3, 2, 5] },
            { kind: "array", label: "up", values: [0, 0, 0, 0, 0, 0, 0] },
            { kind: "array", label: "down", values: [0, 0, 0, 0, 0, 0, 0] },
          ],
        },
        {
          title: "i = 2: 1 < 4 → up[2] = 1",
          body:
            "The climbing pass goes left to right. `i = 1` failed (`2 < 1`), so `up[1] = 0`. At `i = 2`, `1 < 4` → True, so `up[2] = up[1] + 1 = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "up",
              values: [0, 0, 1, 0, 0, 0, 0],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "i = 3: 4 < 7 → up[3] = 2",
          body: "`4 < 7` → True, so the climbing run at index 3 is one longer than at index 2: `up[3] = up[2] + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "up",
              values: [0, 0, 1, 2, 0, 0, 0],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "i = 4: 7 < 3 is False → up[4] = 0",
          body:
            "The climb breaks: `7 < 3` → False, so `up[4]` stays 0. The pass finishes with `up[5] = 0` and `up[6] = 1` (`2 < 5`).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "up",
              values: [0, 0, 1, 2, 0, 0, 1],
              states: { 4: "muted", 6: "found" },
            },
          ],
        },
        {
          title: "down pass, i = 4: 3 > 2 → down[4] = 1",
          body:
            "The descending pass runs right to left. `i = 5` had `2 > 5` → False, so `down[5] = 0`. At `i = 4`: `3 > 2` → True → `down[4] = down[5] + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "down",
              values: [0, 0, 0, 0, 1, 0, 0],
              states: { 4: "active", 5: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
          ],
        },
        {
          title: "i = 3: 7 > 3 → down[3] = 2",
          body: "`7 > 3` → True, so `down[3] = down[4] + 1 = 2` - two steps of descent after the peak at index 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "down",
              values: [0, 0, 0, 2, 1, 0, 0],
              states: { 3: "active", 4: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "i = 2: 4 > 7 is False → down[2] = 0",
          body:
            "No descent from index 2 into index 3: `4 > 7` → False, so `down[2]` stays 0. The pass ends with `down[1] = 0` and `down[0] = 1` (`2 > 1`).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "down",
              values: [1, 0, 0, 2, 1, 0, 0],
              states: { 0: "found", 2: "muted" },
            },
          ],
        },
        {
          title: "Combine: i = 3 → 2 + 2 + 1 = 5",
          body:
            "At index 3 both runs are positive - it is a peak: `up[3] = 2` steps up, `down[3] = 2` steps down, plus the peak itself: `2 + 2 + 1 = 5`. Every other index has one side equal to 0, so `best = 5`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", left: "2 + 2", op: "+", right: "1", result: "5", verdictText: "up[3] + down[3] + peak" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "The final scan keeps the maximum, so the function returns 5. Two linear precomputations replaced all the re-walking of the brute force.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "one-pass-counters",
      name: "One pass with up/down counters",
      tagline: "Keep a single run alive: count climbs and descents, reset when a new mountain starts.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = up = down = 0",
        "for i in 1 .. n-1:",
        "    if (down and arr[i-1] < arr[i]) or arr[i-1] == arr[i]:",
        "        up, down = 0, 0",
        "    up += arr[i-1] < arr[i]",
        "    down += arr[i-1] > arr[i]",
        "    if up and down:",
        "        best = max(best, up + down + 1)",
        "return best",
      ],
      code: `def longest_mountain(arr):
    best, up, down = 0, 0, 0
    for i in range(1, len(arr)):
        if (down and arr[i - 1] < arr[i]) or arr[i - 1] == arr[i]:
            up, down = 0, 0
        up += arr[i - 1] < arr[i]
        down += arr[i - 1] > arr[i]
        if up and down:
            best = max(best, up + down + 1)
    return best`,
      steps: [
        {
          title: "One running mountain",
          body:
            "Keep a single climb/descent run alive while scanning left to right: `up` counts consecutive climbs, `down` consecutive descents. Whenever both are positive the run is a mountain, and its length is `up + down + 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "up", value: "0" },
                { name: "down", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 > 1 → down = 1",
          body:
            "Compare the pair first: `2 < 1` → False and `2 > 1` → True. So `up` stays 0 and `down` becomes 1 - a descent has started. No reset is needed because `down` was 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "2 < 1", value: "False", state: "muted" },
                { name: "2 > 1", value: "True" },
                { name: "up", value: "0" },
                { name: "down", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: descending then climbing → reset",
          body:
            "The reset test: `down = 1` is positive and `arr[1] = 1 < arr[2] = 4` → True. A descent followed by a climb means the old mountain is over, so `up` and `down` both go back to 0 before counting this new climb.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "down", value: "1" },
                { name: "1 < 4", value: "True" },
                { name: "after reset", value: "up = 0, down = 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: up = 1",
          body:
            "After the reset, `1 < 4` → True adds one climb: `up = 0 + 1 = 1`, while `down` stays 0. No mountain yet - a mountain needs both sides.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "1", state: "active" },
                { name: "down", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 4 < 7 → up = 2",
          body:
            "Still climbing: `4 < 7` → True → `up = 2`, `down = 0`. The peak is not known in advance - we only find out it was one when the descent begins.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "2", state: "active" },
                { name: "down", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 7 > 3 → down = 1",
          body:
            "The turn: `7 > 3` → True → `down = 1` while `up` stays 2. Now both counters are positive for the first time.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "2" },
                { name: "down", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 4: best mountain so far = 4",
          body:
            "`up` and `down` are both positive, so indexes 1..4 form a mountain: `up + down + 1 = 2 + 1 + 1 = 4`. `best` becomes 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "calc", left: "2 + 1", op: "+", right: "1", result: "4", verdictText: "up + down + 1" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 5: 3 > 2 → down = 2",
          body: "The descent continues: `3 > 2` → True → `down = 2`, so the run is now two climbs plus two descents.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "2" },
                { name: "down", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 5: new best = 5",
          body:
            "Compute the length: `up + down + 1 = 2 + 2 + 1 = 5` - the mountain 1, 4, 7, 3, 2. `best` jumps to 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", left: "2 + 2", op: "+", right: "1", result: "5", verdictText: "up + down + 1" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 6: descent then climb → reset",
          body:
            "`down = 2` and `2 < 5` → True, so the run resets again; then `up` counts the climb 2 → 5 as 1. With `down = 0` there is no mountain to measure, and `best` stays 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "arr",
              values: [2, 1, 4, 7, 3, 2, 5],
              states: { 5: "compare", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "reset", value: "yes", state: "active" },
                { name: "up after", value: "1" },
                { name: "down after", value: "0" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return best = 5",
          body: "The scan ends and `best` holds the longest mountain: 5. Each index was visited once, with O(1) extra state.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
