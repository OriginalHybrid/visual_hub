import type { Lesson } from "../../lib/types";

export const furthestBuildingYouCanReach: Lesson = {
  question: 1642,
  statement:
    "You are given `heights`, where `heights[i]` is the height of building `i`, plus `bricks` bricks and `ladders` ladders. Moving from building `i` to `i + 1` is free when the next building is not taller; otherwise you must pay the difference, either with one ladder or with that many bricks. Return the index of the furthest building you can reach.",
  example: {
    input: "heights = [4,2,7,6,9,14,12], bricks = 5, ladders = 1",
    output: "4",
    explanation:
      "Put the ladder on 2→7 (5) and pay 3 bricks for 6→9: only 2 bricks remain, so the 5-high climb 9→14 is out of reach.",
  },
  tags: ["Array", "Greedy", "Heap (Priority Queue)", "Binary Search"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "At every climb try both the ladder and the bricks, and keep the furthest reach.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "def go(i, bricks, ladders):",
        "    if i == len(heights) - 1:",
        "        return i",
        "    climb = heights[i+1] - heights[i]",
        "    if climb <= 0:",
        "        return go(i+1, bricks, ladders)",
        "    best = i",
        "    if ladders > 0:",
        "        best = max(best, go(i+1, bricks, ladders-1))",
        "    if bricks >= climb:",
        "        best = max(best, go(i+1, bricks-climb, ladders))",
        "    return best",
        "return go(0, bricks, ladders)",
      ],
      code: `def furthest(heights, bricks, ladders):
    def go(i, b, l):
        if i == len(heights) - 1:
            return i
        climb = heights[i + 1] - heights[i]
        if climb <= 0:
            return go(i + 1, b, l)
        best = i
        if l > 0:
            best = max(best, go(i + 1, b, l - 1))
        if b >= climb:
            best = max(best, go(i + 1, b - climb, l))
        return best
    return go(0, bricks, ladders)`,
      steps: [
        {
          title: "At i = 0: climb = 2 − 4",
          body:
            "The only rule: you may move from building `i` to `i + 1` when the next building is not taller, or when you can pay the difference with a ladder or with bricks.\n\nStart at `i = 0`: the difference is `heights[1] - heights[0] = 2 - 4 = -2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "climb = heights[i+1] − heights[i]", left: "2", op: "−", right: "4", result: "−2" },
          ],
        },
        {
          title: "Downhill is free → i = 1",
          body:
            "A difference ≤ 0 costs nothing, so the function immediately recurses with the same resources: `go(1, 5, 1)`.\n\nNo decision has been made yet - the recursion just walks past free steps.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "bricks", value: "5" },
                { name: "ladders", value: "1" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "go(1, 5, 1)", args: "free move", state: "active" }] },
          ],
        },
        {
          title: "At i = 1: climb = 7 − 2 = 5",
          body:
            "The next building is taller, so this is a real climb: `7 - 2 = 5`.\n\nFrom here the recursion has a genuine choice - ladder or bricks - and it explores both.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "5", tone: "amber" }],
            },
            { kind: "calc", label: "climb = heights[i+1] − heights[i]", left: "7", op: "−", right: "2", result: "5" },
          ],
        },
        {
          title: "Branch 1: spend the ladder",
          body:
            "`ladders = 1 > 0`, so the first branch takes a ladder and calls `go(2, 5, 0)`: the ladder is gone, all 5 bricks remain.\n\nThe call stack grows by one frame; the bricks branch waits until this one returns.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 0: "visited", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "ladder", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "bricks", value: "5" },
                { name: "ladders", value: "0", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go(2, 5, 0)", args: "ladder spent on 2→7", state: "active" },
                { name: "go(1, 5, 1)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Skip downhill → at i = 3: climb = 9 − 6 = 3",
          body:
            "`i = 2` is downhill (`6 - 7 = -1`), free, so the branch lands at `i = 3`. There the difference is `9 - 6 = 3`, and with no ladders left the only possible payment is bricks.\n\nPrice first: `climb = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 1: "found", 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 3, to: 4, label: "3", tone: "amber" }],
            },
            { kind: "calc", label: "climb = heights[i+1] − heights[i]", left: "9", op: "−", right: "6", result: "3" },
          ],
        },
        {
          title: "5 bricks ≥ 3 → go(4, 2, 0)",
          body:
            "`bricks = 5` covers the climb, so the branch spends 3 of them: `5 - 3 = 2` left, still 0 ladders, and recurses to `i = 4`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "bricks − climb", left: "5", op: "−", right: "3", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "bricks", value: "2" },
                { name: "ladders", value: "0", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go(4, 2, 0)", args: "", state: "active" },
                { name: "go(3, 5, 0)", args: "", state: "waiting" },
                { name: "go(2, 5, 0)", args: "", state: "waiting" },
                { name: "go(1, 5, 1)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At i = 4: climb = 14 − 9 = 5",
          body:
            "The next difference is `14 - 9 = 5`. This time there is no ladder and only 2 bricks - but first the recursion simply computes the climb.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 1: "found", 3: "found", 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 4, to: 5, label: "5", tone: "amber" }],
            },
            { kind: "calc", label: "climb = heights[i+1] − heights[i]", left: "14", op: "−", right: "9", result: "5" },
          ],
        },
        {
          title: "2 bricks < 5, no ladder → return 4",
          body:
            "Neither option can pay 5, so both `if` checks fail and the frame returns `best = 4`.\n\nBack at `i = 1` the second branch is then explored with `go(2, 0, 1)` - bricks on the first climb, ladder saved. It also dead-ends at building 4, so `max(4, 4) = 4`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "even if we paid",
              left: "2",
              op: "−",
              right: "5",
              result: "−3",
              verdict: "too-big",
              verdictText: "would go below 0 → this branch stops",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go(4, 2, 0)", args: "returning 4", state: "returning" },
                { name: "go(3, 5, 0)", args: "", state: "waiting" },
                { name: "go(2, 5, 0)", args: "", state: "waiting" },
                { name: "go(1, 5, 1)", args: "bricks branch still to try", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Answer: 4",
          body:
            "Both choices at the first climb end at building 4, so the furthest reachable index is 4.\n\nEvery climb doubles the branches, which is why this recursion is exponential - the next approaches remember the best state per resource usage instead of re-exploring it.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 4: "found", 5: "out", 6: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "furthest reachable building index" },
          ],
        },
      ],
    },
    {
      id: "dp-ladders",
      name: "DP over ladders used",
      tagline: "For each number of ladders spent, remember the most bricks you can still have.",
      time: "O(n · ladders)",
      space: "O(ladders)",
      pseudocode: [
        "best = [-1] * (ladders + 1)          # -1 = unreachable",
        "best[0] = bricks",
        "for i in range(len(heights) - 1):",
        "    climb = heights[i+1] - heights[i]",
        "    if climb <= 0:",
        "        continue",
        "    new = [-1] * (ladders + 1)",
        "    for l in range(ladders + 1):",
        "        if best[l] >= climb:              # pay with bricks",
        "            new[l] = best[l] - climb",
        "        if l > 0 and best[l-1] >= 0:       # or use a ladder",
        "            new[l] = max(new[l], best[l-1])",
        "    best = new",
        "    if max(best) < 0:",
        "        return i",
        "return len(heights) - 1",
      ],
      code: `def furthest(heights, bricks, ladders):
    best = [-1] * (ladders + 1)      # -1 = unreachable
    best[0] = bricks
    for i in range(len(heights) - 1):
        climb = heights[i + 1] - heights[i]
        if climb <= 0:
            continue
        new = [-1] * (ladders + 1)
        for l in range(ladders + 1):
            if best[l] >= climb:            # pay with bricks
                new[l] = best[l] - climb
            if l > 0 and best[l - 1] >= 0:   # or use a ladder
                new[l] = max(new[l], best[l - 1])
        best = new
        if max(best) < 0:
            return i
    return len(heights) - 1`,
      steps: [
        {
          title: "best = [5, −1]: one slot per ladder count",
          body:
            "`best[l]` = the most bricks we can still have after reaching the current building having used exactly `l` ladders. `-1` means that state is unreachable.\n\nBefore any climb: 5 bricks with 0 ladders used, nothing with 1 ladder used.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "best (bricks left per ladders used)",
              values: [5, "−1"],
              indexLabels: ["l = 0", "l = 1"],
              states: { 0: "found", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "bricks", value: "5" },
                { name: "ladders", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 0 is downhill → continue",
          body:
            "`climb = heights[1] - heights[0] = 2 - 4 = -2 ≤ 0`, so no resource is needed and the DP state is unchanged.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "2", op: "−", right: "4", result: "−2" },
            { kind: "array", label: "best", values: [5, "−1"], indexLabels: ["l = 0", "l = 1"] },
          ],
        },
        {
          title: "i = 1: climb = 7 − 2 = 5",
          body:
            "The first real climb. Each ladder-count state now tries to pay 5 - with bricks if it has enough, or with a ladder by coming from the state one ladder below.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "5", tone: "amber" }],
            },
            { kind: "calc", left: "7", op: "−", right: "2", result: "5" },
          ],
        },
        {
          title: "Transitions → best = [0, 5]",
          body:
            "`l = 0`: `best[0] = 5 ≥ 5`, pay bricks → `new[0] = 0`. `l = 1`: bricks are impossible (−1), but `best[0] = 5 ≥ 0` lets us use the ladder → `new[1] = 5`.\n\nAfter this climb: 0 bricks with no ladders left, or 5 bricks with the ladder spent.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
            {
              kind: "array",
              label: "best after the climb",
              values: [0, 5],
              indexLabels: ["l = 0", "l = 1"],
              states: { 0: "active", 1: "found" },
            },
            { kind: "vars", items: [{ name: "max(best)", value: "5" }] },
          ],
        },
        {
          title: "Skip i = 2 → at i = 3: climb = 9 − 6 = 3",
          body:
            "`i = 2` is downhill, so the next paid climb is `9 - 6 = 3` at `i = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 3, to: 4, label: "3", tone: "amber" }],
            },
            { kind: "calc", left: "9", op: "−", right: "6", result: "3" },
            { kind: "array", label: "best", values: [0, 5], indexLabels: ["l = 0", "l = 1"] },
          ],
        },
        {
          title: "Transitions → best = [−1, 2]",
          body:
            "`l = 0`: 0 bricks cannot pay 3 → unreachable. `l = 1`: pay 3 bricks from the 5 → 2, or spend the ladder from the 0-brick state → 0; the max is 2.\n\nThe `max` is exactly the choice \"give the ladder to the biggest climb\" - the heap approach makes that explicit.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
            {
              kind: "array",
              label: "best after the climb",
              values: ["−1", 2],
              indexLabels: ["l = 0", "l = 1"],
              states: { 0: "out", 1: "found" },
            },
            { kind: "vars", items: [{ name: "ladder option", value: "max(2, 0) = 2", state: "muted" }] },
          ],
        },
        {
          title: "i = 4: climb = 14 − 9 = 5",
          body:
            "The last step to building 5 costs `14 - 9 = 5`, while the best state has only 2 bricks and no ladder left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 3: "visited", 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 4, to: 5, label: "5", tone: "amber" }],
            },
            { kind: "calc", left: "14", op: "−", right: "9", result: "5" },
            { kind: "array", label: "best", values: ["−1", 2], indexLabels: ["l = 0", "l = 1"] },
          ],
        },
        {
          title: "No state can pay 5 → return 4",
          body:
            "`best[1] = 2 < 5` and no reachable state has a spare ladder, so `new = [-1, -1]` and `max(best) < 0`. The furthest building is the one we just left: `i = 4`.\n\nThe DP does O(n · ladders) work and never re-explores a branch.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "5",
              result: "−3",
              verdict: "too-big",
              verdictText: "would be negative → this state dies",
            },
            { kind: "array", label: "best", values: ["−1", "−1"], indexLabels: ["l = 0", "l = 1"], states: { 0: "out", 1: "out" } },
            { kind: "answer", label: "return", value: "4", sub: "O(n · ladders) time · O(ladders) space" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Ladder min-heap",
      tagline: "Keep the climbs on ladders in a min-heap; whenever there are too many, the smallest one pays bricks.",
      time: "O(n log ladders)",
      space: "O(ladders)",
      pseudocode: [
        "heap = []                     # climbs on ladders, smallest on top",
        "for i in range(len(heights) - 1):",
        "    diff = heights[i + 1] - heights[i]",
        "    if diff > 0:",
        "        heappush(heap, diff)",
        "    if len(heap) <= ladders:",
        "        continue              # every climb so far fits a ladder",
        "    bricks -= heappop(heap)   # smallest climb now paid by bricks",
        "    if bricks < 0:",
        "        return i              # cannot step from i to i+1",
        "return len(heights) - 1",
      ],
      code: `import heapq

def furthest(heights, bricks, ladders):
    heap = []                      # climbs covered by ladders
    for i in range(len(heights) - 1):
        diff = heights[i + 1] - heights[i]
        if diff > 0:
            heapq.heappush(heap, diff)
        if len(heap) <= ladders:
            continue
        bricks -= heapq.heappop(heap)
        if bricks < 0:
            return i
    return len(heights) - 1`,
      steps: [
        {
          title: "i = 0 is downhill: nothing pushed",
          body:
            "The heap holds every climb currently paid for by a ladder. A downhill step (`2 - 4 = -2`) is not a climb, so nothing enters the heap.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "2", op: "−", right: "4", result: "−2" },
            { kind: "array", label: "min-heap (ladders)", values: [], caption: "no climbs on ladders yet" },
          ],
        },
        {
          title: "i = 1: climb 5 → push",
          body:
            "`7 - 2 = 5` is a real climb, so it is pushed onto the heap: `heap = [5]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "7", op: "−", right: "2", result: "5" },
            { kind: "array", label: "min-heap (ladders)", values: [5], states: { 0: "found" } },
          ],
        },
        {
          title: "1 climb ≤ 1 ladder → continue",
          body:
            "The heap has no more climbs than there are ladders, so every climb so far can stay on a ladder: `len(heap) = 1 ≤ ladders = 1`.\n\nThe next step `i = 2` is downhill and changes nothing either.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "len(heap)", value: "1" },
                { name: "ladders", value: "1" },
                { name: "bricks", value: "5" },
              ],
            },
            { kind: "array", label: "min-heap (ladders)", values: [5] },
          ],
        },
        {
          title: "i = 3: climb 3 → heap [3, 5]",
          body:
            "At `i = 3` the difference is `9 - 6 = 3`, pushed as well. Now `len(heap) = 2 > ladders = 1`: one of the two climbs must be paid with bricks.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "9", op: "−", right: "6", result: "3" },
            {
              kind: "array",
              label: "min-heap (ladders)",
              values: [3, 5],
              states: { 0: "compare", 1: "found" },
              caption: "smallest climb at the root",
            },
          ],
        },
        {
          title: "Demote the smallest: 5 − 3 = 2 bricks",
          body:
            "`heappop` returns the smallest climb, 3. It is the cheapest one to pay with bricks, so the ladder keeps the 5: `bricks = 5 - 3 = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
            { kind: "array", label: "min-heap (ladders)", values: [5], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "bricks", value: "2" },
                { name: "ladders", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 4: climb 5 → heap [5, 5]",
          body:
            "The next difference is `14 - 9 = 5`. Push it: now two climbs of 5 compete for the single ladder.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 3: "visited", 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "14", op: "−", right: "9", result: "5" },
            { kind: "array", label: "min-heap (ladders)", values: [5, 5], states: { 0: "compare", 1: "compare" } },
          ],
        },
        {
          title: "Pop 5 → bricks 2 − 5 = −3",
          body:
            "The heap is over capacity again, so the smallest climb (5) is popped and charged to bricks: `2 - 5 = -3`.\n\nNegative bricks mean this step cannot be paid at all.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "5",
              result: "−3",
              verdict: "too-big",
              verdictText: "no bricks left for this climb",
            },
            { kind: "array", label: "min-heap (ladders)", values: [5] },
            { kind: "vars", items: [{ name: "bricks", value: "−3", state: "active" }] },
          ],
        },
        {
          title: "bricks < 0 → answer 4",
          body:
            "The check fails, so the function returns `i = 4` - the last building it could stand on.\n\nEach climb is pushed once and popped at most once, and the heap never holds more than `ladders + 1` items: **O(n log ladders)** time, O(ladders) space.",
          pseudoLine: 10,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why the greedy is optimal",
            text: "A ladder pays for exactly one climb, so it should always pay for the biggest one. The min-heap keeps the ladder-covered climbs, and demotes the smallest whenever a new climb arrives - bricks are only ever spent on the cheapest climb.",
          },
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [4, 2, 7, 6, 9, 14, 12],
              states: { 4: "found", 5: "out", 6: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n log ladders) time · O(ladders) space" },
          ],
        },
      ],
    },
  ],
};
