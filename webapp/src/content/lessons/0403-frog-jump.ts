import type { Lesson } from "../../lib/types";

export const frogJump: Lesson = {
  question: 403,
  statement:
    "A frog wants to cross a river by hopping on stones at the given positions. It starts on the first stone and its first jump must be exactly 1 unit. After a jump of `k` units the next jump must be `k - 1`, `k`, or `k + 1` units, and it may only jump forward. Given the sorted positions `stones`, return `true` if the frog can land on the last stone.",
  example: {
    input: "stones = [0,1,3,5,6,8,12,17]",
    output: "true",
    explanation:
      "Jump 1 to stone 1, then 2 to 3, 2 to 5, 3 to 8, 4 to 12, 5 to 17 - each jump is the previous one minus 1, the same, or plus 1.",
  },
  tags: ["Array", "Dynamic Programming", "Memoization", "Depth-First Search"],
  approaches: [
    {
      id: "backtracking",
      name: "Brute-force backtracking",
      tagline: "Try every legal jump; succeed if any chain of choices reaches the last stone.",
      time: "O(3ⁿ)",
      space: "O(n)",
      pseudocode: [
        "if stones[1] != 1: return False      # the first jump must be 1",
        "def can_reach(pos, jump):",
        "    if pos == stones[-1]: return True",
        "    for nxt in (jump-1, jump, jump+1):",
        "        if nxt > 0 and pos+nxt is a stone:",
        "            if can_reach(pos+nxt, nxt): return True",
        "    return False",
        "return can_reach(1, 1)",
      ],
      code: `def can_cross(stones):
    if stones[1] != 1:
        return False
    stone_set = set(stones)
    target = stones[-1]

    def can_reach(pos, jump):
        if pos == target:
            return True
        for nxt in (jump - 1, jump, jump + 1):
            if nxt > 0 and pos + nxt in stone_set:
                if can_reach(pos + nxt, nxt):
                    return True
        return False

    return can_reach(1, 1)`,
      steps: [
        {
          title: "Start on stone 1 with jump 1",
          body:
            "The frog starts on stone 0 and its first jump must be exactly 1 - so the search really begins at stone 1 with a last jump of 1. Every state is the pair `(pos, jump)`.\n\n`stone_set` makes each landing check O(1), and the recursion will try `jump - 1`, `jump`, and `jump + 1` in that order.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can_reach", args: "pos=1 · jump=1", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "17" },
                { name: "stone_set", value: "{0,1,3,5,6,8,12,17}" },
              ],
            },
          ],
        },
        {
          title: "Is 1 the last stone?",
          body:
            "Before jumping anywhere, the call checks the base case: `pos == target` → `1 == 17` is false. So this call cannot return yet - it must try jumps.\n\nThe check happens at the top of every call: reaching 17 anywhere in the search ends that branch successfully.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos == target", value: "1 == 17 → False", state: "muted" },
                { name: "jump", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Jump 1: 1 + 1 = 2 is water",
          body:
            "The loop first proposes `nxt = jump - 1 = 0` - rejected because a jump must be positive. Next `nxt = 1`: the landing is `1 + 1 = 2`.\n\n2 is not one of the stones (0, 1, 3, 5, 6, 8, 12, 17), so this candidate is water and is discarded.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            { kind: "calc", label: "candidate nxt = 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "2 in stone_set", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Jump 2: 1 + 2 = 3 lands",
          body:
            "`nxt = 2`: `1 + 2 = 3`, and 3 is a stone. The frog jumps, and the same question restarts from `(3, 2)`.\n\nThe call for stone 1 freezes on the stack, waiting for its child to report back.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "visited", 3: "active" },
              pointers: [{ name: "pos", index: 3 }],
            },
            {
              kind: "calc",
              label: "candidate nxt = 2",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 is a stone - dive",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=3 · jump=2", state: "active" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 3: 3 + 1 = 4 misses, 3 + 2 = 5 lands",
          body:
            "From stone 3 with `jump = 2` the candidates are 1, 2 and 3. `3 + 1 = 4` is water; `3 + 2 = 5` is a stone, so the search dives into `(5, 2)`.\n\nNotice the order: arithmetic for each candidate first, then the stone lookup, then the dive.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "visited", 3: "visited", 5: "active" },
              pointers: [{ name: "pos", index: 5 }],
            },
            { kind: "calc", label: "nxt = 1", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "calc",
              label: "nxt = 2",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "5 is a stone - dive",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=5 · jump=2", state: "active" },
                { name: "can_reach", args: "pos=3 · jump=2", state: "waiting" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 5: 5 + 1 = 6 lands",
          body:
            "From `(5, 2)`: `5 + 1 = 6` is a stone - dive into `(6, 1)`. The other candidates `5 + 2 = 7` and `5 + 3 = 8` stay untried while this branch is alive.\n\nDepth-first means one choice is followed all the way down before the next is considered.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "visited", 3: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "pos", index: 4 }],
            },
            {
              kind: "calc",
              label: "nxt = 1",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdict: "match",
              verdictText: "6 is a stone - dive",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=6 · jump=1", state: "active" },
                { name: "can_reach", args: "pos=5 · jump=2", state: "waiting" },
                { name: "can_reach", args: "pos=3 · jump=2", state: "waiting" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 6: 6 + 2 = 8 lands",
          body:
            "From `(6, 1)`: `6 + 1 = 7` is water, but `6 + 2 = 8` is a stone - dive into `(8, 2)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "pos", index: 5 }],
            },
            { kind: "calc", label: "nxt = 1", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "calc",
              label: "nxt = 2",
              left: "6",
              op: "+",
              right: "2",
              result: "8",
              verdict: "match",
              verdictText: "8 is a stone - dive",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=8 · jump=2", state: "active" },
                { name: "can_reach", args: "pos=6 · jump=1", state: "waiting" },
                { name: "can_reach", args: "pos=5 · jump=2", state: "waiting" },
                { name: "can_reach", args: "pos=3 · jump=2", state: "waiting" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 8: 9, 10, 11 are all water → dead end",
          body:
            "From `(8, 2)` the candidates are 1, 2 and 3, so the landings are `8 + 1 = 9`, `8 + 2 = 10`, `8 + 3 = 11`. None of them is a stone.\n\nThe loop ends without a hit, so the call returns False and pops off the stack.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "compare" },
              pointers: [{ name: "pos", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "8 + 1 = 9", value: "water", state: "muted" },
                { name: "8 + 2 = 10", value: "water", state: "muted" },
                { name: "8 + 3 = 11", value: "water", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=8 · jump=2 → False", state: "returning" },
                { name: "can_reach", args: "pos=6 · jump=1", state: "waiting" },
                { name: "can_reach", args: "pos=5 · jump=2", state: "waiting" },
                { name: "can_reach", args: "pos=3 · jump=2", state: "waiting" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack to 5: 5 + 3 = 8 lands",
          body:
            "The failure bubbles up: `(6, 1)` had no other candidate either, so it also returned False. Back at `(5, 2)` the remaining candidates are tried: `5 + 2 = 7` is water, but `5 + 3 = 8` is a stone.\n\nThe dive is `(8, 3)` - same stone as before, different jump. Those are different states, so the search must explore both.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "visited", 2: "visited", 3: "visited", 5: "active", 4: "out" },
              pointers: [{ name: "pos", index: 5 }],
            },
            { kind: "calc", label: "nxt = 2", left: "5", op: "+", right: "2", result: "7" },
            {
              kind: "calc",
              label: "nxt = 3",
              left: "5",
              op: "+",
              right: "3",
              result: "8",
              verdict: "match",
              verdictText: "8 is a stone - dive with jump 3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=8 · jump=3", state: "active" },
                { name: "can_reach", args: "pos=5 · jump=2", state: "waiting" },
                { name: "can_reach", args: "pos=3 · jump=2", state: "waiting" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "8 → 12: 8 + 4 = 12 lands",
          body:
            "From `(8, 3)`: `8 + 2 = 10` and `8 + 3 = 11` are water, `8 + 4 = 12` is a stone - dive into `(12, 4)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "visited", 2: "visited", 3: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "pos", index: 6 }],
            },
            {
              kind: "calc",
              label: "nxt = 4",
              left: "8",
              op: "+",
              right: "4",
              result: "12",
              verdict: "match",
              verdictText: "12 is a stone - dive",
            },
          ],
        },
        {
          title: "12 → 17: 12 + 5 = 17 lands",
          body:
            "From `(12, 4)`: `12 + 3 = 15` and `12 + 4 = 16` are water, `12 + 5 = 17` is a stone - dive into `(17, 5)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "visited", 2: "visited", 3: "visited", 5: "visited", 6: "visited", 7: "active" },
              pointers: [{ name: "pos", index: 7 }],
            },
            {
              kind: "calc",
              label: "nxt = 5",
              left: "12",
              op: "+",
              right: "5",
              result: "17",
              verdict: "match",
              verdictText: "17 is a stone - dive",
            },
          ],
        },
        {
          title: "17 is the target → True",
          body:
            "At `(17, 5)` the base case fires: `pos == target` → `17 == 17` is true, return True. Every waiting frame receives True and returns it too - the answer is `true`.\n\nThe brute force is correct, but a nasty input can force it to explore exponentially many chains before finding one.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "found", 2: "found", 3: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can_reach", args: "pos=17 · jump=5 → True", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "0 → 1 → 3 → 5 → 8 → 12 → 17" },
          ],
        },
      ],
    },
    {
      id: "memo-dfs",
      name: "DFS + memo",
      tagline: "The same search, but every (stone, jump) that failed is remembered so it is never re-explored.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "if stones[1] != 1: return False",
        "memo = set()                        # (pos, jump) pairs that failed",
        "def can_reach(pos, jump):",
        "    if pos == target: return True",
        "    if (pos, jump) in memo: return False",
        "    for nxt in (jump-1, jump, jump+1):",
        "        if nxt > 0 and pos+nxt is a stone:",
        "            if can_reach(pos+nxt, nxt): return True",
        "    memo.add((pos, jump))",
        "    return False",
        "return can_reach(1, 1)",
      ],
      code: `def can_cross(stones):
    if stones[1] != 1:
        return False
    stone_set = set(stones)
    target = stones[-1]
    memo = set()

    def can_reach(pos, jump):
        if pos == target:
            return True
        if (pos, jump) in memo:
            return False
        for nxt in (jump - 1, jump, jump + 1):
            if nxt > 0 and pos + nxt in stone_set:
                if can_reach(pos + nxt, nxt):
                    return True
        memo.add((pos, jump))
        return False

    return can_reach(1, 1)`,
      steps: [
        {
          title: "Trace the false example",
          body:
            "This time follow `[0,1,2,3,4,8,9,11]`, which must return false. The search is identical to the brute force, with one addition: `memo` stores every `(pos, jump)` pair that turned out to be a dead end.\n\nThe key is the **pair** - the same stone reached with a different jump is a different state.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 2, 3, 4, 8, 9, 11],
              states: { 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no dead ends recorded yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can_reach", args: "pos=1 · jump=1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "target", value: "11" }] },
          ],
        },
        {
          title: "Check: 1 is not 11",
          body:
            "At `(1, 1)`: `pos == target` → `1 == 11` is false. The memo is still empty, so there is no shortcut either - the loop starts.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 2, 3, 4, 8, 9, 11],
              states: { 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            { kind: "vars", items: [{ name: "pos == target", value: "1 == 11 → False", state: "muted" }, { name: "jump", value: "1" }] },
          ],
        },
        {
          title: "1 + 1 = 2 → dive (2, 1)",
          body:
            "`1 + 1 = 2` is a stone - dive into `(2, 1)`. The other candidate `1 + 2 = 3` is also a stone, but it stays untried while this branch is alive.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 2, 3, 4, 8, 9, 11],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "pos", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 is a stone - dive" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=2 · jump=1", state: "active" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The staircase: 2 → 3 → 4",
          body:
            "`2 + 1 = 3` is a stone, then from `(3, 1)` the landing `3 + 1 = 4` is a stone too. Each dive keeps `jump = 1`, so three waiting frames pile up under the newest one.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 2, 3, 4, 8, 9, 11],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "pos", index: 4 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdictText: "3 is a stone" },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "4 is a stone - dive" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=4 · jump=1", state: "active" },
                { name: "can_reach", args: "pos=3 · jump=1", state: "waiting" },
                { name: "can_reach", args: "pos=2 · jump=1", state: "waiting" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (4, 1): 5 and 6 are water",
          body:
            "From `(4, 1)` the candidates are 0, 1 and 2: `4 + 1 = 5` is water, `4 + 2 = 6` is water. No candidate survives.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 2, 3, 4, 8, 9, 11],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [{ name: "pos", index: 4 }],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "5, 6 in stone_set", value: "neither", state: "muted" }] },
          ],
        },
        {
          title: "Record (4, 1) as a dead end",
          body:
            "`memo.add((4, 1))` and the call returns False. If `(4, 1)` is ever reached again - by any route - its answer is known instantly.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(4, 1)", value: "dead end", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=4 · jump=1 → False", state: "returning" },
                { name: "can_reach", args: "pos=3 · jump=1", state: "waiting" },
                { name: "can_reach", args: "pos=2 · jump=1", state: "waiting" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at (3, 1): 5 is water too",
          body:
            "`(3, 1)` has one candidate left: `3 + 2 = 5`, which is water. So `(3, 1)` also joins the memo and returns False.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, 1)", value: "dead end" },
                { key: "(3, 1)", value: "dead end", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back at (2, 1): 2 + 2 = 4 → dive (4, 2)",
          body:
            "`(2, 1)` still has `nxt = 2`: `2 + 2 = 4` is a stone - dive into `(4, 2)`.\n\nThis is the same stone as `(4, 1)` but with a different jump, so the memo does not (and must not) answer it.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 2, 3, 4, 8, 9, 11],
              states: { 1: "visited", 2: "visited", 4: "active" },
              pointers: [{ name: "pos", index: 4 }],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "4 is a stone - dive" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, 1)", value: "dead end" },
                { key: "(3, 1)", value: "dead end" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=4 · jump=2", state: "active" },
                { name: "can_reach", args: "pos=2 · jump=1", state: "waiting" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (4, 2): 5, 6, 7 are all water",
          body:
            "`4 + 1 = 5`, `4 + 2 = 6`, `4 + 3 = 7` - none is a stone. `(4, 2)` joins the memo, and `(2, 1)` is exhausted so it is recorded as well.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 2, 3, 4, 8, 9, 11],
              states: { 1: "visited", 2: "visited", 4: "compare" },
              pointers: [{ name: "pos", index: 4 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, 1)", value: "dead end" },
                { key: "(3, 1)", value: "dead end" },
                { key: "(4, 2)", value: "dead end", state: "new" },
                { key: "(2, 1)", value: "dead end", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back at (1, 1): 1 + 2 = 3 → dive (3, 2)",
          body:
            "The root's first branch is dead, so its second candidate runs: `1 + 2 = 3` is a stone - dive into `(3, 2)`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 2, 3, 4, 8, 9, 11],
              states: { 1: "visited", 3: "active", 2: "out", 4: "out" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "3 is a stone - dive" },
          ],
        },
        {
          title: "At (3, 2): 3 + 1 = 4 → memo hit!",
          body:
            "The first candidate is `3 + 1 = 4`. Landing on 4 with jump 1 means the state `(4, 1)`... which is already in the memo.\n\nInstead of re-exploring that whole dead subtree, the call returns False after one lookup - this is the entire payoff of memoization.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 2, 3, 4, 8, 9, 11],
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdictText: "would reach (4, 1)" },
            { kind: "hash", label: "memo", entries: [{ key: "(4, 1)", value: "dead end", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_reach", args: "pos=3 · jump=2 → memo hit, False", state: "returning" },
                { name: "can_reach", args: "pos=1 · jump=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Everything fails → False",
          body:
            "The rest of `(3, 2)` - `3 + 2 = 5`, `3 + 3 = 6` - is water, so it joins the memo and returns False. `(1, 1)` has nothing left either, so the final answer is `false`.\n\nWithout the memo, the same dead subtree would be walked again from every route that reaches it.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(4, 1)", value: "dead end" },
                { key: "(3, 1)", value: "dead end" },
                { key: "(4, 2)", value: "dead end" },
                { key: "(2, 1)", value: "dead end" },
                { key: "(3, 2)", value: "dead end", state: "new" },
                { key: "(1, 1)", value: "dead end", state: "new" },
              ],
            },
            { kind: "answer", label: "return", value: "false", sub: "no path from 0 to 11" },
          ],
        },
      ],
    },
    {
      id: "dp-sets",
      name: "DP over stones",
      tagline: "Sweep the stones left to right and store every jump length that can land on each stone, pushing each one forward.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "if stones[1] != 1: return False",
        "jumps = {s: set() for s in stones}   # stone -> possible last jumps",
        "jumps[1].add(1)                      # reached stone 1 with jump 1",
        "for s in stones[:-1]:                # the last stone is never expanded",
        "    for j in jumps[s]:",
        "        for k in (j-1, j, j+1):",
        "            if k > 0 and s+k in jumps:",
        "                jumps[s+k].add(k)",
        "return bool(jumps[stones[-1]])",
      ],
      code: `def can_cross(stones):
    if stones[1] != 1:
        return False
    jumps = {s: set() for s in stones}
    jumps[1].add(1)
    for s in stones[:-1]:
        for j in jumps[s]:
            for k in (j - 1, j, j + 1):
                if k > 0 and s + k in jumps:
                    jumps[s + k].add(k)
    return bool(jumps[stones[-1]])`,
      steps: [
        {
          title: "Every stone keeps its incoming jumps",
          body:
            "Turn the search around: instead of asking \"can we get here?\", store for every stone the set of jump lengths that can land on it: `jumps = {stone: set()}`. Stone 1 is seeded with `{1}` because the first jump is forced.\n\nThen sweep the stones left to right and push every stored jump forward. Nothing is ever explored twice.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            {
              kind: "hash",
              label: "jumps",
              entries: [
                { key: "0", value: "{}" },
                { key: "1", value: "{1}", state: "new" },
                { key: "3", value: "{}" },
                { key: "5", value: "{}" },
                { key: "6", value: "{}" },
                { key: "8", value: "{}" },
                { key: "12", value: "{}" },
                { key: "17", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "Stone 0: nothing arrives",
          body:
            "Stone 0 is the start - no jump can land on it, so `jumps[0]` is empty and the inner loop does nothing. The outer loop simply moves on.\n\nNote `stones[:-1]`: the last stone is never expanded, because no jump may leave it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            { kind: "hash", label: "jumps[0]", entries: [], emptyHint: "empty set - skip" },
          ],
        },
        {
          title: "s = 1, j = 1: 1 + 2 = 3 is a stone",
          body:
            "At stone 1 the only stored jump is `j = 1`, so the candidates are `k = 0, 1, 2`. `k = 0` is rejected (jumps must be positive); `1 + 1 = 2` is not a stone; `1 + 2 = 3` is - so 2 is added to `jumps[3]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "active", 3: "compare" },
              pointers: [{ name: "s", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "2 is water" },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "3 is a stone" },
            {
              kind: "hash",
              label: "jumps",
              entries: [
                { key: "1", value: "{1}" },
                { key: "3", value: "{2}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "s = 3, j = 2: two stones ahead",
          body:
            "`j = 2` at stone 3: `3 + 1 = 4` is not a stone; `3 + 2 = 5` is → `jumps[5] = {2}`; `3 + 3 = 6` is → `jumps[6] = {3}`.\n\nOne state just discovered two different future jump lengths.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 3: "active", 5: "compare", 6: "compare" },
              pointers: [{ name: "s", index: 2 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdictText: "4 is water" },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5", verdict: "match", verdictText: "5 is a stone" },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "6 is a stone" },
            {
              kind: "hash",
              label: "jumps",
              entries: [
                { key: "3", value: "{2}" },
                { key: "5", value: "{2}", state: "new" },
                { key: "6", value: "{3}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "s = 5, j = 2: 6 and 8 receive jumps",
          body:
            "`j = 2` at stone 5: `5 + 1 = 6` is a stone → `jumps[6] = {3, 1}` (6 can be reached with jump 3 or jump 1); `5 + 2 = 7` is water; `5 + 3 = 8` is a stone → `jumps[8] = {3}`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 3: "active", 4: "compare", 5: "compare" },
              pointers: [{ name: "s", index: 3 }],
            },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6", verdict: "match", verdictText: "6 is a stone" },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8", verdict: "match", verdictText: "8 is a stone" },
            {
              kind: "hash",
              label: "jumps",
              entries: [
                { key: "6", value: "{3, 1}", state: "new" },
                { key: "8", value: "{3}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "s = 6: two jumps, one shared landing",
          body:
            "Stone 6 holds two jumps: `{3, 1}`. With `j = 3`: `6 + 2 = 8` is a stone → `jumps[8] = {3, 2}`; `6 + 3 = 9` and `6 + 4 = 10` are water. With `j = 1`: `6 + 2 = 8` again - a duplicate, and sets absorb it.\n\nStone 8 now knows it can be reached with jump 2 or 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 4: "active", 5: "compare" },
              pointers: [{ name: "s", index: 4 }],
            },
            { kind: "calc", left: "6", op: "+", right: "2", result: "8", verdict: "match", verdictText: "8 is a stone (again)" },
            { kind: "hash", label: "jumps[8]", entries: [{ key: "8", value: "{3, 2}", state: "found" }] },
          ],
        },
        {
          title: "s = 8: only jump 3 gets further",
          body:
            "`j = 3` at stone 8: `8 + 2 = 10`, `8 + 3 = 11` are water, `8 + 4 = 12` is a stone → `jumps[12] = {4}`. Then `j = 2`: `8 + 1 = 9`, `8 + 2 = 10`, `8 + 3 = 11` - all water.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 5: "active", 6: "compare" },
              pointers: [{ name: "s", index: 5 }],
            },
            { kind: "calc", left: "8", op: "+", right: "4", result: "12", verdict: "match", verdictText: "12 is a stone" },
            { kind: "hash", label: "jumps", entries: [{ key: "8", value: "{3, 2}" }, { key: "12", value: "{4}", state: "new" }] },
          ],
        },
        {
          title: "s = 12: 12 + 5 = 17 reaches the end",
          body:
            "`j = 4` at stone 12: `12 + 3 = 15`, `12 + 4 = 16` are water, `12 + 5 = 17` is a stone → `jumps[17] = {5}`. The last stone has been reached.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 6: "active", 7: "compare" },
              pointers: [{ name: "s", index: 6 }],
            },
            { kind: "calc", left: "12", op: "+", right: "5", result: "17", verdict: "match", verdictText: "17 is a stone" },
            {
              kind: "hash",
              label: "jumps",
              entries: [
                { key: "8", value: "{3, 2}" },
                { key: "12", value: "{4}" },
                { key: "17", value: "{5}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "jumps[17] is non-empty → True",
          body:
            "The loop ends and `bool(jumps[17]) = bool({5}) = True` - the frog can cross.\n\nThe work is bounded: each of the n stones stores at most n jump lengths and each one pushes 3 transitions, so the whole sweep is O(n²) time and space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: [0, 1, 3, 5, 6, 8, 12, 17],
              states: { 1: "found", 2: "found", 3: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "hash", label: "jumps[17]", entries: [{ key: "17", value: "{5}", state: "found" }] },
            { kind: "answer", label: "return", value: "true", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
