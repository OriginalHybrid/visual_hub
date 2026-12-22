import type { Lesson } from "../../lib/types";

export const formArrayByConcatenatingSubarrays: Lesson = {
  question: 1764,
  statement:
    "You are given a 2D array `groups` and an integer array `nums`. Can you choose `groups.length` disjoint subarrays from `nums` - the i-th equal to `groups[i]`, each appearing after the previous one? Return `true` if it is possible, `false` otherwise.",
  example: {
    input: "groups = [[1,-1,-1],[3,-2,0]], nums = [1,-1,0,1,-1,-1,3,-2,0]",
    output: "true",
    explanation: "Choose [1,-1,-1] at indices 3-5, then [3,-2,0] at indices 6-8.",
  },
  tags: ["Array", "Greedy", "String Matching"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Try every legal placement of each group and undo it when the rest fails.",
      time: "Exponential worst case",
      space: "O(groups) recursion",
      pseudocode: [
        "def choose(g, pos):",
        "    if g == len(groups): return True",
        "    m = len(groups[g])",
        "    for start in range(pos, len(nums) - m + 1):",
        "        if nums[start:start + m] == groups[g]:",
        "            if choose(g + 1, start + m): return True",
        "    return False",
        "return choose(0, 0)",
      ],
      code: `def can_choose(groups, nums):
    def choose(g, pos):
        if g == len(groups):
            return True
        m = len(groups[g])
        for start in range(pos, len(nums) - m + 1):
            if nums[start:start + m] == groups[g]:
                if choose(g + 1, start + m):
                    return True
        return False
    return choose(0, 0)`,
      steps: [
        {
          title: "Try placements, undo on failure",
          body:
            "`choose(g, pos)` tries to place `groups[g:]` starting at or after `pos`.\n\nFor the current group it tries every start that fits: if the slice matches, it recurses on the next group; if that recursion fails, the loop simply tries a later start. The search only stops when everything is placed or every option is exhausted.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "choose", args: "g = 0 · pos = 0", state: "active" }],
            },
            {
              kind: "matrix",
              label: "groups",
              rows: [
                [1, -1, -1],
                [3, -2, 0],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              pointers: [{ name: "pos", index: 0 }],
            },
          ],
        },
        {
          title: "start = 0 · third element differs",
          body:
            "At start 0 compare the group against `nums[0:3]`: `[1,-1,0]` vs `[1,-1,-1]`.\n\nThe first two values agree, but the third differs - this start is rejected.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 0, to: 2 },
              states: { 0: "compare", 1: "compare", 2: "out" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[0:3]", value: "[1,-1,0]" },
                { name: "groups[0]", value: "[1,-1,-1]" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "start = 1 · no",
          body:
            "Slide one right: `nums[1:4] = [-1,0,1]`. It already differs at the first element.\n\nThe loop keeps going - only a full match is accepted.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 1, to: 3 },
              states: { 1: "compare", 2: "compare", 3: "out" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[1:4]", value: "[-1,0,1]" },
                { name: "groups[0]", value: "[1,-1,-1]" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "start = 2 · no",
          body:
            "`nums[2:5] = [0,1,-1]` - the first element differs again.\n\nNothing after this start has been touched yet; the recursion would only move forward.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 2, to: 4 },
              states: { 2: "compare", 3: "compare", 4: "out" },
              pointers: [{ name: "start", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[2:5]", value: "[0,1,-1]" },
                { name: "groups[0]", value: "[1,-1,-1]" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "start = 3 · match → recurse",
          body:
            "`nums[3:6] = [1,-1,-1]` equals `groups[0]`. Push a new frame: `choose(1, 6)`.\n\nIf this recursion later failed, we would resume the loop and try start 4 - that is the backtracking part.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 3, to: 5 },
              states: { 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "choose", args: "g = 1 · pos = 6", state: "active" },
                { name: "choose", args: "g = 0 · pos = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Group 1 matches at 6",
          body:
            "Now `g = 1`, `pos = 6`: `nums[6:9] = [3,-2,0]` equals `groups[1]` immediately.\n\nRecurse again with `choose(2, 9)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 6, to: 8 },
              states: { 6: "found", 7: "found", 8: "found" },
              pointers: [{ name: "start", index: 6 }],
            },
            {
              kind: "matrix",
              label: "groups",
              rows: [
                [1, -1, -1],
                [3, -2, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "choose", args: "g = 2 · pos = 9", state: "active" },
                { name: "choose", args: "g = 1 · pos = 6", state: "waiting" },
                { name: "choose", args: "g = 0 · pos = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "All groups placed → true",
          body:
            "`g = 2` equals `len(groups)`, so the base case returns `True`. The value bubbles up through every waiting frame and `can_choose` returns `True`.\n\nOn an unlucky input the search could explore many placements - the worst case is exponential.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "choose", args: "g = 2 · pos = 9", state: "returning" },
                { name: "choose", args: "g = 1 · pos = 6", state: "returning" },
                { name: "choose", args: "g = 0 · pos = 0", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "every group placed in order" },
          ],
        },
      ],
    },
    {
      id: "greedy",
      name: "Greedy first match",
      tagline: "Give each group the earliest place it fits - it can never hurt the groups after it.",
      time: "O(n · Σ m) worst case",
      space: "O(1) extra",
      pseudocode: [
        "pos = 0",
        "for group in groups:",
        "    m = len(group)",
        "    while pos + m <= len(nums) and nums[pos:pos + m] != group:",
        "        pos += 1",
        "    if pos + m > len(nums): return False",
        "    pos += m",
        "return True",
      ],
      code: `def can_choose(groups, nums):
    pos = 0
    for group in groups:
        m = len(group)
        while pos + m <= len(nums) and nums[pos:pos + m] != group:
            pos += 1
        if pos + m > len(nums):
            return False
        pos += m
    return True`,
      steps: [
        {
          title: "One pass, never look back",
          body:
            "The greedy idea: for each group, take the **earliest** place it matches and continue right after it.\n\nTaking the earliest match is always safe - it leaves the biggest remaining suffix for the later groups. `pos` is where the next group may start.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "matrix",
              label: "groups",
              rows: [
                [1, -1, -1],
                [3, -2, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
          ],
        },
        {
          title: "pos = 0 · compare [1,-1,0]",
          body:
            "`nums[0:3] = [1,-1,0]` against `[1,-1,-1]`: the third element differs. The while loop increments `pos`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 0, to: 2 },
              states: { 0: "compare", 1: "compare", 2: "out" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0" },
                { name: "nums[pos:pos+3]", value: "[1,-1,0]" },
                { name: "group", value: "[1,-1,-1]" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "pos = 1 · compare [-1,0,1]",
          body:
            "First element differs already: `-1` vs `1`. Slide again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 1, to: 3 },
              states: { 1: "compare", 2: "compare", 3: "out" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1" },
                { name: "nums[pos:pos+3]", value: "[-1,0,1]" },
                { name: "group", value: "[1,-1,-1]" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "pos = 2 · compare [0,1,-1]",
          body:
            "`0` vs `1` - differs at the first element again. Slide to 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 2, to: 4 },
              states: { 2: "compare", 3: "compare", 4: "out" },
              pointers: [{ name: "pos", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "2" },
                { name: "nums[pos:pos+3]", value: "[0,1,-1]" },
                { name: "group", value: "[1,-1,-1]" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "pos = 3 · match → pos = 6",
          body:
            "`nums[3:6] = [1,-1,-1]` equals the group, so the while loop stops and `pos += 3` moves it to 6.\n\nGroup 0 is placed at indices 3-5. Could a later placement ever be better? No - every remaining group would then have less room.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 3, to: 5 },
              states: { 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "pos", index: 6, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pos after", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Group 1 · compare at 6",
          body:
            "`nums[6:9] = [3,-2,0]` equals `[3,-2,0]` on the first try - no sliding needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 6, to: 8 },
              states: { 6: "found", 7: "found", 8: "found" },
              pointers: [{ name: "pos", index: 6 }],
            },
            {
              kind: "matrix",
              label: "groups",
              rows: [
                [1, -1, -1],
                [3, -2, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
          ],
        },
        {
          title: "pos = 9",
          body:
            "Advance past the second group: `pos = 6 + 3 = 9`.\n\nThere is nothing left to place.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              states: { 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              pointers: [{ name: "pos", index: 8, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pos", value: "9", state: "new" }] },
          ],
        },
        {
          title: "No groups left → true",
          body:
            "The loop finished, so every group was placed in order. Return `True`.\n\nEach comparison is a slice check and `pos` only moves forward - worst case O(n · Σm) with O(1) extra space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              states: { 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "greedy earliest placement" },
          ],
        },
      ],
    },
    {
      id: "kmp",
      name: "Greedy + KMP",
      tagline: "Find each group in linear time by reusing the partial match after a mismatch.",
      time: "O(n + Σ m)",
      space: "O(max m)",
      pseudocode: [
        "pos = 0",
        "for g in groups:",
        "    pi = border table of g",
        "    k = 0",
        "    for i from pos to len(nums) - 1:",
        "        while k > 0 and nums[i] != g[k]: k = pi[k - 1]",
        "        if nums[i] == g[k]: k += 1",
        "        if k == len(g): found at i; pos = i + 1; break",
        "    if not found: return False",
        "return True",
      ],
      code: `def kmp(text, pat, start):
    pi, k = [0] * len(pat), 0
    for i in range(1, len(pat)):
        while k and pat[i] != pat[k]:
            k = pi[k - 1]
        k += pat[i] == pat[k]
        pi[i] = k
    k = 0
    for i in range(start, len(text)):
        while k and text[i] != pat[k]:
            k = pi[k - 1]
        k += text[i] == pat[k]
        if k == len(pat):
            return i - len(pat) + 1
    return -1

def can_choose(groups, nums):
    pos = 0
    for g in groups:
        pos = kmp(nums, g, pos)
        if pos == -1:
            return False
        pos += len(g)
    return True`,
      steps: [
        {
          title: "Remember what already matched",
          body:
            "A mismatch does not have to mean starting over. KMP precomputes, for each prefix of the group, the longest proper prefix that is also a suffix - the border table `pi`.\n\nOn a mismatch it falls back to `pi[k-1]` instead of 0, reusing characters that already matched.",
          pseudoLine: 1,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "matrix",
              label: "groups",
              rows: [
                [1, -1, -1],
                [3, -2, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
          ],
        },
        {
          title: "Border table of [1,-1,-1]",
          body:
            "No proper prefix of `[1,-1,-1]` equals a suffix, so `pi = [0,0,0]`.\n\nA fallback from any `k` for this group lands on 0.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "group",
              values: [1, -1, -1],
              caption: "pi = [0, 0, 0]: no proper prefix is also a suffix",
            },
            {
              kind: "vars",
              items: [
                { name: "pat", value: "[1,-1,-1]" },
                { name: "pi", value: "[0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · 1 matches 1",
          body:
            "Start at `pos = 0` with `k = 0` matched characters. `nums[0] = 1` equals `g[0] = 1`, so `k` becomes 1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "k", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1 · -1 matches -1",
          body:
            "The second element also matches: `k = 2`. Two characters of the group are matched so far.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "k", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 2 · mismatch → fallback",
          body:
            "`nums[2] = 0` vs `g[2] = -1` - mismatch. Since `k = 2`, fall back to `pi[1] = 0`; then `0` still differs from `g[0] = 1`, so `k` stays 0.\n\nFor this group the fallback is trivial, but with a repeated pattern it would jump to a large border and skip re-checking.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k before", value: "2", state: "muted" },
                { name: "pi[1]", value: "0" },
                { name: "k after", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3-5 · full match at 3",
          body:
            "`1`, `-1`, `-1` match the three elements of the group: `k` reaches 3 = `len(g)`.\n\nFound at index 3, and `pos` becomes 6.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 3, to: 5 },
              states: { 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "vars", items: [{ name: "k", value: "3 = len(g)", state: "found" }, { name: "pos", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Group 1 · i = 6, 7",
          body:
            "Same table `[0,0,0]` for `[3,-2,0]`. At `i = 6`: `3 == 3` → `k = 1`; at `i = 7`: `-2 == -2` → `k = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 6, to: 7 },
              states: { 6: "found", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "i = 8 · 0 completes the group",
          body:
            "`nums[8] = 0` equals `g[2] = 0`, so `k = 3 = len(g)`. The match ends at 8, so `pos = 9`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              window: { from: 6, to: 8 },
              states: { 6: "found", 7: "found", 8: "found" },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "vars", items: [{ name: "k", value: "3 = len(g)", state: "found" }, { name: "pos", value: "9", state: "new" }] },
          ],
        },
        {
          title: "All groups matched → true",
          body:
            "Both groups were found in order, so `can_choose` returns `True`.\n\nWith KMP the scanning is O(len(nums) + Σ len(groups)): each text element is read once, and the searches never overlap.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, -1, 0, 1, -1, -1, 3, -2, 0],
              states: { 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "linear matching, greedy placement" },
          ],
        },
      ],
    },
  ],
};
