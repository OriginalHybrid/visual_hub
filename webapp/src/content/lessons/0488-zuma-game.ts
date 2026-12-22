import type { Lesson } from "../../lib/types";

export const zumaGame: Lesson = {
  question: 488,
  statement:
    "You have a row of colored balls `board` and a handful of balls `hand`. Each turn, take one ball from `hand` and insert it anywhere in `board`; every group of 3 or more adjacent same-colored balls then disappears, and the chain can continue. Return the minimum number of balls needed to clear the board, or `-1` if it cannot be done.",
  example: {
    input: 'board = "WWRRBBWW", hand = "WRBRW"',
    output: "2",
    explanation:
      "Insert R beside the RR pair: RRR vanishes, leaving WWBBWW. Then insert B into BB: BBB vanishes, the two WW runs join into WWWW, and it vanishes too.",
  },
  tags: ["String", "Depth-First Search", "Memoization"],
  approaches: [
    {
      id: "plain-dfs",
      name: "Plain DFS",
      tagline: "Try every ball in every gap, shrink, recurse - with no memory, so boards get re-solved.",
      time: "Exponential",
      space: "O(b + h) stack",
      pseudocode: [
        "dfs(board, hand):",
        "    if board is empty: return 0",
        "    if hand is empty: return ∞",
        "    best = ∞",
        "    for each ball i in hand:",
        "        for each gap j in board:",
        "            board' = shrink(board with hand[i] inserted at j)",
        "            best = min(best, 1 + dfs(board', hand - i))",
        "    return best",
        "answer = dfs(board, hand)",
        "return -1 if answer == ∞ else answer",
      ],
      code: `def find_min_step(board, hand):
    def shrink(s):
        i = 0
        while i < len(s):
            j = i
            while j < len(s) and s[j] == s[i]:
                j += 1
            if j - i >= 3:
                return shrink(s[:i] + s[j:])
            i = j
        return s

    def dfs(b, h):
        if not b:
            return 0
        if not h:
            return float("inf")
        best = float("inf")
        for i in range(len(h)):
            for j in range(len(b) + 1):
                nxt = shrink(b[:j] + h[i] + b[j:])
                rest = h[:i] + h[i+1:]
                best = min(best, 1 + dfs(nxt, rest))
        return best

    ans = dfs(board, hand)
    return -1 if ans == float("inf") else ans`,
      steps: [
        {
          title: "Pick a ball, pick a gap",
          body:
            "`dfs(board, hand)` asks: what is the cheapest way to clear this board with these balls? One move = choose a ball, choose a gap, insert, shrink.\n\nAt the root: board `WWRRBBWW`, hand `WRBRW`.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "board",
              chars: true,
              values: ["W", "W", "R", "R", "B", "B", "W", "W"],
            },
            {
              kind: "array",
              label: "hand",
              chars: true,
              values: ["W", "R", "B", "R", "W"],
            },
          ],
        },
        {
          title: "Insert R beside the RR pair",
          body:
            "Try the R from hand at gap 4, right after the `RR` pair: the board becomes `WWRRRBBWW`.\n\nThe inserted ball is highlighted, and it now forms a run of three.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "board after insert",
              chars: true,
              values: ["W", "W", "R", "R", "R", "B", "B", "W", "W"],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "gap", index: 4 }],
            },
            {
              kind: "array",
              label: "hand",
              chars: true,
              values: ["W", "R", "B", "R", "W"],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Shrink: RRR vanishes",
          body:
            "`shrink` finds the first run of 3 or more - here `RRR` - deletes it, and starts over on the shorter string.\n\nThe board is now `WWBBWW`. The `WW` runs are still separated by `BB`, so no chain this time.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "board after shrink",
              chars: true,
              values: ["W", "W", "B", "B", "W", "W"],
              caption: "RRR removed",
            },
          ],
        },
        {
          title: "Recurse: 1 + dfs(WWBBWW, WBRW)",
          body:
            "The move cost 1, so this branch is worth `1 + dfs(board', rest)`. The parent frame waits while the child works.\n\nInside the child, insert B into the `BB` pair.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'board="WWRRBBWW" hand="WRBRW"', state: "waiting" },
                { name: "dfs", args: 'board="WWBBWW" hand="WBRW"', state: "active" },
              ],
            },
            {
              kind: "array",
              label: "hand in child",
              chars: true,
              values: ["W", "B", "R", "W"],
            },
          ],
        },
        {
          title: "B makes BBB",
          body:
            "Inserting B into the `BB` pair gives `WWBBBWW` - three Bs in a row.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "board after insert",
              chars: true,
              values: ["W", "W", "B", "B", "B", "W", "W"],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "gap", index: 4 }],
            },
            {
              kind: "array",
              label: "hand",
              chars: true,
              values: ["W", "B", "R", "W"],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "BBB gone → WWWW",
          body:
            "After removing `BBB`, the two `WW` runs become neighbours and merge into `WWWW`.\n\nThis is the chain reaction: one removal can set up the next.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "board after chain",
              chars: true,
              values: ["W", "W", "W", "W"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "run of 4",
            },
          ],
        },
        {
          title: "WWWW is 4 in a row → empty",
          body:
            "A run of 4 is still at least 3, so it vanishes too. The board is empty - the base case: `dfs(\"\", ...) = 0`.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "board",
              chars: true,
              values: ["W", "W", "W", "W"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              caption: "cleared: board is now empty",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'board="WWRRBBWW" hand="WRBRW"', state: "waiting" },
                { name: "dfs", args: 'board="WWBBWW" hand="WBRW"', state: "returning" },
              ],
            },
            { kind: "vars", items: [{ name: "board", value: '""' }] },
          ],
        },
        {
          title: "Unwind: 1 + 0 = 1",
          body:
            "The child got 0 from the empty board, so its own move costs `1 + 0 = 1`: clearing `WWBBWW` with `WBRW` takes one B.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'board="WWRRBBWW" hand="WRBRW"', state: "active" },
                { name: "dfs", args: 'board="WWBBWW" hand="WBRW"', state: "returning" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Root: 1 + 1 = 2",
          body:
            "The R move plus the child's 1 gives 2. The search keeps trying every other ball and gap, but none clears the board in fewer moves.",
          pseudoLine: 8,
          codeLine: 23,
          note: {
            kind: "warn",
            title: "The same board, solved again",
            text: "Different move orders reach identical (board, hand) states. Without memory each one is re-explored from scratch, and the tree grows factorially.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'board="WWRRBBWW" hand="WRBRW"', state: "returning" },
                { name: "dfs", args: 'board="WWBBWW" hand="WBRW"', state: "done" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "best branch so far",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "No branch beats 2, so `dfs` returns 2 and the wrapper returns it unchanged.",
          pseudoLine: 11,
          codeLine: 27,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "two balls clear the board" }],
        },
      ],
    },
    {
      id: "dfs-memo",
      name: "DFS + memo",
      tagline: "Sort the hand once and cache every (board, hand) result - identical states stop being re-solved.",
      time: "Exponential, far fewer states",
      space: "O(states)",
      pseudocode: [
        "hand = sorted(hand)",
        "dfs(board, hand):",
        "    if board is empty: return 0",
        "    if hand is empty: return ∞",
        "    key = (board, hand)",
        "    if key in memo: return memo[key]",
        "    best = ∞",
        "    for each ball i in hand, each gap j:",
        "        board' = shrink(board with hand[i] inserted at j)",
        "        best = min(best, 1 + dfs(board', hand - i))",
        "    memo[key] = best",
        "    return best",
        "answer = dfs(board, sorted hand)",
      ],
      code: `def find_min_step(board, hand):
    hand = "".join(sorted(hand))

    def shrink(s):
        i = 0
        while i < len(s):
            j = i
            while j < len(s) and s[j] == s[i]:
                j += 1
            if j - i >= 3:
                return shrink(s[:i] + s[j:])
            i = j
        return s

    memo = {}

    def dfs(b, h):
        if not b:
            return 0
        if not h:
            return float("inf")
        key = (b, h)
        if key in memo:
            return memo[key]
        best = float("inf")
        for i in range(len(h)):
            for j in range(len(b) + 1):
                nxt = shrink(b[:j] + h[i] + b[j:])
                rest = h[:i] + h[i+1:]
                best = min(best, 1 + dfs(nxt, rest))
        memo[key] = best
        return best

    ans = dfs(board, hand)
    return -1 if ans == float("inf") else ans`,
      steps: [
        {
          title: "Sort the hand: BRRWW",
          body:
            "Two hands that hold the same balls in a different order are the same problem. Sorting once makes the remaining hand a canonical string, so equal states get equal keys.\n\n`WRBRW` becomes `BRRWW`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "hand", chars: true, values: ["W", "R", "B", "R", "W"] },
            {
              kind: "array",
              label: "sorted hand",
              chars: true,
              values: ["B", "R", "R", "W", "W"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
          ],
        },
        {
          title: "R beside RR → WWBBWW",
          body:
            "Insert one R at gap 4 and shrink: `WWRRRBBWW` → `WWBBWW`. The remaining hand is `BRWW`.",
          pseudoLine: 9,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "board",
              chars: true,
              values: ["W", "W", "R", "R", "R", "B", "B", "W", "W"],
              states: { 4: "active" },
              pointers: [{ name: "gap", index: 4 }],
            },
            {
              kind: "array",
              label: "hand",
              chars: true,
              values: ["B", "R", "R", "W", "W"],
              states: { 1: "out" },
              caption: "rest = BRWW",
            },
          ],
        },
        {
          title: "Key (WWBBWW, BRWW) is new",
          body:
            "Before recursing, look the pair up in `memo`. Nothing is cached yet, so this state must be solved.\n\nThe frames show the parent waiting on the child.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [],
              emptyHint: "nothing cached yet",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'board="WWRRBBWW" hand="BRRWW"', state: "waiting" },
                { name: "dfs", args: 'board="WWBBWW" hand="BRWW"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Inside: B into BB",
          body:
            "In the child, insert B into the `BB` pair: `WWBBBWW`.",
          pseudoLine: 9,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "board",
              chars: true,
              values: ["W", "W", "B", "B", "B", "W", "W"],
              states: { 4: "active" },
              pointers: [{ name: "gap", index: 4 }],
            },
            {
              kind: "array",
              label: "hand",
              chars: true,
              values: ["B", "R", "W", "W"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Chain: BBB → WWWW",
          body:
            "Removing `BBB` merges the two `WW` runs into `WWWW`, and 4 in a row also clears, leaving the board empty.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "board after chain",
              chars: true,
              values: ["W", "W", "W", "W"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "BBB gone, then WWWW clears too",
            },
          ],
        },
        {
          title: "Base case: dfs(\"\", ...) = 0",
          body: "An empty board needs no more moves, so the deepest call returns 0.",
          pseudoLine: 3,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'board="WWRRBBWW" hand="BRRWW"', state: "waiting" },
                { name: "dfs", args: 'board="WWBBWW" hand="BRWW"', state: "returning" },
              ],
            },
            { kind: "vars", items: [{ name: "board", value: '""' }, { name: "return", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Memoize: (WWBBWW, BRWW) = 1",
          body:
            "The child's best is `1 + 0 = 1`. Store it under its key before returning - that is the whole difference from plain DFS.",
          pseudoLine: 11,
          codeLine: 31,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "WWBBWW · BRWW", value: "1", state: "new" }],
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Another gap, same key",
          body:
            "Back at the root, insert R before the `RR` pair instead: the string is again `WWRRRBBWW` → `WWBBWW`, and the hand is again `BRWW`.\n\nDifferent gap, identical key.",
          pseudoLine: 9,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "board",
              chars: true,
              values: ["W", "W", "R", "R", "R", "B", "B", "W", "W"],
              states: { 2: "active" },
              pointers: [{ name: "gap", index: 2 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "WWBBWW · BRWW", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "Cache hit → return 1 instantly",
          body:
            "This time the key is already in `memo`, so the answer 1 is returned without exploring anything below it.\n\nEvery repeated state becomes a single dictionary lookup.",
          pseudoLine: 6,
          codeLine: 24,
          note: {
            kind: "tip",
            title: "The key must match exactly",
            text: "Memoization works because (board string, sorted hand) fully describes the remaining problem - nothing else in the call matters.",
          },
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "WWBBWW · BRWW", value: "1", state: "found" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'board="WWRRBBWW" hand="BRRWW"', state: "active" },
                { name: "dfs", args: 'board="WWBBWW" hand="BRWW"', state: "done" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The root's best branch costs `1 + 1 = 2`, and no other candidate is smaller, so the wrapper returns 2.",
          pseudoLine: 13,
          codeLine: 35,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "memoized DFS" },
          ],
        },
      ],
    },
    {
      id: "counts-memo",
      name: "Hand counts + smart inserts",
      tagline: "Cache on color counts instead of the hand string, and only insert beside a matching ball.",
      time: "O(states × b)",
      space: "O(states)",
      pseudocode: [
        "counts = number of each color in hand",
        "dfs(board, counts):",
        "    if board is empty: return 0",
        "    best = ∞",
        "    for each color c with counts[c] > 0:",
        "        counts[c] -= 1",
        "        for each gap j beside a c:",
        "            board' = shrink(board with c at j)",
        "            best = min(best, 1 + dfs(board', counts))",
        "        counts[c] += 1",
        "    return best",
        "answer = dfs(board, counts)",
      ],
      code: `from functools import lru_cache


def find_min_step(board, hand):
    def shrink(s):
        i = 0
        while i < len(s):
            j = i
            while j < len(s) and s[j] == s[i]:
                j += 1
            if j - i >= 3:
                return shrink(s[:i] + s[j:])
            i = j
        return s

    counts = tuple(hand.count(c) for c in "RGBWY")

    @lru_cache(maxsize=None)
    def dfs(b, h):
        if not b:
            return 0
        best = float("inf")
        h = list(h)
        for k, c in enumerate("RGBWY"):
            if h[k] == 0:
                continue
            h[k] -= 1
            for j in range(len(b) + 1):
                if (j > 0 and b[j-1] == c) or (j < len(b) and b[j] == c):
                    nxt = shrink(b[:j] + c + b[j:])
                    best = min(best, 1 + dfs(nxt, tuple(h)))
            h[k] += 1
        return best

    ans = dfs(board, counts)
    return -1 if ans == float("inf") else ans`,
      steps: [
        {
          title: "The hand is a multiset",
          body:
            "The order of the hand never matters - only how many of each color are left. Store counts for the five colors in a fixed order, `RGBWY`.\n\nHere: R 2, B 1, W 2, G 0, Y 0.",
          pseudoLine: 1,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "R", value: "2" },
                { key: "G", value: "0", state: "muted" },
                { key: "B", value: "1" },
                { key: "W", value: "2" },
                { key: "Y", value: "0", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "board",
              chars: true,
              values: ["W", "W", "R", "R", "B", "B", "W", "W"],
            },
          ],
        },
        {
          title: "Try R: counts 2 → 1",
          body:
            "Pick a color that is still available and spend one ball: `R` goes from 2 to 1. The recursive call receives the reduced counts.",
          pseudoLine: 6,
          codeLine: 27,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "R", value: "1", state: "active" },
                { key: "B", value: "1" },
                { key: "W", value: "2" },
              ],
            },
            { kind: "calc", label: "R left", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Only gaps beside an R",
          body:
            "Inserting a color where it has no neighbour can never pay off - a lone ball that later clears just restores the board. So for `R`, only two gaps qualify: before index 2 or after index 3.\n\nEvery other gap is skipped without a recursive call.",
          pseudoLine: 7,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "board",
              chars: true,
              values: ["W", "W", "R", "R", "B", "B", "W", "W"],
              states: { 2: "compare", 3: "compare" },
              caption: "gaps beside an R: at index 2 or index 4",
            },
          ],
        },
        {
          title: "Insert R at gap 4 → WWBBWW",
          body:
            "The gap after the pair turns `RR` into `RRR`, and the shrink removes it: `WWBBWW`.",
          pseudoLine: 8,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "board",
              chars: true,
              values: ["W", "W", "R", "R", "R", "B", "B", "W", "W"],
              states: { 4: "active" },
              pointers: [{ name: "gap", index: 4 }],
            },
          ],
        },
        {
          title: "Recurse with counts (R1 B1 W2)",
          body:
            "Call `dfs(WWBBWW, (R1, G0, B1, W2, Y0))`. `lru_cache` has not seen this key yet, so the call runs.",
          pseudoLine: 9,
          codeLine: 31,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "WWRRBBWW · R2 B1 W2", state: "waiting" },
                { name: "dfs", args: "WWBBWW · R1 B1 W2", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "counts in child",
              entries: [
                { key: "R", value: "1" },
                { key: "B", value: "1" },
                { key: "W", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Child tries B: counts 1 → 0",
          body: "In the child, spend the B: its count drops to 0.",
          pseudoLine: 6,
          codeLine: 27,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "R", value: "1" },
                { key: "B", value: "0", state: "active" },
                { key: "W", value: "2" },
              ],
            },
            { kind: "calc", label: "B left", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Insert B into BB",
          body:
            "Gap 4 sits between the two Bs, so inserting there makes `BBB`: `WWBBBWW`.",
          pseudoLine: 8,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "board",
              chars: true,
              values: ["W", "W", "B", "B", "B", "W", "W"],
              states: { 4: "active" },
              pointers: [{ name: "gap", index: 4 }],
            },
          ],
        },
        {
          title: "BBB → WWWW → empty",
          body:
            "`BBB` clears, the two `WW` runs merge into `WWWW`, and 4 in a row clears as well. The board is empty, so this call returns 0.",
          pseudoLine: 3,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "board after chain",
              chars: true,
              values: ["W", "W", "W", "W"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "clears to empty",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "WWRRBBWW · R2 B1 W2", state: "waiting" },
                { name: "dfs", args: "WWBBWW · R1 B1 W2", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Child: 1 + 0 = 1",
          body:
            "The B move plus the empty board gives 1, so `dfs(WWBBWW, R1 B1 W2) = 1` and `lru_cache` stores it.",
          pseudoLine: 9,
          codeLine: 31,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "cache (conceptually)",
              entries: [{ key: "WWBBWW · R1 B1 W2", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "Root: 1 + 1 = 2",
          body:
            "Back at the root, the R branch is worth `1 + 1 = 2`. Other colors and gaps are tried the same way, all sharing the cache.",
          pseudoLine: 9,
          codeLine: 31,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "WWRRBBWW · R2 B1 W2", state: "returning" },
                { name: "dfs", args: "WWBBWW · R1 B1 W2", state: "done" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body: "The minimum over all branches is 2, so the answer is 2.",
          pseudoLine: 12,
          codeLine: 36,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "counts + pruned inserts + cache" },
          ],
        },
      ],
    },
  ],
};
